import type { EarlyAccessSubmission } from '../types/content';

const ENDPOINT = '/api/early-access';

/**
 * `invalid`: the server rejected the details (400), so the visitor can fix them.
 * `failed`:  anything else — network, misconfiguration, email provider down.
 */
export class EarlyAccessError extends Error {
  readonly kind: 'invalid' | 'failed';

  constructor(kind: 'invalid' | 'failed') {
    super(`Early-access request ${kind}`);
    this.name = 'EarlyAccessError';
    this.kind = kind;
  }
}

/** Sends the form to the Vercel Function in api/early-access.ts. Throws EarlyAccessError. */
export async function submitEarlyAccess(submission: EarlyAccessSubmission): Promise<void> {
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
    });
  } catch {
    throw new EarlyAccessError('failed');
  }

  if (!response.ok) {
    throw new EarlyAccessError(response.status === 400 ? 'invalid' : 'failed');
  }
}
