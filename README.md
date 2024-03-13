# legal-landing

Conversion-focused landing page for a legal-services lead funnel. It's the
entry point for paid ads traffic: mobile-first, fast, with a lead form, QR-code
CTA for WhatsApp, and analytics/conversion tracking wired to the CRM webhook.

## Funnel
```
FB/IG ad -> landing page -> mobile form (or QR -> WhatsApp) -> CRM webhook
```

## Features
- Mobile-first responsive layout
- Above-the-fold lead form with inline validation
- QR-code CTA with channel routing (WhatsApp / WeCom) + tracking code
- Analytics events (view, form_start, form_submit, qr_shown, qr_click)
- Express backend capturing leads (`/api/lead`) and events (`/collect`)
- Cookie consent gating analytics

## Run
```bash
npm install
npm start          # serves the page + backend on :8080
```
Then open http://localhost:8080. Submit the form to capture a lead, or add
`?ch=wecom` to route the QR CTA to the WeCom channel.

Captured leads + event count: `GET /api/leads`.
