# 02 — IIITH Library service ecosystem: end-to-end map (library-focused)

Version 1.0 | 2026-11-26 | Stage 1-2 | Status: DRAFT, document-based. **Scope rule (DEC-010):** only what the library does, and only the Option 16 brief and challenge. Other units (CFS, IT, academic office, security, finance) appear only as **boundary nodes** where a library service depends on them; we do not investigate their internals.

Sources: library website captures and manual in `sources/library/` (SRC-19, captured 2026-11-26; manual file dated 10 Oct 2026). Citation form: `[Manual]`, `[Rules]`, `[Rules-Desktop]`, `[FAQ]`, `[Hours]`, `[Guidelines]`, `[ReqForm]`, `[Home]`, `[Collections]`, `[e-Journals]`, `[e-Books]`, `[OA]`, `[Events]`, `[OPAC]`, `[HelpPortal-Books]`, `[HelpPortal-Projects]`, `[NewArrivals]`, `[Theses]`, `[Team]`.
Tags: **PS** public/library document · **RP** team-reported · **UK** unknown · **H** hypothesis. Documents describe *intended* service; practice is unverified.

## 1. The library's own organisation (who runs what)
| Unit | Role per documents | Source |
|---|---|---|
| Library Advisory Committee (LAC) | Appointed by the Director. Chair = faculty in-charge; faculty members; Deputy Librarian as member secretary (manual). Team page lists a Chair, 3 faculty members, and the Librarian as Secretary & Convener. Guides policy, approves procurement of print and e-resources, reviews budgets and staff strength, recommends development plans to management. Meets **at least three times per semester**; minutes within 8 days. | [Manual], [Team] |
| Librarian + 3 Assistant Librarians + Library Assistant (+ intern) | Library management and operations; roles only are used in this project | [Team] |
| Acquisition section | Compiles requests, checks duplication, submits to LAC, orders after approval, certifies invoices to finance | [Manual] |
| Cataloguing / technical processing | Accession number, AACR2 catalogue entry in LIBSYS, Dewey Decimal call number that "guides the user to the appropriate shelf" | [Manual] |
| Circulation section ("Front Desk") | Registration, issue/return, user statistics, overdue notices, fines, no-dues certificates | [Manual] |
| Reference section | Reference desk, reference collection (not for loan), theses, competitive exam books | [Manual], [Rules] |
| Periodicals section | Print journal subscriptions, receipts, reminders, back volumes | [Manual] |
| Library security | Holds items forgotten at closing; confirms ownership (lost and found) | [FAQ] |
**Contradiction:** LAC frequency — manual "at least three times in each semester" vs team report "quarterly" (R-28). Deputy Librarian post appears in the manual but not on the team page.

