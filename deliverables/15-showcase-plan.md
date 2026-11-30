# Showcase plan: how to show the redesigned library

Version 29 Nov 2026. Library-only scope. Draws on [12-library-service-ecosystem-and-blueprint.md](12-library-service-ecosystem-and-blueprint.md) (journeys in 4, fragments in 6, blueprint in 7, improvements in 10) and [13-brief-breakdown.md](13-brief-breakdown.md).

The question: the team wants "a 3D website of the redesigned process from different stakeholders' points of view". Is that the best way to show the concept, and if so, how do two people build it in one to two weeks without it eating the poster and the documentation, which are what the course grades?

---

## 1. The short answer

**Build it, but as a guided 3D blueprint, not a 3D world.** One small isometric low-poly library, a fixed set of camera stops (one per journey stage), a persona switcher that changes the overlays, and a blueprint strip under the scene that highlights the column for the current stop. No free roaming, no walking avatars, no physics.

**Make the 3D scene the single source for every visual.** The same model gives you rendered isometric stills for the poster (panels 4 and 5), the mobile fallback, and the storyboard frames. The same data file gives you the site's overlays and the poster's blueprint table. Nothing gets drawn twice, and nothing drifts.

**Support it with two cheap formats that a 3D site can't do on its own:**

1. A **desktop walkthrough** (cardboard or Lego model of the same floor plan, figurines per persona), filmed as a 90-second video. It's a recognised service design prototyping method, it shows handoffs between people far better than a screen does, and it's the thing you test the redesign with before you lock the site's content.
2. **Three clickable Figma screens** for the digital touchpoints (QR or ID entry with saved laptop, self-issue kiosk, request and fault tracker), embedded at the matching camera stops.

**Escape hatch:** if the 3D scene isn't showing the entrance and one persona correctly by the end of day 4, switch to the 2.5D version in section 9. It uses the same content file and the same layout, with pre-rendered isometric images instead of a live scene. You lose orbiting; you keep everything the course grades.

---

## 2. What the showcase has to prove

The graders look at the poster and documentation. A showcase only earns its time if it makes those stronger. So the site has to show the same things the poster panels do:

| Poster panel | What the showcase must show |
|---|---|
| 1 Problem and scope | The library, its zones, and that the scope is library services only |
| 2 Concentric ecosystem with friction | Who acts at each place, including the people students never see (circulation, security, housekeeping, IT and CFS as boundary units) |
| 3 Field insights | The survey counts and photos behind each change, attached to the place they happened |
| 4 As-is journey with anxiety dips and top 3 fail points | A before view where the dips happen at physical spots (door, reading room, hours) |
| 5 To-be blueprint, 5 layers, 3 lines, colour-coded interventions, phygital handoffs | A synced blueprint where each stop lights up its column, with handoff markers |

The test for every 3D object: **does it map to a cell in the blueprint?** If a bookshelf, a plant or a lighting effect doesn't, it's decoration. Cut it or keep it grey.

---

## 3. Formats compared

Scores are 1 (poor) to 5 (strong). "Effort" is reversed: 5 means easy for two students in one to two weeks.

