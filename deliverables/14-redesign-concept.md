# Redesign concept: Tap, Find, Hold, Ask

Version 2026-11-29. Library-only scope (DEC-010). Builds on the fragment register and blueprint in [12](12-library-service-ecosystem-and-blueprint.md), the brief split in [13](13-brief-breakdown.md), the redesign points RP-01 to RP-52 in [10](10-reimagined-library.md), the audit in [11](11-fragment-points-audit.md) and the benchmarks in `research/16` and `research/17`.

> [!NOTE]
> **The promise:** *Tap in once, find any book or paper without asking twice, step away without losing your spot, and always know where your request stands.*
>
> This is a narrowing document. It takes the eight wishes we got from the client (our user) and the eight parts of the Option 16 brief, tests each against the evidence, and folds what survives into one concept with five core interventions. It says plainly what we'd drop and why.

---

## Contents

1. [The short version](#1-the-short-version)
2. [Wish by wish and brief part by brief part](#2-wish-by-wish-and-brief-part-by-brief-part)
3. [The concept](#3-the-concept)
4. [The five core interventions](#4-the-five-core-interventions)
5. [Mapped to the journey and the blueprint lanes](#5-mapped-to-the-journey-and-the-blueprint-lanes)
6. [The backstage redesign](#6-the-backstage-redesign)
7. [Phygital handoffs](#7-phygital-handoffs)
- [More to redesign, from other libraries](#more-to-redesign-from-other-libraries)
8. [Later and optional](#8-later-and-optional)
9. [Not doing, and why](#9-not-doing-and-why)
10. [Prioritisation: impact against effort](#10-prioritisation-impact-against-effort)
11. [Rollout in three phases](#11-rollout-in-three-phases)
12. [Risks, privacy and what we still don't know](#12-risks-privacy-and-what-we-still-dont-know)
13. [Sources](#13-sources)

---

## 1. The short version

The library's counter works. Everyone who issued a book did it in under five minutes, and the library has had LIBSYS and RFID since 2018 (R-47). What breaks is everything around the counter: a door that records one visit four or five ways and whose fingerprint reader doesn't work (SF-01, R-49), a laptop written down again on every visit (R-51), a "do not reserve seats" notice with nobody behind it (SF-13), a call number nobody explains (SF-07), and real services such as paper requests and inter-library loan that run out of one inbox with no front door (SF-30).

So the concept spends nothing on the counter. It fixes the door, the stacks, the desk and the request route, and it builds the backstage that makes each one stay fixed.

| | Core intervention | Fixes mainly | Client wishes it absorbs | Brief parts it covers |
|---|---|---|---|---|
| 1 | **Tap In**: one card tap at the door, laptop saved once | SF-01, SF-15, FP-19 to FP-22 | 1 entry, 2 laptop | (entry, F2) |
| 2 | **Find It**: call numbers you can read, a map from every catalogue record, shelves that match the catalogue | SF-07, SF-28, SF-08, SF-05 | 8 search and wayfinding | 1 reservations, 7 archives |
| 3 | **Hold It**: a desk with power and a visible "back by" time, a rule with a person behind it | SF-13, SF-06, SF-32, SF-19 | 4 charging and write-on desks, 6 hold a spot | 5 "room hoarding" |
| 4 | **Ask Once**: one request route for papers, ILL, purchases, holds, theses, access help and accessible formats, each with a status | SF-30, SF-24, SF-29, SF-17, SF-20, SF-31, SF-38, SF-11, SF-21 | 3 audiobook service, braille on request | 3 ILL, 4 databases, 7 archives, 8 repositories |
| 5 | **Backstage Loop**: one owner per page and process, returns that go back to the shelf fast, a fault log, and numbers that reach decisions | SF-16, SF-02, SF-14, SF-39, SF-23, SF-22 | 5 kiosks (reshaped), 7 backstage | 1 reservations (pickup), all parts (data) |

The **listening and accessible reading corner** (wish 3) is a physical addition in its own right: an audiobook service open to every student, and braille produced on request. It's listed with intervention 4 because the request route is what keeps it stocked.

**What we'd drop or reshape:** conveyor belts for issue (drop; there's no queue), face entry as the default (reshape to opt-in, phone-held, and only in the new building), digital note screens (drop; keep write-on film), and LED shelf lights and shelf robots (drop; use a map link and the RFID wand the library already has). The audiobook service and on-request braille stay in, as the team decided. Reasons are in [section 9](#9-not-doing-and-why).

---

## 2. Wish by wish and brief part by brief part

Each row says what the wish solves, who it helps, whether IIITH can do it, what can go wrong, the smallest version worth piloting, and our call. Survey numbers are from the team's survey (n=11: 6 B.Tech or dual degree, 5 M.Tech, no research scholars or faculty), shown as counts.

### 2.1 The client's eight wishes

#### Wish 1. Easier entry: QR, ID card or face, like DigiYatra

| | |
|---|---|
| **Fragments it solves** | SF-01 (four or five records for one visit), SF-15 (entry tech owned by three units), SF-41 (visitor let-in step unwritten), FP-19 to FP-22 in the audit, and part of SF-27 (handwriting is a barrier for some disabled users, FP-73) |
| **Evidence** | 6 of 11 had a delay or confusion at entry or exit. 3 of 11 weren't sure which record counted. 1 of 11 lost a laptop token with no route to recover the bag. The biometric reader doesn't work right now (R-49), so the door already runs on paper. No benchmark library in `research/16` asks for three proofs at the door |
| **User value** | Faster, no doubt about which step counts, no writing every visit. The bigger value is fewer steps, not fancier ones |
| **Who benefits** | Every visitor on every visit, so UG and PG students most by volume. Differently-abled users (no handwriting, no reaching a fingerprint pad). Desk staff and security (one record to read instead of four) |
| **Feasibility** | ID card tap or barcode scan is cheap and fast: the institute ID already exists, LIBSYS has a member record per person, and many Indian library systems ship a gate-register module (check with the LIBSYS vendor). IIT Ropar uses one smart card as both institute ID and library card; IIT Roorkee planned one RFID card for campus entry, library and fines. Owner: librarian, with security and IT as boundary partners (the gate record belongs to security). Face entry is a different scale: cameras, a matching service, a consent process, a DPDP-compliant data notice, and IT and security sign-off |
| **Risks** | Face recognition is biometric personal data. Under the DPDP Act 2023, consent has to be free, specific, informed and as easy to withdraw as to give, and it can't be a condition of service. DigiYatra works because the face template sits in the traveller's phone wallet, consent is taken at enrolment, and the airport side is purged about 24 hours after the flight. A library that stores faces centrally would break that model. A card tap also creates a log of who entered when, so it needs a stated purpose and a retention period |
| **Smallest pilot** | Retire the broken fingerprint reader instead of repairing it. Write down what each remaining record is for (IP-03). Then one week of ID card barcode scan at the door with a USB scanner into the gate register, the paper register kept only as fallback. Time five students through entry before and after |
| **Our call** | **Keep, reshaped.** Card tap or QR from the ID now. Face entry only in the new building, only opt-in, only with the template held on the user's phone or card, and with a card lane that is never slower. We wouldn't pilot face this semester: it adds cost and risk for a two-floor library where a card tap already takes a second |

#### Wish 2. Laptop registration that remembers your laptop

| | |
|---|---|
| **Fragments it solves** | SF-01 and FP-19 (the laptop token is one of the duplicate records), FP-22 (lost token, no route), R-51 (details written again every visit) |
| **Evidence** | R-23 (security issues a token for a laptop), R-51 (laptop details written every visit). Most students bring a laptop, so this is probably the single most repeated step at the door |
| **User value** | A ten-second "yes, I'm taking my laptop in" instead of writing the make and serial number again. And a laptop record that's actually linked to its owner, so exit checks are faster too |
| **Who benefits** | UG and PG students and scholars who carry laptops daily. Security staff (no handwriting to read, no token to issue or lose) |
| **Feasibility** | The laptop record is security's (boundary), so the library can propose but not decide. Technically small: one form to register a device once (make, colour, last four characters of the serial), linked to the roll number. At entry the card tap shows "Laptop: grey Dell, ends 4F2. Taking it in?" and one tap confirms. Gate-pass systems at JNTUH (QR) and Amrita (ID barcode swipe) show Indian campuses already run QR and barcode passes at gates, though we found no published case of device pre-registration at a library door |
| **Risks** | A serial number tied to a person is personal data; keep only what security needs to confirm "this laptop leaving is yours", and say how long it's kept. A second device or a borrowed laptop has to be easy (add it at the door, once) |
| **Smallest pilot** | Paper first: a one-time laptop card (roll number, make, last four of serial) the student fills once and keeps in their ID holder. At the door they show it; the guard ticks a sheet by roll number. Then move it into the same record as the card tap |
| **Our call** | **Keep.** It's the clearest "don't make me repeat myself" win on the list. Merge it into Tap In, not a separate system |

#### Wish 3. An audiobooks corner and a braille corner; the library offering audiobooks

| | |
|---|---|
| **Fragments it solves** | SF-27 (accessibility has no owner), FP-73 (no document mentions any accessibility service) |
| **Evidence** | None from users: our survey reached no disabled students, and we don't know how many there are. That's a gap, not a reason to skip it. The absence of any service is itself the finding |
| **User value** | For a print-disabled student: textbooks in a format they can read, without asking a friend to read aloud. For everyone else: headphones and a listening option are nice but there's no evidence of demand |
| **Who benefits** | Blind and low-vision students, students with dyslexia or a physical disability that makes holding a book hard, and anyone with a temporary injury. Library staff get a process instead of improvising |
| **Feasibility** | Better than it looks, because most of the content already exists for free. Sugamya Pustakalaya (DAISY Forum of India, hosted with NIEPVD) lists about 6.8 lakh accessible titles, with Bookshare's catalogue folded in, and organisations can join to serve their students. Bookshare offers free memberships to qualifying people in India and lets schools join as organisations. NIEPVD's National Accessible Library reports over 55,000 members, about 1.59 lakh braille volumes and 7,100 audio titles. IIITH's own Drishti Library (CVIT and Product Labs) converts higher-education textbooks to audiobooks and braille-ready files. Indian copyright law allows accessible copies for persons with disabilities (Copyright Act section 52(1)(zb)), which is what these libraries run on. JNU's Helen Keller Unit shows the physical version: 16 desktops with JAWS screen readers, Kurzweil OCR and headphones, on the ground floor near the entrance with no stairs. Owner: librarian. Cost: one PC with a screen reader (NVDA is free), headphones, a flatbed scanner, staff time to register as a member organisation |
| **Risks** | A corner nobody uses becomes storage. Braille embossers are expensive, loud and need upkeep; don't buy one, order braille from a press when asked. Audiobooks bought commercially for general users would need licences and have no evidence of demand. The corner has to be step-free, which may mean the ground floor (the reading room is upstairs and a lift isn't documented) |
| **Smallest pilot** | Register the library as an organisational member of Sugamya Pustakalaya and Bookshare. Put one screen-reader PC with headphones on the ground floor. Post "Need a book in another format? Ask once" on the website and at the desk, with the Drishti route behind it. Lend five pairs of headphones in exam weeks (RP-31) to see whether general listening demand exists |
| **Our call** | **Keep, as the team decided: an audiobook service and braille on request.** Audiobooks are for every student, through a licensed library audiobook platform and free public-domain and open collections, with headphones on loan and a listening corner. Print-disabled students also get accessible-format books (audio, e-text, braille-ready files) through Sugamya Pustakalaya, Bookshare and Drishti, which is what the copyright exception for persons with disabilities covers. Braille is produced on request: the student asks once, the library gets a braille-ready file and has it printed by a braille press, and the student is told when it's ready. No embosser in the library |

#### Wish 4. Charging points and technology desks (write-on or digital note desks)

| | |
|---|---|
| **Fragments it solves** | SF-06 (no place to pause, items stay on the desk), SF-13 (the hold signal needs somewhere to go), SF-19 (chargers left behind), SF-14 (a dead socket has no library fault loop) |
| **Evidence** | The reading room already has wall and floor sockets. We don't know how many work or whether every carrel reaches one. Students' feeling at leaving: "Where did my charger go?" (journey 4.2 in doc 12). Ashoka has an outlet at every station. RP-52 already proposes power at every desk |
| **User value** | Power: fewer trips, fewer extension cords across the floor, fewer students leaving a seat to charge. Write-on desk: a place to work a problem and, more usefully, to write "back by 9:40" where everyone can see it |
| **Who benefits** | Everyone who studies with a laptop; scholars on long sessions most. Desk staff (the write-on corner is what makes the seat rule readable at a glance) |
| **Feasibility** | Power is CFS's (boundary) and needs an electrician, load checks and fire safety sign-off. Write-on film or a laminated corner is cheap and the library can do it. Digital note desks (screens or smart surfaces) are costly, need IT support, break, and store what people write, which is a privacy question |
| **Risks** | More sockets means more fault reports (so it depends on the fault loop in intervention 5). Whiteboard film ghosts if the marker is wrong and needs wiping at closing. Digital desks fail quietly and nobody owns the repair |
| **Smallest pilot** | Audit first: count working sockets per carrel in one walk, log dead ones through the new fault log. Add power strips approved by CFS where gaps are. Put writable film on four carrels for two weeks (RP-09) with a "back by" corner printed on it |
| **Our call** | **Keep power and write-on, drop digital.** Fold both into Hold It: the desk is where the hold is shown |

#### Wish 5. Kiosks and conveyor belts for issuing and returning books

| | |
|---|---|
| **Fragments it solves** | Not the issue queue: there isn't one. What a kiosk or drop could solve is SF-02 (you're inside the building after 8 PM and can't borrow or return), SF-03 (a hold lapses while the counter's shut), SF-18 (a loan kept two or three ways) and SF-04 (renewal needs the book) |
| **Evidence** | Every survey respondent who issued a book did it in under five minutes. The library itself considered kiosks and held back because there's no queue (R-47). Few students borrow at all (R-17: two or three people in one branch, anecdotal). The counter runs 10 AM to 8 PM; the building to midnight, 1 AM in exams |
| **User value** | Kiosk: borrowing and returning after 8 PM and on Sundays. Conveyor issue: none here. Automated return sorting: staff time, not user time |
| **Who benefits** | Late-evening users, mainly students in exam weeks and scholars who work late. Circulation staff, if returns sorting is slow today (unknown) |
| **Feasibility** | A self-check kiosk in India runs roughly Rs 1.1 lakh (a GeM listing) to Rs 2.25 lakh (an IndiaMART listing), plus integration with LIBSYS and the RFID tags already on the books. An automated materials handling (AMH) return sorter is a different league: an entry three-bin sorter was quoted around US$30,000 in a dated practitioner deck, larger systems far more, and payback is argued from staff savings over three to five years. King County's comparison found its manual library spent about US$75,700 a year more on back-room staff than its automated one, but that's a busy US public library. IIIT Delhi and IIM Ahmedabad get most of the value from a 24-hour book drop with an email receipt, which costs almost nothing |
| **Risks** | A kiosk with nothing to do is the pre-order-app trap from Lecture 1: a product for a symptom users don't have. Sorters need floor space, a technician and spare parts, and break in ways a trolley doesn't. Conveyor belts move books through a wall; they don't make issue faster when issue is already under five minutes |
| **Smallest pilot** | A book drop at the entrance, cleared every working morning, with an email receipt from LIBSYS when the book is checked in (IP-16). Count drop returns per month. Pull LIBSYS transaction times by hour to see how much demand there is after 8 PM. That's the evidence for or against a kiosk |
| **Our call** | **Drop conveyor belts for issue. Reshape kiosks** into a return drop now and, for the new building, one self-check kiosk judged by service hours added after 8 PM and staff time freed for the Ask desk (RP-19), not by queue length. **Book drop now; an automated return sorter only in the new building,** and only if LIBSYS shows returns volume that a drop and a labelled trolley can't handle |

#### Wish 6. Temporarily saving a spot

| | |
|---|---|
| **Fragments it solves** | SF-13 (a seat rule with no owner), SF-06 (no place to pause), SF-32 (seat demand invisible), SF-19 (belongings, no daytime route), SF-12 (no closing warning) |
| **Evidence** | 10 of 11 leave items when they step away (7 some, 3 everything). 5 of 11 are away 15 to 60 minutes, 2 more than an hour. 4 of 9 exam-week visitors sometimes or often couldn't find a seat. Photo of carrels held by a bag, books, a bottle and a laptop with nobody there. The "do not reserve seats" notice has no process behind it. Counter-evidence: finding a seat isn't a problem today (R-50), 5 of 11 always found one, and the team thinks held seats bother few people (R-44) |
| **User value** | The real need, as the client says, is permission to step away: dinner, a call, a quick class, without losing your spot or your things, and without the guilt of "am I hoarding?". For the person looking for a seat, knowing that an expired hold will be freed |
| **Who benefits** | Everyone in exam weeks. Students who sit exams mid-session (they leave things while writing an exam, R-33). Accessible-seat users (their seats get their own rule) |
| **Feasibility** | Fully library-owned, near zero cost. Precedents: IIT Delhi lets a seat be reassigned if you're away about an hour or longer; University of Galway is the closest match: in peak pre-exam weeks a student fills in an "I'm taking a study break" timesheet (one sheet lasts 40 breaks), breaks run 5 to 60 minutes, staff patrol, and a desk with no sheet or an expired time can be cleared; UCL treats a seat as free after 30 minutes of inactivity; Bocconi allows a 15-minute pause in its booking app; UConn Health staff start a 15-minute grace period on unattended belongings. NTU keeps over 75% of seats as free seating even with booking. Owner: librarian sets the rule, desk staff do rounds, the library committee accepts liability for the held-items shelf |
| **Risks** | Rounds feel like policing if staff are curt or inconsistent. Items moved to a shelf can go missing, so the shelf needs a log (seat, time, items, never names). A booking app would move hoarding online (book, don't show), which the brief and our constraints rule out. Point systems like Nankai's turn seats into property |
| **Smallest pilot** | One exam week: "back by" card or write-on corner, 45 or 60 minute away limit, two fixed staff rounds an evening, held-items shelf with a log, accessible seats exempt, a one-question exit card ("Did you find a seat tonight?") |
| **Our call** | **Keep, as the heart of Hold It.** Reframe from "stop hoarding" to "step away safely": the card is permission, not punishment |

#### Wish 7. Backstage process improvements

| | |
|---|---|
| **Fragments it solves** | 17 of the 50 fragments sit inside the backstage, and 12 of the 15 blueprint fail points start below the line of visibility. The big ones: SF-16 (no owner for hours and rules), SF-17 (acquisition chain with no single log), SF-24 (requests in personal inboxes), SF-14 (faults the library can't see), SF-22 (exam-mode chain unowned), SF-39 (usage data kept, not shared), SF-23 (no student voice) |
| **Evidence** | Official timings are only on the website, with no hours board at the entrance. A purchased book takes 2 to 3 days in software before it can be issued (R-36), and the requester hears nothing in between. ILL exists but has no log (R-46). The librarian says everything is fine (R-45) because nothing flows back |
| **User value** | Indirect but large: answers that agree, requests that don't vanish, a broken socket that gets fixed |
| **Who benefits** | Staff first (fewer repeated questions, fewer lost emails), then every user |
| **Feasibility** | Mostly process and naming owners. The tools exist: LIBSYS, the IT Help Portal, email. Owner: librarian, with the library committee for anything that changes rules or budget |
| **Risks** | Logs that nobody reads. Keep each log to what someone will act on, and publish a few numbers each semester so there's a reason to keep them |
| **Smallest pilot** | Name one owner for the hours page. Route the next five paper requests through one tracked channel by hand. Start a paper fault book at the counter |
| **Our call** | **Keep, as intervention 5.** It's what keeps the other four true after the pilot ends |

#### Wish 8. Easier book search and wayfinding in the stacks

| | |
|---|---|
| **Fragments it solves** | SF-07 (call number handed over but not explained, no floor map), SF-28 (OPAC says available, shelf empty), SF-08 (seven front doors to discovery), SF-05 (book rules differ by floor) |
| **Evidence** | 3 of 11 found finding a book on the racks hard. 4 of 11 didn't know the OPAC exists. R-13: students ask staff, get a "code" they don't understand, and helpers find the book. 7 of 11 went to Google first |
| **User value** | Find a book alone, at any hour, without a helper. And trust that "available" means on the shelf |
| **Who benefits** | First-years and new PG students most; anyone after 8 PM when helpers are gone; helpers themselves (fewer fetch trips). Low-vision users if the map is accessible |
| **Feasibility** | The cheap end is very cheap: a call-number explainer and a printed floor map at the entrance (IP-17), and range signs on each shelf end. The middle option is a "Map it" link on each OPAC record. StackMap does this commercially from just the call number and location field, plus floor plans and start and end call numbers per range; it works with Dewey. An in-house version is a student project: a table of ranges and a floor SVG, linked from LIBSYS. Shelf accuracy uses the RFID the library already has: a handheld RFID reader swept along the shelf flags misplaced books |
| **Risks** | Maps go stale when shelves move, so the range table needs an owner. LED shelf lights need antennas or wiring per shelf, are expensive and still need someone to reshelve. Shelf-reading robots (A*STAR's AuRoSS in Singapore; IIITH's Robotics Research Center has rack-layout work for warehouses, not libraries) are research, not service |
| **Smallest pilot** | Printed floor map and a "how to read a call number" card at the entrance and at each stair. Range labels on shelf ends. One RFID shelf-read of one range per week, with "missing" items flagged in LIBSYS so the OPAC stops saying "available" |
| **Our call** | **Keep, as Find It.** Map link and shelf accuracy now; drop LED lights and robots |

### 2.2 The brief's parts

| Brief part | What IIITH has | Evidence | Our call and where it lives |
|---|---|---|---|
| **Physical book reservations** | OPAC hold on a book that's on loan, max 2, collect within 24 hours at a counter open 10 AM to 8 PM, Mon to Sat | 5 of 11 didn't know holds exist; the one user found it easy. Notice channel unknown (SF-31); clock runs while counter's shut (SF-03) | **Light fix.** "On loan? Reserve it" line on the OPAC and shelf ends (Find It); notice by email with the deadline, 24 hours counted in counter hours, holds shelf near the entrance (Ask Once and Backstage Loop) |
| **Group study room bookings** | No group rooms inside the library; rooms are in Vindhya and Nilgiri, run by other units | Not a library service (brief part 2) | **Signpost only.** A "Need to talk? Go to..." line on the entrance board. No booking system |
| **Inter-library loans and paper requests** | Real but informal: email the librarian, who gets the paper from another institution, digital or print depending on copyright (R-46, R-39) | 6 of 11 didn't know they could ask; the one user found it easy; no scholars surveyed | **Make visible.** The flagship of Ask Once: a named service, one form, a ticket, statuses |
| **Digital research database access** | IEEE, ACM, Springer, ScienceDirect, JSTOR, Scopus and more on campus IP; VPN off campus via IT | 10 of 11 knew but never used; 4 of 11 didn't know VPN access exists; 5 of 11 have nobody to ask when it fails | **Light fix.** "Can't open a paper?" category in Ask Once, routed to library or IT with a named owner; "get papers from anywhere" page; federated login later |
| **Exam-period room hoarding** | No bookable rooms; the real version is seat holding in the 54-seat reading room | Strongest evidence in the project (see wish 6) | **Core.** Hold It |
| **Noise conflicts** | Silent library, staff correct noise on the spot, no group zone inside | 9 of 11 rarely or never disturbed, 0 often; no complaints to the librarian (R-48, R-35) | **Not a problem. Keep what works.** We borrow its model (a clear norm plus a person who acts on it then and there) for the seat rule |
| **Physical archives and theses** | Reference-only print theses, read inside, photocopy allowed | 6 of 11 didn't know theses exist; users found it easy; four different counts on library pages (SF-21) | **Make visible.** Thesis how-to and request in Ask Once; map links in Find It; count reconciled in Backstage Loop |
| **Digital repositories** | Theses list, publications portal, IRINS, OPAC, open-access list, each separate | 7 of 11 went to Google first; seven front doors (SF-08) | **Light fix.** One "start here" page as the digital front of Find It |

---

## 3. The concept

### 3.1 Name and promise

**Tap, Find, Hold, Ask.** It grows out of the team's draft "Check, Tap, Sit, Ask" (report chapter 10), with "Check" (one answer for hours) moved backstage where it belongs, and "Find" added for the stacks.

> *Tap in once, find any book or paper without asking twice, step away without losing your spot, and always know where your request stands.*

### 3.2 The idea in one paragraph

The library already has the expensive parts: RFID tags, LIBSYS, an ID card, sockets, staff on the floor, and a librarian who'll fetch a paper from another institution. What's missing is the link between each frontstage touchpoint and the backstage work that makes it true. So each intervention pairs one thing the user sees with one owner and one log behind it. Nothing needs an app. Every digital step has a paper or staff fallback, because the people least able to use a new screen are often the ones who most need the service.

### 3.3 One student's exam evening, after

Ananya, an M.Tech student, arrives at 7:40 PM. She taps her ID card at the door; the screen says "Laptop: grey Dell, ends 4F2. Taking it in?" and she taps yes. Bag to the counter, numbered shelf. She needs a networking text: the OPAC says "on shelf, 004.6 KUR, first floor, range 12" with a "Map it" link, and the shelf-end label matches. It's out, so the OPAC line says "Reserve it, we'll email you." At 8:50 she goes to dinner, writes "back by 9:40" on her desk corner, and leaves her laptop. At 9:30 a staff round walks past, sees a valid time, moves on. A paper she needs isn't in IIITH's subscriptions, so she fills the one request form; she gets a ticket number and, two days later, "asking another library" and then "ready, PDF attached." The friend who joined her at 9 PM, who uses a screen reader, asked once for the same textbook in an accessible format and the request went through the same route.

### 3.4 How the pieces fit

```mermaid
flowchart TB
    P["Promise: tap in once, find it alone, step away safely, know where your request stands"]
    P --> T["1 Tap In<br/>card tap, laptop saved once"]
    P --> F["2 Find It<br/>call number, map link, shelf matches catalogue"]
    P --> H["3 Hold It<br/>desk with power, back-by time, staff round, held-items shelf"]
    P --> A["4 Ask Once<br/>one route, ticket, statuses<br/>plus accessible reading corner"]
    T --> B["5 Backstage Loop<br/>owners, returns to shelf, fault log, data to decisions"]
    F --> B
    H --> B
    A --> B
    B -->|"semester numbers, you said we did"| P
```

---

## 4. The five core interventions

Each one lists what changes in the frontstage, the backstage and support, the owner, the fallback when the digital part fails, and how we'd know it worked.

### 4.1 Tap In

**What it is.** One card tap (or a QR from the ID card) at the library door replaces the visitor register and the fingerprint reader. The laptop is registered once and confirmed with one tap. The property counter gets numbered shelves and a posted lost-token route. Face entry is a phase 3 option only, opt-in, with a card lane that's always available and never slower.

| Lane | Today | After |
|---|---|---|
| Frontstage | Register, fingerprint (broken), laptop token, property counter, reading-room register | Tap card. "Taking your laptop? Yes." Bag to numbered shelf. Reading-room register dropped if the gate record covers it |
| Backstage | Nobody knows who reads each record or how long it's kept (FP-21) | One gate record with a written purpose (headcount and laptop check) and a retention period; hourly totals feed Hold It's seat tally |
| Support | Biometric and RFID with IT, token with security | Security owns the laptop rule and reads the same record at exit; IT hosts the record; the library owns the purpose statement |

- **Fragments:** SF-01, SF-15, SF-41, FP-19 to FP-22, part of SF-27.
- **Owner:** librarian, with security and IT (boundary).
- **Fallback:** the paper register stays at the desk for when the scanner fails or a card is forgotten; staff can look up a laptop by roll number.
- **Know it worked:** time five students through entry before and after; re-ask the entry question (baseline 6 of 11 with delay or confusion); lost tokens per month.
- **Cost:** a barcode or RFID reader at the door and staff time, rough estimate a few thousand rupees for a pilot scanner. The gate module depends on the LIBSYS licence.

### 4.2 Find It

**What it is.** A student can go from catalogue to shelf alone. Every OPAC record shows floor and range with a "Map it" link; every shelf end has a range label; a call-number card sits at the entrance and stairs. Behind it, the shelf matches the catalogue because the library uses its RFID to read shelves on a schedule. A "start here" page is the digital equivalent: one page that says which of the seven front doors to use for what.

| Lane | Today | After |
|---|---|---|
| Frontstage | Ask staff, receive a code, helper finds the book. Seven separate discovery pages | OPAC result with floor, range and map; shelf-end labels; call-number card; "On loan? Reserve it" line; "start here" page |
| Backstage | Reshelving after returns; no documented shelf audit; "available" can mean missing (SF-28) | Range table (start and end call number per shelf) with an owner; weekly RFID read of a few ranges; missing items marked so the OPAC stops saying "available" |
| Support | LIBSYS vendor | LIBSYS shows a location note and a link; a student project builds the map from the range table (Lab for Spatial Informatics or a course project) |

- **Fragments:** SF-07, SF-28, SF-08, SF-05, plus the reservation discovery gap (brief part 1) and thesis discovery (brief parts 7 and 8).
- **Owner:** reference section (map and range table), circulation (shelf reads), library web staff (start here page).
- **Fallback:** the printed map, and helpers on the floor in counter hours.
- **Know it worked:** re-ask "finding a book on the racks was hard" (baseline 3 of 11); "first place you looked" (baseline 7 of 11 Google); helper fetch requests per day; items flagged missing per read.

### 4.3 Hold It

**What it is.** A desk you can leave for a while without losing it. In exam weeks, a student stepping away writes a return time on the desk's write-on corner (or a "back by" card). The away limit is agreed with students, 45 or 60 minutes. Staff walk the room at fixed times; an expired time or items with no time get moved to a held-items shelf at the desk, logged by seat, time and items, never by name. Accessible seats have their own rule and are never swept. Every carrel has working power. A seat total (a count, never who) is posted at the door hourly.

| Lane | Today | After |
|---|---|---|
| Frontstage | "Do not reserve seats" notice; items on desks; no time; no round | Write-on corner or card with a return time; posted away limit; staff round; slip on a freed desk saying where items are; seat total at the door; closing warning |
| Backstage | No owner, no round, no place for items (SF-13) | Exam-week round schedule; held-items log; hourly tally; one-question exit card |
| Support | CFS furniture and power; security collects forgotten items at closing | CFS adds power where the socket audit shows gaps; the library committee approves the rule and accepts liability for the shelf; security receives unclaimed items with the log |

- **Fragments:** SF-13, SF-06, SF-32, SF-19, SF-12.
- **Owner:** librarian (rule), desk staff (rounds), library committee (liability), CFS (power, boundary).
- **Fallback:** the paper card is the fallback; it's also the primary tool. No app.
- **Know it worked:** exit card "Did you find a seat tonight?" (baseline 4 of 9 sometimes or often didn't); held-items log count; complaints about rounds; re-ask away time.

### 4.4 Ask Once

**What it is.** One front door for anything the library can get for you: a paper you can't open, an inter-library loan, a book to buy, a hold pickup, a thesis to see, a database that won't load off campus, a book in an accessible format. One form (or the Help Portal's "Books" category, if IT agrees) gives a ticket number. Statuses go by email: received, checking our subscriptions, asking another library, ready. A request desk on the ground floor doubles as the **listening and accessible reading corner**: a screen-reader PC with headphones, a scanner, step-free, with the library registered as an organisational member of Sugamya Pustakalaya and Bookshare and the Drishti route behind it.

**Audiobook service.** Every student can borrow audiobooks: a licensed library audiobook platform for current titles (chosen by the library committee from vendor quotes), plus free collections such as public-domain audiobooks and the National Digital Library of India. Headphones are lent at the desk. Print-disabled students get accessible-format books from Sugamya Pustakalaya, Bookshare and Drishti on top of that. Requests for a title the library doesn't have go through Ask Once like any other request.

**Braille on request.** A student asks once for a book or document in braille. The library gets a braille-ready file (from Sugamya Pustakalaya, Bookshare, Drishti or by converting an accessible e-text), sends it to a braille press such as NIEPVD's Central Braille Press, and tells the student the expected date and when it's ready to collect. Turnaround is measured in the request log.

| Lane | Today | After |
|---|---|---|
| Frontstage | Email the librarian if you know to; purchase form for books under Rs 2,000; nothing for accessible formats; many contacts, no "ask here" (SF-11) | "Can't find or open it? Ask once" on the website, OPAC and desk; one form; ticket; status emails; ground-floor corner with a screen-reader PC |
| Backstage | Requests in personal inboxes (SF-24); no ILL log; purchase silent from submit to shelf (SF-29) | One request log shared by reference, acquisition and circulation; each request has an owner and a status; first hold goes to the requester; monthly count and median days |
| Support | Partner libraries, publishers, IT (VPN), Thesis Cell | IT owns VPN tickets routed from the same form; Sugamya Pustakalaya, Bookshare, NIEPVD and Drishti for accessible formats; DELNET later if the log shows ILL demand |

- **Fragments:** SF-30, SF-24, SF-29, SF-17 (frontstage side), SF-20, SF-38, SF-31, SF-11, SF-21, SF-27, SF-33 in part.
- **Owner:** reference section (front door), acquisition and circulation (their request types), librarian (accessible formats), IT (portal and VPN, boundary).
- **Fallback:** a paper request slip at the desk; staff log it for the user.
- **Know it worked:** requests logged per month by type; median days to fill; share of requesters told at each step; re-ask "didn't know they could ask for a paper" (baseline 6 of 11); accessible-format and braille requests served and days to fill; audiobook loans per month.

### 4.5 Backstage Loop

**What it is.** The set of owners, logs and routines that keep the other four true. An official hours board at the door and on the website (Mon-Sat 9 AM to midnight, Sun and holidays 10 AM to 5 PM, counter 10 AM to 8 PM, reading room 24x7, 1 AM in exams), kept current by a named owner. Exam Mode switched on with one checklist. Returns that reach the shelf the next working morning, starting with a book drop. A fault log the library keeps itself, whatever queue CFS or IT uses. And a data loop: a few numbers each semester to the library committee and a "you said, we did" board.

Details are in [section 6](#6-the-backstage-redesign).

- **Fragments:** SF-16, SF-22, SF-02, SF-03, SF-14, SF-37, SF-17, SF-18, SF-39, SF-23.
- **Owner:** librarian names a role for each loop; the library committee reviews the numbers.
- **Know it worked:** students at the entrance know the hours and counter cut-off (spot-check 10 students); faults logged and days to fix; days from book arrival to "ready"; one "you said, we did" update per committee meeting.

---

## 5. Mapped to the journey and the blueprint lanes

### 5.1 Journey stages

⭐ marks where an intervention changes the stage most.

| Stage | Tap In | Find It | Hold It | Ask Once | Backstage Loop |
|---|---|---|---|---|---|
| **Before** (decide to go, check hours, search) | Laptop registered once, ahead of the first visit | ⭐ OPAC shows floor, range, map link; "start here" page | Seat total online | ⭐ Request a paper, a format or a book from anywhere | ⭐ One hours record; Exam Mode notice |
| **Arrive and enter** | ⭐ One tap; laptop confirmed; numbered bag shelf | Printed map and call-number card at the door | Seat total at the door | "Ask here" sign at the desk | Gate totals feed the tally |
| **Find** | | ⭐ Shelf-end labels; book where the catalogue says | | Missing book becomes a request, not a dead end | Weekly RFID shelf read |
| **Use and study** | | | ⭐ Power at the desk; write-on corner; away limit; staff round | Accessible corner; database help routed | Fault log for sockets, lights, chairs |
| **Borrow and return** | | "On loan? Reserve it" | | Hold-ready email with a deadline in counter hours | ⭐ Book drop; returns to shelf next morning |
| **Leave** | ⭐ Same record read at exit for the laptop | | ⭐ Closing warning; held-items shelf; unclaimed items to security with the log | | |
| **After** | | | Exit card question | ⭐ Status emails until the request is filled | ⭐ Semester numbers; "you said, we did" |

### 5.2 Frontstage, backstage and support per intervention

```mermaid
flowchart LR
    subgraph FS["Frontstage: what the user meets"]
        T1["Card tap and laptop yes"]
        F1["OPAC map link, shelf labels"]
        H1["Back-by corner, staff round, seat total"]
        A1["One form, ticket, accessible corner"]
        B1["Book drop, one hours page"]
    end
    subgraph BS["Backstage: library staff"]
        T2["Gate record with purpose and retention"]
        F2["Range table, weekly RFID shelf read"]
        H2["Round schedule, held-items log, tally"]
        A2["Shared request log with owners"]
        B2["Hours owner, returns routine, fault log, semester numbers"]
    end
    subgraph SP["Support: other units and partners"]
        T3["Security laptop rule, IT hosting"]
        F3["LIBSYS vendor, student map project"]
        H3["CFS power, committee liability, security lost and found"]
        A3["IT VPN and portal, partner libraries, Sugamya, Bookshare, Drishti"]
        B3["Library committee, exam calendar"]
    end
    T1 --> T2 --> T3
    F1 --> F2 --> F3
    H1 --> H2 --> H3
    A1 --> A2 --> A3
    B1 --> B2 --> B3
```

---

## 6. The backstage redesign

Twelve of fifteen fail points start below the line of visibility (doc 12, section 7.7). So most of the redesign is here, even though users will mostly notice it as things that stop going wrong.

### 6.1 Acquisition to shelf

**Today.** A request arrives by form, email or a book exhibition; there's no single log. Acquisition checks duplicates in LIBSYS and adds it to the list for the next library committee meeting. After approval: purchase order, 4 weeks for Indian books, 6 to 8 for foreign, then accession, cataloguing and tagging, 2 to 3 days. The requester hears nothing (SF-17, SF-29).

**After.**

| Step | Change | Owner |
|---|---|---|
| Request in | Every channel lands in the Ask Once log, including exhibition picks entered by staff | Acquisition |
| Waiting for approval | Status line says which committee meeting it waits for; under-Rs 2,000 books follow the faster rule already published | Acquisition |
| Ordered | Status email with the expected wait (4 or 6 to 8 weeks) | Acquisition |
| Arrived | Requested books jump the cataloguing queue; a hold for the requester is placed at accession | Cataloguing |
| Ready | Email to the requester; "you asked, we bought" shelf by the entrance for two weeks | Circulation |

Measure: days from arrival to "ready" (baseline 2 to 3 days of processing, then no notice), requesters told over requests filled.

### 6.2 Returns to shelf

**Today.** Returns only at the counter, 10 AM to 8 PM, Monday to Saturday. Reshelving happens after discharge. Loans are kept two or three ways (card, software, biometric, SF-18).

**After.**

1. **Book drop** at the entrance, open whenever the building is (IP-16). Cleared every working morning.
2. **Check-in from the drop** with the existing RFID pad; LIBSYS sends the return receipt by email, so nobody needs a paper slip.
3. **Hold check at check-in**: if a returned book has a hold, it goes to the holds shelf and the notice goes out with a deadline counted in counter hours (SF-03, SF-31).
4. **Sort by floor on a two-shelf trolley** labelled with the same ranges as the map (that's the low-tech version of an AMH sorter).
5. **Reshelve the same day**; one RFID read of the returns ranges at the end of the day catches misshelved books.
6. **Drop the duplicate loan records**: once RFID and LIBSYS are trusted, the paper card and the fingerprint at issue go (FP-41).

Measure: drop returns per month, hours from check-in to shelf, misshelved items found per read.

### 6.3 Request tracking

One log for every request type in Ask Once. Each row: ticket, type, date in, owner, status, date out, outcome. No reason or subject beyond what's needed to fill it. Statuses are the same words everywhere, and each change sends an email:

```mermaid
stateDiagram-v2
    [*] --> Received
    Received --> CheckingOurs: paper, ILL, thesis, access help
    Received --> WaitingApproval: purchase
    Received --> Converting: accessible format
    CheckingOurs --> Ready: we have it
    CheckingOurs --> AskingAnotherLibrary: we don't
    CheckingOurs --> SentToIT: VPN or network fault
    AskingAnotherLibrary --> Ready
    AskingAnotherLibrary --> CantGetIt
    WaitingApproval --> Ordered
    Ordered --> Ready
    Converting --> Ready
    SentToIT --> Ready
    Ready --> [*]
    CantGetIt --> [*]
```

After one semester the log gives the first honest numbers on ILL demand and turnaround, which is what the library needs to argue for DELNET (about Rs 11,500 a year plus GST, `research/16`) or to publish a turnaround promise (RP-26).

### 6.4 Fault reporting

**Today.** A broken socket, light, chair or desktop goes into CFS or IT queues the library can't see; nobody tells the person who reported it (SF-14, SF-37).

**After.** A small "report a problem" note in each zone with a QR to the right CFS or IT category, plus a paper fault book at the counter. Whatever channel is used, desk staff copy it into the library's own fault log (zone, item, date, ticket number). When it's fixed, they write "fixed" and the date on the zone note. The socket audit in Hold It is the first entry in this log. This matters more as power and screens are added: every new device is a new fault.

### 6.5 The data loop

The library can't see demand today, so "everything is fine" (R-45) while some students go back to their hostels. The loop is a handful of totals, never data about individuals:

| Number | From | Used for |
|---|---|---|
| Entries per hour (totals) | Tap In gate record | Exam hours, night staffing case |
| Seat total per hour in exam weeks | Hold It tally | Away limit, new-building seat count |
| Exit card answers | Hold It | Whether the seat rule helps |
| Requests by type, median days | Ask Once log | DELNET case, turnaround promise |
| Transactions after 8 PM, drop returns | LIBSYS | Kiosk decision for the new building |
| Faults and days to fix | Fault log | CFS and IT conversations |
| Accessible-format requests | Ask Once log | Corner equipment and staffing |

Each semester: three to five of these go to the library committee and onto a public page (RP-44), with a "you said, we did (and didn't)" board after each meeting (RP-43). The hours record and Exam Mode checklist live in the same place, each with a named owner and a "last checked" date.

---

## 7. Phygital handoffs

Every handoff between a physical and a digital touchpoint is where a service breaks, so each one has a fallback.

| # | Handoff | Physical side | Digital side | If the digital side fails |
|---|---|---|---|---|
| 1 | Entry | ID card at the reader | Gate record in LIBSYS or the gate module | Paper register at the desk; staff look up by roll number |
| 2 | Laptop | Laptop in hand, shown at exit | Saved device on the member record | Laptop card in the ID holder; guard ticks the sheet |
| 3 | Search to shelf | Shelf-end label, printed map | OPAC record with floor, range, map link | Printed map and call-number card; helper in counter hours |
| 4 | Catalogue truth | Book on the shelf | RFID shelf read marks missing items in LIBSYS | "Report a problem book" slip at the shelf end |
| 5 | Step away | Write-on corner or card on the desk | Seat total posted online | The board at the door is the primary version |
| 6 | Freed seat | Items on the held-items shelf, slip on the desk | Optional: nothing digital at all | Log book at the desk |
| 7 | Request | Paper slip at the desk, or the accessible corner | Form, ticket, status emails | Staff log the slip for the user and phone or email them |
| 8 | Return | Book in the drop | RFID check-in, email receipt | Receipt at the counter next working day |
| 9 | Hold ready | Holds shelf by the entrance | Email with the deadline | Holds list at the counter |
| 10 | Fault | Note in the zone, paper fault book | QR to the CFS or IT category | Staff raise the ticket from the fault book |
| 11 | Hours | Official hours board at the door and reading room | Working Hours page on the website | The printed board |

---

## More to redesign, from other libraries

These come from the benchmark research (`research/15`, `research/16`) and aren't already in the five core interventions. Each one is small, and each slots into an intervention that already exists, so the concept stays one concept.

| Idea | Seen at | What it fixes at IIITH | Rough cost | Fits under |
|---|---|---|---|---|
| **Kinder hold rules**: 5-day pickup window, email notice, no fine for a lapsed hold | MIT Libraries | The 24-hour window that runs through Sundays and after 8 PM | Policy only | Find It, Backstage Loop |
| **Night help card**: who's on site after midnight, a phone number, the way out after closing, posted in the reading room | Deakin and Victoria University (security staff in 24/7 spaces), Stanford (ID holders readmitted after the building clears) | Nobody knows who to ask in the night reading room | Near zero | Hold It |
| **Evacuation plan for disabled users**: a refuge point, a sign, and a voluntary list security can check so nobody is left on the first floor in an alarm | Warwick, Bath | First-floor reading room, no documented lift or evacuation help | Low | Ask Once (accessible corner), Backstage Loop |
| **Charger and gadget lending**: phone chargers, laptop cables, power banks, headphones and calculators at the desk | Many US and UK academic libraries ("library of things") | Fills the gap at desks without a socket while power at every desk is being fixed | Low | Hold It |
| **"Reading from home" one-pager**, plus Google Scholar library links set to IIITH so search results show "full text via IIITH" | Most Indian peers publish a remote-access guide; Google Scholar library links are free for any library | Students who don't know e-resources work off campus, or go to Google first | Near zero | Ask Once |
| **Single sign-on for e-resources** (INFED) instead of VPN for papers | IIIT Delhi, IIIT Bangalore, IIM Ahmedabad, ISB | VPN failures that fall between IT and the library | Medium, IT decision | Ask Once (later list) |
| **Open thesis repository** with one public count and the Shodhganga link in each record | IIIT Delhi | Theses nobody knows about, and four different counts | Low to medium | Find It |
| **Top 10 rules card** handed out in induction week | NC State | Rules learnt by being corrected | Near zero | Tap In (first visit) |
| **Book a librarian**: 15-minute research consultations before project and thesis deadlines | NUS, Stanford and most research libraries | Scholars who don't know how to search databases or request papers | Staff time | Ask Once |
| **Course-ready shelves**: reading lists matched to holdings before week 1, with course reserve copies | Common in US and UK libraries | Course books on loan when the whole class needs them | Staff time | Find It |
| **Paid student assistants** at the desk on exam-week evenings | IIT Bombay (interns) | Counter shut after 8 PM while the building is full | Small stipend | Backstage Loop |
| **A "talk allowed" corner** sized to how groups already behave, outside the silent zone | Strathclyde (zoned to match behaviour) | Groups who now sit silently or leave for other buildings; noise itself isn't a problem | Low, needs space | Hold It (new building) |
| **Dated "you said, we did" log** online and on a board | Strathclyde (58 items, from sockets to keyboards) | Feedback with nowhere to go | Near zero | Backstage Loop (already in) |
| **DELNET membership** for ILL | IIIT Delhi and many Indian institutes | Papers and books the library can't source itself | About Rs 11,500 a year plus GST after year one | Ask Once (later, once the log shows demand) |

---

## 8. Later and optional

Worth doing once the core is running, or when the new building makes them cheap.

| Item | Why later | Trigger to start |
|---|---|---|
| **Opt-in face entry** on the DigiYatra pattern: template on the user's phone or card, matched at the gate, nothing stored centrally, card lane always open | High cost and privacy load for a small gain over a card tap | New building gate design, a DPDP review with IT and the institute's data owner, and students asking for it |
| **One self-check kiosk** in the new building for after-8 PM issue and return | No queue today; value is in hours, not speed | LIBSYS shows real after-8 PM demand and drop returns are steady |
| **Automated return sorter** (conveyor from the drop to sorted bins) in the new building | Returns volume today doesn't justify it | LIBSYS returns per day and staff hours on sorting, measured through phase 2 |
| **Holds lockers** for pickup without the counter (RP-17) | Needs space and RFID integration | Lapsed holds stay high after the email fix |
| **Federated login (INFED)** so papers open off campus without VPN | Needs IT and the library committee | Ask Once log shows VPN tickets are a large share |
| **DELNET membership** | Need numbers first | One semester of ILL demand in the log |
| **Zone busy display** from door counters and CO2, totals only (RP-35) | Needs the Living Lab and a privacy charter | Hourly tally proves people use the number |
| **Thesis abstract OCR** with CVIT (RP-34) | Research collaboration | Thesis requests in Ask Once show interest |
| **Night stewards** after 8 PM (RP-18) | Needs budget | Entries per hour after 8 PM |
| **Sign-language and read-aloud versions** of the hours, rules and Ask Once pages with IIITH's SignPlug and Bhashini work (RP-37) | Tools are prototypes | Pilot with the researchers and a few users |
| **Break spot** for food and calls just outside the reading room (RP-11) | Needs space from CFS | Exit cards show dinner breaks drive most away time |

---

## 9. Not doing, and why

| Not doing | Why |
|---|---|
| **Conveyor belts for issue** | Issue already takes under five minutes for everyone surveyed, and the library itself shelved kiosks because there's no queue (R-47). A belt moves books through a wall; it doesn't save anyone time here. It would be the most expensive item on the list with the smallest user benefit |
| **Automated return sorter (AMH) in the current building** | Payback is argued from back-room staff savings over three to five years at libraries handling far more items than IIITH. A drop plus a labelled trolley does the sorting for a library this size. It stays on the new-building list (section 8), decided on returns volume |
| **Face recognition as default entry, or any central face database** | Consent can't be free when the alternative is slower, and a central store of faces is a breach waiting to happen. DigiYatra itself avoids central storage. Under the DPDP Act consent must be specific and withdrawable, and the library has no need a card tap doesn't meet |
| **Repairing the fingerprint reader** | Nobody can say what its record is used for (FP-21). It's slow at a shared pad, unhygienic, fails for some fingers, and duplicates the register. Its failure (R-49) is the chance to retire it |
| **Digital note desks or smart surfaces** | Costly, fragile, need IT support, and store what students write. Write-on film does the job, including showing a return time |
| **LED shelf lights** | Need antennas or wiring per shelf and still rely on a person to reshelve. A map link from the OPAC plus accurate shelves gets most of the benefit for a fraction of the cost |
| **Shelf-reading robots** | Research systems (AuRoSS in Singapore) with no library deployment at IIITH's scale. The RFID handheld does the same job today |
| **A braille embosser in the library** | Embossers are expensive, loud and need upkeep, and demand is unknown. Braille is still offered: on request, printed by a braille press from a braille-ready file. We build the route, not the press |
| **A seat-booking app** | It moves hoarding online (book, don't show), costs a check-in system, and our constraints rule it out. NTU keeps over 75% free seating even with booking; we keep 100% |
| **Penalties, fines or points for held seats** | The problem is a rule with no backstage, not bad students. Nankai's point system and seat resale in China show where that goes |
| **Cameras, Wi-Fi tracking or seat sensors tied to people** | No individual surveillance. Every count is a total. The held-items log records seat, time and items, never a name |
| **A noise redesign** | Checked and not a problem (R-48, 9 of 11 rarely or never disturbed) |
| **A group-room booking system** | Not a library service; the rooms belong to other units. We signpost them |
| **Redesigning CFS, IT, security or academic office processes** | Out of scope (DEC-010). Where a fix depends on them we name the dependency and stop |

---

## 10. Prioritisation: impact against effort

Impact is a team judgement from how many users meet the fragment, how often, and how bad the outcome is. Effort counts money, owners outside the library and maintenance. Positions aren't measurements.

```mermaid
quadrantChart
    title Interventions and options, impact vs effort
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Plan carefully
    quadrant-2 Do first
    quadrant-3 Do when cheap
    quadrant-4 Avoid
    Back-by seat rule: [0.15, 0.85]
    One hours owner: [0.08, 0.72]
    Ask Once route and log: [0.25, 0.80]
    Card tap entry: [0.40, 0.78]
    Laptop saved once: [0.35, 0.65]
    Map card and shelf labels: [0.12, 0.55]
    OPAC map link: [0.45, 0.58]
    RFID shelf read: [0.22, 0.45]
    Book drop: [0.15, 0.48]
    Accessible corner and memberships: [0.30, 0.62]
    Power at every desk: [0.62, 0.60]
    Write-on desks: [0.20, 0.40]
    Fault log: [0.10, 0.38]
    Self-check kiosk: [0.70, 0.30]
    Opt-in face entry: [0.88, 0.25]
    Digital note desks: [0.80, 0.15]
    LED shelf lights: [0.85, 0.22]
    Conveyor issue belt: [0.95, 0.08]
    Return sorter: [0.92, 0.12]
```

| Quadrant | Items | What it means |
|---|---|---|
| **Do first** (high impact, low effort) | Back-by seat rule, one hours owner, Ask Once route and log, laptop saved once (paper), card tap pilot, map card and shelf labels, accessible corner and memberships, book drop | Pilot this semester |
| **Plan carefully** (high impact, higher effort) | Card tap linked to LIBSYS and security, OPAC map link, power at every desk | Next year, with IT, CFS and the vendor |
| **Do when cheap** (lower impact, low effort) | RFID shelf read, write-on desks, fault log | Fold into the pilots; they support the core |
| **Avoid** (low impact, high effort) | Conveyor issue belt, return sorter, LED shelf lights, digital note desks, face entry, a kiosk now | Not now; kiosk and face only reconsidered for the new building on evidence |

---

## 11. Rollout in three phases

```mermaid
timeline
    title Tap, Find, Hold, Ask: rollout
    section Phase 1, pilot this semester
        Before end-sems : One hours owner and Exam Mode notice : Back-by rule, rounds and held-items shelf in one exam week : Socket audit and four write-on carrels
        Any week : Retire the fingerprint reader : Laptop card and card scan pilot at the door : Printed map, call-number card and shelf labels : Ask Once form and shared log : Sugamya and Bookshare membership, one screen-reader PC : Book drop and fault book
    section Phase 2, next academic year
        With IT, security, CFS and LIBSYS : Card tap on one gate record with laptop confirmation : OPAC map link from the range table : Weekly RFID shelf reads : Power where the audit found gaps : Request statuses by email from the log : Federated login and DELNET if the numbers support them : Semester numbers to the committee
    section Phase 3, new library building
        Designed in : Card-tap gate with a laptop lane : Opt-in phone-held face lane only after a DPDP review : Power and write-on surface at every desk : Step-free accessible corner by the entrance : One self-check kiosk for after-8 PM issue and return, and holds lockers, if demand is shown : Return sorter from the drop only if returns volume justifies it : Break spot outside the reading room
```

| Phase | What gets done | Owner | Cost | Decision gate before the next phase |
|---|---|---|---|---|
| **1. Pilot this semester** | Everything in "do first", each as the smallest version in section 2. One exam week for Hold It. Two weeks for the door and the map. One month of Ask Once | Librarian and desk staff; team runs the measurement | Staff time, printing, a scanner, a PC with free screen-reader software, headphones, film | Entry time drops; exit card shows seats freed without complaints; request log has a month of data; at least one accessible-format request handled end to end |
| **2. Next academic year** | "Plan carefully" items. Make each pilot permanent with an owner and a log | Librarian with security, IT, CFS (boundary), LIBSYS vendor; library committee for rules and budget | Moderate: integration work, electrical work, possibly DELNET | One semester of numbers; security agrees which entry record goes; committee signs off the seat rule |
| **3. New library building** | Design the proven pieces into the building. Add the kiosk (for after-8 PM issue and return), lockers, a return sorter and an opt-in face lane only if the phase 2 numbers justify them | Librarian and library committee with the building team | Capital, but each item has a trial behind it (RP-45: prototype the new library inside the old one) | Each new-building item has a phase 1 or 2 trial and a use count |

---

## 12. Risks, privacy and what we still don't know

### 12.1 Privacy rules the concept holds to

- **Totals, never individuals,** for every count used in the data loop.
- **Card tap records** have a written purpose (headcount and laptop check), a short retention period, and access limited to the people who need them.
- **Face entry,** if ever: opt-in, template on the user's own phone or card, matched at the gate and not stored centrally, a card lane that's equally fast, a plain-language notice, withdrawal as easy as enrolment, and a review against the DPDP Act before any trial.
- **Request log** keeps what's needed to fill a request and nothing about why someone wanted a paper.
- **Accessible-format requests** are handled discreetly and kept only as counts after the request is filled.
- **Held-items log** records seat, time and items, never names.
- **The public theses list** shows roll numbers today (FP-67); removing them is part of the Backstage Loop.

### 12.2 Other risks

| Risk | Mitigation |
|---|---|
| Rounds feel like policing | Agree the away limit with students (RP-10), script the slip ("We kept your things safe at the desk"), and exempt accessible seats |
| Security doesn't agree to drop a record | Phase 1 shows what each record is for and times the door; the decision stays theirs |
| LIBSYS can't do map links, gate records or status emails | Map link can live on a separate page keyed by call number; status emails can go from a shared mailbox in phase 1 |
| Logs nobody reads | Only keep numbers that go to the committee each semester |
| The accessible corner goes unused | Pair it with outreach to the institute's disability support contact and the first-year orientation; measure requests, not visits |
| More power and screens mean more faults | The fault log comes before the new hardware |
| The survey is small and missed scholars, faculty and disabled students | Ten short conversations with scholars and faculty before scaling Ask Once; a call through the institute's disability contact before sizing the corner |

### 12.3 What we still don't know

1. What each entry record is used for, who reads it, how long it's kept, and why the fingerprint reader stopped working.
2. Whether the institute ID card is RFID, barcode or both, and whether LIBSYS has a gate-register module in IIITH's licence.
3. How many reading-room sockets work.
4. How many paper and ILL requests arrive a month and how long they take.
5. Whether any student has asked for an accessible format, and what happened.
6. LIBSYS transaction counts by hour, especially after 8 PM.
7. Whether a lift or step-free route reaches the first floor.

---

## 13. Sources

### Our own research

- Fragment register, blueprint and survey: [12-library-service-ecosystem-and-blueprint.md](12-library-service-ecosystem-and-blueprint.md)
- Brief by part: [13-brief-breakdown.md](13-brief-breakdown.md)
- Redesign points RP-01 to RP-52: [10-reimagined-library.md](10-reimagined-library.md)
- Fragment points audit FP-xx: [11-fragment-points-audit.md](11-fragment-points-audit.md)
- Benchmarks: `research/16-global-library-benchmarks.md`; IIITH research: `research/17-iiith-research-relevance.md`
- Team reports R-13 to R-51 and decisions DEC-010, DEC-012: `project/01-brief-and-campus-context.md`, `project/DECISIONS.md`

### Web sources

"Opened" means the page itself was read, by us now or in earlier team research (`research/16`, `research/17`). "Search result" means we used the search engine's summary of the page and didn't open it; check these before quoting them in the report. Web search hit a usage limit partway through this session, so several precedents rely on search summaries.

| Topic | Source | Status |
|---|---|---|
| DigiYatra: phone wallet, 24-hour purge, consent, DPDP | [Business Standard: does DigiYatra store passengers' data](https://business-standard.com/india-news/does-govt-backed-digiyatra-store-passengers-personal-data-centre-explains-124020600320_1.html) | Search result (fetch refused, 403) |
| DigiYatra: ICAO working paper on purge from airport servers | [ICAO ATConf7 WP.200](https://www.icao.int/sites/default/files/Meetings/2026/ATconf7/WPs/ATCONF7.2026.WP.200.EN.pdf) | Search result |
| DigiYatra: 100 million journeys, consent-based sharing | [Biometric Update, June 2026](https://www.biometricupdate.com/202606/digi-yatra-passes-100m-journeys-as-iata-trial-validates-global-interoperability) | Search result |
| DigiYatra: self-sovereign identity study | [DSCI and Digi Yatra Foundation press release](https://www.dsci.in/files/content/press-release/2026/dsci-digi-yatra-foundation-study-highlights-the-importance-of-self-sovereign-identity-for-scalable-secure-digital-ecosystems.pdf) | Search result |
| One smart card as ID and library card | [IIT Ropar Nalanda Library ID card](https://www.iitrpr.ac.in/library/idcard.php) | Search result |
| One RFID card for campus, library and fines (plan) | [IIT Roorkee Watch Out, RFID inauguration](https://watchout.iitr.ac.in/2019/01/rfid-inaugration) | Search result |
| Card reader library entry | [Illinois Tech Galvin Library access change](https://today.iit.edu/change-to-access-policies-at-galvin-library/) | Search result |
| QR gate pass at an Indian college | [JNTUH QR pass](https://qr-pass.duckdns.org/) | Search result |
| ID barcode gate pass | [Amrita: Guiding the gateway](https://www.amrita.edu/news/guiding-the-gateway/) | Search result |
| Registration at a campus security section | [IIT Madras security section](https://www.iitm.ac.in/the-institute/administration/security-section) | Search result |
| Sugamya Pustakalaya catalogue and members | [Sugamya Pustakalaya home](https://library.daisyindia.org/welcomeLink.action), [FAQ](https://library.daisyindia.org/faqLink.action;jsessionid=DDD6BFBE97C8F30BCCD39D6F8F411297) | Search result |
| DAISY Forum of India consortium size | [Zero Project listing](https://zeroproject.org/view/project/384c18bd-8613-eb11-a813-000d3ab9b226) | Search result |
| Bookshare India free memberships, organisations can join | [Bookshare India](https://www.bookshare.org/cms/bookshare-india), [Benetech announcement](https://benetech.org/?p=5104) | Search result |
| NIEPVD National Accessible Library and Central Braille Press | [Central Braille Press](https://niepvd.nic.in/central-braille-press), [NIEPVD Annual Report 2023-24](https://divyangjan.depwd.gov.in/upload/s3wassupload/NIEPVD_Dehradun_Annual_Report_2023_24.pdf) | Search result |
| JNU Helen Keller Unit: 16 desktops, JAWS, Kurzweil, ground floor | [JNU Helen Keller Unit](https://lib.jnu.ac.in/node/87), [Readers with disabilities](https://lib.jnu.ac.in/readers-disabilities) | Search result |
| DU Braille Library | [DU Library System, Braille Library](https://duls.du.ac.in/brll/) | Search result |
| Drishti Library at IIITH | [IIITH blog, Jan 2026](https://blogs.iiit.ac.in/?p=29687) | Opened (research/17) |
| Kiosk prices in India | [GeM listing](https://org.gem.gov.in/cart/cart_global/directBuy/105335), [IndiaMART library kiosk](https://www.indiamart.com/proddetail/library-kiosk-systems-24735538048.html) | Search result |
| IIM Ahmedabad kiosk, slip to security, email receipts, book drop | [IIMA kiosk](https://library.iima.ac.in/kiosk.html) | Opened (research/16) |
| IIT Delhi kiosk and book drop round the clock, one-hour seat rule | [IITD library rules](https://library.iitd.ac.in/page/library-rules-regulations/) | Opened (research/16) |
| IIIT Delhi 24/7 book drop, DELNET form | [IIITD library services](https://libweb.iiitd.ac.in/services) | Opened (research/16) |
| AMH sorter cost, payback rule of thumb | [Lori Ayre, materials handling slides](https://es.slideshare.net/loriayre/materials-handling-pla-slides-final2) | Search result |
| AMH vs manual staffing cost | [Galecia, AMH and non-AMH cost comparison](https://www.galecia.com/sites/default/files/blog_files/Report%20on%20AMH%20and%20Non%20AMH%20Cost%20Comparison_FINAL.pdf) | Search result |
| RFID payback | [ALA Library Technology Reports](https://journals.ala.org/ltr/article/view/4513/5299) | Search result |
| StackMap set-up from call number and location | [StackMap product description (MIT wiki)](https://wikis.mit.edu/confluence/download/attachments/71575104/StackMap%20Product%20Description-1.pdf?api=v2), [OCLC WorldCat Discovery StackMap](https://help.oclc.org/Discovery_and_Reference/WorldCat_Discovery/Search_results/Locate_items_in_the_library_with_StackMap) | Search result |
| Interactive library wayfinding maps | [Western Michigan University Libraries, 2026](https://wmich.edu/library/news/2026/02/impact-report-interactive-maps) | Search result |
| Handheld RFID for misshelved books, smart shelves | [Atlas RFID: how RFID makes libraries smarter](https://www.atlasrfidstore.com/rfid-insider/how-rfid-is-making-libraries-smarter), [RFID Journal: intelligent shelves in Quebec](https://www.rfidjournal.com/?p=69811) | Search result |
| Shelf-scanning robot AuRoSS | [A*STAR: high-tech librarian knows its books](https://research.a-star.edu.sg/articles/highlights/high-tech-librarian-knows-its-books/) | Search result |
| Seat away rules: Galway study break timesheet, 5 to 60 minutes, staff patrols | [University of Galway study break policy](https://library.universityofgalway.ie/about/policies/studybreakpolicy/) | Opened |
| Seat away rules: UCL 30-minute inactivity | [UCL study space availability FAQs](https://www.ucl.ac.uk/library/using-library/libraries-and-study-spaces/available-study-spaces/study-space-availability-faqs) | Search result |
| Seat away rules: Bocconi 15-minute pause | [Bocconi PostiStudio FAQ](https://lib.unibocconi.it/pdf/screens/join-library/FAQ-PostiStudio-ENG-2023.pdf) | Search result |
| Seat away rules: UConn Health 15-minute grace | [UConn Health study space use policy](https://library.uconn.edu/health/?p=12178) | Search result |
| NTU 75% free seating, 15-minute QR check-in | [NTU LibFAQ](https://libfaq.ntu.edu.sg/faq/276211) | Opened (research/16) |
| Point penalties | [Nankai University library](https://enlib.nankai.edu.cn/25606/list.htm) | Opened (research/16) |
| Seat resale | [Times Higher Education, July 2023](https://www.timeshighereducation.com/news/rent-desk-space-chinese-university-libraries) | Opened (research/16) |
| Ashoka outlet at every station | [Ashoka University library](https://library.ashoka.edu.in/) | Opened (research/16) |
| DELNET fees | [DELNET overview](https://delnet.in/overview.html) | Opened (research/16) |
| INFED federated login | [INFED about](https://infed.inflibnet.ac.in/about) | Opened (research/16) |
| "You said, we did" log | [Strathclyde library feedback](https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid) | Opened (research/16) |

Legal references used without a fetched page: the Digital Personal Data Protection Act, 2023 (consent conditions in section 6) and the Copyright Act, 1957, section 52(1)(zb) (accessible formats for persons with disabilities). Confirm the wording against the official texts before quoting them in the report.
