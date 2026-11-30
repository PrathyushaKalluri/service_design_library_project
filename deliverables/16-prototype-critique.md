# 16. Prototype critique: a first-time reviewer's walkthrough

Method: served `docs/` locally, walked every page in Chromium with Playwright at 1280x900 and 390x844, clicked through each prototype's main flow, the staff view and "What changed", and stepped the 3D journey through all 9 stops in After and Before. Screenshots live in the session scratchpad under `critique/`. Visible word counts: index about 1,050, 3D page about 4,970, each prototype about 150 on landing (more behind tabs and "For the report").

## 1. First 10 seconds

What I think it is: "A student-made website pitching four library apps called Tap, Find, Hold and Ask." The hero headline is four verbs, the nav is four product names, and the first big block is survey stats. Nothing on the first screen shows a shelf, a gate, a desk or a sign. So the first impression is exactly the one the owner fears: software.

What's unclear:
- What "the edges" are. "The counter works. The edges don't." is clever but means nothing until you click a link.
- What I'm meant to do first. There are three competing starts: the 3D card, the pill row (The problem, Walk the library, ...) and the nav.
- The 3D card is a dashed box with a cube icon. It looks like a placeholder, not a preview. No image of the model.
- "No app needed" sits right next to four things that look like apps. Tap In then opens on a phone screen. The reviewer is told one thing and shown another.
- Headline order is Tap, Find, Hold, Ask. Nav order is Tap In, Find It, Ask Once, Hold It. Index cards say five interventions (Backstage Loop is the fifth). Is it four or five?

## 2. Page by page

### Index (Explainer). Severity: high

Works:
- Survey cards are the strongest thing on the site. "10 of 11 leave their things to step away" with a dot bar is instantly readable.
- "What we chose not to do" is short, honest and makes the team look thoughtful.
- Rollout in three phases is clear.

Confuses:
- There are two journeys. "Walk the library" on the index is an isometric diagram with 8 stops (Gate and entry, Property shelves, Stacks, ...). The 3D page has 8 different stops (Plan the visit, Enter, Find a book, ...). Same idea, two models, two numbering schemes.
- The isometric diagram is small, labels are tiny, and the green "new" stops are hard to tell from the blue ones.
- The blueprint table is a wall of 7 columns x 5 rows of small text with fragment codes (FP1, SF-01). A reviewer will scroll past it.
- Intervention cards are one line each ("A map from every record. Shelves that match.") and the only call to action is "Try the prototype", which takes you to a screen. The physical half of each intervention never gets a picture here.
- Backstage Loop's "Try the prototype (staff view)" lands on someone else's prototype. It doesn't have its own.

Text load: medium. Fine for a report, too much for a landing page.
Physical change clear? No. Only in the blueprint table and the small isometric.
Software change clear? Partly, by name only.

### 3D journey. Severity: high

Works:
- When WebGL runs, the scene is a decent isometric library: stairs, stacks, desk, gate with turnstiles, reading room on a mezzanine. Stop 2 (Enter) is the best moment on the whole site: you see the gate, a kiosk screen beside it ("Card read (0.8s)"), and the step list. That's the format the whole site should use.
- The middle "Live touchpoint screen" column finally shows the app or kiosk screen next to the place. This answers the earlier "app never shown" feedback.
- Before/After chips under the screen are clear.

Confuses:
- Three panels side by side plus a blueprint underneath plus an instruction box on top. Each stop has its own 4-step sub-flow ("Stop 3 of 8, Step 1 of 4"), so there are two levels of Next buttons (top bar Next and "Simulate next step in 3D"). I didn't know which one to press.
- 4,970 words. Every stop has a summary, a persona line, a sub-flow, a physical setup list, a blueprint row and a before/after. The "whole redesign at a glance" section at the bottom repeats it all again in four columns.
- Jargon leaks everywhere: "Fixes FP5, SF-07 & SF-28", LIBSYS, ILL, UGC/NAAC, "Line of Visibility", "Backstage sweep". A reviewer doesn't know these codes and they add nothing on screen.
- Labels still collide. "Student A (UG student)" covers marker 1 at the gate. Labels are clipped at the canvas edge ("DING ROOM DOOR", "CIRCULATION DESI"). Faded P/D/R markers from other stops stay visible and add noise. Stop 8 is a tangle of dashed purple arcs.
- Objects still aren't recognisable at the zoom used. The door whiteboard at stop 4 is a small white slab; the write-on desk corner is invisible; the call-number card and braille label can't be seen at all. The physical change is described in the side panel, not shown in the model, which defeats the point of 3D.
- Overview text is a long paragraph explaining marker colours. The colour legend (orange physical, purple staff, teal rules, blue screens) is the key idea and it's buried.

