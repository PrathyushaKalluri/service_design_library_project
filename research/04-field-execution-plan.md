# Field research execution plan (v1.0, 2026-11-24)

Status: PROPOSED. Nothing here has been executed. Numbers are targets, not results. Team size, dates and permissions are **UNKNOWN** (see OQ list in deliverables/01-setup-report.md §9) and must be filled in before fieldwork.

Course basis: 12-15 contextual interviews across roles on *actual* experiences; observation of real service interactions in libraries; optional focus groups and diaries; expert interviews (SRC-02c s37). Methods: SRC-03 p16, p20, p23, p24, p30, p33.

## 1. Guardrails (apply to every task)
- Permission first: library/facility staff approval for observation and for any staff interview; ask instructor whether campus ethics/IRB-type approval applies (OQ-06).
- Overt, voluntary, no covert recording, no faces, no audio of speech, no roll numbers/GPA/names, no entering private rooms or touching belongings.
- Label every note: first-level (what I saw/heard) vs second-level (what I think) — SRC-03 p12-13.
- Raw notes in `research/private/` only (Git-ignored). Shared evidence register gets anonymised extracts only.
- Never use real credentials in digital walkthroughs; staff/test account or screenshots of error states only.
- Retrospective accounts of exam periods are labelled RETROSPECTIVE; do not call them measured.

## 2. Roles (fill names locally, not in Git)
| Role | Duty |
|---|---|
| Field lead | Permissions, schedule, daily debrief, evidence IDs |
| Interviewer ×2 (rotating) | Run interviews; second person cross-checks leading questions (SRC-03 p23) |
| Note-taker | First/second-level notes; consent log |
| Observer pair | Independent zone counts at the same times; reconcile (inter-rater check) |
| Evidence clerk | Same-day anonymisation, E-ID assignment, register update |
| Claude | Prepares instruments, checks coverage, synthesises *only* supplied anonymised notes |

## 3. Sequenced task list (priority order)

### Wave 0 — Before leaving the desk (Claude + team, ≤2 days)
| ID | Task | Owner | Output |
|---|---|---|---|
| F0-1 | Ask instructor OQ-01..OQ-06 (scope, rubric, poster, ethics, dates, team size) | Field lead | Written answers → DEC log |
| F0-2 | Request permission from the Librarian/Head of Library for observation, staff interviews, floor-plan use | Field lead | Permission record (kept privately) |
| F0-3 | Run the Invisible Service Game once per branch (SRC-02b s2-5) to generate hypotheses and staff questions | Whole team | Annotated hypothesis list |
| F0-4 | Pilot the interview guide on 2 friendly students; fix leading/closed questions | Interviewers | Revised guide |
| F0-5 | Print consent script, scan sheets, space-inventory sheet | Evidence clerk | Kit |

### Wave 1 — Desk and public-route baseline (Claude + team)
| ID | Task | Output |
|---|---|---|
| F1-1 | Re-read SRC-07/08/09/14 for current hours, circulation hours, e-resource access, room rules; note date and what is silent (workspace hours, room booking, overflow, ILL) | Policy-baseline sheet, PUBLIC-SOURCE entries |
| F1-2 | Verify each reported item C01-C10 as VERIFIED / CONTRADICTED / UNKNOWN | Assumption register (setup report §6) updated |
| F1-3 | Desk research: seat-claiming, acoustic zoning, learning commons, group-room no-show policies; YPT features (SRC-10/11) with query log | Benchmark matrix draft |
| F1-4 | Team autoethnography: each member completes one *public* task end-to-end (search catalogue, find reading room, try database from on-campus and via VPN) with first/second-level notes (SRC-03 p10) | Walkthrough records (task template) |

### Wave 2 — Spatial and service walkthrough (team)
| ID | Task | Sample | Output |
|---|---|---|---|
| F2-1 | Space inventory: every zone students may use (reading room, library floors, common workspace, conference rooms, labs *only if public*, overflow classrooms when open) | All accessible zones | Space inventory sheet; schematic with zone codes |
| F2-2 | Signage/cue audit: photos of signs, rules, booking notices (no people in frame) | All zones | Evidence cards |
| F2-3 | Observation scans: ≥6-8 blocks of 20-40 min; each block = scan at start, middle, end; same zones, matched weekday/time bands; include evening and late (only where permitted) | 6-8 blocks, 2 observers each | Scan sheets: occupied / empty-with-claim-cue / empty-unclaimed / unusable / unknown; sum must equal counted seats |
| F2-4 | Exam/quiz window: if one occurs during the project window, add ≥2 extra blocks and 2-3 student intercepts about the overflow classrooms; otherwise collect retrospective accounts in interviews | as available | Tagged NORMAL / PEAK / UNKNOWN |

