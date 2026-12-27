# Silk & Saline — exact design site

The five public pages are rebuilt from the original 576×1024 design artboards, kept at that design width and scaled to fit smaller screens. Desktop shows the same 576px column centred on the page. The page backgrounds, satin images, header gradient, gold rule, type, spacing and content follow the exported screens.

## Pages

- `index.html` — Home
- `drips.html` — Drips Menu
- `experience.html` — The Experience
- `about.html` — About the RN
- `membership.html` — Membership
- `nurse-portal.html` — working booking/claim demo

The design pages use the original React/Design Canvas runtime in `_runtime/` and the original assets in `assets/`. Keep those folders when moving the site.

## Logos and favicon

- Header, wide (desktop): `assets/open-oil-shell.png`
- Header, compact (phones): `assets/small-drop-look.png`
- Favicon: `assets/yellow-pine-cake.png`
- Apple touch icon: `assets/sunbeam-dog-black.png`

All four files were added from the supplied logo set. The header swaps between the wide and compact lockup below 600px viewport width; both are the same lockup at different export sizes.

## Booking

Every booking control on the five design pages opens `nurse-portal.html#book`, the patient booking form. The portal stores demo visits in `localStorage` and includes nurse sign-in, claim/release, visit details, schedule and an admin dashboard. It is a frontend prototype, not a HIPAA-compliant system: do not enter real patient data.

To use a real booking app later, replace the portal link with the app URL.

## Placeholders to fill

- Crystal's photo, RN license number, supervising provider, credentials
- Phone, email, hours, service area, travel fee
- Enhancement prices
- Membership prices and tier details (the membership copy is sample copy)
- Privacy policy and terms links

## Run

Double-click `start.bat`, or from this folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

The earlier responsive build is kept in `../web-responsive` for comparison.