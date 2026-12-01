# Style guide for chapter authors

Build: `tectonic -X compile main.tex` (XeLaTeX, natbib/BibTeX). Template demo: `cd test && tectonic -X compile templates-demo.tex`. Check pages with `pdftoppm -r 70 -png`.

## Files
- `main.tex` includes `chapters/NN-*.tex` and `chapters/A-registers.tex`. One `\chapter` per file; add `\section`s only.
- `preamble.tex` holds typography, tables, `foldout`, `widepage`, hyperref, cleveref. `figures/tikz/macros.tex` holds all figure macros and colour tokens. Do not define colours or styles in chapters.
- Photos go in `figures/photos/` (our own photos only; redact faces and names).

## Page formats
- `\begin{foldout} ... \end{foldout}`: A3 landscape page(s), text area 392 x 265 mm. Use for journey maps and blueprints with 6 to 8 columns. Put `\captionof{figure}{...}` (or a `figure` float) inside.
- `\begin{widepage} ... \end{widepage}`: A4 rotated, about 240 x 158 mm. Use for 4 to 5 columns.
- More columns than that: split at a phase boundary, keep IDs identical, title "part 1 of 2", and say in the legend line "Continues on next page at step N".

## Journey map
```latex
\begin{journeymap}[cols=6,colw=58mm,labelw=36mm]{Title \textmd{\itshape(main actor: ...)}}
  \jmphases{{1/2/Before/phaseBefore},{3/5/During/phaseDuring},{6/6/After/phaseAfter}}
  \jmsteps{{1. Notice},{2. Search},...}
  \jmgoal{14mm}{{...},{...}}      % one {cell} per column; {} leaves a gap
  \jmactions{14mm}{...}          % yellow chevrons
  \jmtouch{15mm}{{\iconTouch\ Desk\\ \iconPhysical\ face to face},...}
  \jmthoughts{12mm}{...}         % ONLY verbatim quotes with participant code
  \jmevidence{9mm}{{\eid{S-21} \eid{T-49}},...}   % use instead of thoughts when no quotes
  \jmpeople, \jmhidden           % optional rows
  \jmpain{16mm}{...}  \jmwait{9mm}{{\iconWait\ 2 days (I-02)},...}
  \jmsignal{28mm}{{1/0/S-21: 4 of 11 ...},{3/-1/E-02 observed}}  % col/level/label, no curve
  \jmopp{14mm}{{\dctag{O-03} ...},...}
  \jmfr{8mm}{{},{\frtag{FR-FS-01}},...}
  \jmrow[style]{Label}{sub}{height}{cells}   % any extra row
  \failcols{2,4}
  \jmlegend{Provenance sentence: methods, n, dates; which steps are observed vs reconstructed.}
\end{journeymap}
```
Experience markers only where a self-report or observation exists; each marker names its code. Omit steps without data; never draw a line between markers.

## Service blueprint
```latex
\begin{blueprint}[cols=8,colw=43.5mm,labelw=40mm]{BP-A1: Title (actor, route)}
  \bpevidence{22mm}{{\iconPhysical\ Entry register},none,...}  % none = "Nothing the user can see"
  \bpactions{13mm}{{1. Arrive},...}
  \bpline{interaction}{1,2,4}          % diamonds at touchpoint columns
  \bpfront{22mm}{{\role{Desk staff}Checks card \ev{E-01}{observed}},...}
  \bpline{visibility}{}
  \bpback{22mm}{...}
  \bpline{internal}{}
  \bpsupport{20mm}{{\role[support]{\iconSystem\ LIBSYS}Loan record},...}
  \bpextrahead
  \bpextra[where the record lives]{Record}{8mm}{...}
  \bprag{User gets news}{8mm}{{good/Yes},{part/Partly},{bad/No},{none/Unknown}}
  \bpextra{Owner now}{8mm}{...}
  \bpspans{Time and waits}{8mm}{{3/5/waitbar/\iconWait\ range (source)}}   % from/to/style/text
  \bpspans{Fail points}{8mm}{{3/3/failbar/FR-X-03 ...},{5/5/minorbar/...}}
  \bpconfidence{8mm}{{hi/Observed},{mid/Team account},{low/Inference}}
  \bpextra{FR / O links}{8mm}{...}
  \draw[handoff] (bp-B-1) -- (bp-D-1);          % node names bp-<row letter>-<col>
  \draw[handoff2] (bp-D-1) -- (bp-F-1);         % both ways
  \missinghandoff{(bp-F-3)}{(bp-H-3)}{no record}
  \draw[recovery] (bp-F-5.east) -- ++(4mm,0) |- (bp-D-6.south);   % uncertain: [uncertain]
  \waitat{bp-F-4}{2 days}  \failat{bp-D-4}{FR-X-03}  \spofat{bp-F-7}
  \failcols{3,5}
  \bplegend{Provenance sentence.}
\end{blueprint}
```
Lines: `bp-line-<kind>-<col>` coordinates. Card styles for to-be maps: `proposedcard` (green outline) with `\proposedtag`, `ghostcard` for removed steps. Keep column order identical between current (BP-A) and proposed (BP-B) maps. Pair every blueprint with a handover table.

