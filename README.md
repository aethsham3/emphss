# EMPHSS Bawli Saaj — Netlify-ready dynamic school website

English Medium Public Higher Secondary School (EMPHSS), Bawli Saaj,
Thanamandi, Rajouri, Jammu & Kashmir 185212.
Excellence in Education Since 2002. Motto: Education for Excellence.
Nursery to Class 12, JKBOSE. 600+ students, 25 teachers, 6 buses,
2 campuses, 2,000+ books library. Owner: Ahtasham Bhatti.
School Incharge: Khalid Latief. Phone +91 97979 68278.
Hours 8:00 am – 3:00 pm Mon–Sat, Sunday Closed. Admissions Open 2026–27.

## Files

- `index.html` — the whole website (public site + Admin Panel, `#admin`)
- `app.js` — all site content (default data) + public rendering + admin logic
- `styles.css` — ULTRA-MODERN premium design (v3, GPS-style cinematic):
  deep-navy gradients, gold accents, glassmorphism header/cards, soft 3D
  depth (tilt + parallax), scroll-reveal animations, animated stat counters,
  sticky glass header, gold scroll-progress bar, mobile-first responsive.
  Plus GPS.edu-style cinematic scroll storytelling: Ken Burns hero zoom,
  kinetic word-by-word hero typography, text mask reveals, staggered
  entrances, "Ours to Explore / Learn / Achieve" story chapters with sticky
  text + parallax photos, a scroll-driven photo collage (one photo opens
  into a 2×2 collage), background colour transitions (navy → cream → gold),
  gallery carousel with arrows + dots, and a CSS/SVG EMPHSS shield logo.
  System fonts only — no Google Fonts, no external libraries, no build
  step, so it works perfectly on Netlify.
- `assets/` — the school's 4 latest photos (copied in, not hotlinked):
  `banner.jpg`, `building-wide.jpg`, `building-wide2.jpg`, `building-closeup.jpg`
- `netlify.toml` — publish directory = this folder, no build command

## Content

All 15 sections from the owner's detail are in `app.js` (`DEFAULT_DATA`):
1. About Our School, 2. Our Vision, 3. Our Mission (7 points),
4. Academic Excellence, 5. Our Teaching Faculty,
6. School Leadership and Administration, 7. Campus and Learning
Environment, 8. Library and Reading Culture, 9. Transportation
Facilities, 10. Co-Curricular Activities and Student Development,
11. Discipline and Moral Values, 12. Partnership with Parents,
13. Our Strength in Numbers, 14. Our Commitment to the Future,
15. Why Choose EMPHSS (9 points), plus Our Message, stats, gallery
and the Admissions Open 2026–27 notice.

No fees, streams, email address, computer lab, science lab or CCTV
were invented — nothing beyond what the owner gave.

## Design (v3 — GPS-style cinematic scroll storytelling)

- Deep-navy gradient hero with a **clean building photo**
  (`assets/building-wide2.jpg`) — never the poster `banner.jpg` as the
  hero background, so no printed text ever overlaps the title.
  The hero photo now slowly zooms (Ken Burns), the headline reveals
  word by word on load, and an animated "Scroll to explore" cue drops
  down the page.
- Scroll-story chapters "Ours to Explore / Ours to Learn / Ours to
  Achieve" (school wording, not GPS's "Hers to") with sticky text,
  parallax photos and masked heading reveals; the page background
  colour transitions navy → cream → gold as chapters pass.
- Scroll-driven photo collage: one campus photo gradually opens into
  a 2×2 collage of all four school photos as you scroll, with a gold
  progress bar. The 15 content sections alternate cream / navy / gold
  themes as you scroll.
- Gallery is now a swipeable carousel (arrows + dots) as well as the
  admin-editable grid; stats counters start only when the stats band
  scrolls into view (600+, 25, 6, 100%).
- EMPHSS shield-monogram logo (pure inline SVG, navy + gold, "EST. 2002")
  in the header and admin panel — no external image.
- Glassmorphism sticky header, gold hamburger menu (☰) on mobile,
  floating glass stat cards that overlap the hero, animated stat
  counters, 3D tilt on stat/gallery cards, mouse parallax on the hero,
  scroll-reveal animations (IntersectionObserver), gold scroll-progress
  bar, hover-lift buttons and cards.
- Mobile-first: stats in 2 columns, gallery 1 column, no overlapping
  text, no horizontal overflow. `prefers-reduced-motion` is respected
  (animations turn off, collage shows fully open, chapters unstick).

## How to deploy to Netlify (drag-and-drop)

1. Sign in to Netlify as **bhattiaethsham@gmail.com** (the account that
   owns `emphss.netlify.app`).
2. Open the **emphss** site → **Deploys** → drag this whole folder
   (`netlify-emphss`) onto the deploy area — or use
   **Deploys → Deploy manually**.
3. Wait for the deploy to finish, then open https://emphss.netlify.app
   and check the site.
4. To make a later update: edit the files, then drag-drop the folder
   again (or connect the folder to Git for automatic deploys).

Note: the existing site at emphss.netlify.app currently shows an old
site — deploying this folder replaces it with the new website.

## Admin Panel — how it works

- Open the site and click **Admin Panel** (top menu), or go to
  `https://emphss.netlify.app/#admin`.
- Admin email: **aethsham3@gmail.com**
- **First use:** the panel asks you to set your own password.
  No password is written anywhere in the code — only a salted
  SHA-256 hash is stored in the browser (localStorage).
  Set the password you want there, and change it later from
  Backup & Account → Change admin password.
- Inside the panel (7 tabs):
  - **Page Content** — edit any section's title/text/points/image,
    hide/show or delete a section, and **Add a new section**.
  - **Gallery** — upload a photo with a title, retitle, delete.
  - **Notices** — add/edit/delete notices; they appear live at once.
  - **Enquiries** — admission enquiries, with status and call links.
  - **Stats** — edit the 600+ / 25 / 6 / 2,000+ figures.
  - **Contact & Settings** — phone, address, hours, school name, etc.
  - **Backup & Account** — Export all site data as JSON, Import a
    backup, reset to the original content, change password.
- Every change appears on the public website immediately.

## Admission form

- Form name: `admission-enquiry`, with `data-netlify="true"`.
- On Netlify, submissions go to the Netlify dashboard
  (Site → Forms → admission-enquiry) **and** a copy is saved in
  Admin Panel → Enquiries.
- Fields: student name, parent name, phone, class applying for
  (Nursery to Class 12), message.

## Important limitations (read this)

- **Edits live in the admin's browser localStorage.** This package has
  no server database (Netlify static hosting has none by default).
  That means: edits made in one browser/computer do **not** appear in
  another browser, and clearing that browser's site data loses edits.
  **Always use Export JSON** (Admin → Backup & Account) after making
  changes, and keep that backup file safe. Import it to restore.
- **Gallery uploads are data URLs in localStorage**, so keep uploaded
  photos small (under ~1 MB each) — the 4 built-in photos are files
  in `assets/` and are not affected.
- **Netlify Forms enquiries go to the Netlify dashboard** — the copy
  in Admin → Enquiries is only the local copy saved in that browser.
  Check the Netlify dashboard for the authoritative list.
- For a true shared database (edits visible to everyone, from any
  device), a backend/database (e.g. Supabase + Netlify Functions)
  would be needed — that is a separate step, not included here.