Broken or dead:
- No WebGL means a silent switch to the text version after 4 seconds. In my first run (headless without GPU) the page title still said "3D journey" with no 3D anywhere and the instruction box still told me to "find the same number in the 3D model". Lab PCs and projectors without GPU acceleration will hit this.
- On the 390px viewport the canvas rendered blank in my run: the HTML labels and markers floated over an empty white box, with a broken-image icon top left. Check on a real phone before presenting; even if it renders, the scene is 358px wide with the same number of labels, so it's unreadable.
- Stop 5 shows "Self-service RFID issue and renewal machine (active 24x7)" as the touchpoint with "New building extras" switched off. The index says that kiosk is new-building only. The overview's "All 4 touchpoints" list also includes it. That contradicts the rollout.
- The sticky site nav sits below the page title on load in the full-page view, so the title scrolls under it. Minor.

Text load: very high.
Physical change clear? Described, not shown.
Software change clear? Yes, the middle screen column does this well.

### Tap In. Severity: medium

Works: tight flow (Set up once, At the gate, Laptop, Bag, Inside, Leaving), the Before/After card on the right is the clearest summary on the site ("A paper token. Lose it, no way back." vs "Shelf 14, saved on your visit."). Exception buttons (Forgot my ID, Scanner not working, I'm a visitor) show real service thinking.

Confuses: the physical changes (card reader replacing the fingerprint reader, numbered bag shelves, gate screen) are never drawn. Step 1 is a phone screen titled "Laptop saved", which reads as an app. A reviewer leaves thinking "it's a laptop registration app". The right column is mostly empty space below the small Before/After card; that's where the gate drawing should be.

Text load: low. Good.
Physical clear? No. Software clear? Yes.

### Find It. Severity: medium

Works: search, results, a floor map with the range highlighted and a dashed route, then the shelf-end label. The G2 range label with braille is the best drawing of a physical object on the site. Accessible mode toggle is a nice touch.

Confuses: the shelf-end label is drawn inside a browser window frame, as if it were a web page. The physical sign and the website look like the same thing. The entrance map and call-number card (both physical) don't appear in the student flow. Staff fetch ("Ask staff to fetch it for me") is a good idea hidden at the end.

Text load: low.
Physical clear? Half (label yes, map card no, and framed wrongly). Software clear? Yes.

### Ask Once. Severity: medium

Works: the form itself is clear, "My requests" with statuses is easy to get.

Confuses: seven tabs (Ask once, My requests, Audiobooks, Braille route, Give and take, Staff view, What changed). Audiobooks, braille and the exchange board are separate interventions crammed under one name. A reviewer can't tell what "Ask Once" is anymore. The physical parts (listening corner, exchange shelf, donation box) are behind tabs and shown as screens.

Text load: medium, spread across tabs.
Physical clear? No. Software clear? Yes for the form, muddy for the rest.

### Hold It. Severity: low to medium

Works: this is the one prototype where the physical change is drawn: a row of desks, desk 14 close up with the write-on corner "back by 7:40" and the power socket. The "What changed" tab is excellent: a today chain, an after chain, and a Part / Today / After table (rule, signal, who checks, your things, seat demand, closing, power). Every page should have this table.

Confuses: the student flow buttons inside the screen and the outer Next step both advance, so I double-stepped. The door seat board, held-items shelf and closing warnings are only in text. The desk drawing is flat grey rectangles; a laptop and a bag would read better as icons with labels.

Text load: low.
Physical clear? Yes for the desk. Software clear? Yes (there's barely any software, which is the point, but the page doesn't say so).

## 3. End-to-end issues

- Navigation: the nav is flat (Explainer, 3D journey, four product names). It doesn't tell a story. There's no "next" at the bottom of any prototype, so a reviewer finishes Tap In and has to guess where to go.
- Story order: the site is organised by product, but the redesign is a journey. Enter, find, study, borrow, ask, leave. The 3D page has the right order; the prototypes don't follow it (Ask Once comes before Hold It in the nav, but stepping away happens before asking).
- Consistency: four vs five interventions; two journey models with different stops; "no app" vs phone screens; RFID kiosk now vs new building only; prototype names in the headline vs nav in different order.
- Physical vs software vs rule vs staff process: the 3D page has a four-colour legend for this, but nothing else uses it. Prototypes show only screens; rules and staff processes sit in "Staff view" tabs. Hold It's "What changed" table is the only place all four are side by side.
- Could a reviewer explain the redesign afterwards? They could say "gate tap, book map, back-by time, one request form". They could not describe a single physical object: what the gate reader looks like, where the bag shelves go, what the door board says, where the listening corner sits. They'd describe this as four web apps with a staff side. That fails the owner's goal.

## 4. Verdict on the 3D page: replace (keep the model as an asset)

The 3D model is decent, but the page is trying to be the whole project: map, journey, blueprint, screen gallery, catalogue and text version in one page of 5,000 words. Fixing labels won't save it, because 3D at room scale can't show a call-number card or a desk corner. Keep the model for two jobs only: one "you are here" overview of the floor with 8 numbered spots, and a static rendered close-up image per moment (camera parked at the object, labels baked in). Drop the live interactive canvas from the main path; make it an optional "explore in 3D" link. This also kills the WebGL and mobile failures.

## 5. Recommended presentation concept: "One visit, eight moments"

One page, one student (Student A), one evening visit. Each moment is a full-width split card. The reviewer scrolls top to bottom and comes out understanding every physical and software change.

### Page structure

1. **Hero (one screen).** Title: "One library visit, redesigned." One sentence: "Eight moments where the library fails students today, and the physical, screen, staff and rule changes that fix each one." Beside it, the floor plan (after) with 8 numbered pins. Under it, the four-type legend that's used everywhere on the site:
   - Physical (orange): something you can touch or see in the building
   - Screen (blue): web page, gate screen or catalogue
   - Staff (purple): what staff do differently
   - Rule (teal): a posted policy
2. **The problem in numbers.** Keep the survey cards as they are, max 6. Cut the explainer lines.
3. **Floor plan, before and after.** A drawn 2D plan of both floors with a slider or two side-by-side panels. Each new or changed object is a numbered orange pin. This is where the reviewer learns placement.
4. **The eight moments** (the core, see below).
5. **Intervention catalogue.** A grid of cards, one per object or screen.
6. **Behind the counter.** One card for the backstage loop: request log, rounds, held-items log, monthly page. Drawn as a simple swimlane, not the 7-column blueprint.
7. **Not doing, rollout.** Keep as is.
8. **Read more.** Blueprint, full documents, prototypes.

### Each moment card (same layout every time)

Left half, top to bottom:
- (a) **The place, today vs after.** A drawn or rendered close-up of the actual setup: the gate, the shelf end, the desk. Two images side by side with a Today/After toggle. Numbered callouts on the After image (1, 2, 3) that match a list underneath: "1 Card reader on right pillar, replaces fingerprint reader. 2 Gate screen at eye height. 3 Numbered bag shelves 1 to 40." Draw objects big enough to read the text on them.

Right half:
- (b) **The screen.** The real kiosk, web or phone screen at that moment, in a device frame that says what it is (gate screen, catalogue on a PC, your phone). If there's no screen at this moment, say so: "No screen. This one is paper." That answers the "too much software" worry directly.
- (c) **How it works, 3 steps.** Max 12 words per step.
- (d) **Staff and rule change.** Two lines with purple and teal tags. "Staff: desk walks the reading room at 6, 8 and 10 PM." "Rule: away limit 45 minutes, posted at the door."
- (e) **Try it.** One button to the full prototype, opening at that step.

A small Today/After strip at the top of the card: one quote from the survey ("10 of 11 leave their things to step away").

Hard cap: 120 words per moment, not counting the callout list.

### Order of moments

1. Before you come: hours board at the door and online. Physical + web.
2. At the gate: card reader, gate screen, laptop saved once, numbered bag shelf. Physical + screen + rule (record purpose and retention).
3. Find a book: catalogue result with floor and range, entrance floor map, call-number card, shelf-end label in large print and braille. Screen + physical.
4. Find a seat: seat total on the door board, accessible seats marked. Physical + rule.
5. Step away: write-on desk corner, away limit sign, staff round, held-items shelf. Physical + staff + rule. Almost no software, and say so.
6. Ask for something: one Ask Once form on the web and at the desk PC, ticket and status. Screen + staff (one shared log).
7. Borrow and return: book drop at the entrance, holds shelf by the door, 5-day pickup email. Physical + screen + rule.
8. Leave: closing warnings, held-items collection, QR "report a problem" stickers, "you said, we did" board. Physical + staff.

Then a ninth short card for the listening and accessible corner plus the exchange shelf, or fold them into moments 3 and 6. Don't hide them in Ask Once tabs.

### Intervention catalogue card

One card per object or screen (about 20 to 25 cards, the same list as "The whole redesign at a glance", which already exists as data):
- Picture of the object (drawn, rendered from the 3D model, or a photo mock-up)
- Type tag (physical, screen, staff, rule)
- Placement: "Right gate pillar, 1.1 m high" or "End panel of each range, 30 x 20 cm"
- Cost band: low, medium, high
- Owner: circulation desk, IT, security, library committee
- Phase: pilot, next year, new building
- Which moments it appears in

Filterable by type so a reviewer can click "Physical" and see every physical change in one grid. That single filter answers "it looks like only software ideas".

### What to cut

- The live 3D canvas from the main path (keep as optional link).
- The index's isometric "Walk the library" diagram (replaced by the floor plan).
- The 7-column blueprint from the landing page (link to it).
- All fragment codes (FP, SF), LIBSYS, UGC/NAAC from anything a reviewer sees.
- "For the report" expanders on prototypes (move to the document).
- The nested 4-step sub-flows inside 3D stops.
- Product names as the top-level story. Keep Tap In, Find It, Hold It, Ask Once as labels on the moments, not as the nav.

### Merge index and 3D?

Yes. The new single page replaces both. Nav becomes: The visit (the new page), Catalogue, Floor plan (anchors on the same page or separate), Prototypes (one menu with four items), Full report.

### Prototype changes

- Order them by the journey: Tap In, Find It, Hold It, Ask Once.
- Fill the empty right column with the physical close-up for the current step (gate drawing on step 2, shelf drawing on step 4, and so on).
- Take the shelf label out of the browser frame.
- Add "Next: Find It" at the bottom of each.
- Copy Hold It's "What changed" table into every prototype, with a Type column (physical, screen, staff, rule).
- Split Ask Once's accessibility and exchange tabs out, or move them into a moment.

## 6. Top 10 fixes, prioritised

| # | Fix | Why | Effort |
|---|-----|-----|--------|
| 1 | Build the "One visit, eight moments" page and make it the landing page | One story, physical and software side by side | High (2 to 3 days) |
| 2 | Draw a today and after close-up for each moment with numbered callouts (render stills from the existing 3D model if drawing is slow) | Physical changes are currently described, never shown | High (1 to 2 days) |
| 3 | Intervention catalogue with type filter, placement, cost band, owner, phase | Proves it's not only software; reuses existing "at a glance" data | Medium (1 day) |
| 4 | Before/after floor plan of both floors with numbered pins | Reviewer learns where things go | Medium (half to 1 day) |
| 5 | Move the 3D page off the main path; if kept, cut text to the scene plus one short card, hide faded markers, fix label clipping | Current page is overloaded and fails without WebGL and on phones | Low to medium |
| 6 | Fix contradictions: four vs five interventions, "no app needed" vs phone screens (say "a web page, no install"), RFID kiosk shown as live when it's new-building only, headline vs nav order | Inconsistency kills trust fast | Low (1 to 2 hours) |
| 7 | Add a physical close-up to the empty right column of each prototype | Prototypes read as pure apps today | Medium |
| 8 | Strip fragment codes and internal jargon from all reviewer-facing pages | Noise with zero meaning to a reviewer | Low |
| 9 | Add "Next prototype" links and reorder prototypes by journey; split Ask Once's extra tabs | Navigation has no flow | Low |
| 10 | Copy Hold It's "What changed" Part / Today / After table, with a Type column, into every prototype | Best summary format on the site, used once | Low |
