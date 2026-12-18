# The Toothy Moose — Valley Pediatric Dentistry (Tailwind v4)

Static multi-page site. Layout/style inspired by the MediCore Hospital Framer template; content + photos from vpdalaska.com.

## Structure
```
index.html        Home (big hero, team carousel, stats, about, services, steps, office gallery, 2-row stories marquee)
about.html        Dental home + team + why families choose us
services.html     Preventive, Restorative, Sedation, Frenectomies (detail sections)
patients.html     Parent tips + FAQ (tabs + accordion)
contact.html      Appointment form (date + day sync), hours, contact, map
src/
  input.css       Tailwind v4 foundation — colors live in @theme (--color-teal, --color-coral, --color-sun …)
  output.css      Compiled CSS (linked in every page)
  main.js         Animations + appointment logic
  img/logo.svg / logo-white.svg   Transparent logos
```

## Run
```
npm install
npm run dev     # watch → rebuilds src/output.css
npm run build   # minified
```

## Colors
The exact MediCore hex values could not be read (no browser access), so the palette follows the
template's described style: calming teal primary + warm coral and sunshine accents.
To match exactly, replace the hex values in the @theme block of src/input.css and run `npm run build`.

## Appointment form
- Date → day fills automatically; day chip/dropdown → next matching date fills.
- Friday–Sunday blocked (hours: Mon–Thu 8 AM – 5 PM, by appointment). Slots 8:00 AM – 4:30 PM.
- Submit shows a confirmation. Connect email/backend in `initAppointment()` in `src/main.js`.

## Images
Photos load from the clinic's current Webflow CDN. For production, download them into `src/img/`.
Testimonials are short paraphrases of the reviews on the old site — swap in the exact wording if preferred.
