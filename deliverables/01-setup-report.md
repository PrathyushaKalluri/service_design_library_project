# 01 — Setup and research-planning report

Version: v1.0 | Date: 2026-11-24 | Stage: 1 (source intake) | Gate status: **PARTIAL — course sources read; scope, rubric, poster spec, ethics route and dates unconfirmed**
Source IDs: see [sources/REGISTER.md](../sources/REGISTER.md). Crosswalk: [sources/COURSE-METHOD-MATRIX.md](../sources/COURSE-METHOD-MATRIX.md). Field plan: [research/04-field-execution-plan.md](../research/04-field-execution-plan.md).

**Nothing in this report is a research finding.** No interviews, observations, counts, policies or test results exist yet. Items from the team are `REPORTED`; items from public pages are `PUBLIC-SOURCE`; everything else is `PROPOSED`, `HYPOTHESIS` or `UNKNOWN`.

---

## 1. What setup established

| Area | Result |
|---|---|
| Course sources | Three lecture decks (96 slides) read in full; book companion method cards read as cited; blueprint reference photo inspected. |
| Course method | 28 concepts crosswalked with slide/page references, application, evidence needs and completeness checks. |
| Blueprint format | Confirmed by slides: **5 layers + 3 lines** (02c s19-21; example s23). Our method file already matches. |
| Process | Course Class 10 gives a nine-stage method (02c s31-32); our ten stages map cleanly (crosswalk §3). |
| Brief | Library brief is narrower than the course's "University 2035" ecosystem challenge; relationship **unconfirmed**. |
| Blocked | Behance (403), Canva (editor redirect), instructor rubric/brief/poster spec (never supplied). |
| Unexpected | The "book" supplied is only the **Online Companion** method cards, not the full book. A student-authored study guide sits at repo root (secondary). |

## 2. Sources and limitations (summary)
- **Read:** SRC-02a (37 slides), SRC-02b (11), SRC-02c (48), SRC-03 (method cards relevant to Research/Ideation/Prototyping), SRC-04 (photo).
- **Image content viewed:** 02a s12 (service tree: student → hostel mess → kitchen/staff/infrastructure → ingredients/suppliers/cooking/water, gas), 02b s8 (customer → … → infrastructure provider road graphic), 02b s11 (front stage / back stage prompt), 02c s23 (blueprint, rendered) and s39 (ecosystem map example). Other slides were read as text only; slides 02b s12 and 02c s39's QR link were not followed.
- **Not read / unavailable:** full *This Is Service Design Doing* chapters; Behance; Canva; instructor assignment text.
- **Study guide (SRC-15):** secondary; not used as authority.
- Text extraction was done into a session scratchpad, nothing copied into the repo; page images were not sent to any external service.

## 3. Course-method crosswalk — highlights
Full table: [COURSE-METHOD-MATRIX.md](../sources/COURSE-METHOD-MATRIX.md). Most project-critical items:
1. **Product → Experience → Service → System** (02a s6-16): diagnose layer before proposing; an app is not presumed to fix a service problem (02a s14-15).
2. **Visible/invisible → frontstage/backstage** (02a s20-21, 02b s10-11, 02c s13-14).
3. **Blueprint**: 5 layers, 3 lines, handoff/failure points with "blueprint fix" (02c s18-25).
4. **Research**: 12-15 contextual interviews on actual experiences, **library observation**, optional diaries/focus groups, expert interviews (02c s36-37).
5. **Mapping**: stakeholder ecosystem questions (who provides/receives/enables/decides/controls resources; dependencies; communication gaps) (02c s38) and five ecosystem dimensions (s40).
6. **Fragmentation** and **three problem levels** (02a s37; 02c s41, s43).
7. **HMW** from synthesis (02c s42-44).
8. **Poster:** no course source — a gap.

Reconciliation decisions recorded in [DECISIONS.md](../project/DECISIONS.md): DEC-001 (lens vocabulary), DEC-002 (ten→nine stage map), DEC-003 (study guide is not authority).

