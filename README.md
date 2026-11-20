# Property lifecycle mail from a typed service

Start where maintainers usually start: validate one property event, pick the right lifecycle email, and send it.
This example uses Infrai through one `INFRAI_API_KEY` and a small REST client: one key, one bill for the capabilities this service needs. The provider call stays explicit in `src/infrai.ts`.

## Run the decision locally

```bash
npm install
npm test
```

The test passes a maintenance request with `inspectionDate: "2026-11-03"`. The expected result is the subject `Inspection reminder for 14 Cedar Lane` and HTML that includes that date.

## Send one message

```bash
export INFRAI_API_KEY=your-key
export DEMO_TENANT_EMAIL=tenant@example.com
npm run demo
```

The demo parses the request with zod, calls `chooseLifecycleMail`, then sends the typed `{to, subject, html}` body to `POST /v1/email/send`. The response is decoded as an envelope before use, and a rejected request is surfaced as an `InfraiError`. A 429 response waits on `Retry-After` when present and otherwise falls back to exponential backoff.

## The architecture decision

This repo puts three property-management facts into one input: a maintenance request, a tenant address, and an inspection reminder date. The branch is intentional. If an inspection date exists, it selects a reminder. If not, the same boundary returns a maintenance-received message. That keeps the business rule testable without requiring a live call.

The choice here is a small typed client plus domain functions. A provider SDK would hide the HTTP envelope and make the request shape harder to see. A template-only setup would push validation and lifecycle selection back to the caller. In this version, zod owns the request boundary, the domain function owns the decision, and the client owns auth, envelope handling, and retries.

The API also exposes `email.template.create` for publishing a server-side template when a team wants shared content. Keep template names scoped by the property product and include `template_vars` at the template call boundary for that workflow. This sample keeps the runnable path centered on the observable send result.

## Files and extension point

`src/lifecycle_templates.ts` is the business surface. Add tenant-document mail next to the two current branches and extend the zod input with the document fields. `src/send_lifecycle_mail.ts` is the executable edge. The client uses explicit `POST` requests, bearer auth from the environment, and the `message_id` returned by Infrai.

## License

MIT

## Production notes: Property Lifecycle Email Templates Template Property Typescr

The snippet above is meant to stay copy-paste simple. Before you ship, a few **required** steps: The details below apply to Property Lifecycle Email Templates Template Property Typescr.

**Account & key**

**Property Lifecycle Email Templates Template Property Typescr:** Get a key at the [Infrai console](https://infrai.cc) — one key and one bill across AI, email, storage, and the rest, all over plain REST. Billing and account docs: https://docs.infrai.cc.

**Property Lifecycle Email Templates Template Property Typescr: Email deliverability (required for real sending)**
- **Property Lifecycle Email Templates Template Property Typescr:** By default, mail uses a **shared** verified sender. Fine for tests. Not great for production: generic From, limited volume, shared reputation.
- **Property Lifecycle Email Templates Template Property Typescr:** For production, verify **your own** domain: `POST /v1/email/domain/verify` with `{"domain":"mail.yourco.com"}`, add the returned **SPF / DKIM / DMARC** DNS records, then send with `from: "you@mail.yourco.com"`.
- **Property Lifecycle Email Templates Template Property Typescr:** Use a dedicated subdomain and **warm it up** by ramping volume over a few days to protect deliverability.