---
name: contact-form
description: Use when building, changing or debugging the /contact page and its /api/contact endpoint (validation, Turnstile spam check, rate limit, Resend email) in this Astro portfolio on Cloudflare.
---

# Contact form (this repo)

Requirements (from `docs/requirements/`): first name, last name, email, enquiry type, message required; company optional. Visible labels, autocomplete, inline hint for speaking. Preserve input on validation or delivery failure. Show confirmation **only after the mail service accepts**. Server-side validation, rate limit, spam check, secrets and inbox never in browser code, Reply-To = visitor. LinkedIn link stays as an alternative route. `/contact?topic=speaking` preselects "Speaking invitation" and shows the event-details hint.

## As built in this repo (wins over the general notes below)
- Rules and delivery are in `src/lib/contact.ts` (shared by page and endpoint, tested directly); `src/pages/api/contact.ts` only parses the request.
- Enquiry types (radio buttons): Executive opportunities, Speaking invitations, Professional collaborations. One `name` field. Optional event fields for speaking. `?type=` preselects, `?topic=` still works.
- Turnstile needs JavaScript, so there is no working no-JS submit: a `<noscript>` note points to LinkedIn.

## Page: `src/pages/contact.astro`
- Static page. Read `topic` on the client (small inline script) to preselect the enquiry type and reveal the hint, since the page is prerendered.
- Fields: `firstName` (`autocomplete="given-name"`), `lastName` (`family-name`), `email` (`type=email`, `autocomplete="email"`), `company` (`organization`, optional), `topic` (select: General enquiry, Executive opportunity, Speaking invitation, Media / other), `message` (textarea, 20–5000 chars).
- Every field: `<label for>`, required marker, `aria-describedby` to its hint and error, `aria-invalid` when wrong.
- Error summary at top with `role="alert"`, focus moved to it on failure, links to each bad field.
- Turnstile widget: `<div class="cf-turnstile" data-sitekey={import.meta.env.PUBLIC_TURNSTILE_SITE_KEY} data-action="contact">` and the script `https://challenges.cloudflare.com/turnstile/v0/api.js` loaded `async defer`, on this page only.
- Progressive enhancement: the `<form method="post" action="/api/contact">` works without JS; with JS, submit via `fetch`, keep the inputs, disable the button while sending, show states: sending, success, validation error, delivery failure ("Message not sent. Your text is kept. Try again or reach me on LinkedIn.").
- Honeypot field `website` hidden from users and assistive tech (`tabindex="-1"`, `aria-hidden`, off-screen).

## Endpoint: `src/pages/api/contact.ts`
```ts
export const prerender = false;
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
```
Order of checks (fail fast, never leak which check failed beyond field errors):
1. Method POST only; accept `application/json` and `application/x-www-form-urlencoded`. Body size cap ~10 KB.
2. Honeypot filled → return 200 with success shape and send nothing.
3. Rate limit: `const { success } = await env.CONTACT_LIMITER.limit({ key: ip })` where `ip = request.headers.get('CF-Connecting-IP')`. On fail → 429.
4. Validate and normalise every field server-side (trim, lengths, email regex, topic in allowed list, strip CR/LF from name fields to prevent header injection). On fail → 422 with `{ ok:false, errors:{ field: message } }`.
5. Turnstile: POST to `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `secret=env.TURNSTILE_SECRET_KEY`, `response=<cf-turnstile-response>`, `remoteip=ip`. Require `success === true`, and check `action === 'contact'` and `hostname` is the site's. Fail closed on network error → 400/503.
6. Send with Resend REST (no SDK needed):
   ```ts
   const res = await fetch('https://api.resend.com/emails', {
     method: 'POST',
     headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json',
                'Idempotency-Key': crypto.randomUUID() },
     body: JSON.stringify({
       from: env.CONTACT_FROM_EMAIL,        // e.g. "Website <contact@yourdomain>" on a Resend-verified domain
       to: [env.CONTACT_TO_EMAIL],
       reply_to: email,
       subject: `[Website] ${topicLabel}: ${firstName} ${lastName}`,
       text: plainTextBody,                 // never interpolate user input into HTML
     }),
   });
   ```
   Only `res.ok` → `{ ok:true }` 200. Anything else → 502 `{ ok:false, error:'delivery' }` and log the status (not the message body).
7. No-JS POST: respond with a 303 redirect to `/contact?sent=1` or back with errors in the query (no PII in URLs; for errors just `?error=1` and rely on browser back keeping input, or render server-side).

## Bindings and secrets
In `cloudflare.config.ts` (`import { bindings, defineConfig } from 'cf/config'`):
```ts
env: {
  CONTACT_LIMITER: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
  RESEND_API_KEY: bindings.secret(),
  TURNSTILE_SECRET_KEY: bindings.secret(),
  CONTACT_TO_EMAIL: bindings.secret(),
  CONTACT_FROM_EMAIL: bindings.text('Website <contact@DOMAIN>'), // TODO(confirm) domain
}
```
Local dev: `.dev.vars` (gitignored) with the secrets; Turnstile test keys (site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA` always pass; `2x...` always fail) so tests never hit the real widget. Public site key goes in `.env` as `PUBLIC_TURNSTILE_SITE_KEY`.

## Resend setup (owner/Eugene)
Verify the sending domain in Resend (SPF + DKIM records in Cloudflare DNS), create an API key scoped to "sending access" for that domain only. Alternative if they'd rather stay inside Cloudflare: Cloudflare Email Service; same endpoint shape, swap step 6.

## Tests (see site-qa)
Valid submit → success; each missing required field → inline error and input kept; bad email; `?topic=speaking` preselects; Turnstile fail key → error; mocked Resend 500 → delivery-failure state with input kept; 6 quick submits → 429 message.
