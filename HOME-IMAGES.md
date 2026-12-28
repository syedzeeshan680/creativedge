# Home page images: files, sizes and prompts

Every image on the home page is a slot in `src/content/media.js`. To fill one, save the
image as **`public/media/home/<slot>.webp`** (also `.avif`, `.jpg`, `.jpeg` or `.png`). It
appears at once: `vite.config.js` picks up any raster file named after a slot (dev reloads
the page by itself). Until then the slot shows its generated SVG. Nothing else to edit.

- **Format:** WebP, quality 75–82. Keep full-bleed images under ~350 KB and cards under ~200 KB.
- **Size:** the pixels below (2× the largest display size). Keep the aspect ratio, because the frame crops with `object-fit: cover`.
- **No text in images:** no words, logos, watermarks or UI copy. Anything that looks like text should be abstract bars and shapes.

## Shared style (add to every prompt)

> Sleek, high-craft dark tech editorial image. Deep midnight-navy background (#03050D) with
> cool low-key lighting and a single electric-blue accent (#2B65F5, cyan glow #6DFFFF) as rim light, glow or
> object detail. Clean 3D product renders and UI mockups with abstract interface shapes,
> or realistic modern studio and enterprise scenes. Soft volumetric light, subtle film
> grain, shallow depth of field, premium and calm. No readable text, no logos, no
> watermarks, no brand marks.

**Negative prompt:** text, letters, words, numbers, logo, watermark, signature, garbled UI text, distorted hands, extra fingers, cluttered background, oversaturated neon, cartoon, low resolution.

---

## Full-bleed backdrops (16:9 → 2400 × 1350)

| Slot / file | Where on Home | Composition | Prompt |
|---|---|---|---|
| `heroBackground.webp` | *Not used on Home right now: the hero shows the animated tile staircase (`HeroTiles.jsx`).* Kept for a future photo hero. | Put the subject in the **upper-right quarter**. Keep the left half and the **bottom 60 %** dark and empty, because the wordmark and copy sit there. | Floating modular cubes in matte graphite and smoked glass forming an abstract product stack, one cube glowing electric blue from within, thin light trails between them, cinematic studio 3D render, dark haze |
| `case1.webp` | Case study 01: social network for pet owners with AR filters and real-time messaging | Keep the subject centered or right. The left 40 % and the bottom band are covered by the card caption. | Two smartphones on a dark slate surface, one showing a dog photo with a playful AR filter as glowing shapes, the other an abstract chat UI with message bubbles; electric blue accent light |
| `case2.webp` | Case study 02: airport website and app with real-time flight tracking | As above | Modern airport terminal at dusk behind floor-to-ceiling glass, a tablet and phone in the foreground showing an abstract flight-tracking map with a glowing blue route arc; reflections, calm editorial mood |
| `case3.webp` | Case study 03: event-discovery app connecting hosts, guests and local vendors | As above | Hand holding a phone at an evening rooftop event with warm string-light bokeh; the screen shows abstract event cards and a map pin; a subtle blue glow |
| `case4.webp` | Case study 04: PvP tower-defense game with collectible items | As above | Isometric stylised tower-defense battlefield diorama on a floating dark platform, glowing towers and crystal collectibles, one tower firing a electric blue beam, polished game-art 3D render |
| `case5.webp` | Case study 05: AI networking platform for wedding creatives (mentorship, referrals, jobs) | As above | Designer's desk at night with a laptop showing abstract profile cards and connection lines; a wedding mood board, a camera and soft florals nearby; electric blue desk lamp |
| `studioGames.webp` | Studios: "A Game Development Studio Built for Retention" (Unity / Unreal, live-ops) | Subject centered; a caption sits at the bottom. | Game studio at night: ultrawide monitor with an abstract 3D level editor and node graph, controller on the desk, dark room, electric blue monitor glow |
| `studioAI.webp` | Studios: "AI Systems Designed Around Your Business" (agents, LLMs, computer vision) | Subject centered | Abstract AI core: a dark glass sphere holding a glowing blue neural network of nodes and connections, faint data streams around it, 3D render |
| `studioApps.webp` | Studios: "Apps That Work Your Way, From Day One" (mobile and cross-platform, analytics) | Subject centered | Floating smartphone and tablet with clean abstract app UI cards and a small analytics chart, layered glass panels, soft blue rim light, 3D product render |

## Framed images

| Slot / file | Size (ratio) | Where on Home | Prompt |
|---|---|---|---|
| `aboutImage.webp` | 1008 × 1188 (336:396) | About: company card "Creativedge team at work" | Small product team around a whiteboard and laptop in a modern dark studio, warm practical lights, faces turned away or out of focus, candid and editorial. *A real team photo is better here when you have one.* |
| `contactAvatar.webp` | 660 × 792 (110:132) | Services: "Got a project that's more complicated than a case study?" card | Consultant at a desk on a video call, seen from behind the shoulder, warm rim light, dark office, laptop screen showing abstract shapes |
| `consultImage.webp` | 900 × 1194 (150:199) | Technologies: "Before your next launch, we should talk." | Two people reviewing a product roadmap on a tablet at a standing desk, hands and tablet in focus, faces cropped or out of focus, electric blue accent light |
| `navAvatar.webp` | 400 × 400 (1:1) | Small image on the "Get in Touch" header button | Macro of a single glowing blue cube on matte black, minimal, centered |
| `industry1.webp` | 1200 × 1200 (1:1) | Industries: Automotive, connected vehicles and fleet systems | Connected car dashboard at night, center display with an abstract fleet map and route lines, electric blue ambient light |
| `industry2.webp` | 1200 × 1200 | Industries: Finance, lending and banking platforms | Smartphone with an abstract fintech dashboard (balance bars and a chart) beside a metal card on dark stone, blue highlight |
| `industry3.webp` | 1200 × 1200 | Industries: Real Estate, property management and listings | White architectural scale model of a modern house on a dark table, a tablet with abstract listing cards beside it, warm light |
| `industry4.webp` | 1200 × 1200 | Industries: Hospitality, guest apps and booking | Boutique hotel lobby at dusk, out of focus; in the foreground a phone with an abstract booking UI and a key-card icon, electric blue lamps |
| `industry5.webp` | 1200 × 1200 | Industries: Education, LMS and personalised learning | Student at a desk with a laptop showing abstract course progress bars and modules, notebooks, a warm desk lamp, dark room |
| `industry6.webp` | 1200 × 1200 | Industries: Healthcare, patient-facing and clinical tools | Clinician's hands holding a tablet with an abstract patient dashboard and a heart-rate line in a modern dark clinic, soft blue accent |

## Testimonial avatars: real photos only

`avatar1` (Hamed Al Zadjal), `avatar2` (Kimberly A. Dalius) and `avatar3` (Lauren Welsh) are
real people. Use **their own photos, with their permission** (`avatar1.webp` … 420 × 510).
Do not generate faces for them. Until then the slots show initials. `avatar4` is a
generic client dot in the hero rating row, so it can stay as initials.

---

## Currently installed: Unsplash stock photos (placeholder until custom images)

The 19 non-avatar slots now hold free photos from Unsplash, saved as WebP in `public/media/home/`. They are under the [Unsplash License](https://unsplash.com/license): free for commercial use and no attribution required (credit is still courteous). Unsplash+ photos were not used. The avatar1–4 slots stay on initials because they belong to real clients.

To replace a photo, overwrite `public/media/home/<slot>.webp` (or drop in a `.jpg`/`.png` with the same name and delete the `.webp`). The prompts above remain the brief for custom AI or commissioned images.

| Slot | Photo | Photographer |
|---|---|---|
| heroBackground | [Amber curves on black](https://unsplash.com/photos/amber-and-dark-curves-on-black-Li56AhRlcI8) | Pawel Czerwinski |
| case1 | [Phone with bulldog grip](https://unsplash.com/photos/hand-holding-phone-with-french-bulldog-pop-socket-vnRBB6SyzKQ) | Evacuate21stCentury |
| case2 | [Airport terminal at night](https://unsplash.com/photos/airport-terminal-at-night-with-shuttle-bus-VZ5Kmckz9qI) | Aditya Menon |
| case3 | [Phone filming a concert](https://unsplash.com/photos/person-holding-smartphone-taking-video-of-a-concert-near-stage-with-lights-during-nighttime-JNuKyKXLh8U) | Noiseporn |
| case4 | [Monitor in a dark room](https://unsplash.com/photos/black-flat-screen-computer-monitor-turned-on-near-black-computer-keyboard-B10AxHKLvnQ) | Jack B |
| case5 | [Laptop in a wedding veil](https://unsplash.com/photos/a-laptop-wears-a-wedding-veil-6qa1RAe2K6s) | Kier in Sight Archives |
| studioGames | [Controller lit in the dark](https://unsplash.com/photos/a-video-game-controller-lit-up-in-the-dark-LfVBFnrM-bM) | Radek Skrzypczak |
| studioAI | [Circuit board, glowing orbs](https://unsplash.com/photos/circuit-board-glowing-orbs-and-white-rectangle-in-dark-space-R4rxIl4PQJk) | Brecht Corbeel |
| studioApps | [iPhone on black keyboard](https://unsplash.com/photos/black-iphone-5-on-black-computer-keyboard-eb1cgnNIazI) | Azamat E |
| aboutImage | [Team meeting at a laptop](https://unsplash.com/photos/Qx7A7SChpnI) | Cherrydeck |
| contactAvatar | [Dark computer desk](https://unsplash.com/photos/a-computer-desk-with-a-keyboard-and-mouse-S8p9PXFpoCs) | Aditya Sethia |
| consultImage | [Meeting with laptop](https://unsplash.com/photos/person-gesturing-during-meeting-with-laptop-5QgIuuBxKwM) | Headway |
| navAvatar | [Orange and black abstract](https://unsplash.com/photos/orange-and-black-abstract-painting-IjcxzSAuYlY) | Pawel Czerwinski |
| industry1 | [Instrument cluster](https://unsplash.com/photos/black-vehicle-instrument-cluster-panel-gWXyJ9k5ak8) | Anton Darius |
| industry2 | [Market data on phones](https://unsplash.com/photos/trader-analyzing-stock-market-data-on-smartphone-and-phone-494uYRfqWDc) | Jakub Żerdzicki |
| industry3 | [Architectural model](https://unsplash.com/photos/architectural-model-of-a-modern-building-with-landscaping-HvshRZwA6io) | Eliézer Fernandes |
| industry4 | [Hotel reception desk](https://unsplash.com/photos/reception-desk-in-hotel-lobby-8BYahZcwYgI) | Dylan Calluy |
| industry5 | [Man with headphones at MacBook](https://unsplash.com/photos/man-wearing-headphones-while-sitting-on-chair-in-front-of-macbook-4-EeTnaC1S4) | Wes Hicks |
| industry6 | [Doctor shows scans on tablet](https://unsplash.com/photos/doctor-shows-patient-brain-scans-on-tablet-X_tBkG0U9yM) | Vitaly Gariev |