## 2. Service catalogue (everything the library offers or the brief assumes)
| ID | Service | What the documents say | Brief link | Status |
|---|---|---|---|---|
| LS-01 | Membership and identity | Students, faculty, staff, family (family card applied to LAC Chair); ID card essential for all services; lost ID → report and block | — | PS |
| LS-02 | Entry and presence | Open access (open stacks); personal books/printed material not allowed in main library; library not responsible for items left; ID mandatory | Room hoarding (belongings) | PS; bag rule, laptop token, biometric RP only |
| LS-03 | Hours | Mon-Sat 9 AM-midnight; Sun/holidays 10 AM-5 PM; 359 days; end-sem exams to 1 AM; circulation 10 AM-8 PM; Sun/holidays returns & renewals | Exam periods | PS, with contradictions (§5) |
| LS-04 | Discovery | Web OPAC (search, browse, new additions, ISBN/accession search, My Account); Dewey call numbers; new arrivals monthly lists; publisher catalogues on notice board opposite counter; reference desk | Confusing procedures | PS |
| LS-05 | Borrowing (issue) | Collect in person at circulation counter with ID; "fully automated" LIBSYS + RFID; loan limits by category | Book reservations | PS; practice (paper card, roll number, ID retained, biometric) RP |
| LS-06 | Reservation (holds) | Only via Web OPAC, only when book is on loan; max two; collect within 24 h of intimation else cancelled | **Physical book reservations** | PS; how "intimation" is sent UK |
| LS-07 | Return, renewal, fines, loss, no-dues | Return at counter in hours; renewal once, bring the book; fines Rs 1/day (15 days) then Rs 2/day; online payment + submit receipt; loss → replace; no-dues certificate; overdue email reminders | — | PS, contradictions (§5) |
| LS-08 | Book request / acquisition | Online form (institutional email + password), <= Rs 2000 each, 4 weeks Indian / 6-8 weeks foreign; LAC approval before ordering; book exhibitions each semester start; faculty urgent online purchase route | Confusing procedures; brief's "ILL" gap | PS; requester notification UK |
| LS-09 | Reference collection and theses ("archives") | Reference books not for loan (PhD exception with faculty recommendation); theses and project reports reference-only, photocopy allowed; theses list online | **Physical archives** | PS |
| LS-10 | Print journals and magazines | Subscribed list with shelf locations (e.g. D1, D2); 4 newspapers | — | PS |
| LS-11 | Digital resources | e-journals (IEEE, ACM, Springer, ScienceDirect, JSTOR, SCOPUS, etc.), e-books (core textbooks, PACKT, ACS, LNCS), databases (IndiaStat, Manupatra, EPW RF), e-magazines incl. Harvard Business Review via Edzter; user guide per resource; open access list; fair-use rules (no bulk download); off-campus via VPN ("Get VPN details" link) | **Digital research database access** | PS; onboarding and support route UK |
| LS-12 | Library computers | For e-journals/e-resources and academic use; strict desktop policy; report faults to staff | — | PS; number and use UK |
| LS-13 | Reading room | First floor, **54 seats** [Manual p.10, 'Reading Room Facility': 'seating capacity of 54 users'], for users' own books; hours "Open 24x7" [Hours] vs "9 AM-3 AM" [FAQ]; 4 newspapers | Room hoarding; quiet zone; exam periods | PS |
| LS-14 | Study seating in main library | Not described (no seat count, zoning, or seat rules) | Room hoarding; noise | **UK** |
| LS-15 | Group study rooms and booking | **No group room or booking service in any library document.** Reported rooms are outside the library (R-22) | **Group study room bookings** | Absent from library service (PS by absence; confirm) |
| LS-16 | Inter-library loan | **Not offered in any document.** Manual aims "to ensure networking among the libraries of similar organizations"; inbound visitor reference access exists (no borrowing) | **Inter-library loans** | Absent (confirm) |
| LS-17 | Reprography | Print/Xerox service as per copyright | Archives (photocopy) | PS |
| LS-18 | Communication and help | Website, FAQ, email library@iiit.ac.in, notices, overdue emails, Help Portal project "Books" (Library Office members; snapshot shows 0 open, 0 closed issues), events (book exhibitions, MLISc visits) | Confusing procedures | PS |
| LS-19 | Stock verification and collection care | 100% verification every 5 years by LAC-appointed team; tolerated loss 5 per 1000 | — | PS |

## 3. End-to-end lifecycle (one student, all branches)
Stages follow the course's before > during > after (02c s2).
| Stage | Student does | Library touchpoints | Backstage / support (library) | Boundary dependency |
|---|---|---|---|---|
| B1 Need arises | Course, project, exam prep, research | — | — | Course lists (academic) |
| B2 Learn what exists | Website, FAQ, OPAC, new arrivals, peers | Website pages, notices, user guides | Who maintains pages UK | — |
| B3 Decide channel | Physical book, e-resource, study seat, reading room | Hours page/FAQ | — | — |
| D1 Get in | Enter with ID; bags/laptop handling (RP) | Entrance, security, rules | Entry records (RP) | Security staff (boundary) |
| D2a Find book | OPAC search → call number → shelf (open access); ask reference desk/helper | OPAC, call number, shelf signs, helpers | Cataloguing, shelving, stock accuracy | LIBSYS host/network (IT boundary) |
| D2b Book not available | Reserve (if on loan) or request purchase | OPAC My Account; request form | Acquisition → LAC approval → vendor → accession → catalogue → shelf | Finance (boundary), vendors |
| D2c Book not held anywhere | ILL? | **No touchpoint** | — | — |
| D3 Borrow | Issue at counter in 10-8 hours | Counter, ID, card/software/biometric (RP), RFID | LIBSYS circulation record | — |
| D4 Use digital | Campus network or VPN; user guide; download within fair use | Publisher sites, VPN page, Edzter, computers | Subscriptions, licence terms, usage stats | IT network/VPN (boundary); eSS Consortium; publishers |
| D5 Use archives | Locate thesis/reference item; read in library; photocopy | Reference desk, theses list, reprography | Custody, retrieval | — |
| D6 Study in place | Seat in library or reading room; break; leave | Seats, rules, silence, belongings, hours | Who manages seats/noise UK | CFS furniture/cleaning/AC (boundary) |
| A1 Return/renew | Return at counter in hours; renew with book; pay fine online + receipt | Counter, email reminders, payment link | Overdue notices, fine records | Online payment (finance boundary) |
| A2 Leave at closing | Exit; forgotten items to security | Closing announcement UK, security | Lost and found | Security (boundary) |
| A3 Exit institute | No-dues certificate | Counter | Clearance | Academic/admin (boundary) |
| A4 Feedback | Email, form, Help Portal, LAC via representatives? | library@ email, Help Portal | LAC review | Student Parliament (exists, RP/PS by event) |

