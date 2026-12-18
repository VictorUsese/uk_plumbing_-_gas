# Hearth & Flow — website concepts

Two responsive frontend concepts for a UK heating and plumbing company, with a shared rule-based quote enquiry assistant and a lightweight PWA shell.

## Run locally

Requirements: Node.js 20 or later and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The project landing page is `/`; direct presentation routes are `/concept-a` and `/concept-b`.

## Production build

```sh
npm run build
npm run preview
```

## Included

- Concept A: navy, white and warm orange, with a direct service-led layout.
- Concept B: warm ivory, charcoal, green and copper, with an editorial home-comfort layout.
- Shared multi-step enquiry wizard. It uses conditional prompts, browser-session draft persistence, basic contact validation and a local rule-based summary. It does not send form data or call an AI service.
- Web app manifest, branded SVG icon, production-only service worker and offline page. The worker caches same-origin shell assets and static GET responses; customer inputs are never cached or submitted offline.

## Before production

- Replace every demo contact detail, service area, company name and illustration image if the client supplies brand assets.
- Confirm business claims and add verified Gas Safe details before publishing gas-service claims.
- Replace the labelled demonstration testimonials with authorised, genuine reviews.
- Add approved privacy and terms pages, consent language, data handling and secure server-side enquiry delivery. The current wizard is a non-submitting presentation prototype.
- If connecting an LLM, call it from a secure backend and keep credentials out of the browser. Have a qualified professional review all assessment copy and urgent-help handling.
- Validate final branding, postcode coverage, phone number and image licensing with the client.
- For broad PWA support, provide raster 192×192 and 512×512 icons, serve over HTTPS, then verify installation/offline behaviour on target devices. Current icon is an SVG; installability varies by browser.
- External Unsplash photography and Google Fonts need internet access and are not available offline. A first visit must be online to load the application bundle; only the app shell is precached after installation.
# uk_plumbing_-_gas
