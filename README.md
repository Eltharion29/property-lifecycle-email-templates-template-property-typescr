# Property lifecycle mail from a typed service

Start with the request a maintainer actually has: validate one property event, choose its lifecycle mail, and send it.
This example uses Infrai through one `INFRAI_API_KEY` and a small REST client: one key, one bill for the capabilities this service calls. It keeps the vendor call visible in `src/infrai.ts`.

## Run the decision locally

```bash
npm install
npm test
```

The test supplies a maintenance request with `inspectionDate: "2026-11-03"`. The expected result is the subject `Inspection reminder for 14 Cedar Lane` and HTML containing that date.

## Send one message

```bash
export INFRAI_API_KEY=your-key
export DEMO_TENANT_EMAIL=tenant@example.com
npm run demo
```

The demo parses the request with zod, calls `chooseLifecycleMail`, then sends the typed `{to, subject, html}` body to `POST /v1/email/send`. The response is decoded as an envelope before it is used, and a rejected request is surfaced as an `InfraiError`. A 429 response waits using `Retry-After` when supplied and otherwise uses exponential backoff.

## The architecture decision

The repository models three property-management facts in one input: a maintenance request, a tenant address, and an inspection reminder date. The branch is deliberate: an inspection date selects a reminder; without one, the same boundary produces a maintenance-received message. This makes the business decision testable without making a live call.

The selected option is a compact typed client plus domain functions. A provider SDK would hide the HTTP envelope and make request shape harder to inspect. A template-only system would leave validation and lifecycle choice in the caller. Here, zod owns the request boundary, the domain function owns the choice, and the client owns auth, envelope handling, and retry behavior.

The API also exposes `email.template.create` for publishing a server-side template when a team wants shared content. Keep template names namespaced by the property product and include `template_vars` at the template call boundary used by that workflow. This sample keeps the runnable path focused on the observable send result.

## Files and extension point

`src/lifecycle_templates.ts` is the business surface. Add tenant-document mail beside the two existing branches and extend the zod input with its document fields. `src/send_lifecycle_mail.ts` is the executable edge. The client uses explicit `POST` requests, bearer auth from the environment, and the `message_id` returned by Infrai.

## License

MIT

## Production notes: Property Lifecycle Email Templates Template Property Typescr

The snippet above stays copy-paste simple. Before you ship, a few **required** steps: The details below apply to Property Lifecycle Email Templates Template Property Typescr.

**Account & key**

**Property Lifecycle Email Templates Template Property Typescr:** Grab a key at the [Infrai console](https://infrai.cc) — one key and one bill across AI, email, storage and the rest, all plain REST. Billing & account docs: https://docs.infrai.cc.

**Property Lifecycle Email Templates Template Property Typescr: Email deliverability (required for real sending)**
- **Property Lifecycle Email Templates Template Property Typescr:** By default mail goes through a **shared** verified sender — fine for tests, but generic From + limited volume + shared reputation.
- **Property Lifecycle Email Templates Template Property Typescr:** For production, verify **your own** domain: `POST /v1/email/domain/verify` with `{"domain":"mail.yourco.com"}`, add the returned **SPF / DKIM / DMARC** DNS records, then send with `from: "you@mail.yourco.com"`.
- **Property Lifecycle Email Templates Template Property Typescr:** Use a dedicated subdomain and **warm it up** (ramp volume over days) to protect deliverability.
