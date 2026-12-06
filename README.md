# Abyssinia Dental Centre — website

A four-page, static marketing site for **Abyssinia Dental Centre**, Biashara Street, Moyale.

No build step, no frameworks, no external requests. Open `index.html` in a browser.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, key services, why-us, first-visit steps, location & hours |
| `services.html` | All ten treatments, price note, FAQ |
| `about.html` | Story, values, team roles, what to expect |
| `visit.html` | Map, clinic details, hours, WhatsApp booking form, FAQ |

## Files

```
abyssinia-dental/
├── index.html
├── services.html
├── about.html
├── visit.html
└── assets/
    ├── css/style.css     design tokens + all components (~1,100 lines)
    ├── js/main.js        nav, scroll reveals, today's hours, booking form
    └── img/logo.png      clinic logo (from the clinic's PharmaCare listing)
```

## Editing

- **Colours / type** — the `:root` block at the top of `style.css`. The palette is taken
  from the logo: navy `#03294b` and azure `#00a8f0`.
- **Phone numbers** — search for `tel:` in the four HTML files. Current links:
  `+254710165910` (Kenya), `+254791023590` (bookings / WhatsApp), `+251958977654` (Ethiopia).
- **WhatsApp number for bookings** — `WHATSAPP` constant in `assets/js/main.js`.
- **Hours** — the `HOURS` block appears in `index.html` and `visit.html`; update both.
  Each row has `data-day` (0 = Sunday) so the current day is highlighted automatically.
- **Services** — one `<article class="svc" id="…">` per treatment in `services.html`.
  Keep the `id` values, since home cards and the footer link to them.

## The booking form

It has no backend. On submit it validates name and phone, then opens WhatsApp with a
pre-filled message to `+254 791 023 590`. Nothing is sent until the visitor presses
send, and the clinic confirms the slot by phone.

A `?service=Braces` URL parameter pre-selects the matching reason on the form
(e.g. `visit.html?service=Braces#book`).

## Before publishing

This is a demo built from public listings (PharmaCare directory, the clinic's social
media posts and the logo from its booking listing). Please have the clinic confirm
hours, prices, phone numbers and the claim wording, and get their approval to use the
name and logo.
