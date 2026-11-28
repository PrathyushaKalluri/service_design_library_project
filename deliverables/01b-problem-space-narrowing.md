# 01b — Dissecting Project Option 16 and narrowing the problem space

Version: v1.0 | Date: 2026-11-24 | Stage: 1 | Status: **PROPOSED for team decision — not evidence, not a finding**
Inputs: instructor brief "Project Option 16" (as pasted by the user, REPORTED); new team observations R-11..R-16 (REPORTED, unverified); course slides (SRC-02); [setup report](01-setup-report.md).

## 1. Why this is a service at all (course basis)

| Test from the course | Applied to Option 16 |
|---|---|
| A service helps the user achieve **value, not receive an object** (02a s33). IIITH itself "provides an opportunity for learning" rather than rooms and books (02a s34). | Nobody needs a book or a chair for its own sake; they need to *finish a task*: read something, prepare for an exam, do group work, find a paper. |
| A service is a **sequence of interactions** over time (02a s25-26). | Book issue alone is ≥8 steps (R-13); a study evening is search → travel → rules → settle → break → leave. |
| An experience is made by **people + process + technology + touchpoints + information + rules + time** (02a s27; 02b s5). | The same evening depends on people (helpers, housekeeping, security), rules (bags, silence, hours), technology (software, biometric, Wi-Fi/LAN, VPN), places and time. |
| **No product failed, the experience did** (02a s9). | Chairs, desks, the catalogue, the database licence can all "work" while the student still cannot read what they need. |
| **Backstage failure breaks a service whose visible parts work** (02a s35-36). | Closed classroom, unconfigured access, nobody owning exam-time decisions: invisible to the student until they arrive. |
| **Nobody designs the whole service → fragmentation** (02a s37; 02c s41). | Library, workspace, hostel basements, classrooms, IT licences are plausibly owned by different units (UNKNOWN). The student experiences them as one journey. |
| Don't jump to an app (02a s14-15). | Exam-night seat shortage may come from rules, ownership, opening policy or furniture; an app could miss all of those. |

Short answer: it is a service because the student's outcome (learning/research task done) is produced by a **chain of separately owned people, places, rules and systems**, and the pain appears at the **joins between them**.

## 2. Dissection of the brief

> "Redesign the multi-touchpoint service journey for utilizing campus library resources — from physical book reservations and group study room bookings to inter-library loans and digital research database access."
> "Students face friction during exam periods with room hoarding, noise conflicts between quiet study zones and group discussion areas, and confusing procedures for accessing physical archives or digital research repositories."

| Phrase | What it actually claims | What we know | What we must verify |
|---|---|---|---|
| "multi-touchpoint service journey" | One journey spans many touchpoints | The branches differ in owner and system (setup report §4) | Whether a student actually moves between them in one task |
| "physical book reservations" | Reservation exists | PUBLIC-SOURCE: OPAC reserves (SRC-07). Team report: issue is staff-mediated with paper card, ID card, software, biometric (R-13) | Is OPAC reservation used? Do students know? Which step causes friction? |
| "group study room bookings" | A booking process exists | Team report: workspace has **no timings**; conference rooms reportedly no limit (C02) | A booking may not exist → "unavailable" vs "poorly delivered" |
| "inter-library loans" | ILL exists | Nothing public confirms it | Existence, owner, volume |
| "digital research database access" | Access exists, students struggle | Subscribed resources, VPN (SRC-07); team report: HBR etc. exist, "most people don't know how to use it" (R-12) | Awareness vs access failure vs authentication failure |
| "exam periods" | Peak is when friction shows | Team report: classrooms open to ~2-3 AM (C06) | Calendar, actual decision process |
| "room hoarding" | Rooms/seats held without use | Team report: belongings on desks (C04) | Instructor's word. In the field use neutral wording; separate legitimate break from extended absence |
| "noise conflicts between quiet and group zones" | Adjacent zones with conflicting norms | Team report: silent area has strict rules, workspace none (R-15) | Where exactly the boundary is; who responds |
| "confusing procedures for physical archives or digital repositories" | Unclear steps | Reference-only theses PUBLIC-SOURCE; "code" for search is not understood (R-13) | Which procedures; written vs informal |

**Three clusters hide inside the brief:**
- **A. Getting a resource** (books, archives, ILL, digital): procedural clarity, discoverability, handoffs between student, helper, software, licences.
- **B. Getting a suitable place** (silent area, workspace, conference rooms, overflow classrooms, hostel basements): allocation of shared capacity, rules and norms, information about what is open and suitable.
- **C. Knowing the services exist and how to use them** (digital resources, computers): onboarding and awareness; usage is UNKNOWN (R-14).

## 3. What the new observations add (all REPORTED, unverified)