## 4. Service-system view of the brief (provider and user perspectives)

The brief describes one *student* journey (need → discover → access → use → handle disruption → exit/return) across at least six branches. Treating these as one "library service" is itself an assumption: each branch likely has a different owner, system and rule set. The course's central point (02a s37) is that nobody designs the whole service, so the project's primary object of study is the **handoffs between owners**, not any single touchpoint.

| Branch | User view (to be tested) | Provider view (to be tested) | Owner / system |
|---|---|---|---|
| Physical books and reservation | Find, reserve, collect, return | Catalogue, circulation desk, shelving, holds | Library — OPAC and circulation software are PUBLIC-SOURCE (SRC-07, SRC-09); workflow UNKNOWN |
| Archives / reference-only materials | Learn rules, request, use in place | Retrieval, custody, copying rules | Library; thesis/project reports are reference-only per SRC-07; process UNKNOWN |
| Inter-library loan / external resources | Ask for something not owned | Request routing, partner library, cost | **Existence UNKNOWN** (brief assumes; no source confirms) |
| Digital research resources | Authenticate, find, read, get help | Licences, VPN/proxy, IT support | Library + IT; VPN access PUBLIC-SOURCE (SRC-07); support route UNKNOWN |
| Individual study seats | Find a suitable seat | Housekeeping, security, furniture, policy | Library / facilities / admin — UNKNOWN who owns what |
| Group study / conference rooms | Request or find a room | Scheduling, enforcement, keys/access | Possibly not library-owned (C02) — UNKNOWN |
| Exam overflow classrooms | Learn they are open; use; leave | Academic admin decision, security, housekeeping | UNKNOWN (C06) |
| Alternatives (hostel, labs) | Choose when library fails | Hostel admin, lab owners | Outside library; access rules UNKNOWN |

**Process-centred lenses to use** (DEC-001): People, Process, Product/Physical, Technology, Information, Policy/Rules, Time. Questions for each branch: trigger; decision rules; who holds the state (e.g. "is this seat/room/book available?"); where that state is visible to the user; who can change it; what happens at closing, during outages and when two rules conflict; what the user does if the first route fails.

## 5. Critical review of the existing brief and research strategy

### 5.1 What is strong
- Last-incident interview approach matches 02c s37 and 03 p20.
- Clear ethics boundaries (no tracking, no GPA, no covert recording).
- Separation of occupancy states from suitability overlays; explicit denominators.
- Evidence traceability chain and gates that block invented evidence.
- Mix of student, provider, observational and desk methods.