Diagram source: [diagrams/02-library-lifecycle.mmd](diagrams/02-library-lifecycle.mmd).

## 4. Brief vs library reality (what the challenge actually touches)
| Brief element | Library reality from documents | Reading (service lens) |
|---|---|---|
| Physical book reservations | Exists, narrow: only for books on loan, 24-h pickup, max 2; issue in person 10-8 | Delivered service; friction likely in discovery, notification and counter hours (H) |
| Group study room bookings | Not a library service | **Unavailable service** inside library; demand displaced outside (R-22, R-31) |
| Inter-library loans | Not a library service; only aspiration in manual; purchase request is the substitute | **Unavailable service**; substitute is slow (4-8 weeks) and gated by LAC timing (H) |
| Digital database access | Extensive: subscriptions, guides, VPN, OA list, computers | **Poorly discovered service?** (R-12) — H |
| Room hoarding in exams | Reading room 54 seats; main library seats undocumented; library disclaims items left; security collects at closing; no seat/break rule | Rule and ownership gap for seat use inside library (H) |
| Noise: quiet vs group | Library is a silent space; no group zone inside; group areas just outside | Boundary conflict between silent library and adjacent unowned group space (H) |
| Confusing procedures for archives / repositories | Theses reference-only + photocopy; many repositories, each with its own guide; OPAC password rules differ | Information fragmentation across the library's own channels (partly **PS evidence**, §5) |

## 5. Contradictions inside the library's own documents (evidence, not hypotheses)
| C-ID | Topic | Version A | Version B | Version C |
|---|---|---|---|---|
| C-1 | Reading room hours | "Open 24 X 7" [Hours] | "09.00 am to 03:00 am (next day)" [FAQ] | — |
| C-2 | Exam hours | "upto 01.00 am … end semester examinations" [Hours], [FAQ] | Team notice: 9 AM-1 AM, Sundays 10 AM-1 AM (RP) | — |
| C-3 | Loan limits | Research Scholars 05, two months; no PGSSP [Manual] | Research Scholars full-time 10, part-time 05; PGSSP 02 [Rules] | — |
| C-4 | Lost book, out of print | "double of the cost" [Manual] | "present cost" [Rules], [FAQ] | — |
| C-5 | Fine payment | Online + submit receipt with name, roll no., signature [Manual] | Online link or digital payment at counter [FAQ] | — |
| C-6 | OPAC account | "no need to give Password" [FAQ] | Roll number + password, activation by email [SRC-18] | — |
| C-7 | Automation | "fully automated … LIBSYS" [Manual]; RFID [Home] | Paper card filled + ID taken + software + biometric (RP, R-13) | — |
| C-8 | Theses count | 1,749 [Collections] / 1,749 [Home] | 1,917 entries [Theses list] | 1,877 [Publications site] |
| C-9 | LAC meetings | ≥3 per semester [Manual] | Quarterly (RP) | — |
| C-10 | Summer borrowing fine | Rs 5/day, 2 books [Rules] | Standard Rs 1/2 [FAQ] | — |
| C-11 | Campus connectivity | "high-speed internet and wi-fi … anywhere in the campus" [Manual] | Parijat basement study area has no LAN/Wi-Fi (RP, R-11) | — |
Interpretation (H): the library's information layer (LS-18) is itself fragmented: different pages give different rules. Whether students are affected is unverified.

