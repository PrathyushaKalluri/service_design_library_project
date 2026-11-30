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
| `03-map.tex` | Stage 3: ecosystem map, frictions, roles, value flows, five dimensions, service elements, 22 services |
| `04-define.tex`, `04-define-maps.tex` | Stage 4: affinity map, insights, workarounds, personas, as-is journey and blueprint (landscape), fragments, F1 to F3, How Might We |
| `05-envision.tex` | Stage 5: five-quality audit, vision, nine principles, measures |
| `06-ideate.tex`, `06-ideate-props.tex` | Stage 6: wishes tested, 60 improvement points, selection, five interventions (landscape), service architecture |
| `07-develop.tex`, `07-develop-maps.tex` | Stage 7: to-be journey, to-be blueprint (landscape), handoffs, backstage processes, policy, rollout, traceability |
| `08-prototype.tex` | Stage 8: prototype suite with screenshots, seven team walkthroughs |
| `09-conclusion.tex` | Conclusion and next steps |
| `A-appendices.tex` | Survey, results, fragment register, improvement points, sources, glossary |

## Decisions behind this version

- Concept: **Tap, Find, Hold, Ask** (Tap In, Find It, Hold It, Ask Once, plus the Backstage Loop), matching the prototypes in `docs/`.
- Failure points in visit order: **F1** one visit recorded four ways at the door, **F2** the catalogue gives a number but not a place, **F3** a seat rule with nobody behind it.
- Opening hours are not treated as a problem; the brochure's hours are used. Differences between library pages are left out as update issues.
- New books: up to about five days of technical processing (a kind of asset management).
- Only evidence-backed items are counted: 30 of the 50 listed fragments are kept and 20 set aside; of the 60 improvement points, 41 are selected, 10 kept for later, 2 kept as optional extras and 7 set aside. Appendices C and D give the reason for every one.
- Stage 8 reports the seven walkthroughs the team ran on its own prototype. No testing with students or staff has been done yet.
- No lecture, class, slide or book references appear in the document.

## Differences with the prototypes to fix there if wanted

- The 3D journey's first stop shows ``Reading room 24x7``; the document uses the brochure's 9 AM to 3 AM.
- The prototypes show 2 to 3 days of technical processing; the document says up to about five days.

Screenshots in `figures/prototype` were taken from `docs/` with headless Chrome.