### 5.2 Weaknesses and risks (and what we do about them)
| # | Issue | Why it matters | Mitigation |
|---|---|---|---|
| R1 | **Seat-claiming dominates the brief's evidence** (C04, C05, C07), but the original assignment spans books, archives, ILL and digital access. | Risk of mapping a "seating problem" and calling it a library service. | Keep every branch in Stage 1-4 maps; require ≥1 user and provider account per branch before the Stage 5 gate. |
| R2 | The brief contains **solution-like or loaded words**: "room hoarding", "claiming seats". | Biases questions and findings toward blaming users. | Use neutral wording in the field ("belongings left while away"); treat claims as an adaptation to investigate (master prompt). Reword question 12 in research/02 to "What do you do when you need to step away?" before asking about belongings. |
| R3 | **Inter-library loans and "physical archives" may not exist as services.** | Brief says "confusing procedures", implying existence. | RQ08 first asks *whether and where* a path exists; distinguish absent service vs poorly delivered service. |
| R4 | **Scope tension:** library brief vs campus ecosystem vs Class 10 "University 2035". | Wrong boundary could fail the rubric or dilute depth. | OQ-01 to instructor; proceed with broad map + one deep fragmentation (DEC-000). |
| R5 | **Provider access is not guaranteed**, and provider voice is half of the blueprint (backstage/support rows). | Without it the blueprint would be invented. | Early permission request (F0-2); fall back to document-based process with nodes flagged UNVERIFIED; no invented owners. |
| R6 | **Time window unknown.** Exam/peak periods are central, but today (24 Nov 2026) we do not know if exams are running or approaching. | Peak vs normal comparison may be impossible. | Ask dates; plan retrospective-peak labelling (research strategy already allows). |
| R7 | **No quantitative process data requested.** Strategy relies on counts we take ourselves. | Library/IT may already hold aggregate gate counts, OPAC usage, request volumes, e-resource tickets. | Ask staff for *aggregate* existing data (no personal data) in F3-2; record as PUBLIC-SOURCE/INTERVIEW. |
| R8 | Interviews of 12-16 students recruited by friends skew to the visible and the vocal. | Missing non-users and people with access constraints. | Coverage grid in field plan; record actual n and selection bias. |
| R9 | **Question bank is long (38 items);** reading it out risks fatigue and leading. | Quality drop. | Use 8-10 questions per interview chosen by role; pilot first (F0-4). |
| R10 | **Observation counts alone cannot show "usable" seats.** | Empty chair ≠ suitable seat (brief C07). | Keep suitability overlay and ask intercept questions; do not infer. |
| R11 | **Ethics approval route unknown.** | Fieldwork may need approval. | OQ-06; do not start interviews until answered. |
| R12 | **Ten-stage plan vs course nine-stage** | Reviewer expects course language. | Crosswalk §3; use course names in headings. |
| R13 | **Poster has no specification.** | Late-stage rework. | OQ-03; collect Behance/Canva exports. |
| R14 | Three-week schedule is illustrative; 12-16 interviews + 6-8 observation blocks + walkthroughs + redesign + test in 21 days is ambitious. | Quality risk in Stage 3 and 9. | Prioritise coverage over volume; decide minimum viable sample at the Stage 3 gate. |

### 5.3 Provider's perspective — what the current plan under-asks
Hidden workload (who answers repeated questions, who cleans up), authority limits (who may remove belongings or close a room), information systems of record, incentives (what counts as success for facilities vs library vs academic office), exam-time staffing and approval chains, and what a change would cost them. Included in question bank E; the field plan makes at least one provider walkthrough per branch a gate condition.

### 5.4 User's perspective — what the current plan under-asks
How people decide *before* arriving (information they have), what they do when the first option fails (switching cost), accessibility and comfort constraints, and non-users' reasons. Covered in question bank A-D; the field plan adds non-users to the sample grid.

## 6. Unverified assumptions register
| ID | Assumption (source) | Status | How to verify | Risk if wrong |
|---|---|---|---|---|
| A-01 | Library closes ~midnight; workspace has no time limit (C02, REPORTED) | UNKNOWN | Library staff; posted notice; SRC-08 distinguishes circulation 10 AM-8 PM from building access | Wrong baseline for evening/late analysis |
| A-02 | Conference rooms are used without booking/time limits (C02) | UNKNOWN | Facilities/academic office; signage | Misframe "hoarding" vs "no process" |
| A-03 | Belongings claim seats (C04) | REPORTED | Scan counts, intercepts, staff policy | Mislabel legitimate breaks |
| A-04 | Exam-period demand outstrips suitable seats (C05) | REPORTED | Matched scans; retrospective accounts | No peak evidence |
| A-05 | Classrooms open until 2-3 AM in exams (C06) | REPORTED | Academic office, security, student narratives | Wrong overflow baseline |
| A-06 | Empty seats can be unusable due to smell, comfort, missing chairs (C07) | REPORTED | Zone walkthrough, interviews | Medicalising/blaming risk |
| A-07 | Hostel and lab access differs by person (C08) | REPORTED | Interviews with varied access; hostel/lab admin | Equity blind spots |
| A-08 | Preference variety (food/music/silence) (C09) | REPORTED | Interviews | Stereotyping |
| A-09 | YPT is a relevant analogue (C10) | HYPOTHESIS | SRC-10/11; user interviews | Solution bias toward apps |
| A-10 | Inter-library loan exists | UNKNOWN | Library staff; SRC-07/14 | Redesigning a non-existent service |
| A-11 | Physical archives are accessible by procedure beyond reference-only theses | UNKNOWN | Library staff | Same |
| A-12 | Digital access friction is a major cause of failure | HYPOTHESIS | Task walkthroughs | Overlooking physical-space causes |
| A-13 | Course expects library-specific brief | UNKNOWN | Instructor | Scope mismatch |
| A-14 | Perceived scarcity → claiming → more scarcity (loop sketch) | HYPOTHESIS | Counterevidence search; interviews | Loop presented as proven |