| Format | Front and backstage, handoffs | Stakeholder POV | Fit with poster and blueprint | Effort (5 = easy) | Tools and skills | Gimmick risk | Verdict |
|---|---|---|---|---|---|---|---|
| **Guided 3D blueprint site** (R3F, fixed camera stops, persona overlays, synced blueprint) | 5: can cut away walls to reveal the back office and sorter | 5: same scene, different overlays per persona | 5 if the blueprint panel reads the same data as the poster | 2 | React, three.js basics, Blender basics | Medium; low if every object maps to a cell | **Primary** |
| Free-roam 3D world (walk around, Bruno Simon style) | 3: you can see everything but nothing points to the handoff | 2: the viewer is one avatar | 2 | 1 | Game-dev skills | High | Skip |
| Spline scene embedded in a page | 4 | 3: states and events work, but persona logic gets fiddly | 3 | 3 | Spline editor, no code for basics | Medium; free plan adds the Spline logo | Fallback for the 3D layer if nobody codes three.js |
| Sketchfab or `<model-viewer>` embed with hotspots | 3: hotspots only, no camera story | 2 | 2 | 4 | Upload a GLB, add hotspots | Low | Use only for a single object (the return sorter) if at all |
| **2.5D isometric scrollytelling** (rendered images, Scrollama, HTML overlays) | 4: cutaway images show backstage | 4: persona tabs swap the text and highlights | 5 | 4 | HTML, CSS, a little JS | Low | **Plan B**, and the mobile version of plan A |
| Interactive blueprint with layer toggles (HTML grid) | 5: this is the blueprint | 3: filter by persona lane | 5 | 4 | HTML, CSS | Very low | **Inside the site**, as the synced panel |
| Day-in-the-life storyboard or comic | 3: frontstage strong, backstage needs a second row | 5 for one persona each | 4: sits on the poster | 4 | Sketching, or renders from the 3D scene | Low | **Support**: 2 personas, 6 frames each, from scene renders |
| Video prototype or service walkthrough film | 4 if you cut to backstage | 4 | 3 | 3 | Phone camera, simple edit | Medium if polish wins over content | Use the desktop walkthrough film instead of a separate shoot |
| Figma clickable prototype of the screens | 2: frontstage digital only | 3 | 3 | 4 | Figma | Low | **Support**: 3 screens, embedded at stops |
| **Desktop walkthrough** (cardboard or Lego model) | 5: figures for staff and backstage roles move in the same space | 5 | 4: same floor plan as the poster | 4 | Cardboard, glue, figurines | Very low | **Support**: test first, then film and display |
| Service theatre or bodystorming | 5 live, 0 once it's over | 5 | 2: leaves no artefact unless filmed | 3 | Willing actors, a space | Low | Use as a testing method for entry and spot-hold, not for the showcase |
| Static isometric illustration | 4 with a cutaway | 2 | 5 | 4 if rendered from the scene, 2 if drawn by hand | Blender render, or Illustrator | Low | Comes free from the 3D scene |
| Physical scale model (finished, painted) | 3 | 2 | 2 | 2 | Model-making | Medium | Skip; the desktop walkthrough model does the job |
| VR walkthrough | 3 | 3 | 1: one viewer at a time, can't be printed | 1 | WebXR, headset | High | Skip |

**What the comparison says.** No single format does everything. The 3D site is best at "same place, different person", the desktop walkthrough is best at "who hands what to whom", and the poster needs flat, printable images. The plan below picks the 3D site as the frame and feeds the other two into it.

**A gap worth knowing about.** We didn't find a published example that combines a 3D space, persona switching and a synced service blueprint. The pieces exist separately (scroll-driven 3D rooms, interactive blueprints, persona-based video prototypes, library journey mapping). That makes the idea fresh, and it also means there's no template to copy, which is why the build plan below is strict about scope.

---

## 4. Scope check before building

A few planned touches pull against what document 12 itself says. A grader who reads both will notice. Settle these in the content, not in the 3D:

| Planned touch | What doc 12 says | How to show it so the two agree |
|---|---|---|
| QR or ID quick entry, "DigiYatra-like" | IP-18: drop one record, move to ID card tap with the laptop on the same record; no individual tracking (10.5) | Show **ID card tap or QR from the student app**, not face recognition. Call it "one-tap entry". The register stays as the offline fallback. Drop the DigiYatra label from anything public, since it implies faces |
| Saved laptop registration | Same record as entry (IP-18) | A "Taking a laptop in? Yes" toggle on the tap screen, remembered per device serial |
| Self-issue kiosks | 10.5: "No kiosk to fix a queue that doesn't exist"; judged on service hours after 8 PM (RP-19) | Label the kiosk "**issue and return after 8 PM**". At the stop, the overlay says why: the counter shuts at 8 PM, the building doesn't |
| Automated return and sort conveyor | 8.4: automated storage "not realistic now" | Put it in the **long-term (new building)** layer only, with a 24-hour book drop as the now version (IP-16). The before/after toggle can have a third state, "new building", if you want it |
| Temporary spot-hold | 10.5: no seat-booking app; IP-04 back-by rule with rounds and a held-items shelf | Show the **Back-by card** and the staff round, not an app booking. A QR "I'm stepping out" on the card is fine if it records seat and time only, never who |
| Stack wayfinding (shelf lights, map from catalogue) | IP-17: printed map and call-number explainer first (RP-48) | Show the printed map now, catalogue "show on map" and shelf-end light as the later step |
| Audiobook and braille corner | IP-24 accessibility basics; section 9 links IIITH's own Drishti and Akhar work | Accessible corner on the ground floor, marked accessible seats, fetch service at the counter |
| Charging and write-on desks | Writable film on a few carrels this semester; built-in in the new building (doc 10) | Show film on 4 carrels and a power strip, not a whole new room |
| Backstage tracking of requests and faults | IP-07 paper and ILL ticket, IP-08 requester emails, IP-12 report-a-problem log | The back office stop shows one shared log screen with three queues: requests, ILL, faults |