Sizing: A3 6 to 8 columns at 43 to 58 mm; A4 landscape 4 to 5 columns at 40 mm with `gap=1mm` and rows of 9 to 12 mm. Cell text at most about 12 words or two lines; move detail to numbered notes or the handover table. Figure text never below 7 pt (codes 7 pt, cells 8.5 pt, titles 12 pt).

## Other figures
- Ecosystem: `\ecorings{{66mm/External partners},{52mm/Institute units},...}`, `\ecosectors[inner]{outer}{{30/},{90/}}`, `\ecotab{angle}{radius}{label}`, centre `ecocentre`. Actor fill by type: `eperson`, `egroup`, `etool`, `eplace`, `erule`, `eboundary`; border by how known: `seen`, `doc`, `inferred`. Flows: `finfo`, `fmaterial`, `fmoney`, `fauthority`, `fstatus`, label `flowlabel`.
- Fragmentation chains: `chainuser`, `chainbox`, `chainback`, `chainarrow`, `missing` + `failx`, `gapmark` (red circled letter), `causemark` (navy square), links `evidenced` (solid) vs `ourreading` (dashed), `dependency`.
- State diagrams: `stateinit`, `state`, `stateproposed`, `statefail`, `statefinal`, `transition`, `transfail`, `translabel`.
- Bar chart: `\honestbar[80mm]{11}{{Item/7},{Item/4}}` prints "7 of 11" against a full grey track of n. State n, missing responses and multi-select in the caption. No percentages without the count.

## IDs (see working-notes/14-id-scheme.md)
Chain: RQ → evidence (E, I, T, S, D, C, X, P) → F → FR (FR-FS, FR-BS, FR-X) → O → DC → BP → PR → EV. Two-digit numbers, never reused. In prose: `(\id{S-21}; self-report, n=11)` or `\evref{D-07}{LIB20 p1, policy}`. Missing links are written "(gap)", never left blank.

## Evidence labels
Small grey tags: `\evtag{policy}`, `observed`, `self-report`, `team account`, `inference`, `proposed`, `unverified`. With an ID: `\ev{E-01}{observed}`. In figures: `\eid{S-21}`, `\frtag{FR-BS-01}`, `\dctag{DC-03}`. A policy does not prove practice; a photo does not prove frequency.

## Tables
booktabs only (`\toprule`, `\midrule`, `\bottomrule`), no vertical rules, no cell shading except RAG cells. `tabularx` with `L`/`C` columns for page-width tables; `longtable` for registers. Header cells `\thead{...}`; body `\tablefont`. Caption above tables, below figures. Keep IDs in the first column.

## Figures
TikZ for all diagrams; colour tokens only. Red means failure or a missing link and always comes with a symbol (FR tag, ⊗). Each map ends with a legend and a one-sentence provenance line (methods, n, dates). Captions say what the figure shows; reference with `\cref{fig:...}`. No invented numbers, emotions, faces, personas or quotes; placeholders never reach `main.tex`.

## Prose
- No em dashes; use commas, colons or full stops.
- No "how to read" passages, no reader instructions, no course requirement talk.
- No references to requests, prompts, assistants or AI tools.
- Never name VIT or VIT-AP; describe visited libraries generically.
- Place limitations next to the claim they qualify; do not repeat blanket warnings.
- Keep current state and proposed design in separate sections and figures.