## 7. Missing information and research dependencies
| ID | Missing item | Blocks | Who provides |
|---|---|---|---|
| OQ-01 | Instructor project brief: is our library topic the approved instance of the Class 10 challenge? Allowed scope (library only vs wider)? | Stage 1 gate | Instructor via user |
| OQ-02 | Rubric / required artefacts / weights | Stage 10, all gates | Instructor |
| OQ-03 | Poster size, orientation, format; Canva and Behance exports | Stage 10 | User (screenshots or PDF) |
| OQ-04 | Deadlines (final, milestone reviews) | Schedule | User |
| OQ-05 | Team size, names/roles (local only), availability | Field plan | User |
| OQ-06 | Ethics / permission route for student interviews and staff access | Wave 3 | Instructor / institute |
| OQ-07 | Staff contacts and willingness | Provider evidence | Team |
| OQ-08 | Exam/quiz calendar for the project window | Peak comparison | Team |
| OQ-09 | Permission to use or photograph floor plans/signage | Space inventory | Library/facilities |
| OQ-10 | A safe test account or staff demonstration for digital access | Digital walkthrough | IT/library |
| OQ-11 | Whether the study guide (SRC-15) may stay at repo root (Git-ignored) or be moved | Hygiene | User |
| OQ-12 | Git identity/remote confirmation | Version control | User |

## 8. Ten-stage execution plans

Format for each stage: objective · course basis · methods · research questions · required evidence · human tasks · Claude's role · visual outputs · documentation · acceptance criteria. "Human" = field tasks only the team can do. Every stage retains the rule: no invented evidence.

### Stage 1 — Source intake and service ecosystem
- **Objective:** Fix the boundary, vocabulary and requirements; inventory services and spaces; draft ecosystem with unverified links.
- **Course basis:** CM-01..CM-09, CM-13 (02a s6-16, s24-34; 02b s5-11; 02c s38-40; 03 p6, p8, p57).
- **Methods:** Source reading (done), public-route walk, official policy review, Invisible Service Game.
- **RQs:** RQ01 (partial), RQ10 (desk).
- **Required evidence:** Official pages (SRC-07..09, 14) with dates; list of physical/digital resources and spaces; instructor answers.
- **Human:** OQ-01..OQ-04, F0-1..F0-3, F1-1, F1-4.
- **Claude:** Ecosystem draft and inventory template from verified sources only; mark each link dashed; deliverables/01-ecosystem.md next.
- **Visuals:** Ecosystem network (extend deliverables/diagrams/01-ecosystem-hypothesis.mmd), service inventory table.
- **Docs:** Setup report (this), 01-ecosystem.md, assumption register.
- **Acceptance:** Every course concept mapped (done) **and** scope approved or flagged pending; each node tagged REPORTED/PUBLIC-SOURCE/UNKNOWN.

### Stage 2 — Stakeholders and service system
- **Objective:** Identify user and provider groups, ownership, authority and dependencies per branch.
- **Course basis:** CM-04..CM-09 (02b s5-8; 02c s3-12, s38-41).
- **Methods:** Stakeholder ecosystem map; PPPT+ matrix; process inventory; RACI only for confirmed roles.
- **RQs:** RQ01, RQ04, RQ07-09.
- **Evidence:** Policy documents; provider interviews or org charts; role confirmations.
- **Human:** F0-2, F3-2 (early subset), F4-1.
- **Claude:** Draft matrices and staff question lists; maintain UNKNOWN cells; no names.
- **Visuals:** Stakeholder onion + network; PPPT+ matrix; process inventory.
- **Docs:** 02-stakeholders-processes.md.
- **Acceptance:** Both user and provider views present for each branch; ownership gaps listed; zero invented roles.