Colour-code the timeframe consistently across site and poster: **quick win** (this semester), **medium** (this year), **long term** (new building). This is the same split as doc 12 section 10, so the poster legend and the site legend match.

---

## 5. The 3D site in detail

Working title: **"One library, nine views"**.

### 5.1 Scene

One isometric, low-poly, cutaway building on a single plinth, walls cut at about waist height so the viewer sees in. Two floors shown side by side or as a lifted upper floor (simpler than stacking). Keep the palette flat: warm grey building, white furniture, colour only on things that change.

| Zone | What's in it | Blueprint stage it serves | Layers it shows |
|---|---|---|---|
| A. Outside and entrance gate | Glass doors, one-tap gate, bag counter, register on a side table (fallback), official hours board | 1 Check hours, 2 Enter | Physical evidence, customer, frontstage (guard) |
| B. Counter and kiosk | Circulation counter, one self-issue kiosk, 24-hour book drop, holds shelf | 5 Borrow and return | All five |
| C. Stacks | Four rack rows with range labels, floor map at the end, one shelf-end light | 4 Find a book | Physical evidence, customer, backstage (reshelving) |
| D. Reading room | 54 carrels shown as about 12 to keep it light, seat tally board at the door, Back-by cards, 4 write-on carrels, charging strip | 3 Find a seat, 4 Study and step away | All five |
| E. Accessible corner | Marked accessible seats, audiobook station, braille shelf, step-free route line from the entrance | 2 to 5 for the visually impaired user | Customer, frontstage (fetch service), support (CVIT tools) |
| F. Return sorter | Book drop chute, small sorter with three bins (as long-term state); trolley in the now state | 5 Return, backstage | Backstage, support |
| G. Back office | Desk, one screen with the shared log (requests, ILL, faults), held-items shelf, lost-property box | 6 Request, 8 Leave and after | Backstage, support |
| H. Outside the walls (ring on the plinth edge) | Small labelled blocks: IT, CFS, security agency, LIBSYS vendor, other libraries | Support processes | Support only |

Zone H doubles as the outer rings of the poster's concentric ecosystem: the plinth edge is the boundary.

### 5.2 Camera stops

Eight stops plus an overview, in journey order. Each stop is a camera position and target, not a free orbit. Allow a small orbit (about 20 degrees) at each stop so it feels 3D, then snap back.

| # | Stop | Camera on | Phase | Before/after shows |
|---|---|---|---|---|
| 0 | Overview | Whole plinth, ecosystem ring visible | n/a | Fail point pins (before) or intervention pins (after) |
| 1 | Plan the visit | Hours board plus a phone overlay | Before | Hours only online vs official hours board at the door and online (9 AM-midnight, counter 10 AM-8 PM, reading room 24x7) |
| 2 | Enter | Gate and bag counter | During | Register, fingerprint, token, second register vs one tap with laptop saved |
| 3 | Find a seat | Reading room door and tally board | During | Held seats with bags vs tally board and "if full, try" board |
| 4 | Study and step away | Carrels, charging, write-on film | During | Bag holding a seat vs Back-by card and staff round |
| 5 | Find a book | Stacks and floor map | During | Asking for "the code" vs floor map and shelf light |
| 6 | Borrow and return | Counter, kiosk, book drop | During | Counter only until 8 PM vs kiosk and drop after hours |
| 7 | Request and track | Back office screen (camera cuts through the wall) | During | One inbox vs shared log with status emails |
| 8 | Leave and after | Exit, held-items shelf | After | Next-day claim vs shelf with log, then security |
| B | Backstage sweep | Lowers the camera, fades out the frontstage furniture, shows the sorter, office and ring | All | The invisible work at once |

The "Backstage sweep" is the moment that makes the 3D worth it: the frontstage furniture fades to 15% opacity and the back office, sorter, logs and support ring light up, with dashed handoff lines drawn across the line of visibility.

### 5.3 Persona switcher

Nine chips across the top. Picking one does four things:

