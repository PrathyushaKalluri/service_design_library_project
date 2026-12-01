# Project documentation, version 2

Team 10, AmongUs: Prathyusha Kalluri (2025204001), Shada Praneeth Reddy (2025204006). Faculty: Prof. Raman Saxena.

This folder holds the clean version of the project documentation for **Reimagining the IIITH Library: Tap, Find, Hold, Ask**. It is new and separate: nothing in the parent `project_documentation` folder was changed, so anything that uses the older files (such as the poster) still works.

- PDF: `Team10_AmongUs_Reimagining_the_IIITH_Library_Documentation.pdf` (same as `main.pdf`)
- Source: `main.tex`, `preamble.tex`, `chapters/`, `figures/`

## Compile

With Tectonic (installed in `tools/tectonic` next to the repo folder):

```
..\..\..\tools\tectonic\tectonic.exe -X compile main.tex
```

Or upload the folder to Overleaf and set the compiler to XeLaTeX. The fonts (Libertinus) are part of TeX Live.

## Structure

| File | Content |
|---|---|
| `00-front.tex` | Cover, abstract, contents, lists of figures and tables |
| `00-introduction.tex` | Stage 0: background, brief, scope, framing, approach |
| `01-discover.tex` | Stage 1: desk research, organisation, rules, hours, benchmarking, IIITH research |
| `02-research.tex` | Stage 2: librarian interview, academic office, observation, walkthroughs, survey, research wall |
| `03-map.tex` | Stage 3: ecosystem map, frictions, roles, flows of information, things and money, and authority and responsibility, five dimensions, service elements, 22 services and the supporting work behind them |
| `04-define.tex`, `04-define-journey.tex`, `04-define-staff.tex`, `04-define-blueprint.tex` | Stage 4: affinity map, insights, workarounds, personas, as-is journey, staff journeys and blueprint (A3 fold-outs), fragments, F1 to F3, the chains that show how each failure builds up, How Might We |
| `05-envision.tex` | Stage 5: five-quality audit, vision, nine principles, measures |
| `06-ideate.tex`, `06-ideate-props.tex` | Stage 6: wishes tested, 60 improvement points, selection, service architecture, five interventions (A3 fold-out) |
| `07-develop.tex`, `07-develop-blueprint.tex`, `07-develop-staff.tex` | Stage 7: to-be story, to-be blueprint and staff journeys (A3 fold-outs), handoffs, how each intervention runs (state diagrams), backstage processes, policy, traceability with owners and what a test must show, limits of the design with a workaround for each |
| `08-prototype.tex`, `08-prototype-story.tex` | Stage 8: prototyping questions, our service design decisions (tried in desktop walkthroughs), then what we built: Overview, Story (A3 fold-out), floor plan, the four prototypes step by step with their staff side, all 39 changes and the status of each part |
| `09-conclusion.tex` | Conclusion and next steps |
| `A-appendices.tex` | Survey, results, fragment register, improvement points, sources, glossary |
| `figures/sdmacros.tex` | Journey map and blueprint drawing macros, adapted from the case study, used on the fold-out pages |

## Decisions behind this version

- Concept: **Tap, Find, Hold, Ask** (Tap In, Find It, Hold It, Ask Once, plus the Backstage Loop), matching the prototypes in `docs/`.
- Failure points in visit order: **F1** same details, every visit (the fingerprint reader often fails, so everyone is sent to the register, and laptop details are written by hand on every visit), **F2** the catalogue gives a number but not a place, **F3** a seat rule with no process behind it.
- The door, as it is today: the fingerprint reader is how a person enters, but it often fails, so staff send everyone to the register. Students with a laptop write entry and laptop details for a laptop token, and the out time at exit. Security handles the register and the token. There is no bag token and no separate reading-room register.
- Opening hours are not treated as a problem; the brochure's hours are used. Differences between library pages are left out as update issues.
- New books: up to about five days of technical processing (a kind of asset management).
- Only evidence-backed items are counted: 30 of the 50 listed fragments are kept and 20 set aside; of the 60 improvement points, 41 are selected, 10 kept for later, 2 kept as optional extras and 7 set aside. Appendices C and D give the reason for every one.
- Large maps and blueprints are on A3 fold-out pages: the page is made wider, not rotated.
- Hold It uses the flip timer clip, as in the current prototype. The 3D journey and the accessible mode of the old prototype are no longer described as features.
- Stage 8 goes from the prototyping questions to the service design decisions, then to the prototype as it is. It does not describe earlier versions. The two open points (a student with no bag; laptops on the open held-items shelf) are in the Stage 7 limits, each with a workaround. There is no rollout and no test plan; Stage 7 keeps a table of what a test must show.
- Rounds are on the half hour, as on the Hold It page. Laptops moved at a round go on the held-items shelf with the log, as in the prototype.
- Wording about the seat rule says "no process behind it", not "nobody acts on it": the point is a missing process, not staff.
- No lecture, class, slide or book references appear in the document.

## Differences inside the prototypes to fix there if wanted

- Round times: Hold It says rounds on the half hour; the Overview and Story pages say 6, 8 and 10 PM. The document follows Hold It.
- Demo data differs between pages (laptop, ticket numbers, ranges); the document uses each page's own example.

Screenshots in `figures/prototype` were taken from the current `docs/` with headless Chrome, light theme.