### Stage 3 — Field research
- **Objective:** Collect real evidence covering branches, normal vs peak, user vs provider.
- **Course basis:** CM-10..CM-13, CM-21, CM-27 (02c s36-37; 03 p16-33).
- **Methods:** Contextual interviews, observation scans, signage audit, task walkthroughs, optional diaries/focus group/survey (field plan waves 2-3).
- **RQs:** RQ01-RQ10.
- **Evidence:** Anonymised E-IDs; scan sheets; walkthrough records; sampling log; contradictions.
- **Human:** All of Waves 2-3; same-day anonymisation.
- **Claude:** Instruments, coverage tracking, synthesis of *supplied* anonymised notes, counts from supplied sheets only.
- **Visuals:** Method × RQ coverage matrix; matched-time scan small multiples (real data only); service safari flows; affinity clusters.
- **Docs:** 03-research.md; evidence register.
- **Acceptance:** Each main branch has user-side and provider-side accounts or a documented gap; limitations stated; counts reconcile.

### Stage 4 — End-to-end as-is journey
- **Objective:** Trigger-to-resolution journeys with branches, switching, recovery.
- **Course basis:** CM-14 (02c s2, s15, s18; 03 p54).
- **Methods:** Journey mapping from walkthroughs; compare normal/peak, novice/frequent where evidenced.
- **RQs:** RQ02, RQ06-RQ09.
- **Evidence:** Walkthrough records, interviews, observation.
- **Human:** F4-1 staff check; validation sessions with 2-3 students.
- **Claude:** Draft maps from E-IDs; flag cells lacking evidence.
- **Visuals:** Macro journey + branch journeys (before/during/after), editable source.
- **Docs:** 04-journey.md.
- **Acceptance:** Trigger to resolution/abandonment covered per branch; every cell cites evidence; ≥1 staff check.

### Stage 5 — Fragmentation and conflicts
- **Objective:** Find where continuity breaks and why.
- **Course basis:** CM-18..CM-20 (02a s14-15, s37; 02c s24-25, s41, s43).
- **Methods:** Handoff matrix; root-cause tree; conflict map; causal-loop hypotheses with counterexamples.
- **RQs:** RQ04, RQ05, RQ07, RQ11.
- **Evidence:** Journey and staff-verified process; policy vs practice comparisons.
- **Human:** Resolve contradictions; verify causal links with staff.
- **Claude:** Draft register and diagrams, label each edge verified/hypothesis; challenge interpretations.
- **Visuals:** Fragmentation register, handoff diagram, root-cause tree, causal loop (signs, delays).
- **Docs:** 05-fragmentation.md.
- **Acceptance:** Each priority FR: mechanism, actor, evidence, uncertainty, level (touchpoint/service/system); symptom distinguished from cause.

### Stage 6 — HMW and as-is blueprint
- **Objective:** Evidence-linked HMWs; full baseline blueprint.
- **Course basis:** CM-15..CM-18, CM-22 (02c s18-25, s44; 03 p83).
- **Methods:** HMW writing; blueprint per branch on shared stage columns; node/arrow register; provider verification.
- **RQs:** RQ11.
- **Evidence:** Verified processes; FRs.
- **Human:** Staff verify backstage/support rows.
- **Claude:** Build blueprint with 5 layers, 3 lines; state "no direct frontstage interaction" where true; grey/dashed unverified nodes.
- **Visuals:** Wide SVG/HTML blueprint, macro + branch sheets.
- **Docs:** 06-as-is-blueprint.md; node and arrow registers.
- **Acceptance:** Coherent end-to-end; no orphan nodes; gaps visible; HMWs solution-free.