1. **Filters the stops.** Only the stops this person touches stay active. Faculty skips 2 to 4; housekeeping touches 3, 4 and 8 from the other side.
2. **Swaps the overlay card** at each stop: **Sees** (physical evidence and screens), **Does** (actions), **Feels** (one line and an emotion score, before and after), **Behind this** (the backstage and support cells for this person at this stop).
3. **Drops a token** at the person's spot in the scene: a flat round pin with a role icon, like a board game piece. No rigged characters.
4. **Highlights their lane** in the blueprint strip. Provider personas (circulation, security, librarian, housekeeping) highlight the frontstage or backstage row, not the customer row. That's how the site shows the redesign from the staff side.

Starter content per persona (fill the rest from doc 12 sections 4.1 to 4.6):

| Persona | Stops | Key moment in the redesign | Backstage they reveal |
|---|---|---|---|
| UG student | 1 to 6, 8 | Exam week: finds a seat from the tally, steps out with a Back-by card, gets their charger from the held-items shelf | Staff round, held-items log |
| PG student | 1, 2, 5, 6, 7 | Book not held: requests it, gets "ordered, waiting for LAC on (date)" | Acquisition queue, LAC date |
| Research scholar | 1, 7 | Paper behind a paywall: one form, a ticket number, status emails | ILL log, other institutions (support) |
| Faculty | 7 | Course reading list matched before week 1 | Acquisition and reading-list check |
| Visually impaired user | 1, 2, 4, 5, 6 | Step-free route to the accessible corner, audiobook request, fetch service | Fetch request to circulation, CVIT tools (support) |
| Circulation staff | 2, 5, 6, 7, 8 | One record per loan instead of LIBSYS plus a paper card; kiosk takes the after-8 PM returns | LIBSYS, book drop clearing next morning |
| Security guard | 2, 8 | Fewer checks at the gate; receives unclaimed items with a log, not a pile | Entry record, held-items handover |
| Librarian | 1, 7, overview | One hours record with an owner; demand visible from the tally; one log for requests and faults | All queues, LAC |
| Housekeeping and maintenance | 3, 4, B | Fault reported by QR at the carrel reaches CFS and comes back as "fixed" on the board | CFS queue, library fault log |

### 5.4 Blueprint panel synced to the scene

A horizontal strip under the scene (desktop) or a bottom sheet (mobile), built as an HTML grid, not part of the 3D.

- Columns are the eight stages. The current stop's column is highlighted; clicking a column moves the camera.
- Rows are the five layers: physical evidence, customer actions, frontstage, backstage, support. The three lines (interaction, visibility, internal interaction) are drawn as labelled rules between rows, the same as the poster.
- Each changed cell carries the timeframe colour (quick win, medium, long term) and a phygital marker: **P** physical, **H** human, **D** digital, with handoffs read left to right ("D > P").
- Layer toggles let the viewer hide rows. Hiding everything above the line of visibility is the same move as the Backstage sweep in the scene; wire them to the same state so they stay in step.
- Hovering a handoff marker draws the matching dashed line in the scene between the two objects.

This panel is the poster's panel 5, live. Build it from the same data file and export it as SVG for print (section 8).

### 5.5 Before/after toggle

One switch, top right: **As-is / Redesigned**. Optionally a third state, **New building**, for the conveyor sorter, lockers and built-in desks.

- In the scene, every changed object exists twice, tagged `asis` or `tobe`. The toggle flips visibility with a short fade. As-is pieces: paper register, fingerprint reader with an "out of order" note, "Do not reserve seats" notice with bags on empty desks,  paper card file.
- In the overlay, Feels shows the as-is emotion with the dip marked, or the redesigned emotion with the change named.
- In the blueprint panel, as-is shows fail points (❌), wait points (⏳) and moments of truth (🎯) from doc 12 section 7.3; redesigned shows the starred changed cells from section 10.4.
- The overview stop in as-is mode draws the emotional curve across the stages with the three biggest dips pinned to the places they happen. That's poster panel 4 in the scene.

### 5.6 Mobile fallback

Don't try to run the live scene well on every phone. Instead:

- On screens under 768 px, when WebGL isn't available, or when the viewer turns on "reduced motion", load the **2.5D version**: one pre-rendered image per stop (as-is and redesigned), with the same overlay cards and the blueprint as a swipeable bottom sheet.
- The images come from the same scene (section 8), so the two versions look identical.
- Give a "View 3D" button on mobile for those who want to try it anyway.

### 5.7 Accessibility of the site itself

You're showing a redesign that includes a visually impaired user. The site has to work for one.

