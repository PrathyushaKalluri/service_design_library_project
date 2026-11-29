# Option 16, part by part: what exists, what the evidence says, what we can do

Version 2026-11-29. Library-only scope (DEC-010). Evidence labels as in `evidence/REGISTER.md`.

> [!NOTE]
> The brief was written for a generic campus library. IIITH's library doesn't match it clause by clause. Some parts are real problems here, some are services that exist but nobody knows about, one isn't a library service at all, and one (noise) isn't a problem. We split the brief into eight parts and, for each, mapped the existing service and system first, then checked the evidence, then wrote improvement points. That way the redesign goes where the pain actually is.

The brief, as given:

> **Project Brief:** Redesign the multi-touchpoint service journey for utilizing campus library resources, from physical book reservations and group study room bookings to inter-library loans and digital research database access.
> **The Challenge:** Students face friction during exam periods with room hoarding, noise conflicts between quiet study zones and group discussion areas, and confusing procedures for accessing physical archives or digital research repositories.

**Survey bars** below read `██████░░░░░ 6 of 11`. The survey is E-005: n=11, 6 B.Tech or dual degree, 5 M.Tech, no research scholars, self-selected. Counts, never percentages.

---

## At a glance

| # | Brief part | What IIITH actually has | Verdict | What we do |
|---|---|---|---|---|
| 1 | Physical book reservations | OPAC hold on a book that's on loan, max 2, collect within 24 h at a counter open 10 AM to 8 PM, Mon to Sat | 🟡 Exists, poorly discovered and narrow pickup window | Light fix: tell people at the moment of need, notify, widen pickup |
| 2 | Group study room bookings | No group rooms inside the library. Rooms sit in other buildings, run by other units | ⬜ Not a library service | Signpost only. No booking system |
| 3 | Inter-library loans | Happens informally: email the librarian, who gets the paper from another institution | 🟠 Exists, invisible | Make it a named service with a request route and status |
| 4 | Digital research database access | IEEE, ACM, Springer, ScienceDirect, JSTOR, SCOPUS and more; campus IP login; VPN off campus via IT | 🟡 Works on campus; off-campus failure has no help route | One help route across library and IT; clearer start page |
| 5 | Exam-period "room hoarding" | No bookable rooms. The real version is seat holding in the 54-seat reading room | 🔴 Real problem | Core redesign (F3): away limit, rounds, held-items shelf, seat total |
| 6 | Noise conflicts, quiet vs group zones | Silent library, no group discussion zone inside it. Staff correct noise on the spot | ✅ Not a problem | Keep what works. No redesign |
| 7 | Confusing access to physical archives | Theses and reports are reference-only, read inside, photocopy allowed | 🟠 Exists, poorly discovered | A how-to and better catalogue links |
| 8 | Confusing access to digital repositories | Theses list and publications portal online; no single place to start a search | 🟡 Scattered starting points | One "start here" search page |

Two things the brief doesn't mention turned out bigger than most of the above: nobody can get a straight answer on **reading-room hours** (F1), and **entry** records one visit four ways (F2). They're covered at the end.

```mermaid
flowchart LR
    B["Option 16 brief"] --> R1["Book reservations"]
    B --> R2["Group room booking"]
    B --> R3["Inter-library loan"]
    B --> R4["Database access"]
    B --> R5["Room hoarding"]
    B --> R6["Noise conflicts"]
    B --> R7["Physical archives"]
    B --> R8["Digital repositories"]
    R5 --> V1["Core redesign"]
    R3 --> V2["Make visible"]
    R7 --> V2
    R1 --> V3["Light fix"]
    R4 --> V3
    R8 --> V3
    R2 --> V4["Signpost only"]
    R6 --> V5["Not a problem: keep"]
```

---

## 1. Physical book reservations

### The existing service and system