## 6. Fragmentation candidates ranked against the brief's pain points (H, to test)
| FR | Where continuity may break | Brief pain | Evidence now | Test |
|---|---|---|---|---|
| FR-01 | **Information layer:** hours, reading room, loan rules, OPAC password and fines differ across library pages; no single source of truth | Confusing procedures; exam periods | C-1..C-6 (PS) | Ask library which is current; ask students which they rely on |
| FR-02 | **Seat use in exam periods:** 54 reading-room seats (Manual p.10; not yet confirmed on site) + undocumented main seats; no rule on breaks/belongings; library disclaims items; security only acts at closing | Room hoarding | PS (rules), RP (C04, R-32) | Library policy on unattended seats; exam-night practice; student incidents |
| FR-03 | **Silent library vs group need:** no group zone or booking inside; groups move to adjacent spaces with no owner | Noise conflicts; group room bookings | PS (absence), RP (R-22, R-31) | Library view on group use; where conflicts occur |
| FR-04 | **Digital access discoverability and support:** many resources and guides, VPN link, but no documented onboarding or support route | Confusing digital procedures | PS + RP (R-12) | Onboarding, support route, usage stats |
| FR-05 | **Not-held resource path:** no ILL; purchase request needs LAC approval (meetings per semester) and 4-8 weeks; notification to requester undocumented; Help Portal "Books" shows no tickets | ILL; confusing procedures | PS | Request volumes, LAC cycle, notification |
| FR-06 | **Physical issue process:** documents claim full automation; reported practice duplicates records (card, ID, software, biometric) | Book reservations | PS vs RP (C-7) | Walk the counter process |
| FR-07 | **Archives:** theses reference-only, listing counts disagree; discovery path unclear | Archives procedures | PS (C-8) | Ask how a student finds and reads a thesis |
Ranking by brief fit (H): FR-01, FR-02, FR-03 (exam-period pain) > FR-04, FR-05 (access procedures) > FR-06, FR-07. **Revised in §9 after team answers.** Final choice after evidence (Stage 5).

## 7. Boundary nodes only (not to be investigated further)
CFS (furniture, housekeeping, AC, space allocation, security staff appear as Help Portal categories [HelpPortal-Projects]) · IT (network, VPN, LIBSYS hosting) · finance/accounts (payments) · academic office (classroom/workspace bookings, R-30) · eSS Consortium and publishers · vendors · Student Parliament. For each we record only: what the library needs from it, and who in the library asks.

## 8. Corrections to earlier notes
In 01d I marked "54-seat reading room", "Reading Room 24x7" and the "2026 Library Manual" and "LAC" from the earlier pasted analysis as not found. They are present in the manual and the Working Hours page captured today. 01d is superseded on those points.

## 9. Update 2026-11-26 — team answers (R-33..R-43, REPORTED)
**New or corrected service facts**
| Item | Report | Effect on map |
|---|---|---|
| Study places | Library = reading rooms (own material only, groups allowed, silent) + study areas (benches by the racks). Workspace is not library | LS-13/LS-14 confirmed as the library's two study services; workspace = boundary |
| Noise | No noise conflicts seen; librarian agrees (R-35) | Brief's "noise conflicts" not observed at IIITH so far |
| Belongings | Left anywhere in exam weeks, for many reasons; nobody seen acting (R-33) | FR-02 supported by team observation; still single-source |
| Not-held book | Email request → reply → bought → ~14 days to register before issue (R-36); web form/OPAC route for <= Rs 2000 not tried (R-42) | LS-08 has two request channels; extra 14-day backstage step after arrival (accession, cataloguing, tagging per manual) |
| Document delivery | Users email librarians for papers they cannot access; librarians download and send (R-39) | **New informal service LS-20**, the nearest thing to ILL; email-based, untracked (Help Portal shows no tickets) |
| Computers | Only for e-resources; not placement assessments (R-38) | LS-12 unchanged; placement use = boundary, not library |
| Rules learning | Website, friends, staff correction only (R-37) | No onboarding touchpoint (LS-18 gap) |
| Journals/theses | Non-research students do not know how to access (R-41) | Gap may be awareness or no need; test with students |
| Deliverables | Poster + service blueprint mandatory (R-43) | Course requirement |

