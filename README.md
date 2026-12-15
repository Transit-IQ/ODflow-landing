# ODflow — Landing Page

Marketing site for ODflow, a B2G platform that surfaces public transit coverage gaps for municipalities and transit authorities.

Built with Vite, React, TypeScript and Tailwind CSS. Deployed on Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY (see "Early-access form")
npm run dev
```

| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server at http://localhost:5173 |
| `npm run build`   | Typecheck and build to `dist/`      |
| `npm run preview` | Serve the production build locally  |
| `npm run lint`    | Lint with oxlint                    |

## Pages

This is a multi-page Vite app: each page has its own HTML entry listed in `vite.config.ts`.

| URL             | Entry                       | What                                  |
| --------------- | --------------------------- | ------------------------------------- |
| `/`             | `index.html` → `src/main.tsx` | Landing page                        |
| `/demo.html`    | `demo.html` → `src/demo/`   | Interactive (Hebrew, RTL) demo        |
| `/privacy.html` | `privacy.html` → `src/privacy.tsx` | Privacy Policy                 |
| `/terms.html`   | `terms.html` → `src/terms.tsx`     | Terms of Use                   |

To add a page: create `<name>.html` + an entry, then register it in `build.rolldownOptions.input`.

## Project structure

```
api/
└── early-access.ts    Vercel Function: receives the form, emails it via Resend
src/
├── content/           Copy and data (edit text here, not in components)
│   ├── home.ts        Hero, problem, solution, early access, trust
│   ├── legal.ts       Privacy Policy and Terms of Use
│   └── site.ts        Site metadata, nav, footer and legal links
├── types/content.ts   Types shared by content and components
├── components/
│   ├── layout/        Header, Footer, SiteLayout, Logo
│   ├── legal/         LegalPage: renders a LegalDocument
│   ├── sections/      One file per landing-page section
│   └── ui/            Container, Section, ButtonLink, TextField
├── lib/earlyAccess.ts Browser-side client for /api/early-access
├── pages/             Home, Privacy, Terms
├── demo/              The interactive demo (self-contained)
└── styles/globals.css Design tokens as CSS variables
```

### Design tokens

Colors, fonts and radii are defined once as CSS variables in `src/styles/globals.css` and mapped to
Tailwind names in `tailwind.config.ts` — use `bg-background`, `text-primary`, `bg-light-card` and so
on rather than hardcoded values. The `light-*` scale covers the two light sections (Problem and
Early Access); everything else uses the dark scale.

## Early-access form

`EarlyAccess` posts JSON to `/api/early-access` (`api/early-access.ts`), which validates it and sends
an email through the [Resend](https://resend.com) REST API. The request's `reply_to` is the
visitor's address, so replying to the notification answers them directly.

- Validation runs on the server (name, organization, work email required; role optional; length
  limits). The browser's own `required` / `type="email"` checks are only a convenience.
- Spam: a hidden `website` honeypot field. Bots that fill it get a normal-looking success and
  nothing is sent. There is **no rate limiting**; if abuse appears, add one (Vercel WAF rules or
  Upstash) rather than growing the function.
- Failures never show as success: the form keeps what the visitor typed and offers the
  `hello@odflow.net` fallback.
- `onSubmit` can be passed to `<EarlyAccess />` to replace the network call in tests or stories.

### Configuration

| Variable                  | Required | Purpose                                                           |
| ------------------------- | -------- | ----------------------------------------------------------------- |
| `RESEND_API_KEY`          | yes      | API key from https://resend.com/api-keys                          |
| `EARLY_ACCESS_TO_EMAIL`   | no       | Recipient. Default `hello@odflow.net`                             |
| `EARLY_ACCESS_FROM_EMAIL` | no       | Sender, e.g. `ODflow <noreply@odflow.net>`. See below             |

Set them in **Vercel → Project → Settings → Environment Variables** (Production, and Preview if you
want previews to send). Variables only apply to new deployments, so redeploy after changing them.
Locally, put them in `.env.local` (git-ignored); `npm run dev` serves `api/*.ts` itself.

### Going live with the real sender address

Until a sending domain is verified, leave `EARLY_ACCESS_FROM_EMAIL` unset. The default
(`onboarding@resend.dev`) works immediately but **only delivers to the email address of the Resend
account**, so set `EARLY_ACCESS_TO_EMAIL` to that address while testing.

To send from `@odflow.net`:

1. Resend → **Domains** → add `odflow.net`.
2. Add the DNS records Resend shows (SPF and DKIM) at GoDaddy, then click **Verify**.
3. Set `EARLY_ACCESS_FROM_EMAIL` and `EARLY_ACCESS_TO_EMAIL` in Vercel and redeploy.

Do step 2 before step 3: `odflow.net` publishes a DMARC policy of `p=quarantine`, so mail sent from
the domain without valid SPF/DKIM is likely to land in spam.

## Legal pages

Copy lives in `src/content/legal.ts` as typed data; `LegalPage` renders it. Text may contain
`[label](href)` links. The privacy policy describes what the site really does (form fields, hosting and
email-delivery providers, self-hosted fonts, no cookies or analytics). **If you change any of those, update the policy in
the same commit.** The checklist is at the top of `legal.ts`.

This is working copy, not legal advice: have counsel review it, and add the legal entity's name,
address and governing law once they are settled.