| Lens | Front stage (what the user meets) | Backstage (what they don't see) |
|---|---|---|
| People | Circulation staff at the counter | Staff who process the reservation queue and send the notice (who exactly: UNKNOWN) |
| Process | Find the book is on loan in OPAC, log in, place a hold, wait, collect within 24 h | LIBSYS queues the hold; on return the book is set aside; notice sent; lapsed holds released (UNKNOWN how) |
| Technology | Web OPAC (LIBSYS 10), OPAC password | LIBSYS circulation module, RFID tags, email (channel UNKNOWN) |
| Physical things | Counter; book set aside somewhere (where: UNKNOWN) | Returns trolley, reshelving |
| Rules | Only for books already on loan; max 2 holds; collect within 24 h or it lapses (PS manual); counter 10 AM to 8 PM, no issue on Sundays (PS) | Loan limits per member category |
| Information | "Book is on loan"; "your book is ready" (how it reaches you: UNKNOWN) | Hold queue, due dates, who's next |

**Journey now.** Before: student searches OPAC (or just walks to the rack). During: sees it's issued, may not know a hold exists, places one if they do. After: waits for a notice, has to reach the counter within 24 hours in counter hours.

### Evidence

| What | Count | Label |
|---|---|---|
| Didn't know reservation exists | `█████░░░░░░ 5 of 11` | SURVEY E-005 |
| Knew, never used it | `█████░░░░░░ 5 of 11` | SURVEY |
| Used it, easy | `█░░░░░░░░░░ 1 of 11` | SURVEY |
| Didn't know the OPAC exists | `████░░░░░░░ 4 of 11` | SURVEY |
| Found finding a book on the racks hard | `███░░░░░░░░ 3 of 11` | SURVEY |
| Hit "book already issued and I didn't know how to reserve it" | `█░░░░░░░░░░ 1 of 11` | SURVEY (C4) |

The one person who used it found it easy. The service works when people find it. The break is discovery, plus a pickup window that doesn't fit the counter's hours.

### Where it breaks

- **Front stage:** the student meets "issued" on the OPAC or an empty shelf, and nothing at that moment says "you can reserve this". (Discovery gap, SF candidates in `research/18`.)
- **Front to back:** the "ready" notice. Its channel and sender aren't written anywhere (UNKNOWN). If it lands on a Saturday evening, the 24-hour window runs through a Sunday when the counter doesn't issue books.
- **Backstage:** what happens to a lapsed hold, and whether the next person is told, is UNKNOWN.

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| A line on the OPAC "on loan" result and a small shelf-end card: "Issued? Reserve it in the OPAC, we'll email you" | Circulation section | Near zero | RP-03 |
| Confirm and write down the ready-notice channel; send it by email with the pickup deadline in it | Circulation section | Near zero | Ask librarian |
| Count the 24 h window in counter hours (so Sunday and after-8 PM don't eat it) | Librarian | Policy only | new |
| Holds shelf near the entrance, then lockers in the new building, so pickup doesn't need the counter | Circulation section | Low now, higher later | RP-17 |
| Pre-due reminder and online renewal, if LIBSYS can do it (UNKNOWN) | Circulation with LIBSYS vendor | Depends on vendor | audit gap list |

Priority: **light fix**. One person in eleven hit this; the cost of fixing discovery is a sentence and a card.

---

## 2. Group study room bookings

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | None inside the library. Groups sit silently in the reading room or go elsewhere | Units that run rooms in other buildings (academic office for classrooms; others UNKNOWN), boundary only |
| Process | No library process. Students find a free room in another building | Booking, if any, owned outside the library |
| Technology | None from the library | UNKNOWN |
| Physical things | Reading room (silent, groups allowed only if silent, R-40); study rooms in Vindhya and Nilgiri, outside the library (R-22) | n/a |
| Rules | Library is silent (E-001 "pin drop silence") | Outside library scope |
| Information | No library page mentions group rooms (PS by absence) | n/a |

### Evidence

- No group room or booking appears in any library document (PS by absence).
- Rooms exist in other buildings (REPORTED R-22). Groups that use the reading room stay silent (R-35, R-40).
- When students couldn't find a seat in exams, `███░░░░░░░░ 3 of 11` went to another place on campus. So other spaces absorb overflow (SURVEY; R-44).
- The survey didn't ask about group rooms directly.

### Verdict

This is an **unavailable** service, not a poorly delivered one. Building a booking system would mean designing for rooms the library doesn't own, which is outside our scope (DEC-010). We say this plainly in the report rather than quietly dropping the clause.

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| "Need to talk? Go to..." board at the library door listing the nearest group spaces and who runs each | Library, with the space owners (boundary) | Near zero | audit gap list |
| Record group-room demand as an open question for the new library building (walk-in pods, no app) | Library committee | None now | RP-14 |

Priority: **signpost only.**

---

## 3. Inter-library loans (and paper requests)

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Librarian (by email) | Librarian or staff who search, download or ask other institutions; staff at the other institution |
| Process | Can't open a paper, email the librarian, wait, receive a PDF or a printed copy | Check own subscriptions, download if held; if not, request from another institution; decide digital vs print by copyright (R-46) |
| Technology | Email | Publisher platforms, email to partner libraries |
| Physical things | Counter, if a printed copy | Printer or copier |
| Rules | None written for users | Copyright decides digital or print (R-46); single-copy licence terms (PS e-resource guides) |
| Information | Request by email; copy back | No log, no volume, no turnaround figure (UNKNOWN) |

It works, and the user said so (R-39, R-46). It just isn't a service anyone can see: no page, no form, no status, no name.

### Evidence

| What | Count | Label |
|---|---|---|
| Didn't know they could ask the library for a paper | `██████░░░░░ 6 of 11` | SURVEY |
| Knew, never used | `████░░░░░░░ 4 of 11` | SURVEY |
| Used, easy | `█░░░░░░░░░░ 1 of 11` | SURVEY |
| Needed something the library lacked, found it elsewhere | `████░░░░░░░ 4 of 11` | SURVEY (C6) |
| Needed it and didn't know they could ask | `█░░░░░░░░░░ 1 of 11` | SURVEY (C6) |
| Never needed anything the library lacked | `██████░░░░░ 6 of 11` | SURVEY (C6) |

> [!WARNING]
> The survey had no research scholars and no faculty, who are the main users of this service. These counts probably understate the need. That's why DEC-012 keeps paper requests and ILL as the first fallback fragment if scholars report unmet need.

### Where it breaks

- **Front stage:** there's no front door. You have to already know the librarian will do this.
- **Front to back:** after you email, you see nothing until the copy arrives. No acknowledgement or status is documented (UNKNOWN).
- **Backstage:** no log, so the library can't tell how many requests it handles or how long they take, and can't argue for budget (for example DELNET, about Rs 11,500 a year, `research/16`).
- **Between units:** a student whose VPN fails can't tell whether that's an IT problem or a library one, and often gives up and uses Google (see part 4).

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| Name it on the website: "Can't access a paper? We'll get it", with what's covered and the copyright rule for digital vs print | Librarian | Near zero | RP-25 |
| One request form (or the Help Portal "Books" category) that gives a ticket number and status emails | Librarian; IT owns the portal (boundary) | Low | RP-24 |
| Keep a simple log for one semester, then publish a typical turnaround | Librarian | Low | RP-26 |
| Ask research scholars and faculty (10 short conversations) before scaling | Team | Our time | DEC-012 |
| Consider DELNET membership once the log shows demand | Library committee | About Rs 11,500 a year plus GST | `research/16` |

Priority: **make visible.** Small cost, likely big value for the people we didn't survey.

---

## 4. Digital research database access

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Nobody by default; library staff if asked | E-resource staff; IT (VPN, network); publishers; consortium (eSS) |
| Process | Open the e-journals page, go to the platform, campus IP logs you in, download. Off campus: set up IT's VPN first | Subscriptions approved by the library committee; IP ranges registered with publishers; VPN run by IT |
| Technology | Library web pages, user guides, publisher platforms ("You are logged in to IIIT Hyderabad", photo 10), VPN client | IP authentication, campus network, VPN servers, Help Portal tickets |
| Physical things | Library desktops for e-resources; own laptop | Servers, network |
| Rules | Single copies only, no bulk download (PS guides); desktop policy | Licence terms per publisher |
| Information | User guides, title lists | Usage statistics, block notices from publishers |

<table><tr>
<td><img src="../research/photos/10.jpeg" width="300"><br><sub>Campus IP login on a publisher platform (team photo)</sub></td>
<td><img src="../research/photos/9.jpeg" width="300"><br><sub>E-book "Read" button on the vendor platform (team photo)</sub></td>
<td><img src="../research/photos/web/library-e-resources-computer-area.jpg" width="300"><br><sub>E-resources computer area (IIITH website)</sub></td>
</tr></table>

### Evidence

| What | Count | Label |
|---|---|---|
| E-journals and databases: knew, never used | `██████████░ 10 of 11` | SURVEY |
| Never needed them | `████████░░░ 8 of 11` | SURVEY |
| Didn't know IIITH provides them, or that off-campus VPN was possible | `███░░░░░░░░ 3 of 11` | SURVEY |
| Didn't know off-campus VPN access exists | `████░░░░░░░ 4 of 11` | SURVEY |
| First place they went last time: Google | `███████░░░░ 7 of 11` | SURVEY (C5) |
| If e-resources or VPN fail, would ask: library 4, don't know 3, nobody 2, friends 2 | `█████░░░░░░ 5 of 11 have no one` | SURVEY |

Low use among B.Tech and M.Tech students fits their coursework. On campus it works. The break is off campus and when something fails.

### Where it breaks

- **Between backstage units:** VPN belongs to IT, subscriptions to the library. A failure falls between the two, and the user doesn't know which to ask (`research/18` SF-20).
- **Front to back:** when a publisher blocks campus access for bulk downloading, users see an error and nothing else (INFERRED from the guides' warning).
- **Front stage:** there are separate pages for e-journals, e-books, databases and open access. There's no "how to get a paper off campus" page.

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| One "Get papers from anywhere" page written jointly by the library and IT, with a "VPN not working?" route that names who to contact | E-resource staff with IT (boundary) | Near zero | RP-21 |
| A "can't open a paper" category in the Help Portal, linked from the library site | IT (boundary), library | Low | audit gap list |
| Status note on the site when a publisher blocks access | E-resource staff | Near zero | audit gap list |
| Longer term: single sign-on (INFED or similar) like most Indian peers, so VPN isn't needed for papers | Library committee with IT | Medium | `research/16` |
| Cover off-campus access in first-year orientation | Librarian | Low | RP-28, RP-29 |

Priority: **light fix**, raise it if research scholars report trouble.

---

## 5. Exam-period "room hoarding" (really: seat holding)

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Students; no staff seen acting on unattended seats (R-33) | Library (notice author); security (lost items); CFS (furniture, power, cleaning), boundary |
| Process | Sign register, find a free carrel, study, step away leaving things, come back | No seat process: no time limit, no rounds, no release, no count (PS by absence) |
| Technology | None | None (no occupancy count) |
| Physical things | 54-seat reading room with carrels, sockets, fans; notices | Furniture, wiring, cleaning |
| Rules | "Do not reserve seats", "Do not leave belongings unattended", library not responsible for loss (E-001, E-002) | No one owns enforcement |
| Information | Signs only | Nothing flows back: the library doesn't know how full it gets |

<table><tr>
<td><img src="../research/photos/4.jpeg" width="260"><br><sub>"Do not reserve seats" notice (team photo, E-002)</sub></td>
<td><img src="../research/photos/5.jpeg" width="260"><br><sub>Carrels held by a bag, books, bottle and laptop with nobody there (team photo)</sub></td>
<td><img src="../research/photos/3.jpeg" width="260"><br><sub>Reading-room instructions: silence, register, library not liable (team photo, E-001)</sub></td>
</tr></table>

### Evidence

| What | Count | Label |
|---|---|---|
| Leave some items when stepping away | `███████░░░░ 7 of 11` | SURVEY |
| Leave everything | `███░░░░░░░░ 3 of 11` | SURVEY |
| Away 15 to 60 minutes | `█████░░░░░░ 5 of 11` | SURVEY |
| Away more than an hour | `██░░░░░░░░░ 2 of 11` | SURVEY |
| In last exams, sometimes or often couldn't find a seat (of 9 who went) | `████░░░░░░░ 4 of 11` | SURVEY |
| Sat at a seat with someone else's belongings | `█░░░░░░░░░░ 1 of 11` | SURVEY |

The same behaviour shows up outside the library too: an academic-office email asked students to clear belongings from the workspace outside TL1/TL2 (photo `2.jpeg`, boundary, R-34 corrected).

Counter-evidence we keep in view: the team thinks held seats aren't a big issue for most students because other study places exist (R-44), and `█████░░░░░░ 5 of 11` always found a seat.

### Where it breaks

- **Within front stage:** the rule (a sign) and the behaviour (everyone holds seats) never meet. There's no touchpoint that acts on the rule.
- **Within backstage:** no one owns the seat rule. The library wrote the notice; nobody does rounds; security only collects forgotten items at closing.
- **Front to back:** demand is invisible. The library sees no queue, so "everything is fine" (E-004), while students walk away to the hostel or another building.

### Improvement points

This is the core redesign (DEC-012, F3). Detail is in the report chapter 11 and `deliverables/10-reimagined-library.md`.

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| "Back by" rule: away limit (45 or 60 minutes), staff rounds at fixed times, held-items shelf with a log, accessible seats exempt | Desk staff in exam weeks; library committee approves | Low | RP-08 |
| Write-on desks with a "back by" corner, so the return time is visible without an app | Library with CFS (furniture, boundary) | Low per carrel | RP-09 |
| Seat total at the door and online, hourly, as a count only | Desk staff (whiteboard now), later gate counts | Near zero now | RP-07 |
| Agree the seat rule with students each exam season | Librarian | Our time | RP-10 |
| Exam Mode: hours, seat rule and count switch on together before end-sems | Librarian | Low | RP-02 |
| Power at every desk | CFS (boundary) | Medium | RP-52 |

Priority: **core redesign.** It's where the brief, the photos and the survey agree.

---

## 6. Noise conflicts between quiet and group zones

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Students; library staff on the floor who ask for silence on the spot (R-48) | Librarian (has had no noise complaints, R-35) |
| Process | If someone is loud, staff ask them to be quiet then and there (R-48) | No complaint process needed so far |
| Technology | None | None |
| Physical things | Silent library; reading room signs; "mute your phone" sign | n/a |
| Rules | "Pin drop silence"; conversation and discussion disturb others (E-001) | n/a |
| Information | Signs; staff reminders | n/a |

There's no group discussion zone inside the library (R-22, R-40), so the brief's "quiet zone vs group zone" conflict has nothing to happen between. Groups who use the reading room stay silent (R-35).

### Evidence

| What | Count | Label |
|---|---|---|
| Noise disturbed them: never | `███░░░░░░░░ 3 of 11` | SURVEY E-005 Q7 |
| Rarely | `██████░░░░░ 6 of 11` | SURVEY |
| Sometimes | `██░░░░░░░░░ 2 of 11` | SURVEY |
| Often or always | `░░░░░░░░░░░ 0 of 11` | SURVEY |
| Librarian: no noise complaints received | n/a | INTERVIEW-REPORTED R-35 |
| Staff correct noise on the spot; students are generally responsible | n/a | REPORTED R-48 |

So `█████████░░ 9 of 11` were rarely or never disturbed, and nobody picked "often". The library already has a working loop: a clear norm (the sign), a person who acts on it right away (staff), and users who mostly keep to it. That's the loop that's missing for seats in part 5.

### Verdict

**Not a problem at IIITH.** We don't redesign it, and we don't list it as a fail point. Including it would mean inventing a pain the evidence doesn't show.

### What we do

| Action | Why |
|---|---|
| Keep the current norm and on-the-spot staff reminders as they are | They work |
| Use noise as the model for the seat rule: a clear norm plus someone who acts on it at the moment | It's the one rule in the library that's both written and acted on |
| Drop "sound labels on zones" (RP-13) to optional, and only for the new building if it adds group zones | No current pain |
| Keep a noise option on the one-question exit card, to catch it if that changes | Cheap early warning |

---

## 7. Access to physical archives (theses, reports, reference books)

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Reference staff; photocopy operator (UNKNOWN who) | Thesis Cell uploads; library holds the print copy |
| Process | Find a thesis in the online list, come to the library, read inside, photocopy if needed. PhD scholars can borrow reference books with a faculty recommendation | Accession, cataloguing, shelving; retrieval process UNKNOWN |
| Technology | Theses list online, publications portal, OPAC | LIBSYS records |
| Physical things | Reference shelves, reading area, copier | Store for print theses |
| Rules | Reference-only; photocopy allowed (copy limit undefined) (PS) | Copyright |
| Information | Theses list; counts on different pages disagree (1,749 / 1,917 / 1,877 / 1,497) | Thesis Cell to library handover |

### Evidence

| What | Count | Label |
|---|---|---|
| Didn't know theses / reference-only collection exists | `██████░░░░░ 6 of 11` | SURVEY |
| Knew, never used | `███░░░░░░░░ 3 of 11` | SURVEY |
| Used, easy | `██░░░░░░░░░ 2 of 11` | SURVEY |
| Team (non-research students) doesn't know how to access theses | n/a | REPORTED R-41 |

Those who used it found it easy. Again the break is that most people don't know it's there or how it works.

### Where it breaks

- **Front stage:** the online list doesn't tell you how to see a thesis: walk in? ask someone? is there a PDF?
- **Front to back:** retrieval and the copy rule aren't written, so it's whatever the staff member on duty says (UNKNOWN).
- **Backstage:** the Thesis Cell and the library each keep their own list, and their totals differ.
- **Privacy:** the public theses list shows roll numbers (`deliverables/11`, FP-67). Worth raising with the library.

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| A short "How to read a thesis" how-to: where, hours, copy rule, whether a PDF exists | Reference section | Near zero | audit gap list |
| Link each catalogue record to the online PDF or abstract where one exists | Reference section | Low | `research/17` |
| Theses by lab: a display shelf of recent theses grouped by research centre | Reference section | Low | RP-22 |
| Pilot: OCR abstracts of 50 print-only theses using IIITH's Indic OCR work, so they become searchable | Reference section with CVIT (proposal) | Research collaboration | `research/17` |
| Remove roll numbers from the public list | Library with Thesis Cell | Near zero | FP-67 |

Priority: **make visible**, and a good place to bring in IIITH research.

---

## 8. Access to digital research repositories

### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Nobody by default | Thesis Cell, library web staff, IRINS administrators (boundary) |
| Process | Search Google, or the OPAC, or the theses list, or the publications portal, or a publisher site, each separately | Each system updated by a different owner |
| Technology | Web OPAC, theses list, publications portal, IRINS research profiles, open-access list | LIBSYS, institute web systems |
| Physical things | None | Servers (IT, boundary) |
| Rules | Licence terms differ per platform | n/a |
| Information | Several separate lists | No single index |

### Evidence

- `███████░░░░ 7 of 11` went to Google first last time they needed material (SURVEY C5).
- `████░░░░░░░ 4 of 11` didn't know the OPAC exists (SURVEY).
- `██████░░░░░ 6 of 11` didn't know about theses (SURVEY).
- `█████░░░░░░ 5 of 11` have nobody to ask, or don't know who, when access fails (SURVEY).

### Where it breaks

- **Front stage:** there are five or more starting points and no page that says which to use for what.
- **Backstage:** each repository has a different owner and nobody owns the path between them (INFERRED).

### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| One "Start here" search page: OPAC, theses, e-journals, open access, IRINS, and Google Scholar with campus library links set up | Library web staff | Low | audit gap list |
| Library Quest in first-year orientation: find a call number, request a paper, open an e-journal off campus, find a thesis | Librarian | Low | RP-28 |
| Longer term: a catalogue-aware assistant that knows what IIITH subscribes to and always hands off to a person | Library with IIITH language and search groups | Research collaboration | RP-51, `research/17` |

Priority: **light fix.**

---

## What the brief doesn't mention, but the evidence puts first

| Found | Evidence | Where it's handled |
|---|---|---|
| **F1 Reading-room hours.** Students can't get one answer on when it closes | Survey: 3 AM 6, 24 h 3, midnight 1, don't know 1 (E-005) | RP-01 one hours record, RP-02 Exam Mode |
| **F2 Entry.** One visit recorded by register, biometric, laptop token and property counter | `██████░░░░░ 6 of 11` had at least one delay or confusion (E-005) | RP-05 one-tap entry, RP-06 counter clarity |
| **No onboarding.** Rules learnt from signs, friends, or being corrected | Survey Q8; R-37 | RP-28, RP-29 |

Both F1 and F2 feed into part 5: you can't plan a seat if you don't know when the room closes, and entry is the first thing that happens on every visit.

---

## Where our effort goes

| Rank | Part | Why |
|---|---|---|
| 1 | Seat holding (part 5) with hours (F1) and entry (F2) | Strongest evidence, every student meets it, core redesign |
| 2 | Paper requests and ILL (part 3) | Real service, invisible, likely bigger for scholars we didn't survey |
| 3 | Archives and repositories (parts 7, 8) | Discovery gap, cheap fixes, room for IIITH research |
| 4 | Reservations and database access (parts 1, 4) | Small fixes at the moment of need |
| 5 | Group rooms (part 2) | Not a library service; signpost |
| n/a | Noise (part 6) | Checked, not a problem; keep what works |

## Open questions for the librarian

1. How is a "your reservation is ready" notice sent, and by whom? What happens when a hold lapses?
2. Roughly how many paper or ILL requests come in a month, and how long do they take? Which institutions do you usually ask?
3. When a student's VPN fails, do they come to you or to IT?
4. How does someone see a print thesis today: walk in, ask, or request in advance? Is there a copy limit?
5. Has anyone ever complained about noise? (Confirms R-35 on record.)

## Sources

`evidence/REGISTER.md` (E-001, E-002, E-004, E-005); `project/01-brief-and-campus-context.md` (R-22, R-33 to R-48); `research/18-ecosystem-evidence-pack.md` (service tables, SF-xx); `research/16-global-library-benchmarks.md`; `research/17-iiith-research-relevance.md`; `deliverables/10-reimagined-library.md` (RP-xx); `deliverables/11-fragment-points-audit.md` (FP-xx); `project/DECISIONS.md` (DEC-010, DEC-012); photos in `research/photos/`.