**Revised fragmentation ranking (H; reason)**
1. **FR-02 Seat use in exam periods** — the brief's "hoarding" matches team observation; no rule, no actor, library disclaims items. Highest pain fit.
2. **FR-05 Not-held resources** (purchase request + informal document delivery) — real journeys exist: two or three request channels (email, form, OPAC), long backstage (LAC approval, procurement, ~14-day registration), no tracking; it is the library's substitute for the brief's ILL.
3. **FR-01 Information and onboarding** — contradictions in documents plus rules learnt by correction; cuts across all branches.
4. **FR-04 Digital access discoverability** — rich offer, low awareness among non-research students; may be "not needed".
5. **FR-06 Counter process**, **FR-07 Archives** — lower pain.
6. **FR-03 Quiet vs group** — **downgraded**: no conflict reported by students or librarian. Keep in the map as a brief item checked and not found (an honest finding once more students confirm).

## 10. Update 2026-11-26 — reading-room signage and librarian view (E-001..E-004)
- The library **has a rule**: do not reserve seats with belongings (E-002), keep belongings with you, library not responsible for loss (E-001, E-002). Reading room also requires "pin drop silence", no phones/food, and signing a Visiting/Gate Register (E-001).
- A single team photo shows several carrels with belongings and nobody present (E-003); one moment only.
- The librarian says "everything is fine" (E-004).
**Service reading (H):** FR-02 is sharpened from "no rule" to **"a frontstage rule with no backstage"**. In blueprint terms, the notice is Physical Evidence, but there is no Frontstage action (nobody checks seats or releases them), no Backstage process (no time limit, no record), and no Support process (no policy owner beyond the sign). The student who finds a claimed seat has no recovery route; the library's stated responsibility ends at "not responsible for loss". The provider's own signage contradicts "everything is fine": the problem is known but not owned as a service process.

## 11. Update 2026-11-26 — severity check and correction
- **Correction (LS-20):** emailed paper requests are fulfilled from IIITH's **own subscriptions** (as reported), so they are *mediated access* (staff download for a user who could not), not a substitute for inter-library loan. ILL = borrowing a book or getting an article copy from **another library** for something your library does not hold. The library's only documented route for not-held items remains the purchase request (LS-08). Whether librarians ever source items from outside libraries is UNKNOWN.
- **FR-02 severity lowered (H):** team reports that claimed seats rarely block anyone because many study places exist (R-44). The rule-without-backstage pattern remains true, but student impact may be low. Needs confirmation from students outside the team, especially in exam weeks.
- **Belongings email** = workspace → boundary (R-34 corrected).
- **Team and librarian report no problems (R-45, E-004).** Treated as data: a low-complaint service can still hold invisible costs (manual and duplicated work, untracked email requests, waiting time, unawareness). Next evidence should come from non-team students (non-users, first-years, research scholars), not from more opinion questions.

## 12. Update 2026-11-27 — brochure (SRC-21)
- C-1 now: reading room **9 AM-3 AM** in FAQ and brochure vs **24x7** on Working Hours page (2 sources vs 1).
- Bag rule is now PS: bags and belongings kept at a **property counter near the entrance**; visitor's register signed every time; no personal/issued books in stack area; silence, mobiles off; belongings not to be left unattended.
- Draft blueprint v0: deliverables/06-as-is-blueprint-draft-v0.md. Student survey: research/13-student-survey.md.

## 13. Update 2026-11-28 — inter-library loan exists (R-46, REPORTED)
- **Correction to LS-16 and §11:** ILL is **offered but undocumented**. When a student or faculty member cannot access a paper, the library consults other institutions and returns a digital or printed copy depending on copyright (R-46). Together with R-39 this is one service with two branches: (a) own subscription, staff download and send; (b) not held, sourced from another institution (ILL).
- Service reading: this is an **invisible service**, not an unavailable one. No page, form, status or notification exists for it; survey E-005: 6 of 11 did not know they could ask staff for a paper, 1 had used it.
- Brief-vs-reality row "Inter-library loans" changes from "Unavailable service" to "Exists informally; poorly discovered". FR-05 (not-held resources) strengthens; demand still unproven in a sample without research scholars.
- To confirm with librarian: partner libraries or networks (DELNET?), request channel, typical wait, cost, copyright rule for digital vs print, volume by user group.
