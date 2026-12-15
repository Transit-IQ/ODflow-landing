/**
 * POST /api/early-access
 *
 * Vercel Function that receives the early-access form and forwards it to our
 * inbox through Resend.
 *
 * Deliberately self-contained: Vercel bundles each file in api/ on its own and
 * relative imports in an ESM project need explicit extensions, so nothing here
 * imports from src/. Keep the field limits below in step with
 * src/components/sections/EarlyAccess.tsx.
 *
 * Environment variables
 *   RESEND_API_KEY           required. Create one at https://resend.com/api-keys
 *   EARLY_ACCESS_TO_EMAIL    where requests are delivered (default hello@odflow.net)
 *   EARLY_ACCESS_FROM_EMAIL  sender, e.g. "ODflow <noreply@odflow.net>". The domain
 *                            must be verified in Resend. Defaults to Resend's shared
 *                            test sender, which can only deliver to the Resend
 *                            account owner's own address.
 */

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  /** Vercel parses JSON bodies for us; anything else arrives as a string/Buffer. */
  body?: unknown;
}

interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(code: number): ApiResponse;
  json(body: unknown): unknown;
}

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO = 'hello@odflow.net';
const DEFAULT_FROM = 'ODflow <onboarding@resend.dev>';
const RESEND_TIMEOUT_MS = 8000;

const LIMITS = { name: 100, organization: 150, email: 254, role: 100 } as const;

type Field = keyof typeof LIMITS;
type Submission = Record<Field, string>;

type Validation = { ok: true; value: Submission } | { ok: false; fields: Field[] };

/** Collapses whitespace and control characters so values stay on a single line. */
function clean(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\p{Cc}+/gu, ' ').replace(/\s+/g, ' ').trim();
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: Record<string, unknown>): Validation {
  const value: Submission = {
    name: clean(body.name),
    organization: clean(body.organization),
    email: clean(body.email),
    role: clean(body.role),
  };

  const fields: Field[] = [];
  if (!value.name || value.name.length > LIMITS.name) fields.push('name');
  if (!value.organization || value.organization.length > LIMITS.organization) {
    fields.push('organization');
  }
  if (!EMAIL_PATTERN.test(value.email) || value.email.length > LIMITS.email) fields.push('email');
  if (value.role.length > LIMITS.role) fields.push('role');

  return fields.length > 0 ? { ok: false, fields } : { ok: true, value };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmail(submission: Submission) {
  const rows: [string, string][] = [
    ['Name', submission.name],
    ['Organization', submission.organization],
    ['Work email', submission.email],
    ['Role / title', submission.role || '—'],
  ];

  const text = [
    'New early-access request',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Reply to this email to respond to the requester.',
  ].join('\n');

  const html = [
    '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;font-size:14px;color:#0f1f3d">',
    '<h2 style="margin:0 0 16px;font-size:18px">New early-access request</h2>',
    '<table cellpadding="6" cellspacing="0" style="border-collapse:collapse">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="color:#64748b;padding-right:16px">${escapeHtml(label)}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
    ),
    '</table>',
    '<p style="margin:16px 0 0;color:#64748b">Reply to this email to respond to the requester.</p>',
    '</div>',
  ].join('');

  return { subject: `Early access request — ${submission.organization}`, text, html };
}

function parseBody(body: unknown): Record<string, unknown> | null {
  let parsed = body;
  if (typeof body === 'string') {
    try {
      parsed = JSON.parse(body);
    } catch {
      return null;
    }
  }
  return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
    ? (parsed as Record<string, unknown>)
    : null;
}

function isJson(req: ApiRequest): boolean {
  const header = req.headers['content-type'];
  const type = Array.isArray(header) ? header[0] : header;
  return typeof type === 'string' && type.toLowerCase().startsWith('application/json');
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  // Requiring JSON also means browsers must pre-flight cross-site requests, and we
  // send no CORS headers, so other origins cannot post to this endpoint.
  if (!isJson(req)) {
    res.status(415).json({ error: 'unsupported_media_type' });
    return;
  }

  const body = parseBody(req.body);
  if (!body) {
    res.status(400).json({ error: 'invalid_json' });
    return;
  }

  // Honeypot: real visitors never see this field. Bots fill it in, so we report
  // success to them and send nothing.
  if (clean(body.website)) {
    res.status(200).json({ ok: true });
    return;
  }

  const result = validate(body);
  if (!result.ok) {
    res.status(400).json({ error: 'invalid', fields: result.fields });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('early-access: RESEND_API_KEY is not set');
    res.status(500).json({ error: 'not_configured' });
    return;
  }

  const email = buildEmail(result.value);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EARLY_ACCESS_FROM_EMAIL || DEFAULT_FROM,
        to: [process.env.EARLY_ACCESS_TO_EMAIL || DEFAULT_TO],
        reply_to: result.value.email,
        ...email,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      // Resend's error body describes the problem (bad key, unverified domain...)
      // and does not echo the submission, so it is safe to log.
      const detail = (await response.text()).slice(0, 500);
      console.error(`early-access: Resend responded ${response.status}: ${detail}`);
      res.status(502).json({ error: 'send_failed' });
      return;
    }
  } catch (error) {
    console.error('early-access: could not reach Resend:', error instanceof Error ? error.message : error);
    res.status(502).json({ error: 'send_failed' });
    return;
  }

  res.status(200).json({ ok: true });
}