### Stage 7 — Improvement opportunities
- **Objective:** Compare interventions and pick one fragmentation.
- **Course basis:** CM-23, CM-25 (03 p76-114; 02c s30).
- **Methods:** Options at policy/process/space/communication/technology levels, plus "improve existing process" and "do nothing"; idea portfolio; weighted matrix with sensitivity (weights need approval).
- **Evidence:** Stage 5-6 outputs; feasibility conversations.
- **Human:** Team decision; staff feasibility check.
- **Claude:** Options, trade-offs, scoring *with stated rationale*; recommend but do not decide.
- **Visuals:** Opportunity map; portfolio; matrix.
- **Docs:** 07-opportunities.md; DEC entry.
- **Acceptance:** Selection explicit; rejected options recorded; weak evidence not hidden by scores.

### Stage 8 — One-fragmentation redesign
- **Objective:** Specify new operating flow and to-be blueprint.
- **Course basis:** CM-18, CM-24 (02c s24-25; 03 p118-131, p152).
- **Methods:** Co-design with staff; desktop walkthrough; SOP; service artefacts.
- **Evidence:** Selected FR; staff input.
- **Human:** Co-design session(s); owner confirmation.
- **Claude:** Draft SOP, flows, delta; design exceptions, fallback, recovery.
- **Visuals:** Proposed flow, to-be blueprint, as-is/to-be delta.
- **Docs:** 08-redesign.md.
- **Acceptance:** Each new touchpoint has owner, exception path, fallback, accessibility route; remaining fragmentation stated.

### Stage 9 — Validate and iterate
- **Objective:** Test and revise without overclaiming.
- **Course basis:** CM-24, CM-26 (02c s32; 03 p118, p128).
- **Methods:** Scenario walkthroughs (peak, break, no phone/network, stale info, staff absent); metric definitions.
- **Human:** Run tests, record actual outcomes.
- **Claude:** Scripts, issue log, iteration; only report supplied results.
- **Visuals:** Scenario matrix; revised blueprint.
- **Docs:** 09-validation.md.
- **Acceptance:** Results (or explicit "untested") for each scenario; no impact claims without measurement.

### Stage 10 — Poster and final submission
- **Objective:** Evidence-backed visual story plus full documents.
- **Course basis:** CM-28 (no course source).
- **Methods:** Analyse supplied references; design panels per methods/04; QA against rubric.
- **Human:** Provide exports, rubric, size; print check.
- **Claude:** Poster plan and source; claim-to-evidence audit.
- **Visuals:** Poster, full blueprints.
- **Docs:** 10-final-submission.md; evidence appendix.
- **Acceptance:** Every claim traceable; readable at print size; limitations shown; rubric reconciled.

## 9. Field work needed from the team (headline)
Full detail: [research/04-field-execution-plan.md](../research/04-field-execution-plan.md). Immediate: F0-1 (ask instructor), F0-2 (staff permission), F0-3 (Invisible Service Game), F0-4 (pilot interview), F1-4 (team walkthroughs). Then observation scans, 12-16 student and 4-6 provider interviews, task walkthroughs.

## 10. What Claude did **not** do
No fieldwork evidence created; no solution selected; no app assumed; nothing pushed or published; no sources transmitted externally; blocked links not re-fetched.

## 11. Version-control note
The folder was not a Git repository at the start of this session. The pasted commands (`git init -b main`, status, add, stage-stat, commit) are local only; `.gitignore` excludes PDFs, `sources/local/**` and `research/private/**`. No push has been performed. Remote given: `https://github.com/PrathyushaKalluri/service_design_library_project.git` — the README warns to push only if course/ethics rules allow and the repo should be private; confirm before any push.

## 12. Next steps (immediate)
1. Team/instructor: answer OQ-01..OQ-06.
2. Team: provide Behance/Canva exports and poster spec.
3. Team: obtain staff permission; schedule wave 1-2.
4. Claude (next session): Stage 1 deliverable `deliverables/01-ecosystem.md` using verified public facts; refine question guide after pilot.
