# Abyssinia Dental Centre — website

A four-page, static marketing site for **Abyssinia Dental Centre**, Biashara Street, Moyale.

No build step, no frameworks, no external requests. Open `docs/index.html` in a browser.

**Live:** https://amirrashid0706.github.io/abyssinia-dental-site/

## Pages

| File | Purpose |
| --- | --- |
| `docs/index.html` | Home — hero, key services, why-us, first-visit steps, location & hours |
| `docs/services.html` | All ten treatments, price note, FAQ |
| `docs/about.html` | Story, values, team roles, what to expect |
| `docs/visit.html` | Map, clinic details, hours, WhatsApp booking form, FAQ |

## Files

```
abyssinia-dental/
├── docs/                  ← the published site (GitHub Pages root)
│   ├── index.html
│   ├── services.html
│   ├── about.html
│   ├── visit.html
│   └── assets/
│       ├── css/style.css  design tokens + all components (~1,100 lines)
│       ├── js/main.js     nav, scroll reveals, today's hours, booking form
│       └── img/logo.png   clinic logo (from the clinic's PharmaCare listing)
├── LICENSE                MIT, for the code
└── README.md
```

## Deploying

GitHub Pages serves the `docs/` folder on the `main` branch:

**Settings → Pages → Source: Deploy from a branch → `main` / `/docs`**

Every push to `main` redeploys in about a minute. To preview locally, open
`docs/index.html` directly — no server needed.

## Editing

- **Colours / type** — the `:root` block at the top of `docs/assets/css/style.css`.
  The palette is taken from the logo: navy `#03294b` and azure `#00a8f0`.
- **Phone numbers** — search for `tel:` in the four HTML files. Current links:
  `+254710165910` (Kenya), `+254791023590` (bookings / WhatsApp), `+251958977654` (Ethiopia).
- **WhatsApp number for bookings** — `WHATSAPP` constant in `docs/assets/js/main.js`.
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

## Licence and content

The website code is MIT licensed — see `LICENSE`. The clinic's name, logo and
information are **not** covered by that licence. This is a concept built from public
listings (PharmaCare directory, the clinic's social media posts, and the logo from its
booking listing); please have the clinic confirm hours, prices, phone numbers and
wording, and approve the name and logo, before treating the site as official.