| ID | Report | Service reading (hypothesis) | Check |
|---|---|---|---|
| R-11 | Parijat (girls' hostel) basement study areas exist but have **no LAN or Wi-Fi** | A candidate alternative to the library lacks the infrastructure for digital study; alternative-space ownership (hostel/IT) differs from library. Digital resources depend on network | Hostel admin/IT; students; whether other hostels differ |
| R-12 | IIITH provides digital resources (e.g. HBR); most don't know how to use them | Entitlement exists but onboarding and discoverability may be missing → "unavailable vs poorly delivered": probably the latter | Interviews; library e-resource page; staff |
| R-14 | Library computers exist; usage and reasons unknown | Unknown demand; do not infer | Observation (aggregate), staff, interviews |
| R-13 | Book issue: ask staff to search → receive a code (not understood) → helpers locate book → staff take the book's card → student writes details (incl. roll number) → staff take ID card → entry in software → biometric → staff keep card; student takes book and ID card back | Hybrid manual+digital handoff chain: wayfinding code, duplicate recording (paper + software), identity capture; possible queue and training dependency | Walk the process with staff; compare to OPAC reservation (SRC-07) |
| R-15 | Silent library area: take only what you need, **no bags**, fixed timings. Workspace: **no timings** | Two adjacent spaces with very different rules; strict side may push demand to loose side (loop hypothesis, A-14 family); where bags and laptops go is unknown | Signage, staff, interviews, scans |
| R-16 | Option 16 text itself | Confirms the library topic is an **instructor-assigned option**, not a self-chosen scope | User to confirm full text/rubric |

## 4. Candidate problem spaces

| # | Problem space | Fit with brief | Evidence signals so far | Blueprint depth (frontstage/backstage/support) | Researchability in our window | Risks |
|---|---|---|---|---|---|---|
| P1 | **Getting and keeping a suitable study place, esp. in exam periods** (silent area, workspace, conference rooms, overflow classrooms, hostel basements) | Names "room hoarding", "noise conflicts", "exam periods" | C02-C09, R-11, R-15 (seven reports) | Rich: facilities, security, housekeeping, academic office, library; hand-offs at opening/closing | High for observation; medium for provider access; peak may not be observable | Dominated by seating; must not drop other branches from the broad map |
| P2 | **Borrowing a physical book end-to-end** (search → locate → issue → return) | Covers "physical book reservations" | R-13 (one detailed report); SRC-07 | Very clear 5-layer structure (card, helpers, software, biometric) | High: easy to walk with staff; observable | Not tied to exam-period friction; may be a **well-delivered but slow** service; narrower on fragmentation across owners |
| P3 | **Discovering and accessing digital research resources and computers** | Covers "digital research database access" | R-12, R-14 | Medium: IT + library; authentication, VPN | Medium: needs test account/demo; no credentials | Awareness issue may be more communication than service design; needs network context (R-11) |
| P4 | Exam-overflow classrooms only | Subset of P1 | C06 | Rich | Low unless exam window overlaps | Too narrow if exam not observable |
| P5 | Inter-library loan / archives | Named in brief | Nothing confirms existence | Unknown | Unknown | May not exist → drop as primary until staff confirm |

## 5. Provisional recommendation (for team decision, DEC-006)

**Problem space P1, framed as a service, not a seating problem:**

> *How a student finds, enters, keeps and leaves a suitable place to study — alone or in a group — when rules, owners and information differ across the library silent area, the common workspace and conference rooms, overflow classrooms and hostel study areas, especially in exam periods.*

Why P1:
1. It is the brief's first-named challenge and carries most of the team's reports.
2. It is the clearest case of **fragmentation across owners** (02a s37): different rules in adjacent spaces (R-15), network gaps in the alternative space (R-11), overflow decided elsewhere (C06).
3. It produces a rich blueprint: frontstage cues (signage, furniture, announcements) over backstage decisions (who opens rooms, cleaning, security) and support (keys/access, scheduling).
4. P2 and P3 stay on the broad ecosystem map and journey as **branch journeys** (the brief says investigate all; CLAUDE.md forbids silently discarding them). P2's issue process is a useful, cheap **practice blueprint** to learn the format with staff.

What P1 is **not**: it is not the chosen fragmentation (that follows Stage 5 evidence), not a seat-booking app, and not a claim that students misbehave.

### Switch rules (so the choice can be overturned by evidence)
Reconsider P1 and prefer P2/P3 if by the Stage 3 gate: (a) staff show a single clear owner and documented process for exam-time space decisions and few students report failed searches; or (b) the book/digital branches show more failed or abandoned journeys than the space branch; or (c) no matched-time observation is possible and provider access to spaces is refused while book/digital access is granted.

### What would make this decision wrong
Seats are merely scarce overall (a capacity problem, not a service problem); the instructor's rubric favours the resource-access branches; or most friction lies in hostel infrastructure outside the library's remit.

## 6. Immediate questions for the team (minimal)
1. Is "Project Option 16" the complete instructor text? Any rubric, deliverable list, poster size, deadline?
2. Is the book-issue description (R-13) first-hand and recent? Roughly when and which counter?
3. Which exact spaces do you call "library silent area" vs "workspace" (names/floors)? Is the workspace staffed?
4. Does the library bag rule come with bag storage, and where do laptops go?

## 7. Next
Team decision on P1 (record in DEC-006); then F0-1 (ask instructor), F0-2 (permissions), and walk the book-issue process once as a practice blueprint (not a deliverable). Do not start Stage 2 maps for P1 before the scope answer.