### Wave 3 — Interviews and task walkthroughs
| ID | Task | Target | Notes |
|---|---|---|---|
| F3-1 | Student contextual interviews (15-25 min) with last-incident focus; Questions A-D from research/02 | 12-16 | Coverage grid below; recruit through voluntary channels and not only friends |
| F3-2 | Provider interviews (20-30 min), questions E from research/02 | 4-6: circulation/e-resources, facilities/housekeeping, security, room scheduling/academic office, IT support, lab representative if relevant | If a role is unreachable, record the gap — do not infer the process |
| F3-3 | Task walkthroughs (integrated into interviews where possible): book search/reserve/pickup; reference-only thesis/archive request; external-resource request (does a path exist?); database access on/off campus; group room request; finding a seat | ≥1 per branch | Success / partial / failed / abandoned; step sequence; handoffs |
| F3-4 | Optional diaries (2-4 students, 1-2 days) and one focus group | optional | Only if exam window reachable or conflict norms need group discussion |
| F3-5 | Optional short survey (5-8 items) | 30-60 responses | Descriptive only, after qualitative themes; report denominator and bias |

### Wave 4 — Verification (before Stage 4-6 gates)
| ID | Task | Output |
|---|---|---|
| F4-1 | Staff check of the draft process map (one correct-me session per branch) | Verified / corrected nodes |
| F4-2 | Contradiction log: policy vs practice vs report | Input for fragmentation register |
| F4-3 | Coverage review: which RQs lack evidence? | Gap list that gates Stage 4 |

## 4. Student sample coverage grid (targets; record actuals)
| Dimension | Aim to include |
|---|---|
| Programme level | UG, PG, research students |
| Study situation | Hostel single room / shared; lab access / none; group-project-heavy / individual |
| Library use | Frequent, occasional, non-user (why not?) |
| Study mode preference | Silence, music/headphones, discussion, food; virtual co-study user (YPT or similar) |
| Access needs (voluntary) | Mobility, sensory, or other; offered, never required to disclose |
| Time-of-use | Day, evening, late-night, exam-period users |
Report actual n per cell. Do not claim representativeness.

## 5. Method-to-RQ coverage
| RQ | Wave 1 desk | F2 scans/audit | F3 student int. | F3 provider int. | F3 walkthrough | Gap if missing |
|---|---|---|---|---|---|---|
| RQ01 inventory/ownership | ● | ● | ○ | ● | | Provider access |
| RQ02 why a place | | ○ | ● | | | — |
| RQ03 usable capacity | | ● | ○ | ○ | | Need matched scans |
| RQ04 claiming | | ● | ● | ● | | Policy owner |
| RQ05 suitability | | ● | ● | ○ | | — |
| RQ06 alternatives/equity | | | ● | ○ | | Hostel/lab voices |
| RQ07 exam overflow | ● | ○ | ● | ● | | Exam window |
| RQ08 books/archive/ILL | ● | | ● | ● | ● | ILL existence |
| RQ09 digital access | ● | | ● | ● | ● | Test account |
| RQ10 culture/YPT | ● | | ● | | | — |
| RQ11/12 later stages | | | | | | Stages 5-9 |
● primary, ○ supporting.

## 6. Daily routine
1. Morning: confirm permissions, scan zones list, pairings.
2. Fieldwork. 3. Same day: anonymise, assign E-IDs, register update. 4. 15-min debrief using research/03 questions (saw vs inferred; what contradicts; whom did we miss). 5. Send Claude only anonymised extracts when the team approves.

## 7. Stop / escalate conditions
Participant withdraws or shows distress → stop, no notes kept if requested. Staff objects → stop observation, record. Safety or privacy issue → stop and inform instructor. Any pressure to track individuals → decline.

## 8. Gate for leaving Stage 3
Each main branch has ≥1 user-side and ≥1 provider-side account (or a documented gap); matched scan windows exist or peak is flagged retrospective; contradictions logged; evidence IDs complete.