- Every stop has a text version (the overlay card is real HTML, not baked into the canvas).
- Stops and personas are buttons, reachable by keyboard, with visible focus.
- `prefers-reduced-motion` swaps camera flights for cuts.
- The scene canvas gets an `aria-label` that changes with the stop ("Entrance gate, redesigned: one tap with laptop saved").
- Colour isn't the only signal: timeframe colours also carry a letter (Q, M, L) and phygital markers are letters.

---

## 6. Tech stack

Keep it small. Pin exact versions in `package.json` and don't upgrade mid-project.

| Need | Pick | Why |
|---|---|---|
| Build tool | **Vite** with the React template | Fast, static output, deploys anywhere |
| UI | **React 18.3** | Pairs with React Three Fiber v8. If you prefer React 19, use R3F v9; don't mix |
| 3D | **three.js** via **@react-three/fiber** (v8) | Declarative scene, components per zone |
| Helpers | **@react-three/drei** (v9 for R3F v8) | `useGLTF`, `OrthographicCamera`, `CameraControls`, `Html` for in-scene labels, `Bounds`, `ContactShadows` |
| Camera moves | drei `CameraControls` (wraps yomotsu's camera-controls) | `setLookAt(..., true)` gives smooth flights between stops with one call |
| State | **zustand** | One store: `stop`, `persona`, `mode` (asis, tobe, future), `layers`. Scene, overlay and blueprint all read it |
| Scroll mode (optional) | **Scrollama** or GSAP **ScrollTrigger** (GSAP is free, plugins included, since 2025) | Only if you want a scroll-through tour as well as clicking. Skip in week one |
| Model prep | **Blender 4.x** (free) | Lay out the plan with kit pieces, export one GLB |
| Model compression | `npx gltfjsx model.glb --transform` | Compresses textures and meshes and writes a React component with named nodes, so `asis` and `tobe` pieces are easy to toggle |
| Prototype screens | **Figma** (free education plan) | Three screens, embedded with Figma's embed link or exported as images |
| Icons | One open icon set (Lucide or Phosphor) | Role icons on tokens and chips |
| Content | One `content/library.json` (or YAML) | Stops, personas, overlay text, blueprint cells, handoffs, timeframe. The single source for site and poster |

Plan B swaps R3F, drei and camera-controls for plain HTML, CSS, Scrollama and pre-rendered PNGs.

### 6.1 Free asset sources

| Source | Licence | Use for |
|---|---|---|
| **Kenney Furniture Kit** (kenney.nl) | CC0 | Bookcases, desks, chairs, computers, lamps. Low poly, consistent style. Start here |
| Other Kenney packs (kenney.nl/assets) | CC0 | Building pieces, signs, simple characters if you want them |
| **KayKit Furniture Bits** | CC0 | Extra furniture in a matching chunky style |
| **Quaternius** packs | CC0 | Extra props and simple characters |
| **Poly Pizza** (poly.pizza) | Mixed CC0 and CC-BY; check each model | Odd items: book trolley, phone, conveyor-ish parts. Credit CC-BY models on an About page |
| **Sketchfab**, filtered to downloadable and CC0 | CC0 only if filtered | Last resort for a specific object |

Build the kiosk, one-tap gate, sorter, tally board and Back-by card holder yourself from boxes and cylinders in Blender. It's faster than hunting, and they're your interventions, so they should look like yours.

Style rule: one kit for most of the scene so it looks like one place. Mixing three packs is the fastest way to look amateur.

### 6.2 Code shape

```
src/
  content/library.json      stops, personas, overlays, blueprint cells, handoffs
  store.js                  zustand: stop, persona, mode, layers
  scene/Library.jsx         generated by gltfjsx, nodes tagged asis/tobe/future
  scene/CameraRig.jsx       reads stop, calls setLookAt
  scene/Tokens.jsx          persona pins
  scene/Handoffs.jsx        dashed lines between nodes
  ui/PersonaBar.jsx
  ui/StopCard.jsx           Sees, Does, Feels, Behind this
  ui/Blueprint.jsx          5 rows, 3 lines, 8 columns, toggles
  ui/ModeToggle.jsx
  fallback/Flat.jsx         2.5D version, same components, images instead of canvas
public/
  library.glb
  renders/stop-1-asis.webp ...
```

Each stop in `library.json` holds a camera position and target, the node names it highlights, and per-persona overlay text. Get camera numbers by flying there with the orbit control in dev and logging the camera with a key press.

### 6.3 Hosting

- **GitHub Pages**: set `base: '/repo-name/'` in `vite.config.js`, build, and publish `dist` with the official Pages GitHub Action. Free, and the URL lives with your repo.
- **Vercel**: import the repo, framework "Vite", done. Gives preview links for each push, which helps when two people are editing content.

Either is fine. Pick Vercel if you want previews; pick Pages if the course wants everything in one GitHub repo. Keep the GLB under about 5 MB so it loads on campus Wi-Fi in a few seconds. Put a QR code to the URL on the poster.

---

## 7. Supporting formats

### 7.1 Desktop walkthrough (do this first, on day 2 or 3)

Following the This Is Service Design Doing method: a table-sized stage of the library floor plan in cardboard (or Lego), one figurine per persona plus staff roles, sticky notes for each step.

- Play the redesigned journey through to the end for three personas: UG student in exam week, visually impaired user, circulation staff after 8 PM. Don't teleport figures; check how people and books get from place to place.
- One person plays observer and logs what broke. Fix the content file before you build stops for it.
- Photograph each step from above at the same angle as the site's camera stops. These photos are the "we tested it" evidence for the documentation.
- Film the final run as a 90-second top-down video with a voice-over. Embed it on the site's About page and play it on loop on demo day.

This is also the cheapest place to catch scope problems from section 4: if acting out the spot-hold needs an app, the design has drifted from IP-04.

### 7.2 Figma screens

Three screens, low fidelity, embedded at their stops:

1. **One-tap entry** (stop 2): tap card, "Taking a laptop in? Yes / No", remembered laptop, fallback "Use the register".
2. **After-hours kiosk** (stop 6): issue, return, email receipt.
3. **My requests** (stop 7): paper or book request with status steps (received, checking our subscriptions, asking another library, ready) and a fault report with "fixed" status.

### 7.3 Storyboards

Two personas, six frames each, made from scene renders with a persona token composited in and a caption. UG student in exam week, and the visually impaired user. These go on the poster if panel space allows, and in the documentation regardless.

### 7.4 What we're not doing

VR, free-roam 3D, a finished painted scale model, and a separate filmed service walkthrough. Each costs days and adds little that the plan above doesn't already show.

---

## 8. How the same assets feed the poster

| Poster panel | Comes from |
|---|---|
| 1 Problem and scope | Overview render with the scope boundary (plinth edge) labelled |
| 2 Concentric ecosystem | The persona tokens and the support ring (zone H) as icons; same role icons as the site |
| 3 Field insights | Survey counts from `library.json`, each pinned to a small render of the zone it happened in |
| 4 As-is journey | As-is overview render plus the emotional curve, with the top 3 fail points pinned |
| 5 To-be blueprint | `Blueprint.jsx` exported to SVG from the browser (or a small script that writes SVG from `library.json`), plus thin stop renders above each column |

How to get print images:

- **From Blender**: orthographic camera at the same angle as the site, render at 3000 to 4000 px wide, transparent background. Best quality.
- **From the browser**: create the canvas with `preserveDrawingBuffer: true`, set a large size, and save with `toDataURL`. Quick, good enough for small panels.

Use one isometric angle everywhere (site, poster, storyboards, walkthrough photos). It's the single thing that makes the set look designed rather than assembled.

---

## 9. Plan B: the 2.5D isometric version

Same content file, same layout, no live 3D.

- Render the scene once per stop and mode (about 9 stops times 2 modes, plus the Backstage sweep) from Blender. If nobody wants Blender at all, draw the isometric plan in Figma on an isometric grid with Kenney's 2D isometric sprites, which ship with the Furniture Kit.
- Page layout: a sticky image on the left, overlay cards scrolling on the right (the sticky-graphic scrollytelling pattern), with Scrollama firing a step change that swaps the image and highlights the blueprint column.
- Persona chips swap the card text and show a token as an absolutely positioned pin over the image.
- Handoffs are an SVG layer over the image.
- Blueprint panel and before/after toggle are identical to plan A.

Effort is about half of plan A. It's also what mobile visitors see under plan A, so no work is wasted if you start with A and fall back.

---

## 10. Timeline

Ten working days for two people. Person **A** builds (scene, code). Person **B** owns content, the walkthrough, Figma and the poster. The poster and documentation stay first: on any day the poster is behind, B doesn't touch the site.

| Day | A (build) | B (content and poster) | End-of-day check |
|---|---|---|---|
| 1 | Vite and R3F skeleton, deploy an empty page to Vercel or Pages | Write `library.json`: 8 stages, blueprint cells from doc 12 7.2 and 10.4, timeframe tags | Live URL exists; JSON has every blueprint cell |
| 2 | Block out the floor plan in Blender with Kenney pieces, all zones, export GLB | Build the cardboard model, persona figurines | Scene loads in the browser |
| 3 | Camera rig and stops 0 to 8, click to fly | Run the desktop walkthrough for 3 personas, photograph, fix the JSON | Can fly all stops; walkthrough notes in the doc |
| 4 | Overlay card, persona bar, zustand store; one persona end to end (UG student) | Overlay text for all nine personas | **Checkpoint**: entrance and UG student work. If not, switch to plan B tomorrow |
| 5 | Build interventions (gate, kiosk, tally board, Back-by card, sorter), tag `asis` and `tobe`, mode toggle | Figma screens 1 to 3 | Before/after works at stops 2, 3, 4 |
| 6 | Blueprint panel, synced column, layer toggles | Poster layout, panels 1 to 3 | Clicking a column moves the camera and back |
| 7 | Backstage sweep, handoff lines, persona tokens | Render poster images from Blender; storyboards | Sweep and handoffs work |
| 8 | 2.5D fallback from the renders, mobile layout, reduced motion | Poster panels 4 and 5, blueprint SVG export | Phone shows the fallback; poster draft complete |
| 9 | Accessibility pass, GLB compression, load time, Figma embeds | Film the walkthrough video, About page text, credits | Lighthouse loads under 5 s on a throttled phone |
| 10 | Bug fixes only, freeze | Poster print check, QR to the site, demo script | Both freeze; rehearse the 3-minute demo |

With two weeks, add: the scroll-through tour mode, the "New building" third state, and a usability check with three students who weren't in the survey (can they say what changed at the entrance, and who now owns held seats?).

### 10.1 Demo-day setup

A laptop running the site on the redesigned overview, the cardboard model on the table beside it with figurines at the start, the poster behind. The 3-minute script: overview in as-is mode with the curve (30 s), switch to UG student and fly stops 2, 3, 4 (60 s), switch to circulation staff at stop 6 (30 s), Backstage sweep (30 s), then hand over the mouse.

---

## 11. Keeping it substance over gimmick

- Every object in the scene maps to a blueprint cell, or it's grey.
- No free roaming. The camera only goes where the journey goes.
- Every overlay states a change and its owner, not just a feeling.
- Each redesigned stop links its evidence (survey count or photo) and its IP number from doc 12.
- Each intervention shows its offline fallback (register, paper fault book, printed map), because the blueprint does.
- Roles only. No staff names, no identifiable students in photos or renders.
- Freeze features on day 8. The last two days are for fixing and the poster.

---

## 12. Examples and sources

What we looked at, and what each is useful for. "Read" means we opened the page; "search" means we saw it in search results; "known" means a standard reference we didn't recheck this time (web access ran out partway through research).

### Top five to look at first

| # | Example | Why it matters here | Status |
|---|---|---|---|
| 1 | This Is Service Design Doing, Desktop walkthrough method. https://thisisservicedesigndoing.com/methods/desktop-walkthrough | The method for the cardboard model: figures per role, play through to the end, an observer, document with photo storyboards or video | Read |
| 2 | Clearleft, Patient Vision. https://clearleft.com/work/patient-vision | Day-in-the-life video prototypes for three personas, with "just enough UI" filmed live and interaction overlays. The model for persona overlays and for keeping screens minimal | Read |
| 3 | Codrops, camera fly-through on scroll with Theatre.js and React Three Fiber. https://tympanus.net/codrops/2023/02/14/animate-a-camera-fly-through-on-scroll-using-theatre-js-and-react-three-fiber/ | The camera-stop technique in R3F, with ScrollControls driving the camera | Search |
| 4 | Bruno Simon, My Room in 3D. https://my-room-in-3d.vercel.app/ | A small isometric room as a whole site, hosted on Vercel; the visual target for a contained cutaway scene (not his driveable portfolio, which is the free-roam approach to avoid) | Search |
| 5 | The Pudding, sticky scrollytelling and Scrollama. https://pudding.cool/process/scrollytelling-sticky/ and https://github.com/russellsamora/scrollama | The layout pattern for plan B and the mobile fallback | Search |

### Service blueprints and service design

- 18F, service blueprint example (layout reference for lanes and columns): https://guides.18f.gov/methods/service-blueprint-example (search)
- NN/g, service blueprints definition: https://nngroup.com/articles/service-blueprints-definition/ (search)
- IxDF, service blueprints: https://ixdf.org/literature/article/service-blueprints-communicating-the-design-of-services (search)
- draw.io, interactive diagram layers with toggle links (a no-code way to prototype the layer toggles): https://www.drawio.com/blog/interactive-diagram-layers (search)
- Gliffy, dynamic layers: https://help.gliffy.com/confluence/Content/GliffyCommon/Dynamic-layers.htm (search)
- This Is Service Design Doing, book site and methods: https://thisisservicedesigndoing.com/ (search)
- ServDes 2016 paper on desktop walkthrough as a collaboratively built miniature environment: https://dl.designresearchsociety.org/servdes/servdes2016/researchpapers/35 (search)
- HSLU Master Service Design blog, presenting service design work in an exhibition or website: https://blog.hslu.ch/masterservicedesign/?p=337 (search)
- Politecnico di Milano thesis on interactive narratives in service prototyping (storyboards and low-cost video as prototypes): https://www.politesi.polimi.it/retrieve/def36777-bd96-4b94-b786-e77baa2b99c5/final%20thesis_qianyu_final.pdf (search)
- Co-op Experience Library, storyboards: https://www.coop.co.uk/experience-library/ways-of-working/activities/storyboards.html (search)

### Library journey and blueprint projects

- Samson, Granath and Alger, Journey Mapping the User Experience, College and Research Libraries: https://crl.acrl.org/index.php/crl/article/view/16641 (search)
- Consortium Library journey mapping report, including a group study room scenario: https://consortiumlibrary.org/blogs/assessment/files/2017/03/JourneyMappingReport-CL.pdf (search)
- University of Michigan Library, students on a service design team: https://blogs.lib.umich.edu/tiny-studies/students-and-service-design-reflections-work-undergraduate-collections-service-design (search)
- University of Washington iSchool capstone poster, library entry redesign: https://ischool.uw.edu/sites/default/files/capstone/2020/5278/Harrington%20and%20Churchill%20Capstone%20Poster.pdf (search)
- Journal of eScience Librarianship, service blueprint for a library display wall: https://publishing.escholarship.umassmed.edu/jeslib/article/id/322/ (search)

### Hospital and airport

- Boess, video tools to support patient revalidation: https://pin-c.sdu.dk/assets/track-2e-boess-p124-129.pdf (search)
- TU Delft, patient journey method for integrated service design: https://repository.tudelft.nl/record/uuid:d28b49f2-618e-4f78-9d1b-f23dae1f2ee1 (search)
- Live prototype in an emergency department waiting room: https://ep.liu.se/ecp/125/053/ecp16125053.pdf (search)
- Visioglobe, 3D indoor map of Jewel Changi Airport (3D wayfinding as a service touchpoint, similar to stack wayfinding): https://visioglobe.com/post/jewel-changi-airport-mall-indoor-map-a-new-immersive-version (search)

### Tools and assets

- React Three Fiber examples: https://r3f.docs.pmnd.rs/getting-started/examples (search)
- drei: https://github.com/pmndrs/drei (known)
- camera-controls: https://github.com/yomotsu/camera-controls (known)
- gltfjsx: https://github.com/pmndrs/gltfjsx (known)
- DEV, scroll animations with R3F and GSAP on a GLTF office: https://dev.to/wawasensei/scroll-animations-with-react-three-fiber-and-gsap-273j (search)
- GSAP made free including plugins: https://webflow.com/blog/gsap-becomes-free and ScrollTrigger docs https://gsap.com/docs/v3/Plugins/ScrollTrigger/ (search, known)
- model-viewer annotations: https://modelviewer.dev/examples/annotations/ (search)
- Spline docs and pricing (free plan exports carry the Spline logo): https://docs.spline.design/ and https://spline.design/pricing (search)
- react-spline: https://github.com/splinetool/react-spline (search)
- Kenney Furniture Kit, CC0: https://kenney.nl/assets/furniture-kit (search)
- KayKit Furniture Bits, CC0: https://www.godotengine.org/asset-library/asset/2125 (search)
- Poly Pizza, check each model's licence: https://poly.pizza/docs/press (search)
- Quaternius: https://quaternius.com/ (known)
- Sketchfab, filter by CC0: https://sketchfab.com/search?features=downloadable&licenses=7c23a1ba438d4306920229c12afcb5f9&type=models (known)
- Vite static deploy guide (GitHub Pages and Vercel): https://vite.dev/guide/static-deploy (known)
