# IIITH Library: service ecosystem, journeys, fragmentation and blueprint

Master document for the PD1.402 Service Design project (Monsoon 2026), Option 16 brief, library scope only, 29 Nov 2026. It brings together our fieldwork in the library, the student survey, the library's own documents, benchmarks of libraries around the world and IIITH's research groups. The section right after the legend takes the Option 16 brief part by part (also kept as a standalone [brief breakdown](13-brief-breakdown.md)).

> [!NOTE]
> **How we know.** We read 24 library web pages, the 2026 Library Manual, the printed brochure and the institute Help Portal. We took photos in the library ourselves on 26 Nov and later. We spoke with the librarian. We ran a student survey with 11 responses on 27 and 28 Nov (6 B.Tech or dual degree, 5 M.Tech). We compared IIITH with libraries in India and abroad using 58 sources, and we mapped IIITH's own research groups against library problems.

---

## Executive summary

The library works at the counter and breaks at the edges. Issuing a book takes under five minutes for everyone who tried and the librarian told us "everything is fine". But the same library prints a notice asking students not to reserve seats with their belongings, and nobody stands behind that notice: no time limit, no round, no place to put held items. That's the pattern across the service. A rule or a touchpoint exists in the frontstage, and the backstage work that should make it true is missing, owned by another unit, or kept in one person's inbox.

What we found, in short:

- **The ecosystem is large and mostly invisible.** We mapped 91 stakeholders: 21 user groups, 19 library staff and governance roles, 16 institute units, 16 facilities and safety roles, and 19 external providers. Only about a third of them ever meet a student.
- **50 service fragments** sit in three places: 16 between touchpoints the user meets, 17 between backstage providers, and 17 across the line of visibility. Nine of them (SF-42 to SF-50) were added when we checked that every problem the redesign tackles is on the list, such as the fingerprint reader that doesn't work and the laptop written down again on every visit. The top five are the seat rule with no owner (SF-13), the four or five entry records at the door (SF-01), no owned source of hours (SF-16), the library's blindness to seat demand (SF-32) and the missing onboarding (SF-33).
- **Users feel it as doubt, not delay.** 6 of 11 had a delay or confusion at entry. 10 of 11 leave items on the desk when they step away. 4 of 11 sometimes or often found no seat in the last exams.
- **Real services are hidden.** The library sources papers from other institutions, but no page, form or status exists, and 6 of 11 didn't know they could ask for a paper.
- **Facilities, safety and IT sit outside the library's walls on paper but inside them in practice.** Faults go to CFS and IT Help Portal queues the library can't see (SF-14, SF-20). The library has a fire poster and a first-aid box, but who leads an evacuation at 2 AM is unknown (SF-26).
- **Peers solve the same problems cheaply.** IIT Delhi writes a one-hour seat rule. IIIT Delhi has a DELNET form and a 24/7 book drop. Strathclyde keeps a dated "you said, we did" log. None of the quick wins below needs an app.
- **Improvements** are traced from each fail point to a How Might We, an owner, an offline fallback and a metric. Of 60 improvement points, 32 are quick wins the library controls this semester, 21 need the committee, LIBSYS or IT, and 7 wait for the new building or a research partner. We selected 50 for the redesign concept and 10 for a later phase (section 11).
- **The redesign concept is "Tap, Find, Hold, Ask"** (section 12): *tap in once, find any book or paper without asking twice, step away without losing your spot, and always know where your request stands.* Five interventions (Tap In, Find It, Hold It, Ask Once and a Backstage Loop that keeps the other four true) plus three new corners: a listening and accessible reading corner, a resource exchange corner and a book donation corner.
- **Nothing in it needs an app or tracks anyone.** Every digital step has a paper or staff fallback, every count is a total, and the counter, which already works, is left alone.

> [!IMPORTANT]
> Fragmentation in this document means breaks in **how the service runs**: a handoff nobody owns, information that doesn't flow, a rule with no actor. Where two library pages disagree, we only count it when the disagreement causes a break that users feel, and we name the backstage cause (no owner for the page), not the typo.

---

## How to read this document

<details>
<summary><b>Legend</b> (icons and callouts). Read once.</summary>

| Icon | Meaning |
|---|---|
| 🟨 | **Frontstage**: the user sees or touches it |
| 🟪 | **Backstage**: library staff or systems the user doesn't see |
| 🟦 | **Support**: institute units, vendors, IT, policy |
| ⬜ | Boundary unit, outside our scope (mapped, not investigated) |
| ━━ | One of the three blueprint lines (interaction, visibility, internal interaction) |
| ❌ `FP1` | Fail point: a step where the service can break and the user feels it (lectures p22, p24) |
| ⏳ `W1` | Wait point: a step where the user waits or queues, a bottleneck (lectures p22, p13) |
| 🎯 `MOT1` | Moment of truth: a step that decides whether the user trusts the service (our definition, a course extension) |
| 🏢 👤 💻 | Physical, human and digital handoff (phygital, lectures p22) |
| 🏢➜💻 | Control passes from one to the other, read left to right |
| ⭐ | Changed in the to-be design |
| 😣 🙁 😐 🙂 😀 | Emotion 1 to 5 |
| 🔴 🟠 🟡 | Severity high, medium, low |

**IDs.** S01 to S22 services, SF-01 to SF-50 service fragments, FP1 to FP15 blueprint fail points, W wait points, MOT moments of truth, H1 to H14 handoffs, RP-01 to RP-52 redesign points (from `deliverables/10-reimagined-library.md`), IP-01 to IP-60 improvement points in this document.

**Working definitions for terms the decks don't define.** The decks use "single points of failure (red flags)" and "bottlenecks" (lectures p22), "queue lines" (p13), "emotional state" (p15) and "actions, thoughts, and emotions" (p18). We use fail point, wait point, moment of truth and emotional curve as defined above, and cite the book's emotional journey and dramatic arc (This Is Service Design Doing, local PDF p47, p57 to 58, p81) for the curve.

**Callouts.** `[!NOTE]` how we know. `[!IMPORTANT]` a key insight. `[!WARNING]` a fail point or fragment. `[!TIP]` an improvement idea.

**Privacy.** Roles only. Staff names appear nowhere except under the official team photos, and there we print role titles only. No student is identifiable. No proposal here tracks individuals.

</details>

**Contents**

0. [The Option 16 brief, part by part](#the-option-16-brief-part-by-part)
1. [Map of the existing library service ecosystem](#1-map-of-the-existing-library-service-ecosystem)
2. [Stakeholders: providers and users, front stage and backstage](#2-stakeholders-providers-and-users-front-stage-and-backstage)
3. [The research we did](#3-the-research-we-did)
4. [Journeys of every stakeholder](#4-journeys-of-every-stakeholder)
5. [IDENTIFY: people, technology, physical things, processes, rules, information](#5-identify-people-technology-physical-things-processes-rules-information)
6. [Fragmentation and gaps in the service](#6-fragmentation-and-gaps-in-the-service)
7. [Service blueprint](#7-service-blueprint)
8. [Benchmarking against libraries around the world](#8-benchmarking-against-libraries-around-the-world)
9. [What IIITH's own research could add](#9-what-iiiths-own-research-could-add)
10. [Improvement points](#10-improvement-points)
11. [Improvement points we selected](#11-improvement-points-we-selected)
12. [How we're improving it: the redesign concept](#12-how-were-improving-it-the-redesign-concept)
13. [Unknowns and questions for the librarian](#13-unknowns-and-questions-for-the-librarian)
14. [Sources](#14-sources)

---

## The Option 16 brief, part by part

Version 2026-11-29, also kept as a standalone file in [13-brief-breakdown.md](13-brief-breakdown.md). Library-only scope (DEC-010). Later sections cross-reference these parts instead of repeating them.

> [!NOTE]
> The brief was written for a generic campus library. IIITH's library doesn't match it clause by clause. Some parts are real problems here, some are services that exist but nobody knows about, one isn't a library service at all, and one (noise) isn't a problem. We split the brief into eight parts and, for each, mapped the existing service and system first, then checked the evidence, then wrote improvement points. That way the redesign goes where the pain actually is.

The brief, as given:

> **Project Brief:** Redesign the multi-touchpoint service journey for utilizing campus library resources, from physical book reservations and group study room bookings to inter-library loans and digital research database access.
> **The Challenge:** Students face friction during exam periods with room hoarding, noise conflicts between quiet study zones and group discussion areas, and confusing procedures for accessing physical archives or digital research repositories.

**Survey bars** below read `██████░░░░░ 6 of 11`. The survey is : n=11, 6 B.Tech or dual degree, 5 M.Tech, no research scholars, self-selected. Counts, never percentages.

---

### At a glance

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

Two things the brief doesn't mention turned out bigger than most of the above: **hours and seat availability** are only online with no board at the door (F1), and **entry** records one visit four ways (F2). They're covered at the end.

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

### Part 1. Physical book reservations

#### The existing service and system

| Lens | Front stage (what the user meets) | Backstage (what they don't see) |
|---|---|---|
| People | Circulation staff at the counter | Staff who process the reservation queue and send the notice |
| Process | Find the book is on loan in OPAC, log in, place a hold, wait, collect within 24 h | LIBSYS queues the hold; on return the book is set aside; notice sent; lapsed holds released |
| Technology | Web OPAC (LIBSYS 10), OPAC password | LIBSYS circulation module, RFID tags, email |
| Physical things | Counter; book set aside somewhere | Returns trolley, reshelving |
| Rules | Only for books already on loan; max 2 holds; collect within 24 h or it lapses; counter 10 AM to 8 PM, no issue on Sundays | Loan limits per member category |
| Information | "Book is on loan"; "your book is ready" | Hold queue, due dates, who's next |

**Journey now.** Before: student searches OPAC (or just walks to the rack). During: sees it's issued, may not know a hold exists, places one if they do. After: waits for a notice, has to reach the counter within 24 hours in counter hours.

#### Evidence

| What | Count |
|---|---|
| Didn't know reservation exists | `█████░░░░░░ 5 of 11` |
| Knew, never used it | `█████░░░░░░ 5 of 11` |
| Used it, easy | `█░░░░░░░░░░ 1 of 11` |
| Didn't know the OPAC exists | `████░░░░░░░ 4 of 11` |
| Found finding a book on the racks hard | `███░░░░░░░░ 3 of 11` |
| Hit "book already issued and I didn't know how to reserve it" | `█░░░░░░░░░░ 1 of 11` |

The one person who used it found it easy. The service works when people find it. The break is discovery, plus a pickup window that doesn't fit the counter's hours.

#### Where it breaks

- **Front stage:** the student meets "issued" on the OPAC or an empty shelf, and nothing at that moment says "you can reserve this". (Discovery gap, SF candidates in `research/18`.)
- **Front to back:** the "ready" notice. Its channel and sender aren't written anywhere. If it lands on a Saturday evening, the 24-hour window runs through a Sunday when the counter doesn't issue books.
- **Backstage:** what happens to a lapsed hold, and whether the next person is told, is not documented.

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| A line on the OPAC "on loan" result and a small shelf-end card: "Issued? Reserve it in the OPAC, we'll email you" | Circulation section | Near zero | RP-03 |
| Confirm and write down the ready-notice channel; send it by email with the pickup deadline in it | Circulation section | Near zero | Ask librarian |
| Count the 24 h window in counter hours (so Sunday and after-8 PM don't eat it) | Librarian | Policy only | new |
| Holds shelf near the entrance, then lockers in the new building, so pickup doesn't need the counter | Circulation section | Low now, higher later | RP-17 |
| Pre-due reminder and online renewal, if LIBSYS can do it | Circulation with LIBSYS vendor | Depends on vendor | audit gap list |

Priority: **light fix**. One person in eleven hit this; the cost of fixing discovery is a sentence and a card.

---

### Part 2. Group study room bookings

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | None inside the library. Groups sit silently in the reading room or go elsewhere | Units that run rooms in other buildings, boundary only |
| Process | No library process. Students find a free room in another building | Booking, if any, owned outside the library |
| Technology | None from the library | not documented |
| Physical things | Reading room (silent, groups allowed only if silent,); study rooms in Vindhya and Nilgiri, outside the library | n/a |
| Rules | Library is silent ( "pin drop silence") | Outside library scope |
| Information | No library page mentions group rooms | n/a |

#### Evidence

- No group room or booking appears in any library document.
- Rooms exist in other buildings. Groups that use the reading room stay silent.
- When students couldn't find a seat in exams, `███░░░░░░░░ 3 of 11` went to another place on campus. So other spaces absorb overflow.
- The survey didn't ask about group rooms directly.

#### Verdict

This is an **unavailable** service, not a poorly delivered one. Building a booking system would mean designing for rooms the library doesn't own, which is outside our scope (DEC-010). We say this plainly in the report rather than quietly dropping the clause.

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| "Need to talk? Go to..." board at the library door listing the nearest group spaces and who runs each | Library, with the space owners (boundary) | Near zero | audit gap list |
| Record group-room demand as an open question for the new library building (walk-in pods, no app) | Library committee | None now | RP-14 |

Priority: **signpost only.**

---

### Part 3. Inter-library loans (and paper requests)

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Librarian (by email) | Librarian or staff who search, download or ask other institutions; staff at the other institution |
| Process | Can't open a paper, email the librarian, wait, receive a PDF or a printed copy | Check own subscriptions, download if held; if not, request from another institution; decide digital vs print by copyright |
| Technology | Email | Publisher platforms, email to partner libraries |
| Physical things | Counter, if a printed copy | Printer or copier |
| Rules | None written for users | Copyright decides digital or print; single-copy licence terms |
| Information | Request by email; copy back | No log, no volume, no turnaround figure |

It works, and the user said so. It just isn't a service anyone can see: no page, no form, no status, no name.

#### Evidence

| What | Count |
|---|---|
| Didn't know they could ask the library for a paper | `██████░░░░░ 6 of 11` |
| Knew, never used | `████░░░░░░░ 4 of 11` |
| Used, easy | `█░░░░░░░░░░ 1 of 11` |
| Needed something the library lacked, found it elsewhere | `████░░░░░░░ 4 of 11` |
| Needed it and didn't know they could ask | `█░░░░░░░░░░ 1 of 11` |
| Never needed anything the library lacked | `██████░░░░░ 6 of 11` |

> [!WARNING]
> The survey had no research scholars and no faculty, who are the main users of this service. These counts probably understate the need. That's why DEC-012 keeps paper requests and ILL as the first fallback fragment if scholars report unmet need.

#### Where it breaks

- **Front stage:** there's no front door. You have to already know the librarian will do this.
- **Front to back:** after you email, you see nothing until the copy arrives. No acknowledgement or status is documented.
- **Backstage:** no log, so the library can't tell how many requests it handles or how long they take, and can't argue for budget (for example DELNET, about Rs 11,500 a year, `research/16`).
- **Between units:** a student whose VPN fails can't tell whether that's an IT problem or a library one, and often gives up and uses Google (see part 4).

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| Name it on the website: "Can't access a paper? We'll get it", with what's covered and the copyright rule for digital vs print | Librarian | Near zero | RP-25 |
| One request form (or the Help Portal "Books" category) that gives a ticket number and status emails | Librarian; IT owns the portal (boundary) | Low | RP-24 |
| Keep a simple log for one semester, then publish a typical turnaround | Librarian | Low | RP-26 |
| Ask research scholars and faculty (10 short conversations) before scaling | Team | Our time | DEC-012 |
| Consider DELNET membership once the log shows demand | Library committee | About Rs 11,500 a year plus GST | `research/16` |

Priority: **make visible.** Small cost, likely big value for the people we didn't survey.

---

### Part 4. Digital research database access

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Nobody by default; library staff if asked | E-resource staff; IT (VPN, network); publishers; consortium (eSS) |
| Process | Open the e-journals page, go to the platform, campus IP logs you in, download. Off campus: set up IT's VPN first | Subscriptions approved by the library committee; IP ranges registered with publishers; VPN run by IT |
| Technology | Library web pages, user guides, publisher platforms ("You are logged in to IIIT Hyderabad", photo 10), VPN client | IP authentication, campus network, VPN servers, Help Portal tickets |
| Physical things | Library desktops for e-resources; own laptop | Servers, network |
| Rules | Single copies only, no bulk download; desktop policy | Licence terms per publisher |
| Information | User guides, title lists | Usage statistics, block notices from publishers |

<table><tr>
<td><img src="../research/photos/10.jpeg" width="300"><br><sub>Campus IP login on a publisher platform (taken in the library)</sub></td>
<td><img src="../research/photos/9.jpeg" width="300"><br><sub>E-book "Read" button on the vendor platform (taken in the library)</sub></td>
<td><img src="../research/photos/web/library-e-resources-computer-area.jpg" width="300"><br><sub>E-resources computer area (IIITH website)</sub></td>
</tr></table>

#### Evidence

| What | Count |
|---|---|
| E-journals and databases: knew, never used | `██████████░ 10 of 11` |
| Never needed them | `████████░░░ 8 of 11` |
| Didn't know IIITH provides them, or that off-campus VPN was possible | `███░░░░░░░░ 3 of 11` |
| Didn't know off-campus VPN access exists | `████░░░░░░░ 4 of 11` |
| First place they went last time: Google | `███████░░░░ 7 of 11` |
| If e-resources or VPN fail, would ask: library 4, don't know 3, nobody 2, friends 2 | `█████░░░░░░ 5 of 11 have no one` |

Low use among B.Tech and M.Tech students fits their coursework. On campus it works. The break is off campus and when something fails.

#### Where it breaks

- **Between backstage units:** VPN belongs to IT, subscriptions to the library. A failure falls between the two, and the user doesn't know which to ask (`research/18` SF-20).
- **Front to back:** when a publisher blocks campus access for bulk downloading, users see an error and nothing else.
- **Front stage:** there are separate pages for e-journals, e-books, databases and open access. There's no "how to get a paper off campus" page.

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| One "Get papers from anywhere" page written jointly by the library and IT, with a "VPN not working?" route that names who to contact | E-resource staff with IT (boundary) | Near zero | RP-21 |
| A "can't open a paper" category in the Help Portal, linked from the library site | IT (boundary), library | Low | audit gap list |
| Status note on the site when a publisher blocks access | E-resource staff | Near zero | audit gap list |
| Longer term: single sign-on (INFED or similar) like most Indian peers, so VPN isn't needed for papers | Library committee with IT | Medium | `research/16` |
| Cover off-campus access in first-year orientation | Librarian | Low | RP-28, RP-29 |

Priority: **light fix**, raise it if research scholars report trouble.

---

### Part 5. Exam-period "room hoarding" (really: seat holding)

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Students; no staff seen acting on unattended seats | Library (notice author); security (lost items); CFS (furniture, power, cleaning), boundary |
| Process | Sign register, find a free carrel, study, step away leaving things, come back | No seat process: no time limit, no rounds, no release, no count |
| Technology | None | None (no occupancy count) |
| Physical things | 54-seat reading room with carrels, sockets, fans; notices | Furniture, wiring, cleaning |
| Rules | "Do not reserve seats", "Do not leave belongings unattended", library not responsible for loss | No one owns enforcement |
| Information | Signs only | Nothing flows back: the library doesn't know how full it gets |

<table><tr>
<td><img src="../research/photos/4.jpeg" width="260"><br><sub>"Do not reserve seats" notice (taken in the library)</sub></td>
<td><img src="../research/photos/5.jpeg" width="260"><br><sub>Carrels held by a bag, books, bottle and laptop with nobody there (taken in the library)</sub></td>
<td><img src="../research/photos/3.jpeg" width="260"><br><sub>Reading-room instructions: silence, register, library not liable (taken in the library)</sub></td>
</tr></table>

#### Evidence

| What | Count |
|---|---|
| Leave some items when stepping away | `███████░░░░ 7 of 11` |
| Leave everything | `███░░░░░░░░ 3 of 11` |
| Away 15 to 60 minutes | `█████░░░░░░ 5 of 11` |
| Away more than an hour | `██░░░░░░░░░ 2 of 11` |
| In last exams, sometimes or often couldn't find a seat (of 9 who went) | `████░░░░░░░ 4 of 11` |
| Sat at a seat with someone else's belongings | `█░░░░░░░░░░ 1 of 11` |

The same behaviour shows up outside the library too: an academic-office email asked students to clear belongings from the workspace outside TL1/TL2 (photo `2.jpeg`, boundary,).

Counter-evidence we keep in view: the team thinks held seats aren't a big issue for most students because other study places exist, and `█████░░░░░░ 5 of 11` always found a seat.

#### Where it breaks

- **Within front stage:** the rule (a sign) and the behaviour (everyone holds seats) never meet. There's no touchpoint that acts on the rule.
- **Within backstage:** no one owns the seat rule. The library wrote the notice; nobody does rounds; security only collects forgotten items at closing.
- **Front to back:** demand is invisible. The library sees no queue, so "everything is fine", while students walk away to the hostel or another building.

#### Improvement points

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

### Part 6. Noise conflicts between quiet and group zones

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Students; library staff on the floor who ask for silence on the spot | Librarian (has had no noise complaints,) |
| Process | If someone is loud, staff ask them to be quiet then and there | No complaint process needed so far |
| Technology | None | None |
| Physical things | Silent library; reading room signs; "mute your phone" sign | n/a |
| Rules | "Pin drop silence"; conversation and discussion disturb others | n/a |
| Information | Signs; staff reminders | n/a |

There's no group discussion zone inside the library, so the brief's "quiet zone vs group zone" conflict has nothing to happen between. Groups who use the reading room stay silent.

#### Evidence

| What | Count |
|---|---|
| Noise disturbed them: never | `███░░░░░░░░ 3 of 11` |
| Rarely | `██████░░░░░ 6 of 11` |
| Sometimes | `██░░░░░░░░░ 2 of 11` |
| Often or always | `░░░░░░░░░░░ 0 of 11` |
| Librarian: no noise complaints received | n/a |
| Staff correct noise on the spot; students are generally responsible | n/a |

So `█████████░░ 9 of 11` were rarely or never disturbed, and nobody picked "often". The library already has a working loop: a clear norm (the sign), a person who acts on it right away (staff), and users who mostly keep to it. That's the loop that's missing for seats in part 5.

#### Verdict

**Not a problem at IIITH.** We don't redesign it, and we don't list it as a fail point. Including it would mean inventing a pain the evidence doesn't show.

#### What we do

| Action | Why |
|---|---|
| Keep the current norm and on-the-spot staff reminders as they are | They work |
| Use noise as the model for the seat rule: a clear norm plus someone who acts on it at the moment | It's the one rule in the library that's both written and acted on |
| Drop "sound labels on zones" (RP-13) to optional, and only for the new building if it adds group zones | No current pain |
| Keep a noise option on the one-question exit card, to catch it if that changes | Cheap early warning |

---

### Part 7. Access to physical archives (theses, reports, reference books)

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Reference staff; photocopy operator | Thesis Cell uploads; library holds the print copy |
| Process | Find a thesis in the online list, come to the library, read inside, photocopy if needed. PhD scholars can borrow reference books with a faculty recommendation | Accession, cataloguing, shelving; retrieval process not documented |
| Technology | Theses list online, publications portal, OPAC | LIBSYS records |
| Physical things | Reference shelves, reading area, copier | Store for print theses |
| Rules | Reference-only; photocopy allowed (copy limit undefined) | Copyright |
| Information | Theses list; counts on different pages disagree (1,749 / 1,917 / 1,877 / 1,497) | Thesis Cell to library handover |

#### Evidence

| What | Count |
|---|---|
| Didn't know theses / reference-only collection exists | `██████░░░░░ 6 of 11` |
| Knew, never used | `███░░░░░░░░ 3 of 11` |
| Used, easy | `██░░░░░░░░░ 2 of 11` |
| Team (non-research students) doesn't know how to access theses | n/a |

Those who used it found it easy. Again the break is that most people don't know it's there or how it works.

#### Where it breaks

- **Front stage:** the online list doesn't tell you how to see a thesis: walk in? ask someone? is there a PDF?
- **Front to back:** retrieval and the copy rule aren't written, so it's whatever the staff member on duty says.
- **Backstage:** the Thesis Cell and the library each keep their own list, and their totals differ.
- **Privacy:** the public theses list shows roll numbers (`deliverables/11`, FP-67). Worth raising with the library.

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| A short "How to read a thesis" how-to: where, hours, copy rule, whether a PDF exists | Reference section | Near zero | audit gap list |
| Link each catalogue record to the online PDF or abstract where one exists | Reference section | Low | `research/17` |
| Theses by lab: a display shelf of recent theses grouped by research centre | Reference section | Low | RP-22 |
| Pilot: OCR abstracts of 50 print-only theses using IIITH's Indic OCR work, so they become searchable | Reference section with CVIT (proposal) | Research collaboration | `research/17` |
| Remove roll numbers from the public list | Library with Thesis Cell | Near zero | FP-67 |

Priority: **make visible**, and a good place to bring in IIITH research.

---

### Part 8. Access to digital research repositories

#### The existing service and system

| Lens | Front stage | Backstage |
|---|---|---|
| People | Nobody by default | Thesis Cell, library web staff, IRINS administrators (boundary) |
| Process | Search Google, or the OPAC, or the theses list, or the publications portal, or a publisher site, each separately | Each system updated by a different owner |
| Technology | Web OPAC, theses list, publications portal, IRINS research profiles, open-access list | LIBSYS, institute web systems |
| Physical things | None | Servers (IT, boundary) |
| Rules | Licence terms differ per platform | n/a |
| Information | Several separate lists | No single index |

#### Evidence

- `███████░░░░ 7 of 11` went to Google first last time they needed material.
- `████░░░░░░░ 4 of 11` didn't know the OPAC exists.
- `██████░░░░░ 6 of 11` didn't know about theses.
- `█████░░░░░░ 5 of 11` have nobody to ask, or don't know who, when access fails.

#### Where it breaks

- **Front stage:** there are five or more starting points and no page that says which to use for what.
- **Backstage:** each repository has a different owner and nobody owns the path between them.

#### Improvement points

| Improvement | Owner | Cost | Links |
|---|---|---|---|
| One "Start here" search page: OPAC, theses, e-journals, open access, IRINS, and Google Scholar with campus library links set up | Library web staff | Low | audit gap list |
| Library Quest in first-year orientation: find a call number, request a paper, open an e-journal off campus, find a thesis | Librarian | Low | RP-28 |
| Longer term: a catalogue-aware assistant that knows what IIITH subscribes to and always hands off to a person | Library with IIITH language and search groups | Research collaboration | RP-51, `research/17` |

Priority: **light fix.**

---

### What the brief doesn't mention, but the evidence puts first

| Found | Where it's handled |
|---|---|
| **F1 Hours and seat board.** Official timings are only online, with no board or seat total at the entrance | RP-01 official hours board, RP-02 Exam Mode |
| **F2 Entry.** One visit recorded by register, biometric, laptop token and property counter | RP-05 one-tap entry, RP-06 counter clarity |
| **No onboarding.** Rules learnt from signs, friends, or being corrected | RP-28, RP-29 |

Both F1 and F2 feed into part 5: you can't plan an evening without seeing the hours and seat total before walking up, and entry is the first thing that happens on every visit.

---

### Where our effort goes

| Rank | Part | Why |
|---|---|---|
| 1 | Seat holding (part 5) with hours (F1) and entry (F2) | Strongest evidence, every student meets it, core redesign |
| 2 | Paper requests and ILL (part 3) | Real service, invisible, likely bigger for scholars we didn't survey |
| 3 | Archives and repositories (parts 7, 8) | Discovery gap, cheap fixes, room for IIITH research |
| 4 | Reservations and database access (parts 1, 4) | Small fixes at the moment of need |
| 5 | Group rooms (part 2) | Not a library service; signpost |
| n/a | Noise (part 6) | Checked, not a problem; keep what works |

### Open questions for the librarian

1. How is a "your reservation is ready" notice sent, and by whom? What happens when a hold lapses?
2. Roughly how many paper or ILL requests come in a month, and how long do they take? Which institutions do you usually ask?
3. When a student's VPN fails, do they come to you or to IT?
4. How does someone see a print thesis today: walk in, ask, or request in advance? Is there a copy limit?
5. Has anyone ever complained about noise? (Confirms on record.)

### Sources

`evidence/REGISTER.md`; `project/01-brief-and-campus-context.md`; `research/18-ecosystem-evidence-pack.md` (service tables, SF-xx); `research/16-global-library-benchmarks.md`; `research/17-iiith-research-relevance.md`; `deliverables/10-reimagined-library.md` (RP-xx); `deliverables/11-fragment-points-audit.md` (FP-xx); `project/DECISIONS.md` (DEC-010, DEC-012); photos in `research/photos/`.

---
## 1. Map of the existing library service ecosystem

The core service is simple to say: access to learning resources and a place to study. Getting there takes five rings of people. Users and frontline staff sit above the line of visibility. Backstage library staff, support units and policy owners sit below it. Lecture 1 frames this as the move from experience to service to system (lec1 p16, p23, p30 to 31): the student sees a counter and a desk, but the counter depends on LIBSYS, the desk on CFS furniture, the door on IT's biometric system.

```mermaid
flowchart LR
  subgraph R5["🏛️ RING 5 · Policy and governance 🟦"]
    L5["Director appoints the LAC<br/>Library Advisory Committee, faculty only<br/>Registrar and CAO sanction<br/>Institute purchase rules<br/>Publisher licence terms<br/>Copyright law"]
    subgraph R4["🔧 RING 4 · Support units and vendors 🟦 ⬜"]
      L4["CFS: housekeeping, furniture, electrical, A/C,<br/>plumbing, security staff, Aarogya, ambulance<br/>Engineering office: civil, electrical<br/>IT: biometric and RFID, Wi-Fi, VPN, desktops, UPS, web<br/>Finance, procurement, Thesis Cell, academic office<br/>LIBSYS, RFID, biometric vendors<br/>Book vendors, publishers, e-resource platforms<br/>eSS consortium, INFLIBNET, ILL partners "]
      subgraph R3["⚙️ RING 3 · Backstage library staff 🟪"]
        L3["Acquisition section<br/>Cataloguing and technical processing<br/>Periodicals section<br/>E-resource administration who<br/>Website and notice upkeep owner<br/>Stock verification team<br/>Librarian sourcing papers by email"]
        subgraph R2["🧑‍💼 RING 2 · Frontline 🟨"]
          L2["Circulation counter, 10 AM to 8 PM<br/>Gate and property counter employer<br/>Security guard at entry and closing<br/>Rack helpers<br/>Reference desk hours<br/>Librarian, approachable"]
          subgraph R1["👥 RING 1 · Users 🟨"]
            L1["UG, dual degree, PG, PGSSP<br/>Research scholars, faculty, staff<br/>Family-card holders, visitors<br/>Off-campus members, first-years<br/>Differently-abled users provision"]
            CORE(["📚 CORE SERVICE<br/>Access to learning<br/>resources and<br/>a place to study"])
          end
        end
      end
    end
  end
  L5 ~~~ L4 ~~~ L3 ~~~ L2 ~~~ L1 ~~~ CORE
  classDef core fill:#ffd166,stroke:#8a6d00,color:#000,stroke-width:2px
  classDef list fill:#ffffff,stroke:#999,color:#000
  class CORE core
  class L1,L2,L3,L4,L5 list
  style R5 fill:#eceff1,stroke:#607d8b,color:#000
  style R4 fill:#e3f2fd,stroke:#1e88e5,color:#000
  style R3 fill:#ede7f6,stroke:#5e35b1,color:#000
  style R2 fill:#e8f5e9,stroke:#43a047,color:#000
  style R1 fill:#fff8e1,stroke:#f9a825,color:#000
```

Read it from the inside out. Rings 1 and 2 are what a student can point at. Ring 3 is the library's own hidden work. Rings 4 and 5 belong to other units and bodies; we map them as boundary nodes (DEC-010) and don't investigate their internals.

### 1.1 Ecosystem role matrix (lectures p38)

| Question (lectures p38) | Answer for the IIITH library |
|---|---|
| Who provides each service? | Circulation section: issue, return, renewal, fines, no-dues. Reference desk: help, theses. Acquisition: purchases. Librarian: paper requests and ILL by email. Security: gate token, closing collection of items |
| Who receives it? | 21 user groups, from B.Tech students to family-card holders and visitors. Research scholars, faculty and visitors are not in our survey |
| Who enables or supports it? | IT (biometric and RFID devices, VPN, Wi-Fi, desktops, web admin), CFS (housekeeping, furniture, electrical, A/C, security staff), finance (vendor payments), LIBSYS and e-resource vendors |
| Who makes decisions? | The Library Advisory Committee (LAC): faculty chair and members, no student member. Appointed by the Director. Approves all purchases and policy |
| Who controls the resources? | Budget: LAC and institute sanction. Seats: nobody (no seat process). Staff time: librarian. Space next door: academic office and placement cell |
| Where are the dependencies? | Entry and issue depend on IT's biometric and RFID; e-resources on IT's VPN and publishers' IP recognition; comfort on CFS; every purchase on the LAC meeting cycle |
| Where do communication gaps occur? | Hours pages with no owner; fault tickets with no library loop; purchase and paper requests with no status; seat demand never reaching staff; LAC minutes going to members only |

### 1.2 The 22 services the library runs

These are the services we found in the library's own documents and the team's reports, grouped A to F. "Signal" is what the survey said about it, where we asked.

| Group | Service | Who delivers it (🟨 / 🟪) | Survey signal (n=11) |
|---|---|---|---|
| A. Getting in and finding your way | S01 Entry and code of conduct | 🟨 gate attendant, guard, register, biometric, token · 🟪 records kept, purpose | 6 of 11 delayed or confused |
|  | S02 Information and help channels | 🟨 website, FAQ, signs, staff · 🟪 page owner | 6 knew but hadn't used, 2 didn't know |
|  | S03 Reference service | 🟨 reference desk, hours | 7 knew but never used, 3 easy |
|  | S04 Web OPAC search | 🟨 OPAC, helpers · 🟪 LIBSYS catalogue | 4 didn't know OPAC; 3 found rack-finding hard |
|  | S05 New arrivals | 🟨 monthly PDF, shelf · 🟪 acquisition, cataloguing | not asked |
| B. Borrowing physical books | S06 Issue at the counter | 🟨 circulation staff, card, ID, biometric · 🟪 LIBSYS, paper card | all under 5 minutes; 7 never delayed |
|  | S07 Reserving a book on loan | 🟨 OPAC · 🟪 reservation queue, intimation | 5 didn't know, 5 knew but hadn't used |
|  | S08 Return and renewal | 🟨 counter, bring the book · 🟪 LIBSYS, reshelving | 5 easy return, 5 easy renewal |
|  | S09 Fines, loss and no-dues | 🟨 counter, payment link · 🟪 finance reconciliation | 8 knew but hadn't used |
| C. What the shelf doesn't have | S10 Book request (purchase) | 🟨 form, email, exhibitions · 🟪 acquisition, LAC, vendor, finance, cataloguing | 4 didn't know, 6 never needed it |
|  | S11 Paper request and ILL | 🟨 email to the librarian · 🟪 download or ask another institution | 6 didn't know |
| D. Digital resources and IT | S12 E-journals and databases on campus | 🟨 e-journals page, publisher platforms · 🟪 licences, IP recognition | 10 knew but hadn't used |
|  | S13 Remote access by VPN | 🟨 VPN page (IT) · 🟪 IT VPN service | 4 didn't know; help: 3 don't know whom, 2 nobody |
|  | S14 E-books and e-magazines | 🟨 platforms, Edzter · 🟪 subscriptions | 8 knew but hadn't used, 2 didn't know |
|  | S15 Desktop computers | 🟨 desktops, staff · 🟪 IT hardware | 9 knew but hadn't used |
|  | S16 Wi-Fi | 🟨 Wi-Fi · 🟪 IT network | not asked |
| E. Places to study | S17 Reading room (54 seats) | 🟨 carrels, signs, no staff seen · 🟪 no seat process | 6 easy, 4 neutral; 4 sometimes or often no seat in exams |
|  | S18 Study benches by the racks | 🟨 benches · 🟪 no rules or count | not asked |
|  | S19 Group study rooms | not a library service; rooms are in other buildings | not asked |
| F. Archives and other | S20 Theses and reference-only collection | 🟨 theses list, reference staff · 🟪 Thesis Cell uploads, library custody | 6 didn't know |
|  | S21 Reprography | 🟨 machine, operator · 🟪 cost and payment | not asked |
|  | S22 Print journals and magazines | 🟨 shelves D1 to D4 · 🟪 periodicals section | not asked |

> [!IMPORTANT]
> The brief's themes don't map neatly onto these services. Some are poorly delivered (reservations, archives), one exists but is invisible (ILL), one isn't a library service (group rooms), and noise was checked and isn't a problem. The part-by-part mapping is in [The Option 16 brief, part by part](#the-option-16-brief-part-by-part); the distinction between unavailable and poorly delivered shapes section 10.

---

## 2. Stakeholders: providers and users, front stage and backstage

Lecture 2 asks two questions here: who is the customer, and who else experiences this service (Lecture_2 p6 to 7). Class 8 sorts people into front-of-house, back-of-house, and third-party or auxiliary roles, including emergency medical and fire rescue (lectures p5 to 7). We follow the team's hospital-visit map: for every role group, two columns, the people the user meets and the people the user never meets. Where one role does both, it appears on both sides with the task in brackets.

### 2.1 Who's who at a glance

| Group | Count | Mostly | Interviewed? |
|---|---|---|---|
| Service users | 21 | 🟨 | 11 students surveyed (B.Tech, dual, M.Tech only) |
| Library staff and governance | 19 | 🟨 and 🟪 | Librarian only, one conversation |
| Institute units, boundary | 16 | 🟪 🟦 | Academic office, informally |
| Facilities and safety roles | 16 | 🟪 🟦 | None |
| External providers | 19 | 🟪 🟦 | None |

**Library team (from the official Team page)**

<table>
 <tr>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-librarian-muralidhar-g.jpg" width="110" alt="Official headshot, Librarian"><br><sub>Librarian</sub></td>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-asst-librarian-jithender-rao-p.jpg" width="110" alt="Official headshot, Assistant Librarian"><br><sub>Assistant Librarian</sub></td>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-asst-librarian-sathish-kumar-p.jpg" width="110" alt="Official headshot, Assistant Librarian"><br><sub>Assistant Librarian</sub></td>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-asst-librarian-balaji-danava-rao-p.jpg" width="110" alt="Official headshot, Assistant Librarian"><br><sub>Assistant Librarian</sub></td>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-library-assistant-srikanth-g.jpg" width="110" alt="Official headshot, Library Assistant"><br><sub>Library Assistant</sub></td>
 <td align="center" width="16%"><img src="../research/photos/web/library-team-intern-sanjay-vurukula.jpg" width="110" alt="Official headshot, Intern"><br><sub>Intern</sub></td>
 </tr>
</table>
<sub>library.iiit.ac.in Team page, accessed 29 Nov 2026. The page lists six people and no task split; the manual names a Deputy Librarian post that isn't on the page.</sub>

Six people run a library open up to 15 hours a day, with a reading room open 24x7. That number alone explains why so much of the service is a notice instead of a person.

### 2.2 People, by role group

<details>
<summary><b>Service users</b> · 🟨 19 · 🟪 3</summary>

| 🟨 Front stage (meets the library) | 🟪 Backstage (never meets it, or acts behind it) |
|---|---|
| B.Tech students: 4 books for 14 days | Faculty (recommending books, sitting on the LAC) |
| Dual-degree students, loan category not stated | Employee responsible for a family card |
| M.Tech and MS students: 5 books for 14 days | Placement candidates using the workspace next door (boundary) |
| PGSSP part-time PG: 2 books, missing from the manual |  |
| Research scholars, full-time: 10 or 5 books, pages disagree |  |
| Research scholars, part-time: 5 books for two months |  |
| First-year students, first contact undocumented |  |
| Faculty (borrowing 15 books a semester, emailing for papers) |  |
| Technical and support staff |  |
| Employees' family members, family card |  |
| External visitors with letter, ID and Aadhaar, reference only |  |
| Visiting groups from other institutions, such as MLISc students on a study visit, who come to see the services the library offers | Their teachers and the institutions that arrange the visit |
| Alumni, no provision found |  |
| Differently-abled users, no provision documented |  |
| Off-campus members using VPN |  |
| Exam-week students, peak demand |  |
| Users with items left at closing |  |
| Non-users who go to Google or seniors first, 7 of 11 |  |
| Paper and ILL requesters |  |
| Leavers needing no-dues |  |

</details>

<details>
<summary><b>Circulation, gate and counter</b> · 🟨 5 · 🟪 4</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Circulation staff (issue, return, renewal, fines, no-dues at the "Front Desk") | Circulation staff (user registration, per-user statistics, overdue emails, paper card file) |
| Rack helpers (find the book after a staff search) | Circulation staff (reservation intimation, channel unknown) |
| Property counter and gate attendant (bags, laptop token, register) brochure; employer | Stock verification team, LAC-appointed, every 5 years |
| Library security at the gate (token, biometric) | Shelving and reshelving (who does it) |
| Reprography operator (print and copy) service; operator |  |

</details>

<details>
<summary><b>Reference, e-resources and help</b> · 🟨 3 · 🟪 5</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Reference desk staff (information, reference collection, theses) | Librarian (downloading papers, asking other institutions, copyright call) |
| Librarian (answering paper requests by email) | E-resource administrator (subscriptions, usage statistics, user guides) |
| Staff correcting rule breaches on the spot (3 of 11 learnt rules this way) | Website, FAQ and notice maintainer; no page names an owner |
|  | Periodicals section (subscriptions, claims for missing issues, back volumes) |
|  | Help Portal "Library Office" project members (0 tickets in snapshot) |

</details>

<details>
<summary><b>Acquisition, cataloguing and collections</b> · 🟨 1 · 🟪 8</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Publishers and vendors at a book exhibition every year | Acquisition section (compile requests, duplicate check, list to LAC, order, certify invoice) |
|  | Cataloguing and technical processing (accession, AACR2, Dewey, 2 to 3 days) |
|  | Book vendors and distributors, reviewed yearly |
|  | Online bookstores for faculty urgent buys |
|  | Gift donors |
|  | Journal publishers and subscription agents |
|  | Binders for back volumes |
|  | Newspaper suppliers, 4 papers |

</details>

<details>
<summary><b>Library administration and governance</b> · 🟨 2 · 🟪 8</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Librarian (approachable to students) | Librarian (LAC secretary and convener, subscriptions) |
| LAC Chair (receives family-card applications) Annex II | Deputy Librarian (named in the manual) |
|  | Assistant Librarians, three posts |
|  | Library Assistant |
|  | Intern |
|  | Library Advisory Committee: faculty only, meets 3 times a semester (manual) or quarterly (team) |
|  | Director, appoints the LAC |
|  | Registrar and CAO, sanction authority |
| Library team hosting study visits: tour of the stacks, counter and system demo, briefing in the library office | IIITH librarians visiting other libraries to see how they run and bring back better processes |

</details>

<details>
<summary><b>IT and library systems</b> · 🟨 1 · 🟪 9</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| IT staff fixing a library desktop on site | IT Services Office: Biometric/RFID, Wi-Fi, LAN, VPN, printers, desktops, UPS, web administration categories; they cover the library |
|  | Network and VPN administrators, vpn.iiit.ac.in |
|  | IT staff (desktop repair, ticket) |
|  | LIBSYS vendor, LIBSYS10; support contract and hosting |
|  | RFID vendor or integrator, since about 2018; vendor |
|  | Biometric device vendor |
|  | Kiosk vendors, considered and held back |
|  | Communications Office, owns the institute home page; library-site owner |
|  | Web hosting and CMS for library.iiit.ac.in |

</details>

<details>
<summary><b>Security</b> · 🟨 3 · 🟪 4</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Security guard at the gate (laptop token, biometric) | Security agency supervisor, CFS "Security Staff" category category |
| Security at closing (collects forgotten items) FAQ | Security (storing forgotten items; place and retention) |
| Security (returns items after checking ownership) FAQ | CCTV operator; a dome camera is visible in photo 7, location |
|  | Night presence at the reading room after midnight |

</details>

<details>
<summary><b>Housekeeping and cleaning</b> · 🟨 2 · 🟪 3</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Housekeeping staff (seen cleaning floors and carrels) | Housekeeping schedule and contractor under CFS "Housekeeping" category; schedule |
| Washroom attendant, if the building has washrooms | Pest and termite control for the stacks category; library schedule |
|  | Housekeeping (handling items on unattended desks); no rule found |

</details>

<details>
<summary><b>Repairs and maintenance (CFS and Engineering Office)</b> · 🟨 2 · 🟪 10</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Electrician (fixing a light, fan or socket in the reading room) | Electrician (panels, wiring) category |
| Carpenter (repairing a carrel or chair on site) | AC or HVAC technician; whether the library has AC |
|  | Plumber and water supply; drinking water in the library |
|  | Carpenter and furniture team category |
|  | Civil and mason: seepage, floor repair category |
|  | Lift technician; a lift is not documented |
|  | UPS and DG-set operator; backup for the night reading room |
|  | Telephone and intercom technician |
|  | CFS Help Portal desk and Engineering Office |
|  | Gardener, exterior only |

</details>

<details>
<summary><b>First aid and health</b> · 🟨 2 · 🟪 2</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| First-aid responder: who holds the box and who is trained | Health centre, CFS "Aarogya" category category |
| Ambulance crew, CFS "Ambulance" category category | First-aid box restocking |

</details>

<details>
<summary><b>Fire safety and emergency</b> · 🟨 2 · 🟪 3</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Fire warden or evacuation lead, day and night | Fire-safety officer |
| Guard during an evacuation | Fire alarm panel, implied by "sound the alarm" on the sign |
|  | Extinguisher servicing from the sign; vendor |

</details>

<details>
<summary><b>Digital content and external partners</b> · 🟨 2 · 🟪 6</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| E-resource platforms: IEEE, ACM, Springer and Nature, ScienceDirect, JSTOR, Scopus and more, recognised by campus IP photo 10 | E-resource publishers (licences, usage statistics, campus block for bulk download) Guide |
| Edzter: magazines, newspapers, HBR | eSS consortium and agents |
|  | INFLIBNET: IRINS (library is nodal office), Shodhganga |
|  | Other libraries supplying papers; partners and DELNET membership |
|  | Payment gateway and bank for fines |
|  | Thesis Cell, RnD office: Turnitin, Shodhganga, publications upload |

</details>

<details>
<summary><b>Institute units (boundary)</b> · 🟨 1 · 🟪 7</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Academic office (emails students to clear the workspace next door) photo 2 | Finance and Accounts: pays certified invoices, fine payments |
|  | Purchase and IT Procurement Office; library link |
|  | Academic office (books classrooms in exams, books the workspace for placements) |
|  | Placement cell (requests space for online assessments) |
|  | Hostel Office, hostel study areas |
|  | Student Life Office and Student Parliament, link to LAC |
|  | Alumni Office, library link |

</details>

<details>
<summary><b>Regulators, audit and policy</b> · 🟨 0 · 🟪 5</summary>

| 🟨 Front stage | 🟪 Backstage |
|---|---|
|  | Copyright law: decides digital or printed copy for ILL |
|  | Publisher licence terms: single copies, no robots, campus block on breach Guide |
|  | Auditors, financial or internal; only invoice certification and stock verification are described |
|  | UGC, NAAC and similar inspections of library standards; accreditation and ranking data, RnD "NIRF" category |
|  | Fire and building safety rules: "do not use lifts", assembly point on the poster; the regulation behind it |

</details>

The safety roles are the thinnest part of this map. Two photos are all we have:

<table>
 <tr>
 <td align="center" width="50%"><img src="../research/photos/6.jpeg" width="260" alt="In case of fire emergency procedure poster"><br><sub>"IN CASE OF FIRE" poster with three emergency numbers (numbers not reproduced). Posted in the library</sub></td>
 <td align="center" width="50%"><img src="../research/photos/7.jpeg" width="260" alt="Backpacks below a wall-mounted first-aid box, CCTV dome and wall screen"><br><sub>Backpacks on a counter or shelf below a wall-mounted first-aid box, a CCTV dome camera and a wall screen. In the library</sub></td>
 </tr>
</table>

### 2.3 Physical infrastructure

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Two floors, about 11,300 sq ft brochure | Staff offices on the ground floor |
| Entrance with signboard, notice board, glass gate barriers web photos | Technical processing area: accessioning, tagging |
| Gate desk, visitor's register, property counter for bags, biometric reader brochure | Store for back volumes and bound periodicals Manual |
| Circulation counter with publisher catalogues on the board opposite | Accession register and paper issue-card files |
| Reference desk | Storage for items collected at closing; place |
| Open stacks on both floors, Dewey order, paper range labels; web photos | LIBSYS server or hosting |
| Reading room, first floor, 54 seats, carrels, maroon chairs, fans, tube lights, wall and floor sockets Manual | Electrical panels, UPS, DG |
| Study benches by the racks | AC plant, if any |
| Desktop stations with glass dividers web photo | Fire alarm panel |
| Photocopier and printer | New and gift books waiting for LAC or processing |
| Signs: reading-room instructions, "do not reserve seats", "please mute your cell phone", "in case of fire" | Workspace and labs next door (boundary) photo 2 |
| First-aid box, wall-mounted photo 7 | Classrooms opened in exams (boundary) |
| Fire extinguisher, sand, alarm point, exit, assembly point, as listed on the poster sign; items themselves | Group rooms in other buildings (boundary) |
| Washrooms, drinking water, lift, ramp, lockers, book drop, break area: none documented |  |

### 2.4 Technology

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Library website: hours, rules, FAQ, team, manual, events, new arrivals, e-resource lists; no page shows an owner or date | LIBSYS10 modules: acquisition, cataloguing, circulation, serials, OPAC |
| Web OPAC: search, browse, My Account, reservation; login rules disagree | RFID tagging and encoding |
| Book Requisition Form: institutional email plus a password, Rs 2000 cap | Biometric backend, IT ticket category "Biometric/RFID" |
| E-journals page, user guides, "Get VPN Details" | Campus network, Wi-Fi controllers, VPN servers, IP authentication with publishers |
| Publisher platforms recognising campus IP photo 10 | Publisher usage-statistics portals |
| Edzter, IRINS, publications portal, theses list, each a separate site | Payment gateway and finance reconciliation; process |
| VPN client and portal | Help Portal ticket system, "Library Office" project, 0 tickets |
| Library desktops, e-resources only | Thesis Cell systems: Turnitin, Shodhganga upload |
| ID card, biometric reader, RFID-tagged books | IRINS back office (INFLIBNET) |
| Email: library@, librarian@, staff addresses, overdue reminders | UPS for desktops and servers |
| Online fine payment link | CCTV and video management for the library |
| Wall display screen near the first-aid box, purpose photo 7 | Web hosting and CMS |

### 2.5 Information moving between actors

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Library tells users hours and rules through the website, FAQ, brochure and signs | Requests go to acquisition, then a duplicate-checked list to the LAC |
| User gives the gate a name in the register, a fingerprint, laptop details for the token | LAC approval goes back to acquisition; purchase order to the vendor; books and invoice back; certified invoice to finance |
| OPAC gives a call number and availability; staff give a "code" that isn't explained | Accession number flows to the LIBSYS record and then the OPAC |
| User gives book, ID card, roll number and fingerprint at the counter; gets book and ID back | Each loan is kept in LIBSYS and on a paper card; the biometric record's location |
| Reservation "intimation", channel; overdue email only after the due date | Publishers send usage statistics and, on a breach, block notices |
| User emails a paper request; librarian sends a PDF or print | Library asks other institutions for articles; copies come back |
| User pays a fine online, then hands in or emails the receipt | Fault tickets from the library to CFS and IT, and their resolution |
| Visitor brings letter, institute ID, Aadhaar | LAC minutes go to members only |
| Security returns a forgotten item after an ownership check | Exam calendar to hours extension to staff, security and CFS rosters: chain |
| Other units email students to clear the workspace photo 2 | Seat demand to the library: **no flow exists** |

### 2.6 Rules and constraints

**Rules and policies**

| 🟨 Front stage (rules users are told) | 🟪 Backstage (rules that govern staff and units) |
|---|---|
| ID card for every service | LAC appointed by the Director for 2 years; meets at least 3 times a semester; minutes within 8 days |
| Bags at the property counter; no eatables; write your name in the register every time brochure | Nothing is bought without LAC approval; paperback preferred; vendor discounts up to 20% and 25% |
| Silence, phones off or muted, no food in the reading room | Faculty urgent purchase needs a non-availability certificate and sanction |
| Don't reserve seats; don't leave belongings; library not responsible for loss | Invoices certified by the library before finance pays |
| Loan limits by category, two versions for research scholars | Accession number, AACR2, Dewey |
| Hours: library Mon-Sat 9 AM to midnight, Sundays and holidays 10 AM to 5 PM, 1 AM in exams; reading room 24x7; counter Mon-Sat 10 AM to 8 PM | Stock verification every 5 years, 5 per 1000 tolerated loss |
| Reservation: OPAC only, books on loan only, 2 at most, collect in 24 hours | Copyright decides digital or print for ILL |
| Renewal: bring the book | E-resource contracts: pricing, back files, simultaneous access, archive rights, statistics |
| Fines Rs 1 a day for 15 days, then Rs 2 | Fire procedure: no lifts, go to the assembly point sign |
| Book request cap Rs 2000 | Job descriptions per post: promised by the manual, none present |
| Theses and reference books not for loan; PhD exception with faculty recommendation | **No written rule found** for seat time limits, unattended items in the day, after-midnight staffing, accessibility, entry-record retention, biometric privacy |
| E-resources: single copies, no bulk download, or the whole campus can be blocked Guide |  |
| Remote access for current members only |  |

**Constraints**

| 🟨 Front stage | 🟪 Backstage |
|---|---|
| Counter shut after 8 PM and on Sundays for issue while the building stays open | Six listed staff for long hours Team page |
| No break space close to the reading room from and survey | Purchases wait for the LAC meeting cycle |
| Rules learnt by being corrected | Entry and issue tech maintained by IT, not the library category |
| English-only signs and pages | Kiosks held back because there's no queue |
| A first-floor reading room with a step-free route | Paper and digital loan records run side by side |

### 2.7 Process map

Same layout as the hospital map: stage, what the user does, what's in front, what's behind.

| Stage | What the user does | 🟨 Front stage | 🟪 Backstage |
|---|---|---|---|
| 1. Deciding and checking | Needs a book, paper or seat; asks Google or seniors first (7 of 11); checks hours on the website, FAQ or brochure | Website, FAQ, Hours page, brochure, OPAC, friends | Pages kept by an unnamed maintainer; LIBSYS catalogue; licences; exam-hours decision by someone |
| 2. Reaching and entering | Walks to the library, signs the register, leaves the bag, takes a laptop token, gives a fingerprint, signs the reading-room register | Gate attendant, guard, register, biometric reader, property counter, token, signs | Entry records kept, purpose; IT maintains biometric and RFID; security roster |
| 3. Finding a seat | Looks for a free carrel; may find seats held by belongings; goes elsewhere if full | Carrels, notices, no staff seen | No seat process; CFS furniture, light, power, cleaning |
| 4. Studying and using resources | Studies own material, finds a book by call number, uses a desktop, steps away for food or a call leaving items | Racks, helpers, desktops, Wi-Fi, signs | Reshelving; IT desktop support; housekeeping; fault tickets to CFS |
| 5. Borrowing and returning | Issues at the counter before 8 PM; reserves on OPAC; returns or renews with the book; pays fines | Circulation staff, card, ID, biometric, OPAC, payment link | LIBSYS transaction, paper card, overdue email, reservation intimation, finance reconciliation |
| 6. Asking for what isn't held | Emails the librarian for a paper; fills the book request form | Librarian by email, form | Download or ILL from another institution; acquisition, LAC, vendor, finance, cataloguing (2 to 3 days) |
| 7. Reading online | Opens e-journals on campus (IP) or through VPN off campus | E-journals page, publisher platform, VPN | Licences, IP authentication, IT VPN, usage statistics |
| 8. Leaving and after | Returns the token, collects the bag, leaves at closing; claims a forgotten item; gets no-dues when leaving IIITH | Gate, security, counter | Security collects and stores items; clearance check; access ends |

---

## 3. The research we did

We mapped the whole library first, top-down from governance, before picking any one problem (DEC-009), and then held to the library and the Option 16 brief only (DEC-010). The methods follow the course's list for a university service system: service observation (libraries are named in the slide), contextual and expert conversations, a survey and benchmarking (lectures p29, p34 to 37, p45).

### 3.1 Timeline

```mermaid
timeline
  title Research done, 24 to 29 Nov 2026
  section Intake and desk research
    24 Nov : Course decks and study guide read : Brief and team reports : Public baseline of library FAQ and rules
    25 Nov : Facilities and governance picture : CFS question guide written, CFS not interviewed
  section Field
    26 Nov : Academic office visit : Belongings-clearing emails : Full read of 24 library pages and the 2026 manual : Reading-room photos : Librarian conversation : Team answers
    27 Nov : Brochure transcribed : As-is blueprint draft v0
    27 to 28 Nov : Student survey n=11
  section Synthesis
    28 Nov : 22 services mapped : ILL reported : Automation history
    29 Nov : Fragment audit : More photos : Global benchmarks : IIITH research scan : Evidence pack
```

### 3.2 Methods

| Method (lectures p37) | When | Sample | What it told us |
|---|---|---|---|
| Desk review of library documents | 24 and 26 Nov | 24 web pages, 2026 manual, Help Portal, theses list | 19 catalogued services, 11 contradictions between pages, the acquisition chain, loan rules, a 54-seat reading room |
| Brochure reading | 27 Nov | 2 printed spreads | Property counter; RFID "to enhance transaction speed and security"; collection counts that differ again |
| Service observation with photos | 26 Nov onward | 12 photos taken in the library, no people | Rules by signage; "do not reserve seats" notice; carrels with belongings and nobody seated; fire poster; first-aid box; IP login on a publisher platform |
| Conversation with the librarian | 26 Nov | 1 | "Everything is fine"; no noise conflicts |
| Conversation with the academic office | 26 Nov | 1 office | It has no say over the library; it books the workspace for placements and classrooms in exams |
| Team reports from own use | 24 to 29 Nov | team members | How issue really works; entry steps; ILL exists informally; RFID since 2018; noise handled on the spot |
| Student survey (online, anonymous) | 27 to 28 Nov | n=11: 6 B.Tech or dual, 5 M.Tech, no research scholars | Entry friction, items left on desks, awareness gaps, fast issue, little noise |
| Benchmarking | 28 to 29 Nov | 58 sources, 30 opened and read | How 20 libraries handle hours, entry, seats, holds, ILL, off-campus access, feedback |
| IIITH research scan | 28 to 29 Nov | 16 labs and centres, 59 sources | What campus research could feed the library, under strict privacy rules |
| Fragment audit | 29 Nov | all of the above | 78 fragment points in 12 clusters, synthesised into 50 service fragments (SF-01 to SF-50) |

> [!NOTE]
> **Librarian conversation** (26 Nov). Asked in general terms about problems and improvements, the librarian said everything is fine. The librarian also reported no noise conflicts. Limits: one respondent, an abstract question, and no follow-up yet. The 55 specific questions in section 13 are the follow-up, written to ask "what happens today" instead of "is it fine".

### 3.3 What the survey said

n=11, self-selected: 6 B.Tech or dual degree, 5 M.Tech. No research scholars, no faculty, no first-years identified, no visitors. Counts, never percentages. Treat every number as a signal to check, not a measurement.

| Survey item | Count |  |
|---|---|---|
| **Entry and exit** |  |  |
| Had at least one delay or confusion at entry or exit | 6 of 11 | `██████░░░░░` |
| Queued at the register or token | 4 of 11 | `████░░░░░░░` |
| Unsure at the bag counter | 3 of 11 | `███░░░░░░░░` |
| Unsure about register versus biometric | 3 of 11 | `███░░░░░░░░` |
| Lost a laptop token | 1 of 11 | `█░░░░░░░░░░` |
| **Seats and stepping away** |  |  |
| Leave items on the desk when stepping away (7 some, 3 everything) | 10 of 11 | `██████████░` |
| Away 15 to 60 minutes | 5 of 11 | `█████░░░░░░` |
| Away over an hour | 2 of 11 | `██░░░░░░░░░` |
| Sometimes or often found no seat in the last exams (3 sometimes, 1 often) | 4 of 11 | `████░░░░░░░` |
| Always found a seat | 5 of 11 | `█████░░░░░░` |
| Reading room easy to use (4 neutral) | 6 of 11 | `██████░░░░░` |
| **Didn't know the service existed** |  |  |
| Reading theses | 6 of 11 | `██████░░░░░` |
| Asking for a paper | 6 of 11 | `██████░░░░░` |
| Reserving a book | 5 of 11 | `█████░░░░░░` |
| OPAC | 4 of 11 | `████░░░░░░░` |
| VPN remote access | 4 of 11 | `████░░░░░░░` |
| Requesting a purchase | 4 of 11 | `████░░░░░░░` |
| **How they learnt the rules** (more than one answer allowed) |  |  |
| Signs | 6 of 11 | `██████░░░░░` |
| Friends | 4 of 11 | `████░░░░░░░` |
| Corrected by staff | 3 of 11 | `███░░░░░░░░` |
| Orientation | 2 of 11 | `██░░░░░░░░░` |
| Never really learnt them | 2 of 11 | `██░░░░░░░░░` |
| **Other signals** |  |  |
| Google was the first source last time | 7 of 11 | `███████░░░░` |
| If VPN failed, would ask library staff (3 don't know whom, 2 nobody, 2 friends) | 4 of 11 | `████░░░░░░░` |
| Rack-finding was hard | 3 of 11 | `███░░░░░░░░` |
| Issue took under 5 minutes (everyone who issued) | all | `███████████` |
| Noise disturbed them rarely (3 never, 2 sometimes) | 6 of 11 | `██████░░░░░` |

> [!IMPORTANT]
> The survey points at doubt, not delay. Nobody waits long at the counter, but many don't know what the library offers, 7 of 11 start on Google, and nearly everyone leaves things on a desk. Noise was checked and isn't a problem: 9 of 11 rarely or never disturbed, no complaints reach the librarian, and staff deal with talking on the spot.

### 3.4 Photos as evidence

**Field photos we took in the library**

<table>
 <tr>
 <td align="center" width="33%"><img src="../research/photos/3.jpeg" width="260" alt="Instructions for use of reading room and do not leave valuables notices"><br><sub>"Instructions for Use of Reading Room" and "Do not leave valuable unattended" notices</sub></td>
 <td align="center" width="33%"><img src="../research/photos/4.jpeg" width="260" alt="Library notice: do not reserve seats"><br><sub>Printed "LIBRARY NOTICE": do not reserve seats, do not leave belongings, library not responsible</sub></td>
 <td align="center" width="33%"><img src="../research/photos/5.jpeg" width="260" alt="Reading-room carrels with items and nobody seated"><br><sub>Carrels with a bag, books, a bottle and a laptop, nobody seated, one moment</sub></td>
 </tr>
 <tr>
 <td align="center"><img src="../research/photos/8.jpeg" width="260" alt="Inside page of the printed library brochure"><br><sub>Brochure inside page: IT facilities, VPN, services, reading-room hours, code of conduct</sub></td>
 <td align="center"><img src="../research/photos/9.jpeg" width="260" alt="E-book product page with the Read button circled"><br><sub>E-book page on a vendor platform, "Read" button circled</sub></td>
 <td align="center"><img src="../research/photos/10.jpeg" width="260" alt="You are logged in to IIIT Hyderabad banner"><br><sub>Platform banner "You are logged in to: IIIT Hyderabad": IP-based recognition on campus</sub></td>
 </tr>
 <tr>
 <td align="center"><img src="../research/photos/6.jpeg" width="260" alt="In case of fire poster"><br><sub>"IN CASE OF FIRE" poster with emergency numbers, posted in the library</sub></td>
 <td align="center"><img src="../research/photos/7.jpeg" width="260" alt="Backpacks below a first-aid box, CCTV dome and wall screen"><br><sub>Bags on the counter below the first-aid box, a CCTV dome camera and a wall screen</sub></td>
 <td align="center"><img src="../research/photos/2.jpeg" width="260" alt="Email about the workspace and placement tests"><br><sub>15 Oct email: IT needs the workspace outside the labs for placement tests, where students' belongings are lying</sub></td>
 </tr>
 <tr>
 <td align="center"><img src="../research/photos/WhatsApp%20Image%202026-11-24%20at%2017.20.43.jpeg" width="260" alt="Email asking students to collect belongings"><br><sub>15 Oct email: "Please collect your belongings by 1:00 PM today", with a photo of a laptop and bags left at a desk</sub></td>
 <td align="center"><img src="../research/photos/library%20brochure%201.jpeg" width="260" alt="Library brochure inner spread"><br><sub>The library's printed brochure, inner spread</sub></td>
 <td align="center"><img src="../research/photos/library%20brochure%202.jpeg" width="260" alt="Library brochure outer spread"><br><sub>The library's printed brochure, outer spread</sub></td>
 </tr>
</table>

**The printed brochure** (transcription in `research/photos/web/SOURCES.md`)

<table>
 <tr>
 <td align="center" width="50%"><img src="../research/photos/library%20brochure%201.jpeg" width="260" alt="Library brochure, inner spread"><br><sub>Inner spread: about the library, 11,300 sq ft, LIBSYS 10, OPAC, RFID, collection counts (45,974 books, 6,394 e-journals, 1,497 theses)</sub></td>
 <td align="center" width="50%"><img src="../research/photos/library%20brochure%202.jpeg" width="260" alt="Library brochure, outer spread"><br><sub>Outer spread: reading room "09.00 am to 03:00 am", property counter, visitor's register, counter 10 AM to 8 PM, the only image of the circulation desk</sub></td>
 </tr>
</table>

**Official web photos of the library** (iiit.ac.in Infrastructure slider and library Events page, accessed 29 Nov 2026)

<table>
 <tr>
 <td align="center" width="33%"><img src="../research/photos/web/library-entrance-signboard-mlisc-visit.jpg" width="260" alt="Group under the IIIT-H Library signboard"><br><sub>Visiting MLISc group with staff and a security guard under the "IIIT-H LIBRARY" signboard and notice board</sub></td>
 <td align="center" width="33%"><img src="../research/photos/web/library-entry-gates-mlisc-visit.jpg" width="260" alt="Glass entry and exit gate barriers"><br><sub>Glass-panel entry and exit gate barriers inside the entrance; their technology isn't visible</sub></td>
 <td align="center" width="33%"><img src="../research/photos/web/library-counter-system-demo-mlisc-visit.jpg" width="260" alt="Staff member at a counter computer"><br><sub>A staff member at a counter computer shows the screen to visiting students</sub></td>
 </tr>
 <tr>
 <td align="center"><img src="../research/photos/web/library-stacks-aisle.jpg" width="260" alt="Aisle between steel book stacks"><br><sub>Aisle between tall steel stacks with paper range labels on the ends</sub></td>
 <td align="center"><img src="../research/photos/web/library-reading-room-periodicals-display.jpg" width="260" alt="Reading area with periodicals rack"><br><sub>Reading area with wooden tables, a periodicals rack and a magazine stand</sub></td>
 <td align="center"><img src="../research/photos/web/library-e-resources-computer-area.jpg" width="260" alt="Desktop computer stations"><br><sub>Desktop stations with glass dividers, periodicals rack behind</sub></td>
 </tr>
 <tr>
 <td align="center"><img src="../research/photos/web/library-office-staff-briefing-mlisc-visit.jpg" width="260" alt="Staff member briefing visitors in the library office"><br><sub>Library office: a staff member at a desk briefs visitors</sub></td>
 <td align="center"><img src="../research/photos/web/reading-room-inauguration-2022-address-in-reading-room.jpg" width="260" alt="Address in the new reading room, 2022"><br><sub>New reading room at its 2022 inauguration: tables, maroon chairs, green and blue cubicles</sub></td>
 <td align="center"><img src="../research/photos/web/book-exhibition-2022-vendor-tables.jpg" width="260" alt="Book exhibition vendor tables, 2022"><br><sub>Book Exhibition Aug 2022: vendor tables with books on display</sub></td>
 </tr>
</table>

<details>
<summary><b>Research log</b>, (dates, method, finding, label)</summary>

| Date | Activity | Method | What was found |
|---|---|---|---|
| 24 Nov | Course intake | Three lecture decks, method cards, study guide | Blueprint fixed as 5 layers and 3 lines; analysis lenses set |
| 24 Nov | Brief and first campus reports | Team report | Option 16 text; seats claimed with belongings, exam demand, hostel basement without Wi-Fi |
| 24 Nov | Public baseline | Library FAQ, rules, infrastructure pages | OPAC reservations, reading room, VPN, reference-only theses, lost property via security; nothing on room booking or ILL |
| 24 Nov | Problem-space drafts | Desk analysis | Three narrowings, all later withdrawn |
| 24 Nov | Map whole library first | Team decision DEC-009 | No early narrowing |
| 24 Nov | Issue and entry answers | Team report | Issue = ask staff, get a code, helpers find the book, card filled, ID taken, software entry, biometric; token, no bags, biometric at entry |
| 24 Nov | Instruments | Question design | Librarian guide, question map, ecosystem questionnaire, field plans |
| 25 Nov | Facilities and governance | Team report | CFS handles facilities; LAC of 4 faculty meets quarterly |
| 26 Nov | Academic office visit | Conversation | No authority over the library; books workspace and exam classrooms |
| 26 Nov | Belongings-clearing emails | Screenshots, 15 Oct | Workspace next to two labs cleared for placement assessments; concerns the workspace, not the library |
| 26 Nov | Scope narrowed | DEC-010 | Library plus Option 16 only |
| 26 Nov | Full read of library documents | 24 pages, manual, Help Portal | Acquisition flow; 54 seats |
| 26 Nov | Reading-room photos | Observation, no people | rules, seat notice, carrels with items |
| 26 Nov | Librarian asked about problems | Conversation | "Everything is fine"; no noise conflicts |
| 26 Nov | Team answers, round two | Team report | Items left anywhere in end-sems and nobody acts; purchase answered, 2 to 3 days to register; rules learnt by correction; papers sourced by email; three study places; seats rarely block anyone |
| 26 Nov | Questions for the library office | Instrument | 88 questions; no answers yet |
| 26 Nov | Benchmark first pass | Search summaries | ILL, tracked requests, off-campus portals, room booking elsewhere |
| 27 Nov | Brochure | Photo transcription | Property counter; RFID; different counts |
| 27 Nov | As-is blueprint v0 | Desk synthesis | 8 stages, three lines, H1 to H9 |
| 27 to 28 Nov | Student survey | Online form, n=11 | Section 3.3 |
| 28 Nov | 22 services mapped | Desk synthesis | People, process, technology per service |
| 28 Nov | ILL reported | User report | Papers sourced from other institutions, digital or print by copyright |
| 28 Nov | Automation history | User report | RFID since 2018; kiosks held back, no queue |
| 28 Nov | Redesign fragment proposed | Team proposal | Exam-week seat: hours, entry, seat claiming (DEC-012, awaiting team) |
| 28 Nov | IIITH research and modern benchmarks | Desk research | To-be content only |
| 29 Nov | Fragment audit | Desk audit | 78 fragment points, 12 clusters |
| filed 29 Nov | More photos | Observation | Fire poster (6), first-aid box with bags (7), e-book page (9), IP login (10) |
| 29 Nov | Evidence pack | Desk synthesis | Stakeholders, lenses, journeys, 41 initial fragments (expanded here to 50) |

</details>

> [!NOTE]
> **Next round of research.** An exam-week observation, a counter walkthrough, short interviews with circulation, security, CFS, IT and the committee, and responses from research scholars, faculty and differently-abled users.

---

## 4. Journeys of every stakeholder

A service journey runs before, during and after (lectures p2). For each stakeholder we answer the five Map Your Morning questions per stage: what do I interact with, who do I interact with, what enables it, what can go wrong, and what is invisible (lec1 p20). Frontline staff, cleaners and guards experience the library as a daily workplace, so they get journeys too (lectures p4).

### 4.1 Overview: who is involved when

| Stakeholder | Before | Enter | Use | Borrow and request | Leave | After |
|---|---|---|---|---|---|---|
| 👩‍🎓 UG student | Checks hours 💻 ❌FP1 | Register, bag, token, fingerprint ⏳W1 ❌FP2 | Seat search 🎯MOT2 ❌FP3 | Issue under 5 min 🙂 | Returns token | Lost item ⏳W6 ❌FP13 |
| 🎓 PG student | Paper paywall 💻 | Same as UG | Own notes, reading room | Book request, no status ⏳W4 ❌FP9 | n/a | Book arrives, no notice |
| 🔬 Research scholar | 15 platforms, VPN ❌FP11 | Same as UG | Theses, reference | Paper by email, ILL ⏳W5 ❌FP10 | n/a | Leaver loses access |
| 👩‍🏫 Faculty | Recommends books |  | n/a | Urgent buy, papers by email | n/a | Sits on LAC 🟪 |
| 🧳 Visitor or alumnus | Letter, ID, Aadhaar | Gate let-in step | Print only | No borrowing | n/a | Alumni access |
| 🏛️ Study visitors, both ways | Visit arranged with the library office; IIITH librarians arrange visits to other libraries | Let in at the gate as a group | Tour of stacks and reading room, counter and system demo, office briefing | n/a | n/a | Visitors take ideas home; IIITH librarians bring ideas back to improve processes here |
| ♿ Differently-abled user | Nothing documented | Handwritten register 🏢 | First floor, lift | Fetch help | Evacuation | n/a |
| 🧑‍💼 Circulation staff | Opens 10 AM | n/a | Issue 2 to 3 records | Fines, receipts, holds | Closes 8 PM | No-dues peak |
| 📚 Librarian | LAC agenda 🟪 | n/a | Paper emails 🟪 | Subscriptions | n/a | "Everything is fine" |
| 🛡️ Security | Shift | Token, register 👤 | Night cover | n/a | Collects items | Returns items next day |
| 🧹 Housekeeping | Schedule | n/a | Cleans around users | n/a | n/a | Reports damage |
| 🔧 CFS technician | n/a | n/a | Fixes fault on ticket | n/a | n/a | Closes job, library not told |
| 🚑 First aid | n/a | n/a | Called if needed | n/a | n/a | n/a |
| 🔥 Fire safety | Drills | n/a | Extinguisher checks | n/a | Exit routes 🟨 | Audit |
| 💻 IT and vendors | Device upkeep 🟪 | Biometric, RFID 🟪 | VPN, Wi-Fi tickets 🟪 | LIBSYS 🟪 | n/a | Publisher block notice |
| 🏭 Acquisition staff | Collects requests 🟪 | n/a | Waits for LAC ⏳ | Orders, processes 2 to 3 days | n/a | Tells requester |

### 4.2 UG student (B.Tech or dual degree): borrow a course book, then study for an exam

The main survey group (6 of 11). This is the journey most of our evidence covers.

|  | Before: decide and check | During: enter | During: find a book and issue | During: exam-week seat | During: study and step away | After: return, leave, lost item |
|---|---|---|---|---|---|---|
| **Doing** | Course needs a textbook; checks Google or seniors first; checks closing time | Signs register, leaves bag, takes token, gives fingerprint, signs reading-room register | Searches OPAC or asks staff for the "code", walks to racks, issues before 8 PM | Walks the reading room looking for a free carrel | Studies own notes; leaves for food or a call, leaving items | Returns or renews with the book; leaves at closing; claims a forgotten item next day |
| **What do I interact with?** | Google, Hours page, FAQ, brochure 💻 | Register, property counter, token, biometric reader 🏢 | OPAC, call number, racks, counter, card 💻🏢 | Carrels, "do not reserve" notice 🏢 | Desk, sockets, signs 🏢 | Counter, gate, security 🏢👤 |
| **Who do I interact with?** | Friends, seniors | Gate attendant, guard 👤 | Circulation staff, rack helpers 👤 | Nobody; no staff seen | Nobody | Circulation staff, security 👤 |
| **What enables it?** | Library website, an unnamed page maintainer | Biometric system (IT), token record, security roster | LIBSYS, Dewey labels, helpers' knowledge, RFID tags | 54 seats, CFS furniture and power | Light, fans, sockets, Wi-Fi | LIBSYS due dates, security's item store |
| **What can go wrong?** | Hours only online; Google answers first | Queue, which record counts, lost token | Code not explained; book not where OPAC says; counter shut after 8 PM | Seats held by belongings | No break space, so items stay; things go missing | No pre-due reminder; renewal needs a trip; no daytime lost and found |
| **What is invisible?** | Who owns the hours page | What each record is for, who reads it | Accessioning, reshelving, paper card file | That nobody owns the seat rule | CFS faults queue; housekeeping schedule | Where items go, for how long |
| **🟨 Frontstage** | Pages, brochure | Gate staff, signs | Counter, OPAC, helpers | Notice only | Signs only | Counter, guard |
| **🟪 Backstage** | Page updates | Records kept | LIBSYS, paper card | No seat process | Fault tickets | Item log |
| **Feeling** | "Which one is right?" | "Why so many steps?" | "Quick, once I find it" | "Is anyone actually sitting there?" | "I'll be back soon" | "Where did my charger go?" |
| **Emotion** | 🙁 | 🙁 | 🙂 | 😣 | 😐 | 🙁 |
| **❌ / ⏳ / 🎯** | ❌FP1 🎯MOT1 | ⏳W1 ❌FP2 | ⏳W3 ❌FP5 ❌FP7 🎯MOT3 | ⏳W2 ❌FP3 ❌FP4 🎯MOT2 | ❌FP3 🎯MOT6 | ⏳W6 ❌FP13 |

```mermaid
journey
  title UG student, borrow a book then study in exam week, team estimate 1 low to 5 high
  section Before
    Asks Google or seniors first: 3: Student
    Checks hours and seat availability: 3: Student
  section During
    Register, bag, token and fingerprint: 2: Student, Gate staff
    Finds the book by call number: 2: Student, Rack helper
    Issues the book at the counter: 4: Student, Circulation staff
    Looks for a free seat in exam week: 1: Student
    Studies own notes: 4: Student
    Steps away leaving items: 2: Student
  section After
    Returns or renews with the book: 3: Student, Circulation staff
    Claims a forgotten item next day: 1: Student, Security
```

<sub>Scores are team estimates from the evidence in the table above, not measured feelings. The low points match survey counts (4 of 11 without a seat at times, 6 of 11 confused at entry); the high point matches "all issues under 5 minutes".</sub>

### 4.3 PG student and research scholar: get a paper and a book the library doesn't hold

M.Tech students are 5 of 11 in the survey. Research scholars aren't in it at all, so their rows are until someone talks to them.

|  | Before: need | Before: try access | During: ask | During: wait | After: receive |
|---|---|---|---|---|---|
| **Doing** | Needs a paper for a project; finds a paywall off campus | Tries "Get VPN details"; asks a friend or gives up | Emails the librarian for the paper; fills the book request form for a missing book | Waits with no status | Gets a PDF or print; the book appears on the shelf, maybe |
| **What do I interact with?** | Google Scholar, publisher site 💻 | VPN page, VPN client 💻 | Email, request form 💻 | Inbox | Email, counter 💻🏢 |
| **Who?** | Nobody | IT, if they knew whom to ask | Librarian 👤 by email | Nobody | Librarian, circulation |
| **What enables it?** | Campus IP recognition (on campus only) | IT VPN service, Help Portal VPN category | Librarian's own inbox; acquisition section | LAC cycle, vendor, 2 to 3 days processing; other institutions | Copyright decides digital or print |
| **What can go wrong?** | About 15 platforms with separate guides | VPN fails and there's no library route | 6 of 11 don't know they can ask; form asks for a password, which one | No status; promise of 4 or 6 to 8 weeks leaves out the LAC wait | No "your book is in" notice documented |
| **What is invisible?** | Licences, usage statistics | IT tickets the library never sees | ILL partners and cost | LAC meeting, order, accessioning | Whether the request was logged at all |
| **Emotion** | 🙁 | 😣 | 🙂 | 😣 | 🙂 |
| **❌ / ⏳ / 🎯** | ❌FP12 | ❌FP11 🎯MOT5 | ❌FP10 | ⏳W4 ⏳W5 ❌FP9 | 🎯MOT4 |

```mermaid
journey
  title PG student or scholar, get a paper or book not held, team estimate 1 low to 5 high
  section Before
    Hits a paywall off campus: 2: Student
    Tries VPN with no help route: 1: Student, IT
  section During
    Emails the librarian for the paper: 3: Student, Librarian
    Fills the book request form: 3: Student
    Waits with no status: 1: Student, Acquisition, LAC
  section After
    Receives the paper as a PDF: 4: Student, Librarian
    Finds the bought book with no notice: 2: Student
```

The research scholar's extra steps, all from documents with no user voice behind them: loan limit 10 or 5 depending on the page; reference books on loan only with a faculty recommendation that has no form; long loans that need a trip to renew; theses split between a list, a portal and a paper shelf; remote access ending at graduation with no leaver notice.

### 4.4 E-resource access, on campus and off

<table>
 <tr>
 <td align="center" width="50%"><img src="../research/photos/10.jpeg" width="260" alt="Platform banner: logged in to IIIT Hyderabad"><br><sub>On campus, the platform recognises the institute by IP. The user does nothing and sees "logged in to IIIT Hyderabad"</sub></td>
 <td align="center" width="50%"><img src="../research/photos/9.jpeg" width="260" alt="E-book page with Read button circled"><br><sub>The moment of value: an e-book page with "Read". Off campus, the same page needs the VPN first · 🎯 MOT5</sub></td>
 </tr>
</table>

On campus this is the smoothest journey in the library: no login, no staff, no wait. Off campus it turns into an IT journey. The VPN page belongs to IT, failures land in IT's Help Portal queue, and the library has no route of its own (SF-20). 10 of 11 knew about e-journals but hadn't used them; 4 didn't know about VPN at all.

<details>
<summary><b>Faculty journey</b>: recommend books, get papers, borrow</summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Recommends textbooks or journals by form or email | Urgent purchase: library certifies non-availability, faculty buys online, sanction follows. Emails for papers. Borrows 15 books a semester | Wonders why few students borrow; some sit on the LAC |
| **Interacts with** | Requisition form, email 💻 | Librarian, counter 👤 | LAC meetings, minutes 🟪 |
| **What enables it** | Acquisition section, LAC | Online bookstores, finance sanction | Circulation statistics, kept but not shared |
| **What can go wrong** | No form for journals, no reply loop | Three-party handoff for urgent buys; paper requests untracked | No data on student borrowing reaches faculty |
| **What is invisible** | LAC cadence | Accessioning, 2 to 3 days | Who reads the minutes |

</details>

<details>
<summary><b>Visitor and alumnus journey</b></summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Reads the FAQ visitor answer; contacts the library office | Arrives at the gate with an introduction letter, institute ID and Aadhaar; uses print only | Leaves; alumni have no documented access |
| **Interacts with** | FAQ 💻, office | Register, guard, stacks 🏢👤 | n/a |
| **What can go wrong** | English only; three documents needed | How gate staff let a visitor in is undocumented | Remote access ends at graduation |
| **What is invisible** | Who approves | The let-in step | Alumni Office link |

</details>

<details>
<summary><b>Differently-abled user journey</b> (no provision documented; every row is a gap to check)</summary>

|  | Before | During: entry | During: reach and use | After or emergency |
|---|---|---|---|---|
| **Doing** | Checks what support exists | Handwritten register, fingerprint, bag counter | Reaches the first-floor reading room; finds a book on a high or low rack; needs an accessible format | Evacuation |
| **What can go wrong** | Nothing documented | May not suit low-vision or motor-impaired users | Lift and step-free route; no fetch service; no screen-reader desktop | Poster says "do not use the lifts"; no assisted-evacuation plan known |

</details>

### 4.5 Provider journeys

How the people who run the library experience the same service, from the counter, the gate, housekeeping, IT and acquisitions.

<details>
<summary><b>Circulation staff</b>: a counter day</summary>

|  | Before: open | During: issue | During: returns and fines | During: holds and questions | After: close and term end |
|---|---|---|---|---|---|
| **Doing** | Opens the counter at 10 AM | Fills card with roll number, takes ID, enters in LIBSYS, takes fingerprint | Discharges and renews (book must be present); takes fine receipts by hand or email | Sends reservation intimation; answers "I didn't get an email" | Closes at 8 PM while the building stays open; no-dues at term end |
| **Interacts with** | LIBSYS, biometric, card files | Student, book, ID | Payment receipts | OPAC, email | Help Portal "No Dues", certificate |
| **What can go wrong** | n/a | One loan kept 2 to 3 ways | Manual receipt reconciliation | Intimation channel unknown | Students after 8 PM have no counter; term-end peak |
| **What is invisible to users** | Device upkeep by IT | Paper card file | Finance reconciliation | Reservation queue | Clearance link to academics |

</details>

<details>
<summary><b>Librarian</b></summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Prepares the LAC agenda as secretary and convener | Answers paper and ILL emails personally; manages subscriptions; put up the seat notice | Considers kiosks, holds back because there's no queue; asked about problems, says "everything is fine" |
| **What can go wrong** | Every purchase waits for the meeting | Untracked personal workload; nobody covers when away | No complaint data reaches the library; facilities loop unknown |

</details>

<details>
<summary><b>Security guard</b>: gate and closing</summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Starts shift | Checks ID, gives laptop token, watches register; covers the reading room after midnight | Collects forgotten items at closing; next day checks ownership and returns them |
| **What can go wrong** | Roster unknown | 4 of 11 queued at register or token; night duty unknown | No log or retention period known; no daytime lost and found |

</details>

<details>
<summary><b>Housekeeping</b></summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Follows a CFS schedule | Cleans floors and carrels around users; finds items on unattended desks | Reports damaged furniture or pests by CFS ticket |
| **What can go wrong** | Whether cleaning fits a 24x7 room | No rule on what to do with items | Library unaware of ticket status |

</details>

<details>
<summary><b>CFS repair technician</b> (electrician, carpenter, AC, plumber)</summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Gets a Help Portal ticket who raises it | Comes to fix a light, socket, fan or chair, sometimes while students study | Closes the ticket |
| **What can go wrong** | Ticket raised by whom, and how a student reports it | Work during study hours | Library and the student who noticed aren't told |

</details>

<details>
<summary><b>IT and vendors</b> (biometric, RFID, VPN, LIBSYS, publishers)</summary>

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Keeps biometric and RFID devices running under the IT "Biometric/RFID" category | Runs the VPN and Wi-Fi, takes tickets; LIBSYS vendor supports and upgrades | Publisher reports usage, can block campus access for bulk downloading |
| **What can go wrong** | The library depends on another unit for its door and counter tech | Users' e-resource failures land with IT, invisible to the library; what LIBSYS can do (online renewal, pre-due reminder) | Block notice route to users |

</details>

<details>
<summary><b>Acquisition staff</b></summary>

| # | Step | Pain point |
|---|---|---|
| 1 | Collects requests from form, email, exhibitions and faculty | No single log across channels |
| 2 | Duplicate check in LIBSYS | n/a |
| 3 | Waits for the LAC meeting | A gate of up to a meeting cycle |
| 4 | Orders with a vendor | The 4 or 6 to 8 week promise to users excludes the LAC wait |
| 5 | Receives books, certifies invoice to finance | n/a |
| 6 | Accessions, catalogues, classifies, tags, 2 to 3 days | Invisible to the requester |
| 7 | Tells the requester? | Not documented |

</details>

### 4.6 Cross-stakeholder journeys: cleaning, first aid, fire

These three journeys involve people who never appear on a library page. Each lifeline is a lane; boxes show which side of the line of visibility a person stands on. Arrows from the yellow box into the purple or blue boxes cross the line of visibility. Most steps are, and that is the finding.

**Cleaning around a late reading room**

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student studying late
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant R as 🪑 Reading room and signs
    participant H as 🧹 Housekeeping on the floor
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant L as ⚙️ Library office
  end
  box rgba(30,136,229,0.15) SUPPORT, CFS boundary
    participant C as 🔧 CFS housekeeping schedule
    participant P as 🐛 Pest control
  end
  C->>H: Daily schedule times unknown
  Note over C,H: Is there a slot around a 24x7 room
  H->>R: Cleans floor and carrels
  R-->>S: Clean or not, no sign of when
  H->>R: Finds bags and laptops on empty desks
  Note over H,R: ❌ No rule on unattended items, items stay
  H->>C: Reports broken chair or termite marks
  C->>P: Termite treatment, CFS carpentry
  Note over L,C: Library not told, stacks schedule unknown
```

**First aid in the reading room**

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student who feels unwell
  actor N as 🧑 Nearby student
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant B as 🩹 First-aid box on the wall
    participant G as 🛡️ Guard or desk staff
  end
  box rgba(30,136,229,0.15) SUPPORT, boundary
    participant A as 🏥 Health centre Aarogya
    participant M as 🚑 Ambulance
  end
  S->>N: Asks for help
  N->>B: Looks for the first-aid box
  Note over N,B: Who holds the key, is anyone trained
  N->>G: Looks for staff
  alt Daytime, counter open
    G->>A: Calls the health centre number not posted near the box
  else After 8 PM or after midnight
    Note over N,G: ❌ Who is on duty is unknown
    N->>M: Calls an emergency number from the fire poster
  end
  A-->>G: Advice or visit
  M-->>S: Transport if needed
  Note over S,M: No incident record known
```

**Fire alarm at night**

```mermaid
sequenceDiagram
  autonumber
  actor O as 👥 Occupants after midnight
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant F as 🔥 In case of fire poster
    participant G as 🛡️ Guard
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant AL as 🔔 Alarm panel, inferred
  end
  box rgba(30,136,229,0.15) SUPPORT, boundary
    participant FS as 🧯 Fire-safety officer
    participant CF as 🔧 CFS electrical
  end
  AL->>O: Alarm sounds system unknown
  O->>F: Reads the poster, no lifts, safe exit, assembly point
  Note over O,F: Which exit, where is the assembly point
  O->>G: Looks for a guard
  Note over O,G: ❌ Night presence unknown, no warden named
  G->>FS: Calls the numbers on the poster
  FS->>CF: Isolates power
  Note over O,FS: ❌ No assisted-evacuation plan for a wheelchair user
  FS-->>O: All clear who announces it
```

> [!WARNING]
> **The library has safety equipment but no safety roles we can name.** The poster lists what to do; the first-aid box hangs on a wall. Neither names who acts, and nothing tells us who is in the building after midnight. That's SF-26 in section 6. It's rare, but the harm when it happens is high.

---

### 4.7 Study visits, both ways

The library is a place other libraries learn from, and it learns from them. Groups from other institutions, such as MLISc students, visit to see the services the library offers: the entrance and gates, the stacks, the counter and its system, and the office. IIITH's librarians do the same in reverse. They visit other libraries to see how those run and bring back ideas to improve the current processes here. Both are part of how the service changes over time, so both belong in the ecosystem.

<table>
 <tr>
 <td align="center" width="33%"><img src="../research/photos/web/library-entrance-signboard-mlisc-visit.jpg" width="260" alt="Visiting MLISc group at the library entrance"><br><sub>A visiting MLISc group at the library entrance</sub></td>
 <td align="center" width="33%"><img src="../research/photos/web/library-counter-system-demo-mlisc-visit.jpg" width="260" alt="Staff showing the counter system to visitors"><br><sub>Library staff show the counter system to the visitors</sub></td>
 <td align="center" width="33%"><img src="../research/photos/web/library-stacks-tour-mlisc-visit.jpg" width="260" alt="Visitors touring the stacks"><br><sub>Visitors tour the stacks</sub></td>
 </tr>
</table>

**Visitors coming to IIITH**

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Their institution contacts the library office and fixes a date | Arrive as a group, get let in at the gate, tour the entrance, stacks and reading room, watch a counter and system demo, get a briefing in the office | Take what they saw back to their course or library |
| **Interacts with** | Library office 👤 | Gate, staff guide, counter system, office 🏢👤💻 | n/a |
| **What can go wrong** | Visit clashes with exam weeks when the reading room is full | Group at the gate slows entry for students; the demo shows staff screens only | Nothing comes back to IIITH from the visit |
| **What is invisible** | Who approves a visit | Staff time taken from the counter | Any feedback the visitors had |

**IIITH librarians visiting other libraries**

|  | Before | During | After |
|---|---|---|---|
| **Doing** | Pick a library and what to look at (entry, RFID, ILL, accessible services, layout) | See how the other library runs: its front desk, self-service, back office and data | Bring ideas back, discuss them with the team and the library committee, try one |
| **Interacts with** | Host librarian 👤 | Host staff, systems and spaces 🏢👤💻 | Library team, LAC 👤 |
| **What can go wrong** | Visit chosen without a specific question | Notes stay in one person's head | Ideas wait for the next committee meeting, or get lost |
| **What is invisible** | Why this library was chosen | What the host does backstage | Which ideas were tried and what happened |

> [!TIP]
> A one-page visit note after every study visit, either way, turns visits into changes: what we saw, what we'd try, who owns it, and when we'll check. Visiting groups can leave one suggestion before they go. The notes go to the library committee and onto the "you said, we did" board (IP-31).

## 5. IDENTIFY: people, technology, physical things, processes, rules, information

Lecture 2's Invisible Service Game asks you to reconstruct everything that must happen for a simple service to work (Lecture_2 p2 to 4), then to IDENTIFY six things, each with its question (Lecture_2 p5). Lecture 1 adds Time to the list of ingredients (lec1 p27). Section 2 listed the same elements as the hospital-style sheet; here each lens is cut the way the class 8 slides cut it, with the owner and the evidence, so you can see where the service depends on someone outside the library.

```mermaid
mindmap
  root((IIITH Library service))
    People
      Frontstage
        Circulation staff
        Gate and property counter
        Security guard
        Rack helpers
        Reference desk
      Backstage
        Acquisition and cataloguing
        E-resource admin
        LAC
        CFS and IT staff
    Technology
      Frontstage
        Website and FAQ
        Web OPAC
        Biometric reader
        Publisher platforms
        VPN
      Backstage
        LIBSYS10
        Biometric and RFID backend
        Help Portal
        IP authentication
    Physical things
      Frontstage
        Entrance and register
        Reading room 54 seats
        Open stacks
        Signs and first-aid box
      Backstage
        Offices
        Processing area
        Item store at closing
    Processes
      Entry and exit
      Issue and return
      Acquisition chain
      Paper requests
      Closing collection
    Rules
      ID for every service
      Do not reserve seats
      Loan limits
      No bulk download
    Information
      Hours
      Call numbers
      Due dates
      Request status
    Time
      Counter 10 to 8
      Reading room 24x7
      2 to 3 days processing
```

### 5.1 People: who is involved? (Lecture_2 p5; lectures p5 to 7)

The class 8 slides split people three ways. We add the frontstage or backstage side to each.

| Group (lectures p5 to 7) | 🟨 Frontstage | 🟪 Backstage |
|---|---|---|
| **Front-of-house** | Circulation staff, rack helpers, gate and property counter attendant, reference desk, librarian answering emails, reprography operator | Same circulation staff for registration, statistics, overdue notices |
| **Back-of-house** | none | Acquisition, cataloguing, periodicals, e-resource admin, page maintainer, stock verification team, Deputy Librarian post, LAC |
| **Third-party and auxiliary** | Security guard at gate and closing; housekeeping on the floor; electrician or carpenter repairing; first-aid responder; ambulance crew; publishers at exhibitions | CFS help desk, IT services, network and VPN admins, LIBSYS, RFID and biometric vendors, book vendors, e-resource publishers, eSS, INFLIBNET, ILL partners, finance, Thesis Cell, fire-safety officer, health centre |
| **Users who also provide** | Faculty recommending books; fellow students teaching rules (4 of 11) | Faculty on the LAC |

The one-line finding: the library has six named staff, and every function outside the counter and the reference desk is either a back-office task with no named owner or a unit that doesn't report to the library.

### 5.2 Technology: what technology enables it? (Lecture_2 p5; lectures p8 to 9)

| Technology | Customer-facing 🟨 or operational 🟪 | Owner | What it enables | Where it fails |
|---|---|---|---|---|
| Library website and FAQ | 🟨 | Library; page maintainer | Hours, rules, service list | No owner or board at the door |
| Web OPAC (LIBSYS10) | 🟨 | Library; vendor | Search, availability, holds, My Account | Login rule disagrees with FAQ; 4 of 11 didn't know it |
| LIBSYS10 modules | 🟪 | Library; LIBSYS vendor | Acquisition, cataloguing, circulation, serials | Online renewal and pre-due reminder: can it? |
| Biometric reader | 🟨 at door and counter | IT "Biometric/RFID" category | Entry record, issue record | Third record at the door; purpose |
| RFID tags and gate | 🟪 (gate 🟨 if it exists) | IT or vendor | Transaction speed and security per brochure | Paper card still used beside it |
| Book Requisition Form | 🟨 | Acquisition | Purchase requests up to Rs 2000 | Which password? No confirmation or status |
| Publisher platforms | 🟨 | Publishers | Reading and downloading | Off campus needs VPN; campus block on bulk download |
| VPN | 🟨 client, 🟪 servers | IT | Off-campus access | Failures go to IT; library has no route |
| Email (library@, librarian@, staff) | 🟨 | Library staff, individually | Paper requests, overdue notices, feedback | Lives in personal inboxes |
| Help Portal "Library Office" | 🟨 in theory, unused | IT runs the portal | Tracked requests | 0 tickets; not linked from library site |
| CFS and IT Help Portal categories | 🟪 | CFS, IT | Faults: furniture, A/C, electrical, Wi-Fi, desktops | No library-side view |
| Online fine payment | 🟨 | Finance, gateway | Paying fines | Receipt must be handed or emailed back |
| CCTV dome (photo 7) | 🟪 |  | Security | Location and viewing |

### 5.3 Physical things: what physical infrastructure is required? (Lecture_2 p5; lectures p10, by zone)

| Zone (lectures p10) | 🟨 Frontstage | 🟪 Backstage |
|---|---|---|
| **Access zone** | Signboard, notice board, glass gate barriers, gate desk, visitor's register, property counter, token, biometric reader | Gate records, token record, item store at closing |
| **Inner zone: collections** | Open stacks on two floors with paper range labels, reference shelves, periodicals D1 to D4, new arrivals, theses (reference only) | Back-volume store, processing area, accession register |
| **Inner zone: study** | Reading room: 54 seats, carrels, chairs, fans, tube lights, wall and floor sockets, meshed windows; benches by racks; desktops | Furniture and wiring (CFS), housekeeping |
| **Inner zone: service points** | Circulation counter, reference desk, photocopier | Staff offices on the ground floor |
| **Safety** | Fire poster, first-aid box, extinguisher, sand, alarm point and exit as listed on the poster | Alarm panel, power isolation |
| **Missing or unknown** | Washrooms, water, lift, ramp, lockers, book drop, break area, group rooms | UPS or DG for night hours, AC plant |
| **Boundary spaces** | Workspace outside the labs next door; classrooms opened in exams; group rooms in other buildings | Owned by academic office, placement cell, others |

### 5.4 Processes: what happens behind the scenes? (Lecture_2 p5; lectures p11 to 12)

| Process | 🟨 What the user sees | 🟪 What happens behind | Owner | Runs in parallel with |
|---|---|---|---|---|
| Entry | Register, bag, token, fingerprint, second register | Records kept, use; device upkeep by IT | Gate attendant, security, IT | Every other process; peaks at evening |
| Issue | Card, ID, LIBSYS, fingerprint, book handed over | Paper card filed; per-user statistics | Circulation | Returns, fine receipts at the same counter |
| Return and renewal | Bring the book | Discharge, reshelving | Circulation; shelver | Reservation queue |
| Reservation | Hold on OPAC, then a notice | Queue, set aside, intimation, lapse | Circulation | Returns |
| Purchase | Form or email, then silence | Compile, duplicate check, LAC, order, receive, invoice, finance, accession, catalogue, tag | Acquisition, LAC, finance, cataloguing | LAC cycle; vendor lead time |
| Paper request and ILL | Email, then a PDF | Download or ask another institution; copyright check | Librarian | The librarian's other work |
| E-resource access | Click and read | Licence, IP ranges, usage statistics, renewals | E-resource admin, publishers, IT | VPN service |
| Seat use | Notice on the wall | **No process** | Nobody | n/a |
| Noise | A staff member asks you to be quiet | Norm set by the sign, enforced on the spot | Floor staff | n/a |
| Closing | Lights out; leave | Security collects forgotten items | Security | Night reading room, if open |
| Faults | A broken chair stays broken, or gets fixed | Ticket to CFS or IT | CFS, IT | Housekeeping |
| Exam-mode hours | Late hours "up to 1 AM" | Decision, staffing, security nights, CFS lights |  | Academic exam calendar |
| Stock verification | Nothing | 100% check every 5 years | LAC-appointed team | Normal service |
| Governance | Nothing | LAC meets, approves, minutes to members | LAC | Every purchase waits on it |

Noise is in this table on purpose. It's the one rule in the library that has a person acting on it at the moment it's broken, and it works. The seat rule has the same kind of sign and no person, and it doesn't.

### 5.5 Rules: what policies or constraints influence the experience? (Lecture_2 p5)

| Kind | 🟨 Told to users | 🟪 Governing staff and units | Gap |
|---|---|---|---|
| **Access** | ID for everything; register every time; bags at the counter; visitors with letter, ID and Aadhaar | Gate records: no retention rule found | Biometric privacy rule |
| **Conduct** | Silence, phones muted, no food, don't reserve seats, don't leave belongings, library not responsible | none for seats | **Seat rule has no time limit, owner or recovery** |
| **Lending** | Loan limits by category (two versions,); 14 days; reserve only books on loan; collect in 24 hours; bring book to renew; fines | Stock verification tolerance | Pickup clock ignores counter hours |
| **Acquisition** | Rs 2000 cap; 4 or 6 to 8 weeks | LAC approval first; vendor discounts; invoice certification | Promise omits LAC wait and processing |
| **Digital** | Single copies, no robots, current members only | Licence terms; campus block | No route when blocked |
| **Hours** | Library, reading room, counter, Sunday, exam, holidays | Who decides exam hours | No owner of the hours record |
| **Safety** | No lifts in fire, go to assembly point | Fire procedure; roles | No named warden or night responder |
| **Constraints** | Counter shut after 8 PM; no break area; English only | Six staff; LAC cycle; tech owned by IT | n/a |

### 5.6 Information: what moves between actors? (Lecture_2 p5; lectures p15 format)

The class 8 slide maps each stage to the customer goal, the frontstage touchpoint and the invisible backstage trigger, "for value delivery and emotional state" (lectures p15).

| Stage | User goal | 🟨 Frontstage touchpoint | 🟪 Backstage trigger | Channel | Breaks? |
|---|---|---|---|---|---|
| Check hours | Know until when I can study | Working Hours page | Someone updates the pages | 💻🏢 | ❌ FP1 only online, no board at door |
| Enter | Get in quickly with my laptop | Register, token, fingerprint | Records written to paper, token log, biometric store | 🏢👤💻 | ❌ FP2 four records |
| Find a seat | Sit somewhere quiet | Carrels, notice | None. Seat demand never reaches staff | 🏢 | ❌ FP3, SF-32 |
| Find a book | Get the right shelf | OPAC call number, helper's "code" | LIBSYS record, shelving | 💻👤🏢 | ❌ FP5 code not explained |
| Borrow | Leave with the book | Counter, due date | LIBSYS loan, paper card | 👤💻 | Works, under 5 minutes |
| Reserve | Get the book when it's back | OPAC hold, then a notice | Reservation queue, intimation | 💻 | ❌ FP7 notice channel unknown |
| Request a paper | Get a paper we don't have | Email to the librarian | Download or ILL, copyright check | 💻 | ❌ FP10 no status |
| Request a book | Get the library to buy it | Form or email | LAC, vendor, finance, cataloguing | 💻 | ❌ FP9 no status |
| Read online | Open the paper | Platform says "logged in" | IP match; or VPN | 💻 | ❌ FP11 off campus |
| Report a fault | Get it fixed | Tell someone | CFS or IT ticket | 👤💻 | ❌ FP6 no loop |
| Leave | Get my things back | Gate, security | Item store, log | 👤🏢 | ❌ FP13 |
| Give feedback | Be heard | library@ email, Help Portal | LAC agenda | 💻 | ❌ SF-23 |

### 5.7 Time (lec1 p27)

| Clock | Value |
|---|---|
| Library building | Mon to Sat 9 AM to midnight; Sun and holidays 10 AM to 5 PM; up to 1 AM in end-sem exams; closed 6 national holidays |
| Reading room | Open 24x7 (Working Hours page) |
| Circulation counter | 10 AM to 8 PM; Sundays and holidays returns and renewals only |
| Reference desk |  |
| Hold pickup | 24 hours from intimation |
| Purchase | LAC wait, then 4 weeks (Indian) or 6 to 8 weeks (foreign), then 2 to 3 days processing |
| Paper request or ILL |  |
| Issue at the counter | Under 5 minutes for everyone who issued |
| Away from a seat | 15 to 60 minutes for 5 of 11; over an hour for 2 |
| LAC | At least 3 times a semester (manual) or quarterly (team) |
| Stock verification | Every 5 years |

The clocks don't line up. The building runs four to five hours a day past the counter, and the reading room runs past both, with nobody named on duty for those hours.

---

## 6. Fragmentation and gaps in the service

> [!IMPORTANT]
> **Fragmentation** (lec1 p37; lectures p41): nobody designs the whole service, different people design and run pieces of it, and a service is fragmented "if each activity is handled independently without coordination". A backstage failure can fail the whole service even when the frontstage works (lec1 p35 to 36). We look for breaks in three places:
> 1. 🟨↔🟨 **within the frontstage**, between touchpoints the user meets
> 2. 🟪↔🟪 **within the backstage**, between providers, teams or systems
> 3. 🟨↔🟪 **across the line of visibility** (and the line of internal interaction): handoffs nobody owns, information that doesn't flow back

Every fragment below is a break in how the service runs, felt by a user. Document disagreements only appear as the backstage cause of such a break.

**How to read each fragment.** Where it breaks, between whom, what the user feels, evidence with labels, severity and how often we think it happens, and its problem level from lectures p43:

- **Touchpoint problem**: one interface is hard to use.
- **Service problem**: a user can't complete a task easily.
- **System problem**: several units work independently, with disconnected information and unclear accountability.

**Severity** is harm times reach. 🔴 High: many users, or it blocks the goal. 🟠 Medium: some users, or costly to work around. 🟡 Low: rare or cosmetic. Frequency is our judgement from survey counts and how often the step happens. Fragments resting mostly on or evidence are candidates to confirm, not findings.

### 6.0 All 50 fragments on one map

```mermaid
flowchart TB
  subgraph FS["🟨 FRONTSTAGE, what users meet"]
    direction LR
    web["💻 Hours pages, FAQ, brochure"]
    gate["🏢 Register, token, biometric, bag counter"]
    seat["🪑 Reading room and notice"]
    opac["💻 OPAC and racks"]
    counter["👤 Counter 10 AM to 8 PM"]
    eres["💻 E-journals, VPN, platforms"]
    help["👤 Emails, desk, Help Portal"]
  end
  subgraph BS["🟪 BACKSTAGE, library"]
    direction LR
    maint[" Page maintainer"]
    acq["Acquisition and cataloguing"]
    circ["Circulation records"]
    lib["Librarian inbox"]
    lac["LAC"]
  end
  subgraph SU["🟦 SUPPORT, boundary units"]
    direction LR
    it["IT: biometric, VPN, desktops"]
    cfs["CFS: repairs, cleaning, security staff"]
    acad["Academic office, placements"]
    vend["Vendors, publishers, ILL partners"]
  end
  gate -. "SF-01 four records" .- seat
  counter -. "SF-02 SF-03 SF-04 hours" .- opac
  seat -. "SF-06 SF-09 SF-10 SF-12" .- help
  opac -. "SF-07 SF-08 SF-05" .- eres
  web -. "SF-11 many doors" .- help
  seat == "SF-13 notice with no owner" ==> maint
  web == "SF-16 SF-22 no hours owner" ==> maint
  gate == "SF-15 SF-18 records" ==> it
  seat == "SF-14 faults" ==> cfs
  eres == "SF-20 SF-38 access failures" ==> it
  acq == "SF-17 chain" ==> lac
  help == "SF-24 SF-30 inbox" ==> lib
  lib == "SF-30 ILL" ==> vend
  acq == "SF-29 no status" ==> help
  circ == "SF-31 SF-34 SF-35 SF-36 notices" ==> counter
  seat == "SF-32 demand invisible" ==> lac
  web == "SF-33 no onboarding" ==> lib
  acad == "SF-25 space taken" ==> seat
  cfs == "SF-26 SF-27 safety and access" ==> seat
  classDef unk fill:#eeeeee,stroke:#9e9e9e,color:#555,stroke-dasharray:3 3
  class maint unk
  style FS fill:#fff8e1,stroke:#f9a825,color:#000
  style BS fill:#ede7f6,stroke:#5e35b1,color:#000
  style SU fill:#e3f2fd,stroke:#1e88e5,color:#000
```

<sub>Dotted links: breaks within the frontstage. Thick arrows: breaks that cross a line. Not every fragment is drawn; the full list is the register in 6.4.</sub>

### 6.1 Within the frontstage (🟨↔🟨): 16 fragments

The user meets every piece, and the pieces don't know about each other.

#### SF-01 · One visit, four or five records at the door

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student with laptop and bag
  box rgba(255,193,7,0.15) FRONTSTAGE, all seen by the student
    participant R as 📒 Visitor register
    participant B as 👆 Biometric reader
    participant T as 🎫 Laptop token
    participant P as 🎒 Property counter
    participant RR as 📒 Reading-room register
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant L as ⚙️ Library office
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant IT as 💻 IT Biometric and RFID
    participant SEC as 🛡️ Security
  end
  S->>R: Writes name, every time
  S->>B: Gives fingerprint
  B->>IT: Stores the record where
  S->>T: Laptop details, takes token
  T->>SEC: Token log form unknown
  S->>P: Leaves bag
  Note over S,P: ⏳ W1 queue at register and token, 4 of 11
  S->>RR: Signs again upstairs
  Note over R,RR: ❌ FP2 nothing explains which record counts, 3 of 11 unsure
  Note over L,SEC: Who reads any of these, for how long are they kept
  alt Token lost
    S->>P: Asks how to get the bag back
    Note over S,P: ❌ No written route, 1 of 11 lost a token
  end
```

> [!WARNING]
> **SF-01 · Four or five entry records** · 🟨↔🟨 · 🔴 high · frequency high (every visit) · level: service problem
> - **Where:** entrance, then reading room
> - **Between:** gate register ↔ biometric ↔ laptop token ↔ property counter ↔ reading-room register
> - **What breaks:** each touchpoint records the same visit and none explains the others
> - **Effect on user:** queue, doubt about which step counts, no route after a lost token
> - **Root cause below the line:** SF-15, three units share the entry tech and nobody owns the purpose of each record

#### SF-02, SF-03 and SF-31 · The counter keeps different hours from everything around it

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant O as 💻 OPAC hold
    participant C as 🧑‍💼 Counter 10 AM to 8 PM
    participant BLD as 🏢 Building open to midnight
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant LMS as ⚙️ LIBSYS reservation queue
    participant CS as 🧑‍💼 Circulation staff
  end
  S->>O: Places a hold on a book that's on loan
  O->>LMS: Queue, max 2 holds
  LMS->>CS: Book returned, set aside
  CS-->>S: Intimation channel and sender unknown
  Note over CS,S: ❌ SF-31 user may not see it
  Note over S,C: 24 hour pickup clock starts
  alt Notice arrives at 7 PM Saturday
    S->>BLD: Comes at 9 PM, building open
    BLD-->>S: Counter shut
    Note over S,C: ❌ SF-03 Sunday is returns only, hold can lapse
  else Wants to return a book at 10 PM
    S->>BLD: Inside, book in hand
    Note over S,BLD: ❌ SF-02 no book drop, trip wasted
  end
  LMS->>LMS: Lapse handling
```

> [!WARNING]
> **SF-02 · Inside the building, but can't borrow or return** · 🟨↔🟨 · 🟠 medium · frequency medium · service problem
> - **Between:** counter (10 AM to 8 PM) ↔ building (to midnight, 1 AM in exams; Sun/holidays 10 AM to 5 PM) ↔ reading room (24x7)
> - **Effect:** four to five hours a day, and every Sunday for issue, when you're inside and can't borrow; no return drop

> [!WARNING]
> **SF-03 · A 24-hour pickup clock that runs while the counter is shut** · 🟨↔🟨 · 🟠 medium · frequency low · touchpoint problem
> - **Between:** OPAC hold ↔ 24 h window ↔ counter hours
> - **Effect:** a hold can lapse before the user can act

#### SF-06 and SF-09 · Stepping away and nowhere to go when full

The reading room bans food and phones and bags stay at the property counter, so there's no place to pause nearby. Items stay on the desk. When the room fills, the library points nowhere.

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student studying
  actor N as 🧑 Student arriving
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant RR as 🪑 Reading room, 54 seats
    participant SG as 📜 Rules sign, no food or phones
  end
  box rgba(30,136,229,0.15) SUPPORT, boundary
    participant AO as 🏫 Academic office, exam classrooms
  end
  S->>SG: Needs to eat or take a call
  SG-->>S: Not here
  S->>RR: Leaves books and laptop on the desk
  Note over S,RR: ❌ SF-06 10 of 11 leave items, 2 away over an hour
  N->>RR: Looks for a seat
  RR-->>N: Every seat looks taken
  Note over N,RR: 🎯 MOT2 seat or no seat
  alt Room full
    N->>N: Wanders or goes back to hostel
    Note over N,AO: ❌ SF-09 classrooms opened in exams, library doesn't say so
  end
```

> [!WARNING]
> **SF-06 · No place to pause, so items hold the seat** · 🟨↔🟨 · 🟠 medium · frequency high in exams · service problem

> [!WARNING]
> **SF-09 · The library points nowhere when it's full** · 🟨↔🟨 (into a boundary unit) · 🟠 medium · frequency medium in exams · system problem

<details>
<summary><b>The other frontstage fragments</b>: SF-04, SF-05, SF-07, SF-08, SF-10, SF-11, SF-12</summary>

| ID | Where | Between | What breaks | Effect on user | Sev |
|---|---|---|---|---|---|
| SF-04 | Renewal | OPAC My Account ↔ counter | Renewal needs the physical book at the counter | Needless trip; off-campus users stuck | 🟠 |
| SF-05 | Book rules by floor | Main library (no personal or issued books) ↔ reading room (own books allowed) ↔ property counter | The user must work out where a book they carry may go | Confusion at the door | 🟡 |
| SF-07 | Finding a book | OPAC call number ↔ racks ↔ helpers | The "code" is handed over but not explained; no floor map | Users depend on helpers or give up | 🟠 |
| SF-08 | Discovery | OPAC ↔ e-journal lists ↔ e-books ↔ theses list ↔ IRINS ↔ publications ↔ Edzter | Seven front doors, none links to the others | Users default to Google; offer unseen | 🟠 |
| SF-10 | After midnight | Main library (shuts at midnight or 1 AM) ↔ reading room (24x7) | No stated route in or out, contact or rules after the main floor shuts | Night users unsure if they may stay or whom to call | 🟠 |
| SF-11 | Help | Team page (no tasks) ↔ shared extension ↔ library@ / librarian@ ↔ reference desk ↔ Help Portal | Many contact points; none says "ask here for X" | Users don't know whom to ask; 2 said "nobody" for VPN help | 🟠 |
| SF-12 | Closing | Closing time ↔ students' beliefs ↔ any announcement | No warning or announcement described | Caught out at closing; items left | 🟠 |

</details>

#### SF-42 to SF-45 · Frontstage fragments added with the redesign plan

We checked every problem the redesign plan tackles against this list. Some were already here: holds that lapse because the pickup clock ignores counter hours (SF-03), no help contact at night (SF-10), and no evacuation help for disabled users on the first floor (SF-26 with SF-27, drawn in section 4.6). Finding a seat isn't the problem, as the team reports; holding one is, and that's SF-13. Four frontstage problems weren't on the list yet.

> [!WARNING]
> **SF-42 · The fingerprint reader doesn't work, but it's still a step at the door** · 🟨↔🟨 · 🟡 low · frequency high (every visit) · touchpoint problem
> - **Where:** entrance
> - **Between:** biometric reader ↔ visitor register ↔ IT's Biometric/RFID category
> - **What breaks:** the team reports the reader isn't working at present, so the door already runs on the paper register. Nothing at the door says so, and nobody can say what the fingerprint record was for (SF-15)
> - **Effect on user:** one more step that may or may not count; 3 of 11 were unsure about register versus biometric
> - **Fixed by:** IP-32, IP-18

> [!WARNING]
> **SF-43 · Laptop details written again on every visit** · 🟨↔🟨 · 🟠 medium · frequency high (most visits) · service problem
> - **Where:** entrance, laptop token
> - **Between:** student ↔ laptop token ↔ security's token record
> - **What breaks:** the team reports that laptop details are written down again each time, though it's the same student and the same laptop. No record carries over from one visit to the next
> - **Effect on user:** the most repeated step at the door for anyone who studies with a laptop; part of the 4 of 11 who queued at register and token
> - **Fixed by:** IP-33, IP-18

> [!WARNING]
> **SF-44 · The stacks can't be found without sight** · 🟨↔🟨 · 🟠 medium (rare, blocks the goal) · frequency low · service problem
> - **Where:** catalogue to shelf
> - **Between:** OPAC call number ↔ printed shelf labels ↔ racks ↔ helpers in counter hours
> - **What breaks:** the route from a catalogue record to a book depends on reading small print labels and a code that isn't explained (SF-07). No document mentions spoken directions, braille or large-print labels, or a fetch service
> - **Effect on user:** a blind or low-vision student can't find a book alone, and after 8 PM there's nobody to ask
> - **Fixed by:** IP-46 (accessible mode), IP-24

> [!WARNING]
> **SF-45 · Not every desk has power, and there's nothing to borrow** · 🟨↔🟨 · 🟠 medium · frequency medium · touchpoint problem
> - **Where:** reading room carrels, main floor benches
> - **Between:** desk ↔ wall and floor sockets ↔ CFS electrical
> - **What breaks:** the reading room has wall and floor sockets, but nobody has counted which carrels reach a working one, and the library lends no chargers or cables
> - **Effect on user:** students move seats or leave to charge, cords cross the floor, chargers get left behind ("Where did my charger go?", journey 4.2)
> - **Fixed by:** IP-50, IP-34

### 6.2 Within the backstage (🟪↔🟪): 17 fragments

These are breaks between people and systems the user never sees. The user only sees the result: a seat that stays held, a chair that stays broken, a request that goes quiet.

#### SF-13 · A seat rule with nobody behind it

This is the fragment where the brief, the photos and the survey agree. The library recognises the problem: it printed a notice. But the notice is the whole process.

<table>
 <tr>
 <td align="center" width="33%"><img src="../research/photos/4.jpeg" width="260" alt="Library notice: do not reserve seats"><br><sub>"Do not reserve seats", "do not leave belongings unattended", "the library is not responsible for any loss"</sub></td>
 <td align="center" width="33%"><img src="../research/photos/5.jpeg" width="260" alt="Carrels with bag, books, bottle and laptop, nobody seated"><br><sub>Carrels with a bag, books, a bottle and a laptop, nobody seated. One moment: can't show duration or intent</sub></td>
 <td align="center" width="33%"><img src="../research/photos/3.jpeg" width="260" alt="Reading-room instructions and do not leave valuables notices"><br><sub>Instructions: pin-drop silence, sign the register, library not liable for belongings</sub></td>
 </tr>
 <tr>
 <td align="center" colspan="2"><img src="../research/photos/WhatsApp%20Image%202026-11-24%20at%2017.20.43.jpeg" width="260" alt="Email: please collect your belongings by 1 PM, with photo of laptop, cap and backpacks"><br><sub>15 Oct "High Importance" email to the students list: "Please collect your belongings by 1:00 PM today", with a photo of a laptop, cap and backpacks left at a desk. Recovery by mass email</sub></td>
 <td align="center"><img src="../research/photos/2.jpeg" width="260" alt="Email about placement online assessments and the workspace"><br><sub>15 Oct email for the academic office: placement online assessments; IT needs the workspace outside two labs, where belongings are lying</sub></td>
 </tr>
</table>

The two emails are about the **workspace next to the labs, not the library**. We show them because they prove the same behaviour, belongings holding space, exists across campus, and because the only recovery anyone has used is a broadcast email after the fact.

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student who steps away
  actor N as 🧑 Student looking for a seat
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant RR as 🪑 Carrel
    participant NT as 📜 Do not reserve seats notice
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant DS as 🧑‍💼 Desk staff
    participant LB as 📚 Librarian, notice author
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant LAC as 🏛️ LAC, rules and liability
    participant SEC as 🛡️ Security, closing
  end
  LB->>NT: Puts up the notice
  Note over LB,LAC: No time limit, no round, no held-items place approved
  S->>RR: Leaves laptop and books, goes to dinner
  N->>RR: Finds it held, nobody there
  N->>NT: Reads the notice
  NT-->>N: Says do not reserve, says nothing about what to do
  Note over N,DS: ❌ FP3 no one to ask, no one acts
  DS--xRR: No round, no release
  Note over DS,RR: nobody acts on unattended seats
  alt Owner returns
    S->>RR: Sits again
  else Owner leaves for the night
    SEC->>RR: Collects items at closing
    Note over S,SEC: ⏳ W6 claim next day, log unknown
  end
  Note over RR,LAC: ❌ SF-32 no count reaches anyone, librarian says everything is fine
```

> [!WARNING]
> **SF-13 · A seat rule with no owner, time limit, round, release or held-items place** · 🟪↔🟪 (notice author ↔ nobody) · 🔴 high · frequency high in exams · level: service problem
> - **Stage ➔ stage:** find a seat ➔ study, step away ➔ come back
> - **What the user meets (🟨):** seats that look taken with nobody there. 4 of 11 sometimes or often found no seat; 1 of 11 sat at a seat with someone else's things
> - **What's missing behind (🟪):** time limit, rounds, release, holding place, liability.,
> - **Handoff that breaks:** notice ➔ nobody
> - **Owner today:** none
> - **Counter-evidence:** the team thinks held seats rarely block anyone because other places exist; 5 of 11 always found a seat
> - **Brief link:** [Part 5, exam-period room hoarding](#part-5-exam-period-room-hoarding-really-seat-holding)

Noise shows what a working version of this looks like. The silence rule has the same kind of sign, and a staff member asks people to be quiet on the spot. Nobody reports noise as a problem. The seat rule has the sign and no person.

#### SF-14 · Facilities faults go into queues the library can't see

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant D as 🧑‍💼 Desk or counter staff
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant L as ⚙️ Library office
  end
  box rgba(30,136,229,0.15) SUPPORT, boundary
    participant HP as 💻 Help Portal CFS and IT queues
    participant C as 🔧 CFS electrician, carpenter, A/C
    participant V as 🏭 Contractor or vendor
  end
  S->>S: Socket dead, chair broken, fan noisy
  Note over S,D: No sign saying how to report
  S->>D: Tells staff, if they bother
  D->>L: Passes it on, verbal
  L->>HP: Raises a ticket who and how
  Note over L,HP: ⏳ WAIT queue, status not shown to the library
  HP->>C: Job assigned
  C->>V: Calls vendor if a part is needed
  V-->>C: Visit date
  C-->>HP: Closes ticket
  Note over HP,L: ❌ Library may not hear it's fixed
  Note over S,D: ❌ FP6 student never hears back
```

> [!WARNING]
> **SF-14 · No library-side loop for faults** · 🟪↔🟦 · 🟠 medium · frequency · system problem
> - **Between:** library ↔ CFS (furniture, A/C, electrical, housekeeping, pest) ↔ IT (UPS, desktops, Wi-Fi)
> - **Effect:** a broken chair, socket or AC can stay unfixed; nobody inside the library to tell

#### SF-16 and SF-22 · No owned source of hours, and no owned exam-mode chain

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student in hostel
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant HP as 💻 Working Hours page (9 AM-midnight, RR 24x7)
    participant DR as 🚪 Entrance door (no hours board)
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant M as Page maintainer
    participant L as 📚 Librarian
  end
  box rgba(30,136,229,0.15) SUPPORT, boundary
    participant AC as 🏫 Academic exam calendar
    participant SEC as 🛡️ Security night roster
    participant CFS as 🔧 CFS lights and cleaning
  end
  AC->>L: Exams announced how
  L->>M: Extend to 1 AM who decides
  Note over M,HP: ❌ No dated notice online, notice not found
  L->>SEC: Night cover
  L->>CFS: Lights, cleaning
  S->>HP: Checks hours and seat availability
  HP-->>S: Open 9 AM-midnight, counter 10 AM-8 PM, RR 24x7 (no seat count)
  Note over S,DR: ❌ FP1 No hours or seat board at the entrance
  Note over M,L: No page carries a named owner
```

> [!WARNING]
> **SF-16 · No owned source of hours and rules** · 🟪↔🟪 · 🔴 high · frequency high · system problem
> - **Between:** website, FAQ, brochure, signs ↔ no named maintainer
> - **Effect:** timings are only online (no board at the door) and students learn rules by being corrected
> - **Why it isn't just a document error:** the user can't complete "plan my evening" with confidence, and nobody inside the library is responsible for fixing it

> [!WARNING]
> **SF-22 · Exam-mode hours with no visible owner** · 🟪↔🟦 · 🟠 medium · frequency medium (every exam season) · system problem
> - **Between:** exam calendar ↔ library hours ↔ security nights ↔ CFS lights, AC, cleaning

#### SF-17 · The acquisition chain

```mermaid
sequenceDiagram
  autonumber
  actor F as 👩‍🏫 Faculty or student requester
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant RF as 💻 Request form or email
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant AQ as 📋 Acquisition section
    participant CAT as 🏷️ Cataloguing
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant LAC as 🏛️ LAC
    participant V as 🏭 Vendor
    participant FIN as 💰 Finance
  end
  F->>RF: Requests a book under Rs 2000
  RF->>AQ: Arrives by form, email or exhibition
  Note over RF,AQ: ❌ No single log across channels
  AQ->>AQ: Duplicate check in LIBSYS
  AQ->>LAC: Adds to list for next meeting
  Note over AQ,LAC: ⏳ W4 waits for the meeting
  LAC-->>AQ: Approved
  AQ->>V: Purchase order
  Note over AQ,V: ⏳ 4 weeks Indian, 6 to 8 weeks foreign
  V-->>AQ: Books and invoice
  AQ->>FIN: Certified invoice
  AQ->>CAT: Accession, AACR2, Dewey, tag
  Note over CAT: ⏳ 2 to 3 days
  CAT-->>F: Your book is in not documented
  Note over F,RF: ❌ FP9 SF-29 silence from submit to shelf
```

> [!WARNING]
> **SF-17 · No single request log, every purchase gated by the LAC cycle** · 🟪↔🟪 · 🟠 medium · frequency low · system problem
> - **Between:** request channels ↔ acquisition ↔ LAC ↔ vendor ↔ finance ↔ cataloguing
> - **Paired with SF-29** across the line: the requester sees none of this

#### SF-20 · Digital access failure falls between the library and IT

```mermaid
sequenceDiagram
  autonumber
  actor R as 🔬 Scholar off campus at night
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant EJ as 💻 Library e-journals page
    participant PUB as 💻 Publisher platform
    participant VPN as 🔐 VPN client
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant ER as 📚 E-resource admin
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant IT as 💻 IT VPN and Help Portal
    participant PB as 🏭 Publisher licence desk
  end
  R->>PUB: Opens a paper
  PUB-->>R: Paywall, not on campus IP
  R->>EJ: Finds Get VPN details
  EJ->>VPN: Link to IT's VPN
  R->>VPN: Connects
  alt VPN works
    VPN->>PUB: Campus IP
    PUB-->>R: Logged in to IIIT Hyderabad
    Note over R,PUB: 🎯 MOT5
  else VPN fails
    Note over R,VPN: ❌ FP11 who do I ask
    R->>IT: Ticket, if they know the portal
    Note over IT,ER: ❌ Library never sees VPN tickets
    R->>R: Gives up, uses Google
  end
  PB->>ER: Usage statistics, block notice on bulk download
  Note over ER,R: ❌ SF-38 no status channel to users
```

> [!WARNING]
> **SF-20 · Off-campus failure has no owner the user can find** · 🟪↔🟦 · 🔴 high for scholars and faculty (unconfirmed), 🟡 for the sampled students · frequency low in sample · system problem
> - **Brief link:** [Part 4, digital research database access](#part-4-digital-research-database-access)

#### SF-19 · Lost property: a closing collection with no daytime route

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant SG as 📜 Library not responsible sign
    participant G as 🛡️ Security at gate
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant ST as 🗄️ Item store where
  end
  S->>SG: Leaves charger at a carrel in the afternoon
  Note over S,SG: ❌ Daytime loss, library not responsible, no route
  G->>ST: At closing, collects what's left
  Note over G,ST: No shared log with the library, retention unknown
  S->>G: Next day, asks
  G-->>S: Proves ownership, gets it back
  Note over S,G: ⏳ W6 ❌ FP13 claim steps unwritten
```

> [!WARNING]
> **SF-19 · Lost property** · 🟪↔🟪 (library ↔ security) · 🟠 medium · frequency low · service problem

#### SF-26 and SF-27 · Emergency readiness and accessibility

The night first-aid and fire sequences are in [section 4.6](#46-cross-stakeholder-journeys-cleaning-first-aid-fire). They show the same break from two sides: the equipment is there, the people aren't named.

> [!WARNING]
> **SF-26 · Emergency roles unnamed** · 🟪↔🟦 · 🟠 medium (rare, high harm) · system problem
> - **Between:** library ↔ CFS and security ↔ fire wardens ↔ first aid

> [!WARNING]
> **SF-27 · Nobody claims accessibility for the library** · 🟪↔🟦 · 🟠 medium · system problem
> - **Between:** library ↔ CFS (lift, ramp) ↔ IT (assistive desktop)

<details>
<summary><b>The other backstage fragments</b>: SF-15, SF-18, SF-21, SF-23, SF-24, SF-25, SF-28</summary>

| ID | Where | Between | What breaks | Effect on user | Sev |
|---|---|---|---|---|---|
| SF-15 | Entry tech ownership | Library (uses it) ↔ security (runs the gate) ↔ IT (maintains Biometric/RFID) | Three units share it; nobody owns the purpose of each record | Redundant steps persist because no single owner can drop them | 🟠 |
| SF-18 | Circulation records | LIBSYS ↔ paper card ↔ biometric ↔ ID held | Same loan kept 2 to 3 ways ("fully automated" vs practice) | Hidden staff time; biometric privacy | 🟡 |
| SF-21 | Theses | Thesis Cell (Turnitin, Shodhganga, publications) ↔ library (print custody, list) | Two owners, four counts (1,749 / 1,917 / 1,877 / 1,497), no online vs paper rule | Users can't tell what exists or how to read it | 🟠 |
| SF-23 | Governance and voice | LAC (faculty only, minutes to members) ↔ students ↔ library@ feedback | No student seat, no complaints log, no "you said, we did" | Users' problems don't reach decisions | 🟠 |
| SF-24 | Help Portal vs email | Help Portal "Library Office" (0 tickets) ↔ personal staff inboxes | No shared queue | Requests depend on one person; no tracking or cover | 🟠 |
| SF-25 | Space next door | Academic office, IT, placements ↔ library | Workspace cleared for assessments without telling the library | Displaced students may crowd the library | 🟡 |
| SF-28 | Stock accuracy | Stock verification (5-yearly) ↔ OPAC availability ↔ shelf | No trigger when OPAC says available and the shelf is empty; missing list not published | User searches in vain | 🟡 |

</details>

#### SF-46 · Backstage fragment added with the redesign plan

The other backstage problems in the redesign plan (the acquisition wait, the 2 to 3 days of processing, loans kept three ways, the five-yearly stock check, faults) are already SF-17, SF-18, SF-28 and SF-14. One wasn't.

> [!WARNING]
> **SF-46 · Returns reach the shelf with no routine anyone can see** · 🟪↔🟪 · 🟡 low · frequency medium · service problem
> - **Where:** after a return at the counter
> - **Between:** counter discharge ↔ reshelving ↔ hold queue ↔ OPAC status
> - **What breaks:** who reshelves, and how soon, isn't written anywhere (section 2.2 lists it as unknown). There's no book drop (SF-02), no sort by floor and no check that a returned book with a hold goes to the holds shelf first
> - **Effect on user:** a returned book can sit off the shelf while the OPAC says "available", and a waiting hold depends on someone remembering
> - **Fixed by:** IP-42, IP-16

### 6.3 Across the line of visibility (🟨↔🟪): 17 fragments

Here the user does something in front and the answer never comes back from behind, or the provider never learns what the user went through.

#### SF-30 · Paper requests and ILL: a real service on one inbox

Volume: about 10 to 20 inter-library loan requests per semester (library team, 29 Nov). Small enough for a simple shared log; large enough that the librarian's inbox is the only record.

```mermaid
sequenceDiagram
  autonumber
  actor U as 🔬 Student, scholar or faculty
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant W as 💻 Library website
    participant E as 📧 Librarian's email
  end
  box rgba(126,87,194,0.15) BACKSTAGE, library
    participant LB as 📚 Librarian
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant PUB as 🏭 Own subscriptions
    participant OL as 🏛️ Other institutions which
  end
  U->>W: Looks for how to get a paper
  W-->>U: No page, no form
  Note over U,W: ❌ FP10 6 of 11 didn't know this exists
  U->>E: Emails, only if a friend said so
  E->>LB: Lands in one inbox
  Note over E,LB: No ticket, no acknowledgement, no cover when away
  alt Held in our subscriptions
    LB->>PUB: Downloads
    PUB-->>LB: PDF
  else Not held
    LB->>OL: Asks another institution
    Note over LB,OL: ⏳ W5 wait unknown, partners unknown
    OL-->>LB: Copy
    LB->>LB: Copyright check, digital or print
  end
  LB-->>U: PDF or printed copy
  Note over U,LB: 🎯 MOT4 it works when it arrives
  Note over LB,OL: ❌ No log, so no volume or turnaround to argue for budget
```

> [!WARNING]
> **SF-30 · Paper request and ILL** · 🟨↔🟪 · 🔴 high · frequency medium (likely higher for scholars) · service problem
> - **What the user meets:** nothing, unless they already know to email
> - **What's behind:** a working practice with no page, form, owner, status or stated wait
> - **Brief link:** [Part 3, inter-library loans](#part-3-inter-library-loans-and-paper-requests)

#### SF-32 · The library can't see seat demand

```mermaid
sequenceDiagram
  autonumber
  actor S as 👥 Students in exam week
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant RR as 🪑 Reading room
    participant FB as 📧 library@ feedback
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant LB as 📚 Librarian
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant LAC as 🏛️ LAC
  end
  S->>RR: No seat, held seats
  S->>S: Leaves for hostel or elsewhere
  Note over S,RR: Nobody counts, no queue forms
  S--xFB: Doesn't write in
  RR--xLB: No occupancy number
  LB->>LB: Sees no queue
  Note over LB: everything is fine
  LB->>RR: Yet puts up a do not reserve notice
  LB-->>LAC: Nothing to report
  Note over S,LAC: ❌ The problem is real enough for a notice and invisible to decisions
```

> [!WARNING]
> **SF-32 · Seat demand never crosses the line** · 🟨↔🟪 · 🔴 high · frequency high in exams · system problem
> - **Why it matters:** it's the learning loop for SF-13. Without a count, no rule can be tuned

> [!WARNING]
> **SF-33 · No onboarding; rules learnt by being corrected** · 🟨↔🟪 · 🔴 high · frequency high (every new student) · service problem
> - **Between:** the library's rules and services ↔ a new user
> - **Root of** most awareness gaps in the brief breakdown

<details>
<summary><b>The other cross-line fragments</b>: SF-29, SF-31, SF-34 to SF-41</summary>

| ID | Where | Between | What breaks | Effect on user | Sev |
|---|---|---|---|---|---|
| SF-29 | Purchase status | Requester ↔ acquisition, LAC, vendor, cataloguing | No status, approval, rejection or arrival notice; the 4 or 6 to 8 week promise leaves out the LAC wait and 2 to 3 days processing | Silent wait; buys elsewhere or gives up | 🟠 |
| SF-31 | Reservation notice | LIBSYS and circulation ↔ user | Intimation channel and sender undocumented | User may never see "ready" before the 24 h lapse | 🟠 |
| SF-34 | Due-date reminders | LIBSYS ↔ user | Email only after the due date; if none arrives, the FAQ puts it on the user | Avoidable fines | 🟡 |
| SF-35 | Fine payment | Payment gateway ↔ counter records | Pay online, then bring or email the receipt yourself | Extra step; risk of an unrecorded payment | 🟡 |
| SF-36 | No-dues | Counter certificate ↔ Help Portal "No Dues" ↔ academic clearance | Link between the three unwritten | Last-minute running at exit | 🟡 |
| SF-37 | Desktop faults | User ➜ library staff ➜ IT | Two units, no status | Machine stays broken; 9 of 11 never used desktops | 🟡 |
| SF-38 | Publisher block | Publisher ↔ library ↔ users | Campus-wide block for bulk download, no status channel | Everyone loses access without knowing why | 🟡 |
| SF-39 | Collection data | Circulation and e-resource statistics ↔ faculty, LAC, students | Collected, not shared | Faculty can't see why few borrow | 🟡 |
| SF-40 | Course lists | Reading lists ↔ acquisition | No step matches lists to holdings before term | Textbooks missing at term start | 🟡 |
| SF-41 | Visitor access | Letter, ID, Aadhaar ↔ "Office of the Library" ↔ gate | Approval and gate handoff undocumented | Visitor delayed or turned back | 🟡 |

</details>

#### SF-47 to SF-50 · Cross-line fragments added with the redesign plan

Each of these is a need on the user's side with no route behind it. We know them mostly from what the library's documents don't say, and the survey reached no disabled students, so the size of each is unknown.

> [!WARNING]
> **SF-47 · No audiobooks and nowhere to listen** · 🟨↔🟪 · 🟡 low · frequency unknown · service problem
> - **Between:** students who'd listen ↔ catalogue ↔ collection and licences
> - **What breaks:** no library page, catalogue field or collection mentions audiobooks. No headphones to borrow, and no place to listen in a silent library
> - **Effect on user:** anyone who learns better by listening, or reads slowly in print, has no library option
> - **Fixed by:** IP-47, IP-48

> [!WARNING]
> **SF-48 · No route to braille or accessible formats** · 🟨↔🟪 · 🟠 medium (rare, blocks the goal) · frequency low · service problem
> - **Between:** a print-disabled student ↔ library ↔ accessible libraries (Sugamya Pustakalaya, Bookshare, IIITH's Drishti) ↔ a braille press
> - **What breaks:** SF-27 is about who owns access to the building. This is the request itself: no document mentions accessible formats or braille, and there's no form, owner or status for asking
> - **Effect on user:** a blind student has to ask a friend to read aloud, or go without
> - **Fixed by:** IP-49, IP-24

> [!WARNING]
> **SF-49 · What visitors and visiting librarians learn has no route into changes** · 🟨↔🟪 · 🟡 low · frequency low · system problem
> - **Between:** visiting groups ↔ library office ↔ IIITH librarians visiting other libraries ↔ LAC
> - **What breaks:** as section 4.7 describes, nothing comes back from a visit to IIITH, notes from visits elsewhere stay in one person's head, and ideas wait for the next committee meeting or get lost
> - **Effect on user:** improvements seen elsewhere reach students late or never
> - **Fixed by:** IP-31

> [!WARNING]
> **SF-50 · Books and study kit people want to pass on have no way in** · 🟨↔🟪 · 🟡 low · frequency low · service problem
> - **Between:** students, alumni and faculty with books, notes or kit to give ↔ desk ↔ acquisition
> - **What breaks:** no page, rule or desk says whether the library accepts donated books, who checks them or what happens to them. There's also no place in the library for students to pass on notes, calculators or lab kits once a course is over
> - **Effect on user:** useful books leave campus with graduating students; juniors buy what seniors would have given away
> - **Fixed by:** IP-36, IP-37

### 6.4 Fragment register (all 50)

Type: F = within frontstage, B = within backstage, X = across the line. Level from lectures p43: T touchpoint, S service, Sy system. Frequency and severity are team judgements from the evidence column.

<details open>
<summary><b>Full register</b></summary>

| ID | Type | Short name | Owner today | Level | Sev | Freq |
|---|---|---|---|---|---|---|
| SF-01 | F | Four or five entry records |  | S | 🔴 | High |
| SF-02 | F | Counter shut while building open | Circulation | S | 🟠 | Med |
| SF-03 | F | Hold clock runs while counter shut | Circulation | T | 🟠 | Low |
| SF-04 | F | Renewal needs the book | Circulation | T | 🟠 | Med |
| SF-05 | F | Book rules differ by floor |  | T | 🟡 | Low |
| SF-06 | F | No place to pause, items stay |  | S | 🟠 | High |
| SF-07 | F | Call number not explained | Helpers | T | 🟠 | Med |
| SF-08 | F | Seven front doors to discovery |  | S | 🟠 | High |
| SF-09 | F | Nowhere to go when full |  | Sy | 🟠 | Med |
| SF-10 | F | No after-midnight route |  | S | 🟠 | Low |
| SF-11 | F | Many contacts, no "ask here" |  | S | 🟠 | Med |
| SF-12 | F | No closing warning |  | T | 🟠 | Med |
| SF-13 | B | Seat rule with no owner | none | S | 🔴 | High |
| SF-14 | B | Faults with no library loop | CFS, IT | Sy | 🟠 |  |
| SF-15 | B | Entry tech owned by three units |  | Sy | 🟠 | High |
| SF-16 | B | No owned source of hours and rules |  | Sy | 🔴 | High |
| SF-17 | B | Acquisition chain, no single log | Acquisition | Sy | 🟠 | Low |
| SF-18 | B | Loan kept 2 to 3 ways | Circulation | T | 🟡 | High |
| SF-19 | B | Lost property, no daytime route | Security | S | 🟠 | Low |
| SF-20 | B | Digital failure between library and IT |  | Sy | 🔴 | Low |
| SF-21 | B | Theses, two owners, four counts | Thesis Cell, library | Sy | 🟠 | Low |
| SF-22 | B | Exam-mode chain unowned |  | Sy | 🟠 | Med |
| SF-23 | B | No student voice in decisions | LAC | Sy | 🟠 | Med |
| SF-24 | B | Requests in personal inboxes | Individual staff | S | 🟠 | Med |
| SF-25 | B | Space next door cleared unannounced | Academic office | Sy | 🟡 | Low |
| SF-26 | B | Emergency roles unnamed |  | Sy | 🟠 | Low |
| SF-27 | B | Accessibility unclaimed |  | Sy | 🟠 | Low |
| SF-28 | B | OPAC says available, shelf empty |  | S | 🟡 | Low |
| SF-29 | X | Purchase request silent | Acquisition | S | 🟠 | Low |
| SF-30 | X | Paper request and ILL invisible | Librarian | S | 🔴 | Med |
| SF-31 | X | Reservation notice channel unknown | Circulation | T | 🟠 | Low |
| SF-32 | X | Seat demand invisible to staff |  | Sy | 🔴 | High |
| SF-33 | X | No onboarding |  | S | 🔴 | High |
| SF-34 | X | Reminder only after due date | Circulation | T | 🟡 | Med |
| SF-35 | X | Fine receipt returned by hand | Circulation, finance | T | 🟡 | Low |
| SF-36 | X | No-dues link unwritten | Circulation | S | 🟡 | Low |
| SF-37 | X | Desktop fault, two units, no status | Library, IT | S | 🟡 | Low |
| SF-38 | X | Publisher block, no status | E-resource admin | S | 🟡 | Low |
| SF-39 | X | Usage data kept, not shared | Library | Sy | 🟡 | Med |
| SF-40 | X | Reading lists not matched |  | S | 🟡 | Low |
| SF-41 | X | Visitor let-in step unwritten |  | T | 🟡 | Low |
| SF-42 | F | Fingerprint reader not working, still a step | IT | T | 🟡 | High |
| SF-43 | F | Laptop details written every visit | Security | S | 🟠 | High |
| SF-44 | F | Stacks can't be found without sight | none | S | 🟠 | Low |
| SF-45 | F | Not every desk has power | CFS | T | 🟠 | Med |
| SF-46 | B | Returns to shelf, no routine | Circulation | S | 🟡 | Med |
| SF-47 | X | No audiobooks, nowhere to listen | none | S | 🟡 |  |
| SF-48 | X | No route to braille or accessible formats | none | S | 🟠 | Low |
| SF-49 | X | Visit learnings go nowhere | Librarian | Sy | 🟡 | Low |
| SF-50 | X | Donations and kit have no way in | none | S | 🟡 | Low |

</details>

### 6.5 Severity against frequency

```mermaid
quadrantChart
  title Service fragments, severity vs frequency, team judgement
  x-axis Rare --> Frequent
  y-axis Minor --> Severe
  quadrant-1 Fix first
  quadrant-2 Plan recovery
  quadrant-3 Monitor
  quadrant-4 Quick wins
  SF13 seat rule: [0.80, 0.86]
  SF01 entry records: [0.92, 0.70]
  SF16 hours owner: [0.86, 0.78]
  SF32 demand unseen: [0.72, 0.80]
  SF33 onboarding: [0.66, 0.74]
  SF30 ILL invisible: [0.45, 0.76]
  SF20 VPN failure: [0.25, 0.72]
  SF02 counter hours: [0.58, 0.52]
  SF06 no pause space: [0.76, 0.56]
  SF08 many doors: [0.70, 0.46]
  SF14 fault loop: [0.38, 0.58]
  SF26 emergency roles: [0.10, 0.84]
  SF29 purchase silent: [0.22, 0.52]
  SF19 lost property: [0.20, 0.42]
  SF18 records twice: [0.86, 0.18]
  SF34 late reminder: [0.48, 0.22]
```

<sub>Scoring rule: frequency from how many survey respondents met it and how often the step happens (every visit scores high). Severity from whether the user loses time, items, access or the goal itself. SF-26 sits top left on purpose: rare, but the worst outcome of any fragment.</sub>

> [!NOTE]
> Positions are team judgements, not measurements. n=11, no exam-week observation, and no data from the library. Re-plot after the librarian answers the questions in section 13.

### 6.6 Top 10 fragments

| Rank | ID | Fragment | Type | Why it ranks here |
|---|---|---|---|---|
| 1 | SF-13 | Seat rule with no owner or process | 🟪↔🟪 | + +; the brief's exam pain. Counter-evidence |
| 2 | SF-01 | Four or five entry records | 🟨↔🟨 | 6 of 11 hit friction; every visit |
| 3 | SF-16 | No owned source of hours and rules | 🟪↔🟪 | Timings only online with no board at the door; rules learnt by correction |
| 4 | SF-32 | Library can't see seat demand | 🟨↔🟪 | Closes the learning loop for SF-13 |
| 5 | SF-33 | No onboarding | 🟨↔🟪 | Root of the awareness gaps |
| 6 | SF-30 | Paper request and ILL on one inbox | 🟨↔🟪 | Real service, 6 of 11 unaware; research demand under-sampled |
| 7 | SF-20 | Digital failure between library and IT | 🟪↔🟦 | Blocks research, no help route |
| 8 | SF-02 | Counter shut while building open | 🟨↔🟨 | Daily; certain from published hours |
| 9 | SF-29 | Purchase request silent | 🟨↔🟪 | Documented promise excludes known waits |
| 10 | SF-14 | Faults with no library loop | 🟪↔🟦 | Every comfort and repair issue; practice unknown |

Next in line: SF-19 lost property, SF-24 requests in personal inboxes, SF-22 exam-mode chain, SF-26 emergency roles, SF-06 no pause space.

### 6.7 Checked and not counted

- **Noise.** Checked, not a problem. 9 of 11 were rarely or never disturbed, nobody said often. The librarian has had no noise complaints. Staff ask anyone talking to be quiet on the spot, and students are generally responsible about it. There's no group discussion zone inside the library to conflict with. So noise isn't a fragment or a fail point here. See [brief Part 6](#part-6-noise-conflicts-between-quiet-and-group-zones).
- **Issue-counter queues.** Everyone who issued a book did it in under 5 minutes and the library held back kiosks because there's no queue.
- **Group room booking.** Not a fragment: it isn't a library service at all (S19, brief Part 2).

---

## 7. Service blueprint

A blueprint links the customer journey to the backstage actions, processes and infrastructure behind it. A journey map shows actions, thoughts and emotions; the blueprint exposes the hidden dependencies and handoffs (lectures p18). It has five layers: physical evidence, customer actions, frontstage actions, backstage actions and support processes (lectures p19), cut by three lines: the line of interaction, the line of visibility and the line of internal interaction (lectures p20 to 21). It's built to find single points of failure ("red flags"), bottlenecks and redundant manual handoffs, and it suits phygital services (lectures p22). Stages run as columns, and "no direct frontstage interaction" is a valid cell (lectures p23).

This is the **as-is** blueprint of an ordinary library visit plus the two request journeys, in eight stages:

| Phase | Stages |
|---|---|
| **BEFORE** | 1 Discover and check hours |
| **DURING** | 2 Reach and enter · 3 Find a seat · 4 Study and use resources · 5 Borrow and return · 6 Request a paper or book not held · 7 E-resource access |
| **AFTER** | 8 Leave and after |

### 7.1 View 1: lane overview

The poster view. Columns line up approximately; the table in 7.2 is the source of truth.

```mermaid
flowchart TB
  subgraph ST["🗓️ STAGES · BEFORE then DURING then AFTER"]
    direction LR
    st1["1 Check hours"] --> st2["2 Enter"] --> st3["3 Find a seat"] --> st4["4 Study, use"] --> st5["5 Borrow, return"] --> st6["6 Request not held"] --> st7["7 E-resources"] --> st8["8 Leave, after"]
  end
  subgraph PE["🧾 PHYSICAL EVIDENCE"]
    direction LR
    pe1["Hours page, FAQ, brochure"] ~~~ pe2["Register, biometric, token, bag counter"] ~~~ pe3["Carrels, do not reserve notice"] ~~~ pe4["Racks, desktops, signs"] ~~~ pe5["Counter, card, OPAC"] ~~~ pe6["Form, email, no ILL page"] ~~~ pe7["E-journals page, logged in banner"] ~~~ pe8["Exit, security, no-dues slip"]
  end
  subgraph CA["👩‍🎓 CUSTOMER ACTIONS"]
    direction LR
    ca1["❌ Hours only online, no seat count"] --> ca2["❌ Four records at the door"] --> ca3["❌ Hunts for a free seat"] --> ca4["Studies, steps away leaving items"] --> ca5["Issues in under 5 min"] --> ca6["❌ Emails, waits in silence"] --> ca7["Reads on campus, VPN off campus"] --> ca8["Returns token, claims items"]
  end
  subgraph FS["🧑‍💼 FRONTSTAGE ACTIONS"]
    direction LR
    fs1["None, self-service"] ~~~ fs2["👤 Gate staff take bag, give token"] ~~~ fs3["None, notice only"] ~~~ fs4["👤 Helpers find books, staff ask for quiet"] ~~~ fs5["👤 Circulation staff issue, return"] ~~~ fs6["👤 Librarian replies by email"] ~~~ fs7["None, self-service platform"] ~~~ fs8["👤 Security returns items"]
  end
  subgraph BS["⚙️ BACKSTAGE ACTIONS"]
    direction LR
    bs1[" Pages updated, owner unknown"] ~~~ bs2[" Records kept, use unknown"] ~~~ bs3["❌ No seat process, no count"] ~~~ bs4["Reshelving, fault tickets "] ~~~ bs5["LIBSYS loan plus paper card"] ~~~ bs6["❌ Inbox, LAC, vendor, 2 to 3 days"] ~~~ bs7["Licences, IP ranges, statistics"] ~~~ bs8[" Security item store"]
  end
  subgraph SU["🔧 SUPPORT PROCESSES"]
    direction LR
    su1["Web hosting, exam calendar"] ~~~ su2["IT biometric, security agency"] ~~~ su3["CFS furniture, power, cleaning"] ~~~ su4["CFS repairs, IT desktops"] ~~~ su5["LIBSYS vendor, payment gateway"] ~~~ su6["Other libraries, vendors, finance"] ~~~ su7["IT VPN, publishers, eSS"] ~~~ su8["Security, academic clearance"]
  end
  ST ~~~ PE ~~~ CA
  CA == "LINE OF INTERACTION" ==> FS
  FS == "LINE OF VISIBILITY" ==> BS
  BS == "LINE OF INTERNAL INTERACTION" ==> SU
  classDef stage fill:#263238,stroke:#263238,color:#fff
  class st1,st2,st3,st4,st5,st6,st7,st8 stage
  classDef fp fill:#ffcdd2,stroke:#c62828,color:#000
  classDef unk fill:#eeeeee,stroke:#9e9e9e,color:#555,stroke-dasharray:3 3
  class ca1,ca2,ca3,ca6,bs3,bs6 fp
  class bs1,bs2,bs8 unk
```

### 7.2 View 2: full blueprint table (source of truth)

Split into two halves so it fits a screen. Rows follow lectures p19 to 21; the rows under the support layer are the annotations the brief asks for.

**Part A: stages 1 to 4**

|  | **BEFORE** | **DURING** | **DURING** | **DURING** |
|---|---|---|---|---|
| **Stage** | 1 Discover and check hours | 2 Reach and enter | 3 Find a seat | 4 Study and use resources |
| 🧾 **Physical evidence** | Working Hours page (9 AM to midnight, counter 10 AM to 8 PM, reading room 24x7); OPAC; Google | Signboard, glass gates, visitor's register, biometric reader, laptop token, property counter, reading-room register | 54 carrels; "do not reserve seats" notice; bags, books, laptop on empty desks | Carrels, sockets, fans, tube lights; racks with range labels; desktops; "mute your phone" sign; first-aid box; fire poster |
| 👩‍🎓 **Customer actions** | Asks Google or seniors first (7 of 11); reads one or more pages; plans the evening | Writes name, gives fingerprint, gets laptop token, leaves bag, signs again upstairs | Walks the room; finds a free carrel or leaves for elsewhere | Studies own notes; finds a book by call number; uses a desktop; steps away for food or a call, leaving items |
| ━━━ | **━━━ LINE OF INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟨 **Frontstage actions** | No frontstage (self-service pages) | Gate attendant takes the bag and issues the token; guard watches the register | No frontstage; the notice is the only "actor" | Rack helpers find books after a staff search; staff ask anyone talking to be quiet; no one acts on held seats |
| ━━━ | **━━━ LINE OF VISIBILITY ━━━** | ━━━ | ━━━ | ━━━ |
| 🟪 **Backstage actions** | Pages updated by someone; no owner or date on any page | Register, token log and biometric record kept; purpose, reader and retention | No seat process: no limit, round, release or count | Reshelving (who); housekeeping around users; fault reported to CFS or IT |
| ━━━ | **━━━ LINE OF INTERNAL INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟦 **Support processes** | Web hosting ⬜; academic exam calendar ⬜ | IT Biometric/RFID ⬜; security agency ⬜ | CFS furniture, power, cleaning ⬜; academic office opens classrooms in exams ⬜ | CFS repairs ⬜; IT desktops and Wi-Fi ⬜; fire and first-aid roles |
|  |  |  |  |  |
| **Touchpoint type** (lectures p29) | 💻 digital; institutional (rules) | 🏢 physical, 👤 human, 💻 digital | 🏢 physical | 🏢 physical, 👤 human |
| **Phygital handoff** | 💻➜🏢 page to building | 🏢➜👤➜💻 register to staff to biometric | 🏢 only; no handoff exists | 🏢➜👤 rack to helper; 👤➜💻 fault to ticket |
| ❌ **Fail points** | FP1 hours only online, no board at door; FP12 seven front doors | FP2 four records | FP3 held seats; FP4 nowhere to go when full | FP5 code not explained; FP6 fault with no loop; FP3 items hold seat; FP14 nobody named at night |
| ⏳ **Wait points** | none | W1 queue at register and token (4 of 11) | W2 searching for a seat | W3 waiting for a helper |
| 🎯 **Moments of truth** | MOT1 "Is this answer right?" | none | MOT2 seat or no seat | MOT6 is my seat still there; MOT3 is the book on the shelf |
| **Emotion** (evidence) | 🙁 7 of 11 go to Google first | 🙁 6 of 11 | 😣 4 of 11 | 🙂 studying, 🙁 stepping away |
| **Problem level** (lectures p43) | System | Service | Service, rooted in system | Touchpoint (FP5), system (FP6) |
| **Fragments** | SF-16, SF-22, SF-08, SF-33 | SF-01, SF-15 | SF-13, SF-32, SF-09 | SF-06, SF-07, SF-14, SF-26, SF-10, SF-28 |

**Part B: stages 5 to 8**

|  | **DURING** | **DURING** | **DURING** | **AFTER** |
|---|---|---|---|---|
| **Stage** | 5 Borrow and return | 6 Request a paper or book not held | 7 E-resource access | 8 Leave and after |
| 🧾 **Physical evidence** | "CIRCULATION DESK / CHECK-OUT" counter; issue card; ID; biometric; OPAC My Account; overdue email | Book Requisition Form; library@ and librarian@ addresses; **no ILL page** by absence | E-journals page, user guides, "Get VPN details"; platform banner "logged in to IIIT Hyderabad"; "Read" button photos 9, 10 | Token, bag counter, exit; "not responsible for loss" sign; item store at security; no-dues certificate |
| 👩‍🎓 **Customer actions** | Hands over book and ID, fills card, gives fingerprint; reserves on OPAC; returns or renews with the book; pays a fine online and returns the receipt | Emails the librarian for a paper; fills the form for a book; waits | On campus: clicks and reads. Off campus: sets up VPN, connects, or gives up | Returns token, collects bag, leaves at closing; claims a forgotten item next day; gets no-dues when leaving IIITH |
| ━━━ | **━━━ LINE OF INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟨 **Frontstage actions** | Circulation staff issue, return, renew, take receipts, 10 AM to 8 PM | Librarian replies by email; book appears on the shelf | No frontstage (self-service platform) | Gate attendant returns the bag; security checks ownership and returns items; counter issues no-dues |
| ━━━ | **━━━ LINE OF VISIBILITY ━━━** | ━━━ | ━━━ | ━━━ |
| 🟪 **Backstage actions** | LIBSYS loan plus paper card; reservation queue; intimation; overdue email after due date | Download from own subscriptions or ask another institution; copyright call; compile, duplicate check, LAC list, order, accession, catalogue (2 to 3 days) | Licences, IP ranges, usage statistics, user guides | Security collects items at closing; store and log; clearance check |
| ━━━ | **━━━ LINE OF INTERNAL INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟦 **Support processes** | LIBSYS vendor ⬜; IT biometric ⬜; payment gateway and finance ⬜ | Other institutions; vendors; finance; LAC; Help Portal (unused) | IT VPN and network ⬜; publishers ⬜; eSS consortium ⬜ | Security agency ⬜; academic clearance ⬜ |
|  |  |  |  |  |
| **Touchpoint type** (lectures p29) | 👤 human, 🏢 physical, 💻 digital | 💻 digital, 👤 human, institutional | 💻 digital | 👤 human, 🏢 physical, institutional |
| **Phygital handoff** | 🏢➜👤➜💻 book to staff to LIBSYS and paper | 💻➜👤➜💻 email to librarian to PDF, or ➜🏢 print | 💻 only on campus; 💻➜ when VPN fails | 🏢➜👤 store to guard |
| ❌ **Fail points** | FP7 counter hours and hold lapse; FP8 renewal needs the book, reminder late; FP15 receipt by hand | FP9 purchase silent; FP10 ILL invisible | FP11 off-campus failure has no owner; FP12 many front doors | FP13 lost property; FP14 nobody named at night; FP15 no-dues link |
| ⏳ **Wait points** | W7 hold waits for the counter | W4 LAC plus 4 to 8 weeks plus 2 to 3 days; W5 ILL wait | none on campus | W6 next-day claim |
| 🎯 **Moments of truth** | MOT3 leaving with the book (works) | MOT4 the copy arrives | MOT5 off-campus login works | MOT7 getting my things back |
| **Emotion** (evidence) | 🙂 all under 5 min | 🙁 waiting, 🙂 on arrival | 🙂 on campus, 😣 off campus | 🙁 |
| **Problem level** (lectures p43) | Touchpoint | Service | System | Service |
| **Fragments** | SF-02, SF-03, SF-04, SF-18, SF-31, SF-34, SF-35 | SF-17, SF-24, SF-29, SF-30 | SF-08, SF-20, SF-38 | SF-10, SF-12, SF-19, SF-36 |

### 7.3 Fail points, wait points and moments of truth

| ID | Fail point (lectures p22, p24) | Stage ➔ stage | Fragments | Blueprint layer where it starts |
|---|---|---|---|---|
| FP1 | Hours only online, no board at the door | 1 ➔ 3 | SF-16, SF-22, SF-12 | 🟪 backstage (no page owner) |
| FP2 | Four or five entry records | 2 | SF-01, SF-15 | 🟦 support (three units share the tech) |
| FP3 | Held seats, no one acts | 3 ➔ 4 ➔ 3 | SF-13, SF-06, SF-32 | 🟪 backstage (no seat process) |
| FP4 | Full room points nowhere | 3 | SF-09 | 🟦 support (boundary classrooms) |
| FP5 | Call number not explained, shelf may be empty | 4 | SF-07, SF-28 | 🟨 frontstage |
| FP6 | Fault with no library loop | 4 | SF-14, SF-37 | 🟦 support |
| FP7 | Counter shut while building open; hold lapses | 5 | SF-02, SF-03, SF-31 | 🟪 backstage (hours, notice) |
| FP8 | Renewal needs the book; reminder only after due date | 5 | SF-04, SF-34 | 🟪 backstage (LIBSYS settings) |
| FP9 | Purchase request silent from submit to shelf | 6 | SF-29, SF-17 | 🟪 backstage |
| FP10 | Paper request and ILL invisible, one inbox | 6 | SF-30, SF-24 | 🟨↔🟪 no frontstage at all |
| FP11 | Off-campus failure, no owner the user can find | 7 | SF-20, SF-38 | 🟦 support (IT) |
| FP12 | Seven front doors, no onboarding | 1, 7 | SF-08, SF-33 | 🟨 frontstage |
| FP13 | Lost property, no daytime route | 8 | SF-19 | 🟪 backstage (security store) |
| FP14 | Nobody named at night or in an emergency | 4, 8 | SF-10, SF-26, SF-27 | 🟦 support |
| FP15 | Fine receipts and no-dues by hand | 5, 8 | SF-35, SF-36 | 🟪 backstage |

| ID | Wait point (bottleneck) |
|---|---|
| W1 | Queue at the register and token |
| W2 | Walking the room for a free seat |
| W3 | Waiting for a helper to find the book |
| W4 | LAC meeting, then 4 or 6 to 8 weeks, then 2 to 3 days |
| W5 | ILL wait, length unknown |
| W6 | Next-day claim for forgotten items |
| W7 | Hold waits for the counter to open |

| ID | Moment of truth | Today |
|---|---|---|
| MOT1 | "Is it open and are there seats?" | No seat count or door board |
| MOT2 | Seat or no seat | Fails for some in exams |
| MOT3 | Book in hand | Works once found |
| MOT4 | The paper arrives | Works, if you knew to ask |
| MOT5 | Off-campus login works | Unknown; no help route if not |
| MOT6 | My seat and things are still there | Works by luck; nobody guards or releases |
| MOT7 | I get my forgotten things back | Next day, steps unwritten |

### 7.4 Emotional curve across the blueprint

```mermaid
journey
  title One student across the eight stages, team estimate 1 low to 5 high
  section Before
    Check hours, online only, no seat count: 3: Student
  section During
    Four records at the door: 2: Student, Gate staff
    Hunt for a free seat in exams: 1: Student
    Study own notes: 4: Student
    Step away leaving items: 2: Student
    Issue a book in under 5 minutes: 4: Student, Circulation staff
    Email for a paper and wait: 2: Student, Librarian
    Paper arrives as a PDF: 4: Student, Librarian
    Read online on campus: 4: Student
    VPN fails off campus: 1: Student, IT
  section After
    Claim a forgotten item next day: 1: Student, Security
```

The curve dips at every point where a backstage owner is missing (hours, seat, VPN, lost items) and rises where a person or a system actually acts (the counter, the librarian's email, IP login). The book's dramatic-arc reading applies: low emotion at a moment of high engagement needs attention first (This Is Service Design Doing, local PDF p81). Here that's the exam-week seat.

### 7.5 View 3: stage detail, issue at the counter

The stage that works, drawn so the redundant manual handoffs show (lectures p22).

```mermaid
sequenceDiagram
  autonumber
  actor S as 👩‍🎓 Student
  box rgba(255,193,7,0.15) FRONTSTAGE
    participant C as 🧑‍💼 Circulation staff
    participant BIO as 👆 Biometric reader
  end
  box rgba(126,87,194,0.15) BACKSTAGE
    participant LMS as ⚙️ LIBSYS circulation
    participant CARD as 🗂️ Paper card file
  end
  box rgba(30,136,229,0.15) SUPPORT
    participant IT as 💻 IT Biometric and RFID
    participant MAIL as 📧 Email
  end
  rect rgba(128,128,128,0.04)
    Note over S,C: DURING, 10 AM to 8 PM only
    S->>C: Book and ID card
    C->>CARD: Card filled with roll number
    C->>LMS: Issue entered, RFID tag read
    S->>BIO: Fingerprint
    BIO->>IT: Record stored
    Note over CARD,IT: ❌ Same loan kept two or three ways, SF-18
    C-->>S: Book and ID back, due date form
    Note over S,C: 🎯 MOT3 under 5 minutes for everyone
  end
  rect rgba(128,128,128,0.10)
    Note over S,MAIL: AFTER
    LMS->>MAIL: Overdue notice only after due date
    MAIL-->>S: Email
    Note over LMS,S: ❌ FP8 no pre-due reminder, renewal needs the book
  end
```

The other stage-detail diagrams are in section 6: entry (SF-01), seat (SF-13), hours (SF-16), counter hours and holds (SF-02), acquisition (SF-17), ILL (SF-30), VPN (SF-20), lost property (SF-19).

### 7.6 Handoff register (lectures p24 "key handoffs")

| ID | From ➜ to | What passes | Line crossed | Type | If it fails | Owner |
|---|---|---|---|---|---|---|
| H1 | Library pages ➜ student | Hours and rules | Interaction | 💻➜👤 | Wrong plan, FP1 |  |
| H2 | Exam calendar ➜ library ➜ security and CFS | Extended hours, night cover | Internal interaction | 💻➜👤 | No dated notice, no night owner |  |
| H3 | Student ➜ gate ➜ records | Identity, laptop, bag | Interaction, then visibility | 🏢➜👤➜💻 | Queue, lost token, FP2 |  |
| H4 | Notice ➜ nobody | Seat rule | Interaction only | 🏢➜ | Held seats stay held, FP3 |  |
| H5 | Reading room ➜ library office | Seat demand | Visibility | 🏢➜ | "Everything is fine", SF-32 |  |
| H6 | Student ➜ staff ➜ CFS or IT | Fault report | Visibility, internal interaction | 👤➜💻 | Stays broken, FP6 | CFS, IT |
| H7 | OPAC ➜ helper ➜ rack | Call number | Interaction | 💻➜👤➜🏢 | Book not found, FP5 | Helpers |
| H8 | Counter ➜ LIBSYS, card, biometric | Loan | Visibility, internal | 👤➜💻🏢 | Hidden staff time | Circulation |
| H9 | LIBSYS ➜ student | Hold ready, due date | Visibility | 💻➜👤 | Hold lapses, fine, FP7, FP8 | Circulation |
| H10 | Requester ➜ acquisition ➜ LAC ➜ vendor ➜ cataloguing ➜ requester | Purchase request and status | All three | 💻➜👤➜🏢 | Silence, FP9 | Acquisition |
| H11 | User ➜ librarian ➜ other institution ➜ user | Paper request | All three | 💻➜👤➜💻 | Never asked, FP10 | Librarian |
| H12 | User ➜ VPN ➜ publisher; failure ➜ ? | Access | Internal interaction | 💻➜ | Gives up, FP11 | IT |
| H13 | Security ➜ store ➜ owner | Forgotten item | Visibility | 🏢➜👤 | Lost, FP13 | Security |
| H14 | Payment gateway ➜ student ➜ counter | Fine receipt | Interaction | 💻➜👤➜🏢 | Unrecorded payment, FP15 | Circulation |

### 7.7 Did we design a service or map a system?

Lecture 2 asks this directly (Lecture_2 p9). The honest answer: so far we've mapped a system. The blueprint shows the library as one node in a network of units it doesn't control. Of fifteen fail points, five start in the support layer (FP2, FP4, FP6, FP11, FP14) and seven in the library's own backstage. Only two start in the frontstage. That's why the improvements in section 10 mostly add an owner, a log or a route behind an existing touchpoint, instead of a new touchpoint in front.

---

## 8. Benchmarking against libraries around the world

Benchmarking is one of the course's research steps (lectures p34 to 35, p45). We looked at how 20 academic libraries run the services IIITH runs, with Indian peers first. Desk research, 29 Nov 2026, building on research/12, research/15 and deliverables/09.

> [!NOTE]
> Benchmarks show a mechanism that worked somewhere, not proof that it fits IIITH.

The library already benchmarks in person: IIITH's librarians visit other libraries to improve the current processes, and other institutions send groups, such as MLISc students, to see how IIITH's library runs (section 4.7). The desk research below adds to those visits.

### 8.1 Comparison matrix

| Service area | IIITH now | IIT Delhi | IIIT Delhi | IIT Hyderabad | Ashoka | IIM Ahmedabad | NTU / NUS | DTU (Denmark) | Stanford / MIT | Strathclyde (UK) |
|---|---|---|---|---|---|---|---|---|---|---|
| Hours | Library Mon-Sat 9 AM to midnight (1 AM in exams; Sun/holidays 10 AM to 5 PM); counter 10 AM to 8 PM; 54-seat reading room 24x7 | Reading 8 or 9 AM to 3 AM; 24 hrs in end-sem exams | Several floors 24/7 | Reading 9 AM to 1:50 AM; ground floor 24x5 | 24x7 except Friday night | 24x7 | NUS: some spaces 24/7 by card | Building 24/7 by card + PIN; staffed 9 to 18 | Stanford: all-night space 5 nights, ID only | Not checked |
| Entry | Register + biometric + laptop token; property counter | Property counter; alumni barred in exams | Not checked | Not checked | Not checked | Kiosk slip shown at security desk | Card door to separate 24/7 entrance | Card + 4-digit code after hours | Clear at midnight, readmit ID holders | App has digital student card |
| Seats | Sign says don't reserve; no backstage | Leave over about 1 hr and seat may be reassigned | "Occupancy" menu item | Not checked | 520+ seats, outlet at every station | Not checked | NTU: over 75% free seating, 15-min QR check-in for the rest | Not checked | Not checked | Live occupancy in app |
| Group vs silent | Silent library; no group room; noise not a problem | Not checked | Carrels, quiet, group, bookable rooms | Discussion rooms | Quiet zones, group rooms, cabins | Discussion rooms and pods | NTU 23 pods | Not checked | Stanford bookable group rooms | Noisy area made a group zone |
| Holds | On loan only, max 2, 24-hr pickup | Not checked | Online hold | Koha hold, 24 working hours | Not checked | Not checked | Not checked | Not checked | MIT: 24/7 lockers, 5 business days, no fines | 98% priority items in 1 working day |
| Self-check, book drop | RFID since 2018, but card + ID + biometric reported | Kiosk and book drop round the clock | 24/7 book drop | Not on how-to page | Self-check kiosks | Kiosk 24 hrs, email receipt | Not checked | Not checked | MIT lockers with book drops | Kiosks |
| ILL | Exists informally, undocumented | Other IITs, Delhi libraries, DELNET, cost recovery | DELNET search + online form | "Borrow from other libraries", no procedure | ILL listed | Not checked | Not checked | Not checked | Not checked | ILL opened to all students (2025) |
| Off-campus | VPN | Remote login | IdP portal, VPN as backup | VPN + identity portal | Portal and app | MyLOFT | Not checked | Not checked | Not checked | Not checked |
| Theses | Reference only; counts disagree | Theses not lent | Open repository (DSpace) | Not on how-to page | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked |
| Feedback loop | Email; Help Portal 0 tickets | Not checked | Not checked | Feedback how-to | Not checked | Not checked | Not checked | Not checked | Not checked | 58-item "You said, we did" log, 2021 to 2026 |
| Staffing | 6 listed staff; counter to 8 PM | Not checked | Not checked | Not checked | Not checked | Circulation 9 AM to 10 PM | Not checked | Staff 9 to 18; unstaffed at night | Library + security on site at night | Enquiries to 19:00 |

### 8.2 Key numbers

| Number | What it is | Tag |
|---|---|---|
| 1 hour | IIT Delhi: leave your seat "about one hour or longer" without your things and it may be reassigned; items left overnight may be cleared |  |
| 75% | NTU humanities library keeps more than 75% of seats free seating; bookings need a QR check-in within 15 minutes |  |
| 879 responses, 95% | Melbourne student union survey (Aug 2025) wanting a 24/7 library space |  |
| 409 students, 39 staff, 20+ unreplaced retirements | IIT Bombay survey asked for longer hours and more seats; staff losses ended the 1 AM exam opening |  |
| Rs 11,500 + 18% GST a year, Rs 5,000 once | DELNET membership, 10,286 member libraries |  |
| 72 h / 24 h | Subito document delivery, normal and express |  |
| 24 weekday hours, about 10 h average, 97% fill | RapidILL commitment and vendor-reported figures | vendor |
| 5 business days, no fines | MIT holds lockers |  |
| 98% in 1 working day | Strathclyde priority print items, against a 96% target |  |
| 58 items | Strathclyde's dated "You said, we did" log, 2021 to 2026 |  |
| About 14% | Rutgers locker pickups that happened after hours |  |
| 15 + 10 students | Michigan's study-space finder research before launch |  |

### 8.3 What the best do, what fails, and what it means here

| Area | What peers do | What fails elsewhere | Takeaway for IIITH | Fragments |
|---|---|---|---|---|
| **Hours** | Three models: whole building 24x7 (IIM Ahmedabad, Ashoka); unstaffed building by card and PIN (DTU); one zone open at night (IIT Hyderabad 24x5 ground floor, Stanford clear-and-readmit with security). Exam-only 24x7 is common in India (IIT Delhi) | Staffing caps hours (IIT Bombay); long hours without data (Strathclyde declined year-round 24/7); building open, help absent (LSE) | IIITH is already "one zone at night". The gap isn't hours, it's one published answer and a written night arrangement. Count headcount by hour for two exam weeks before asking for more | SF-16, SF-10, SF-22 |
| **Entry** | One credential at the door, lockers or free bags for belongings (DTU, Michigan, Cambridge) | IIM Ahmedabad's kiosk slip shown to security repeats a machine record with a human check | No benchmark asks for three proofs. Ask which record the library actually uses afterwards | SF-01, SF-15 |
| **Seats** | IIT Delhi's written one-hour rule; NTU partial booking with check-in; Michigan's tested space finder | Nankai's credit-point penalties and seat resale in China: scarcity plus booking turns seats into property | Don't build booking. Copy IIT Delhi: one written time limit and a named person who acts on it. Keep most seats free | SF-13, SF-32 |
| **Group vs silent** | Waterloo colour zones with staff monitoring; Strathclyde zoned to match behaviour | Signs alone don't hold (LSE study) | Noise isn't a problem at IIITH (section 6.7). Nothing to fix now; new-building question only | n/a |
| **Holds** | IIT Hyderabad 24 working hours; MIT 5 days, email, no fines | Lockers are a convenience, not a fix (Rutgers 14% after hours) | The weak point is the undocumented notice, not the window. Email notice and a holds shelf | SF-03, SF-31 |
| **Self-check, book drop** | IIT Delhi kiosk and drop round the clock; IIIT Delhi 24/7 drop cleared next working day; IIM Ahmedabad email receipts | Broken or badly placed machines (Guelph, Kansas State) | A 24-hour book drop with an email receipt is the smallest step and needs no kiosk decision | SF-02 |
| **ILL** | IIT Delhi: other IITs, DELNET, cost recovery; IIIT Delhi: DELNET form; Subito and RapidILL publish turnaround | No Indian page publishes a turnaround or a tracker | IIITH is where most Indian peers are, minus the page and form. Add a page, a form, a stated reply target and a status email | SF-30, SF-24 |
| **Off-campus** | IdP portals, Shibboleth, OpenAthens, MyLOFT, RemoteXs at IIIT Delhi, IIIT Bangalore, BITS, IIM Ahmedabad, ISB; INFED is the national federation | No independent evidence that LibKey raises use | IIITH and IIT Hyderabad still lean on VPN. Login method is an IT decision; the library owns a one-page "reading from home" guide | SF-20 |
| **Theses** | IIIT Delhi open DSpace repository; Shodhganga deposit under UGC 2016 PhD rules | n/a | An open repository fixes discovery and gives one count. Ask whether Shodhganga deposit applies | SF-21 |
| **Onboarding** | NCSU "Top 10 things" page and welcome PDF; NUS quests and tours | Escape-room orientations are liked, learning not measured | A one-page top 10 given out in induction week | SF-33 |
| **Feedback** | Strathclyde's dated log: 132 sockets (2022), quieter keyboards by vote, QR noise reports, security fix for early closures | n/a | 0 Help Portal tickets can mean "fine" or "nobody knows where to say it". Small fixes make a credible loop | SF-23, SF-32 |
| **Facilities and safety** | CMU restroom QR cleaning requests; Bath: security logs people who may struggle with stairs, refuge areas, first aiders at the desk; Warwick: refuge points, weekly alarm test, PEEPs; Michigan night wellness checks | IIT Bombay's washroom fix still unfinished months later | The library can't fix things itself, but it owns the front door of the report: a QR or paper "report a problem" per zone and a posted night contact | SF-14, SF-26, SF-27 |
| **Staffing** | DTU and LSE unstaffed nights; Stanford staff plus security; NCSU student assistants 6 to 12 hours a week; IIT Bombay interns | Retirements unreplaced (IIT Bombay) | Six staff can't cover nights. Paid student assistants or interns are the realistic Indian lever | SF-10, SF-02 |

### 8.4 Indian context: what's realistic

- **ONOS (One Nation One Subscription).** Phase 1 began 1 January 2025: about Rs 6,000 crore for 2025 to 2027, 13,000+ journals from 30 publishers, about 6,380 government institutions. Access is by campus IP on site and INFED off campus. Private institutions weren't eligible in Phase 1. On 9 Sept 2026 the Centre was "considering" Phase 2 for private and deemed universities, with consultation registration closing 18 Sept 2026; no fee or date announced. **For IIITH:** don't assume eligibility. Ask the librarian whether IIITH registered. If ONOS comes, INFED login likely comes with it, which is one more reason to write the off-campus guide around federated login and not only VPN.
- **e-ShodhSindhu.** IIITH buys through the eSS consortium. INFED doesn't propose to charge eSS core members.
- **DELNET.** About Rs 13,600 a year with GST plus Rs 5,900 once. The cheapest formal ILL network open to IIITH today.
- **People, not kit, are the constraint** (IIT Bombay). Affordable at IIITH's size: card entry (biometric and RFID already exist), one 24-hour book drop, DELNET, paid student assistants or interns for evenings, QR or paper report stickers, one rules-and-hours page. Not realistic now: automated storage, full seat booking, networked lockers, staffed 24x7.
- **Realistic models:** IIIT Delhi (24/7 spaces, DELNET form, IdP, open repository) and IIT Hyderabad next door (24x5 ground floor, Koha hold, identity portal). Ashoka and IIM Ahmedabad show what a well-funded private campus does. Western examples are for mechanisms: Stanford's clear-and-readmit, MIT's locker rules, DTU's card plus PIN, Strathclyde's log.

<details>
<summary><b>Benchmark sources</b> (58, with V or S status)</summary>

| # | Source | Used for |
|---|---|---|
| 1 | https://www.inflibnet.ac.in/activities/onos.php | ONOS scale, IP + INFED access |
| 2 | https://theprint.in/india/one-nation-one-subscription-phase-1-access-to-13k-journals-for-over-6k-institutes-from-1-january/2396743 | ONOS start date, Rs 6,000 cr |
| 3 | https://organiser.org/2026/09/09/379590/bharat/one-nation-one-subscription-2-0-private-universities-may-soon-gain-access-to-over-13000-global-journals/ | Phase 2 consultation |
| 4 | https://onos.gov.in/faq | Private not eligible in Phase 1 |
| 5 | https://delnet.in/overview.html | DELNET fees, members |
| 6 | https://library.iitd.ac.in/page/ill/ | IITD ILL |
| 7 | https://library.iitd.ac.in/page/library-rules-regulations/ | IITD hours, kiosk, seat rule |
| 8 | https://library.iitd.ac.in/announcements/24x7-library-timings/ | IITD exam 24x7 |
| 9 | https://libweb.iiitd.ac.in/services | IIITD 24/7, book drop, DELNET form, IdP, repository |
| 10 | https://library.iith.ac.in/how-tos/ | IITH VPN, hold |
| 11 | https://library.iith.ac.in/timings/ | IITH 24x5 |
| 12 | https://library.ashoka.edu.in/ | Ashoka 24x7, seats, kiosks, ILL |
| 13 | https://library.iima.ac.in/facilities.html | IIMA 24x7, book drop, MyLOFT |
| 14 | https://library.iima.ac.in/kiosk.html | IIMA kiosk |
| 15 | https://insightiitb.org/central-library-issues-and-admin-response/ | IITB survey, staff |
| 16 | https://iiitb.ac.in/library-collection | IIITB Shibboleth |
| 17 | https://www.isb.edu/en/research-thought-leadership/initiatives/learning-resource-centre/LRC-FAQs.html | ISB RemoteXs |
| 18 | https://www.isb.edu/learning-resource-centre | ISB hours |
| 19 | https://library.bits-pilani.ac.in/misc/faq | BITS OpenAthens, 1 AM exams |
| 20 | https://library.iisc.ac.in/library-service | IISc SSO, etd@IISc |
| 21 | https://www.bibliotek.dtu.dk/en/about-and-contact/opening-hours | DTU card + PIN |
| 22 | https://www.aalto.fi/en/news/early-and-evening-access-to-harald-herlin-learning-centre | Aalto card entry |
| 23 | https://www.lse.ac.uk/library/using-the-library/opening-hours | LSE hours |
| 24 | https://library.stanford.edu/news/green-east-after-hours-study-now-open-all-night-5-nights-week | Stanford clear-and-readmit |
| 25 | https://www.lib.umich.edu/about-us/policies/building-access-policy | Michigan access, sleeping, emergencies |
| 26 | https://www.lib.umich.edu/hours | Shapiro card hours |
| 27 | https://blogs.lib.umich.edu/tiny-studies/helping-students-find-study-space-through-iterative-research-and-design | Michigan space finder |
| 28 | https://umsu.unimelb.edu.au/pageassets/make-difference/education-public/campaigns/24-7_study_space/final-paper-1.pdf | Melbourne survey |
| 29 | https://www.monash.edu/library/about/news/2025/new-247-study-space-pilot-set-to-kick-off-at-the-matheson-library | Monash pilot |
| 30 | https://www.library.unsw.edu.au/about-unsw-library/opening-hours | UNSW exam 24/7 |
| 31 | https://nus.edu.sg/nuslibraries/spaces/24-hour-study-spaces | NUS 24/7 spaces |
| 32 | https://libfaq.ntu.edu.sg/faq/276211 | NTU seat booking |
| 33 | https://enlib.nankai.edu.cn/25606/list.htm | Nankai penalties |
| 34 | https://www.timeshighereducation.com/news/rent-desk-space-chinese-university-libraries | Seat resale |
| 35 | https://library.hkust.edu.hk/blog/2025/02/11/pplcounting-2025 | HKUST gate counters |
| 36 | https://uwaterloo.ca/lib/services/study-zones-davis-centre-library | Waterloo zones |
| 37 | https://www.lib.cam.ac.uk/node/18702 | Cambridge Spacefinder |
| 38 | https://www.lib.cam.ac.uk/register/university-library-usage | Cambridge card, lockers |
| 39 | https://libguides.cam.ac.uk/accessibility/borrowing | Cambridge accessibility |
| 40 | https://libraries.mit.edu/?p=32948 | MIT lockers |
| 41 | https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid | Strathclyde log |
| 42 | https://tu-freiberg.de/en/node/5212 | Subito |
| 43 | https://knowledge.exlibrisgroup.com/RapidILL/Product_Documentation/Rapid_Workflow/015Service_Expectations | RapidILL commitment |
| 44 | https://igelu.org/wp-content/uploads/2025/10/Room13_Monday_RapidILL-Product-Conversation.pdf | RapidILL figures (vendor) |
| 45 | https://infed.inflibnet.ac.in/about | INFED |
| 46 | https://refeds.org/wp-content/uploads/2019/06/UpdatedTNC19_INFED.pdf | INFED for eSS members |
| 47 | https://www.inflibnet.ac.in/downloads/brochure/shodhganga.pdf | Shodhganga |
| 48 | https://addons.mozilla.org/addon/libkey-nomad/ | LibKey Nomad |
| 49 | https://www.lib.ncsu.edu/orientation | NCSU top-10 page |
| 50 | https://libguides.nus.edu.sg/new2nus | NUS orientation |
| 51 | https://www.cmich.edu/blog/university-libraries/2026/09/29/help!-who-can-i-contact-for-this | CMU restroom QR |
| 52 | https://qmul.libanswers.com/faq/267745 | QMUL report a problem |
| 53 | https://www.bath.ac.uk/guides/library-safety-procedures/ | Bath safety procedures |
| 54 | https://warwick.ac.uk/services/library/using/accessibility/safety | Warwick refuge points |
| 55 | https://www.lib.ncsu.edu/node/65442 | NCSU Maker Studio |
| 56 | https://technicianonline.com/?p=98098 | Hunt makerspace closed |
| 57 | https://careers.insidehighered.com/job/2201413/natural-resources-library-student-assistant/ | NCSU student assistants |
| 58 | https://library.iitd.ac.in/page/about-us/ | IITD RFID since 2010 |

Gaps: no Indian library publishes ILL turnaround or usage numbers; no evaluation of the Monash pilot; no independent evidence for LibKey; no night-staffing numbers for any Indian library.

</details>

---

## 9. What IIITH's own research could add

The library sits on a campus full of labs working on documents, languages, sensing and accessibility. This section maps that work onto the library's fragments, under rules that stop the library becoming a testbed for watching students. Desk research, 29 Nov 2026 (research/17, building on research/14). No lab has been asked to partner yet, so every pilot below is.

> [!NOTE]
> Drawn from IIITH lab pages, papers on arXiv and Hugging Face, and the IIITH blog.

### 9.1 Summary

| # | Lab or centre | Relevant work | Library problem it helps | Pilot idea | Maturity | Main risk |
|---|---|---|---|---|---|---|
| 1 | CVIT + NLTM OCR consortium | Printed OCR for 22 Indic languages; handwritten and scene-text OCR for 13 each; 305 APIs, 65 datasets | Theses discovery (SF-21) | OCR title pages, abstracts and contents of 50 print-only theses into OPAC records | Released APIs | Who runs it after the student leaves; author consent |
| 2 | BharatGen at IIITH (Patram) | Patram-7B-Instruct document VLM, Apache 2.0, English only so far | "Ask the rules" exposes contradictions (SF-16) | Ask it the 30 most common desk questions over the manual and rules; score by hand | Released weights | Confident wrong answers; must never touch licensed e-content |
| 3 | CVIT + Product Labs (Drishti, Akhar, SignPlug) | Drishti audiobook and Braille platform, Jan 2026; Akhar Braille word processor; SignPlug ISL avatar plugin, 89% of sentences understood | Accessibility (SF-27) | SignPlug on the FAQ and rules pages, tested with deaf students; Braille rule sheet via Akhar | Drishti early deployed; others prototype | Copyright; no facial grammar yet |
| 4 | CVIT scene text (IndicSTR12) | 27K+ word images, 12 languages | Shelf order (SF-28) | Can a model read spine call numbers on 10 shelves? Compare with an RFID sweep | Released datasets | Wrong domain; photograph shelves after hours only |
| 5 | LTRC (MT, speech) | BhashaVerse MT across 36 Indian languages, Dec 2024; speech lab | Rules only in English (SF-33) | Telugu and Hindi answers to five fixed questions, staff-approved | Released / prototype | Mistranslated rules; voice is personal data |
| 6 | IREL | Multi-document summarisation since 2005, cross-language search; XAlign | Thesis abstracts in plain and regional language | 20 abstracts summarised, supervisors approve | Paper / prototype | Misstated findings |
| 7 | Data Sciences and Analytics Centre | Paper2vec, citation-network recommenders, aim-method-result graphs | "Similar IIITH theses" when ILL isn't known | Graph of theses metadata for one centre | Paper | Use catalogue metadata only, never borrowing history |
| 8 | Smart City Living Lab + SA4S | oneM2M campus IoT, 291 to 370+ nodes; Smart Spaces counts people and adjusts AC | Seat demand invisible (SF-32) | Two library zones on the existing platform, door counters and CO2 only | Deployed on campus; library | Camera-based crowd counting exists in another vertical and must be excluded |
| 9 | SPCRC IoT | Calibrated low-cost noise nodes, R² 0.937; AirIoT | Comfort; noise is not a problem today | Optional: level-only sound band per zone, only if noise ever becomes a pain | Prototype | Microphones read as recording |
| 10 | Centre for IT in Building Science | Lighting, daylight, comfort research | Reading comfort, new-building brief | Lux walk at 20 desks, noon and 10 PM | Paper / lab; activity | Centre may be smaller now |
| 11 | SERC usability lab + HCD | Usability lab with observer rooms | OPAC and page confusion (SF-08) | 6 students, two tasks, think-aloud | Facility | Needs a library owner to act |
| 12 | Perception and Cognition lab + BCCL | Eye tracking of attention and decisions | Do students notice signs? | Lab-only study of the floor map and rule sheet with volunteers | Paper / lab | Must never move into the library |
| 13 | CSTAR + PreCog (privacy) | Security and privacy research; home-location inference from check-ins | Every data idea can drift into surveillance | One-page privacy review before any sensor install | Org / paper | Advice only |
| 14 | IRINS (library is nodal) | Expert search, ORCID, citations | "Find an IIITH expert" (RP-46) | Link IRINS from thesis records and OPAC | Deployed | Faculty profile quality |
| 15 | iHub-Data, KCIS, RCTS, Product Labs, CIE | Fellowships, problem-posing model, product route | People and money to maintain pilots | Post two library problems in the next call | Org | Projects end with funding |
| 16 | Lab for Spatial Informatics | Web-GIS; no indoor work found | Floor map (SF-07) | Student project, library maintains | Org | Weakest match |

### 9.2 Research-to-service map by journey stage

| Stage | Student need | IIITH work | Service element | Fragment |
|---|---|---|---|---|
| Before: learn what exists | Does IIITH hold a thesis on my topic? | NLTM OCR, Pudi graphs, IRINS | Searchable abstracts, "similar theses", supervisor link | SF-21, SF-08 |
| Before: learn what exists | Understand rules in my language | BhashaVerse MT, speech, IREL summaries | Checked Telugu and Hindi rule sheet; voice answers to five fixed questions | SF-33 |
| Before: learn what exists | Read the website as a deaf or blind student | SignPlug, Akhar, Drishti | ISL plugin on FAQ and rules; Braille rule sheet; audiobook requests | SF-27 |
| Before: learn what exists | Answers that don't contradict each other | Patram as a contradiction finder | Fix conflicting rules before any chatbot | SF-16 |
| Before: decide | Is it worth going now? | Living Lab platform | Zone-level busy display, totals only | SF-32 |
| Before: decide | Is the OPAC usable? | SERC usability lab, PAC eye tracking in the lab | Fixed pages, tested before launch | SF-08 |
| During: find | Find the shelf | LSI (weak), lab-tested map | Floor map at entrance and on phone | SF-07 |
| During: find | Book where the catalogue says | Scene text, RFID already owned | After-hours shelf-order check | SF-28 |
| During: not held | Book or paper not held | Pudi recommenders, IRINS | "Related IIITH theses", "ask an IIITH expert" as a stopgap | SF-30 |
| During: use | Use a print thesis | OCR, Patram, summaries | Read abstract and summary before requesting print | SF-21 |
| During: study | Comfortable light and air | CBS lux walk, CO2 nodes | Comfort readings into the new-building brief | SF-14 |
| During: study | Accessible seat and format | Drishti, Akhar | Formats on request; accessible seats (RP-38) | SF-27 |
| After: deposit | Deposit my own thesis | OCR, summaries | Deposit flow captures abstract and approved summary | SF-21 |
| After: feedback | Tell the library what didn't work | SERC usability, RCTS problem-posing | Problems published as open briefs for student projects | SF-23 |
| After: see change | See what changed | Living Lab aggregates | Semester totals page (RP-44) | SF-39 |

### 9.3 The library as a living lab: governance and privacy

```mermaid
flowchart LR
  P["Lab proposes a library pilot"] --> C{"Allowed by the<br/>library research charter?"}
  C -- "Banned list" --> X["❌ Stop<br/>cameras, face or gait recognition,<br/>Wi-Fi or Bluetooth logging,<br/>links to entry logs, seat-level identity,<br/>stored audio, gaze in public spaces,<br/>robots on licensed e-resources"]
  C -- "Allowed by default" --> A["Aggregate counters, CO2, temperature, lux,<br/>level-only sound, lab usability tests,<br/>IIITH-owned documents with consent"]
  A --> R["One-page agreement<br/>named library owner, data, storage,<br/>retention, maintainer, exit plan"]
  R --> PR["Privacy review<br/>by CSTAR or PreCog faculty"]
  PR --> E{"Studies with people?"}
  E -- "Yes" --> EC["Institute ethics process "]
  E -- "No" --> LAC["LAC approves"]
  EC --> LAC
  LAC --> S["Signs at each sensor, public log of studies,<br/>one zone with no sensors at all"]
  S --> REV["Annual review"]
  classDef stop fill:#ffcdd2,stroke:#c62828,color:#000
  classDef unk fill:#eeeeee,stroke:#9e9e9e,color:#555,stroke-dasharray:3 3
  class X stop
  class EC unk
```

- **One library research charter**, approved by the LAC, which already meets to approve plans. It lists allowed and banned studies and who signs off.
- **Privacy by design.** Aggregate at the device so only zone totals leave it. Use coarse 15-minute bins, because PreCog's location-inference work shows how timestamps single people out. Never join sensor data with LIBSYS borrowing records or entry logs. Recommenders use catalogue metadata only.
- **Consent and transparency.** Signs at each sensor saying what it measures and what it doesn't, with a link to the privacy review. Opt-in only for anything personal (voice samples, user tests, accessibility formats). At least one zone with no sensors, so nobody has to be measured to use the library. A public log of active studies with end dates.
- **Ethics.** Whether IIITH has a standing ethics committee for campus studies like these is; the library should ask the Dean R&D office.
- **Channels.** Course projects (three to five problem briefs a semester), honours projects, KCIS, iHub-Data and Product Labs calls, and a product route through Product Labs or CIE with a maintenance agreement.
- **Order of work.** First, no new tech: usability test, lux walk, privacy review, IRINS links, ask about an existing full-text thesis repository. Next, low risk: abstract OCR, SignPlug and Akhar on rule pages, checked translations, Patram as a contradiction finder. Then, with governance in place: zone display with door counters and CO2. Later: similar-theses graph, voice answers, shelf-order check.

> [!NOTE]
> Nothing here is a commitment from any lab yet. Cannot confirm yet: whether IIITH already has a public full-text thesis repository, CBS's current state, whether SignPlug, Akhar or the voice assistant are released, whether the Living Lab still runs camera counting or has any sensor inside the library, and whether an ethics committee reviews studies like these.

<details>
<summary><b>IIITH research sources</b> (59)</summary>

| # | Source | URL |
|---|---|---|
| 1 | NLTM OCR consortium home | https://ilocr.iiit.ac.in/ |
| 2 | NLTM OCR, Special Education Symposium report | https://ilocr.iiit.ac.in/blog/special-education-symposium/ |
| 3 | IndicSTR12 arXiv | https://arxiv.org/abs/2403.08007 |
| 4 | IIIT-IndicSTR-Word | https://cvit.iiit.ac.in/usodi/istr.php |
| 5 | IndicSTR12 CVIT paper PDF | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2023/IndicSTR12-A-Dataset-for-Indic-Scene-Text-Recognition.pdf |
| 6 | Minesh Mathew PhD thesis | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/Thesis/Phd/Minesh-Mathew/minesh_post_defense_thesis_jan26.pdf |
| 7 | ICDAR 2024 handwritten VQA competition | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2024/Competition_on_Recognition_and_VQA_on_Handwritten_Documents.pdf |
| 8 | IIITH blog, BharatGen and Patram | https://blogs.iiit.ac.in/?p=28764 |
| 9 | Patram-7B-Instruct model card | https://huggingface.co/bharatgenai/patram-7b-instruct |
| 10 | Analytics India Mag, Patram | https://analyticsindiamag.com/ai-news-updates/iiit-hyderabad-launches-patram-indias-first-vision-language-foundational-model-for-docs |
| 11 | IIITH blog, Drishti Library | https://blogs.iiit.ac.in/?p=29687 |
| 12 | CVIT blog, accessibility | https://cvit.iiit.ac.in/news-updates/blog/reimagining-accessibility-through-ai-and-language-technologies |
| 13 | Deccan Chronicle, SignPlug | https://www.deccanchronicle.com/technology/in-other-news/iiit-h-develops-accessibility-tool-for-hearing-impaired-2005482 |
| 14 | LTRC home | https://ltrc.iiit.ac.in/ |
| 15 | Bhashini speech consortium | https://www.iitm.ac.in/donlab/indictts/resource/NptelTechCourpus/overview |
| 16 | IEEE Access, Telugu ASR | https://doaj.org/article/2daaf9e5d5354b95896da164d4dcbfe7 |
| 17 | IREL home | https://irel.iiit.ac.in/ |
| 18 | Vasudeva Varma research areas | https://irel.iiit.ac.in/vasu/research.html |
| 19 | XAlign arXiv | https://arxiv.org/pdf/2202.00291v2.pdf |
| 20 | XF2T, INLG 2023 | https://aclanthology.org/2023.inlg-main.2.pdf |
| 21 | Summaformers record | https://web2py.iiit.ac.in/research_centres/publications/view_publication/inproceedings/1652 |
| 22 | Vikram Pudi faculty page | https://www.iiit.ac.in/faculty/~vikram |
| 23 | Pudi research synopsis | https://faculty.iiit.ac.in/~vikram/ResearchSynopsis.pdf |
| 24 | Ganguly thesis record | https://web2py.iiit.ac.in/research_centres/publications/view_publication/mastersthesis/672 |
| 25 | Agarwal thesis record | https://web2py.iiit.ac.in/research_centres/publications/view_publication/mastersthesis/947 |
| 26 | Living Lab research page | https://smartcitylivinglab.iiit.ac.in/research/ |
| 27 | Living Lab Smart Spaces | https://smartcitylivinglab.iiit.ac.in/research/focus_area/smartspaces |
| 28 | IIITH, A Smart Space For Exploring Urban City Solutions | https://www.iiit.ac.in/?p=16848 |
| 29 | IIITH blog, crowd monitoring | https://blogs.iiit.ac.in/?p=19979 |
| 30 | WF-IoT 2023 paper record | https://openpolar.no/Record/crieeecr:10.36227%2Ftechrxiv.24118458/Details |
| 31 | oneM2M interoperability study | https://authorea.com/doi/full/10.36227/techrxiv.171216709.99620106/v1 |
| 32 | Green Software Foundation interview | https://greensoftware.foundation/articles/building-sustainable-systems-by-design-meet-dr-karthik-vaidhyanathan-of-iiit-hyde/ |
| 33 | IoT noise monitoring, arXiv | https://arxiv.org/abs/2509.00979 |
| 34 | AirIoT preprint | https://arxiv.org/abs/2005.05936 |
| 35 | Frontiers in IoT 2024 | https://www.frontiersin.org/journals/the-internet-of-things/articles/10.3389/friot.2024.1332322/full |
| 36 | CBS home | https://cbs.iiit.ac.in |
| 37 | Plaksha profile | https://plaksha.edu.in/team-details/dr-vishal-garg |
| 38 | IIITH patent news, iSPACE | https://www.iiit.ac.in/patent/ |
| 39 | SERC home | https://serc.iiit.ac.in/ |
| 40 | SERC Design Innovation Center | https://serc.iiit.ac.in/dic.html |
| 41 | Raman Saxena profile | https://iiit.ac.in/?p=24967 |
| 42 | Kavita Vemuri lab page | https://faculty.iiit.ac.in/~kvemuri |
| 43 | Rider eye-tracking thesis note | https://blogs.iiit.ac.in/monthly_news/prerak-srivastava/ |
| 44 | BCCL home | https://bccl.iiit.ac.in |
| 45 | CSTAR home | https://cstar.iiit.ac.in |
| 46 | PreCog privacy research | https://precog.iiit.ac.in/research/research-pages/privacy.html |
| 47 | IRINS about | https://irins.inflibnet.ac.in/about |
| 48 | IIITH IRINS portal | https://iiit.irins.org |
| 49 | IHub-Data home | https://ihub-data.iiit.ac.in |
| 50 | IHub-Data fellowships | https://www.iiit.ac.in/?p=17103 |
| 51 | KCIS home | https://kcis.iiit.ac.in |
| 52 | RCTS | https://rcts.iiit.ac.in |
| 53 | Product Labs | https://pdm.iiit.ac.in/?p=216 |
| 54 | CIE about | https://cie.iiit.ac.in/about |
| 55 | LSI home | https://lsi.iiit.ac.in/ |
| 56 | IIITH newsletter, Imagine2Servo and MVRackLay | https://blogs.iiit.ac.in/?p=24814 |
| 57 | MoU RRC and Ati Motors | https://blogs.iiit.ac.in/monthly_news/mou-between-rrc-and-ati-motors/ |
| 58 | Centre for Exact Humanities | https://web2py.iiit.ac.in/research_centres/default/view_area/17 |
| 59 | IIITH thesis index | https://iiit.ac.in/publications/thesis.php?start=1620 |

</details>

---

## 10. Improvement points

Every improvement starts at a fail point and its fragments, asks a How Might We question (lectures p44), names the fix, the redesign point it builds on (RP-xx from `deliverables/10`), an owner (a role, until the librarian agrees), an offline fallback for anyone who can't or won't use the digital route (lectures p25), and a metric we'd re-measure. The brief-by-brief view of the same points is in [The Option 16 brief, part by part](#the-option-16-brief-part-by-part) (also kept as [13-brief-breakdown.md](13-brief-breakdown.md)); this section is the traceable list.

Most fixes add a person, a log or a route **behind** a touchpoint that already exists. That follows from section 7.7: twelve of fifteen fail points start below the line of visibility.

IP-32 to IP-60 were added from the redesign plan ([14-redesign-concept.md](14-redesign-concept.md) and `research/19-backstage-redesign.md`), so every part of the plan has a traceable point here. Where a plan item was already an IP, we didn't repeat it: the book drop is IP-16, the "reading from home" guide is IP-09, single sign-on for e-resources is IP-27, DELNET is IP-20, paid student assistants on exam-week evenings are IP-22, and the fault loop with QR stickers is IP-12. Which points made it into the concept is in [section 11](#11-improvement-points-we-selected).

```mermaid
timeline
  title When each group of improvements can start
  section Quick wins, this semester
    Before next end-sems : One hours record and Exam Mode : Back-by seat rule pilot : Hourly seat tally : If full try board
    Any time : Paper and ILL page with one route : Requester emails : Get papers from anywhere guide : Report a problem book : Safety roles posted : Lost property route : Onboarding sheet and start-here page
  section Medium, this year
    Needs LAC, LIBSYS or IT : Drop an entry record : Online renewal and pre-due reminder : Published ILL turnaround and DELNET : Student voice on the LAC : Night stewards : Theses how-to and counts : Accessibility basics
  section Long term
    New building or research partners : Federated login and ONOS readiness : Zone busy display under the privacy charter : Thesis abstract OCR : Gate, holds shelf, power and break space designed in
```

### 10.1 Quick wins (this semester, the library controls them)

| IP | Fail point · fragments | HMW | Improvement | RP | Owner | Offline fallback | How we'd know |
|---|---|---|---|---|---|---|---|
| IP-01 | FP1 · SF-16, SF-12 | HMW show official hours at the door and online? | Official hours board at the entrance and on the website (Mon-Sat 9 AM to midnight, Sun/holidays 10 AM to 5 PM, counter 10 AM to 8 PM, reading room 24x7, 1 AM in exams), kept current by a named owner | RP-01, audit "page owner" | Librarian names one staff role | The printed hours board at the entrance and reading-room door | Ask 10 students at the entrance |
| IP-02 | FP1, FP14 · SF-22, SF-10, SF-12 | HMW make exam hours and night arrangements known before students plan? | Exam Mode: one dated notice with hours, the seat rule, a night contact and fixed closing warnings | RP-02, audit "after-midnight route", "closing warnings" | Librarian | Poster at the door and in hostel common areas | Notice live before exams; count students who can state the exam closing time |
| IP-03 | FP2 · SF-01, SF-15 | HMW let a student in with one step and no doubt? | Write down what each entry record is for; post "Register. Bag to counter. Lost token? Ask here."; agree with security which record can go | RP-05 (first step), RP-06 | Librarian with security (boundary) | Staff explain at the door | Time 5 students through entry before and after; re-ask the entry question |
| IP-04 | FP3 · SF-13, SF-06 | HMW free a held seat fairly without punishing the person who stepped out? | Back-by rule pilot in one exam week: 45 or 60 minute away limit, fixed staff rounds, held-items shelf with a log (seat, time, items, no names), accessible seats exempt | RP-08, RP-38, RP-10 | Librarian (rule), desk staff (rounds), LAC (liability) | Paper "Back by" card on the desk | Exit card "Did you find a seat tonight?"; held-items log count; re-ask the seat question |
| IP-05 | FP3, FP4 · SF-32 | HMW let the library see demand without watching anyone? | Hourly seat tally (a total, never who) on a whiteboard at the door and on the hours page | RP-07 | Desk staff | The whiteboard is the offline version | Tally kept for two exam weeks; one spot headcount to check it |
| IP-06 | FP4 · SF-09 | HMW send a student somewhere useful when the room is full? | "If full, try" board naming tonight's open classrooms, supplied by the academic office | audit "if full, try" | Library with academic office (boundary) | The board itself | Nights the board is current; exit card |
| IP-07 | FP10 · SF-30, SF-24 | HMW make the paper service findable and trackable? | "Can't access a paper? We'll get it" page, with the copyright rule, and one route (Help Portal "Books" or a form) that returns a ticket number | RP-25, RP-24 | Librarian; IT owns the portal (boundary) | Paper request slip at the reference desk | Requests logged per month; time to fill |
| IP-08 | FP9 · SF-29, SF-17 | HMW keep requesters in the loop from submit to shelf? | Email the requester when the book is ready, with the first hold; add a status line showing which LAC meeting it waits for | RP-23, RP-27 | Acquisition section | "You asked, we bought" shelf and printed list at the counter | Requesters told, over requests filled |
| IP-09 | FP11 · SF-20, SF-38 | HMW make sure an off-campus failure always has an owner? | "Get papers from anywhere" page written with IT, naming who to contact when VPN fails; publisher-block status note | RP-21, audit gaps | E-resource staff with IT (boundary) | Printed card at the reference desk with steps and a contact | 5 students open a paper off campus with it; re-ask the help question |
| IP-10 | FP12 · SF-33 | HMW teach the library on purpose, not by correction? | Orientation email and one-page rules sheet from the single source; Library Quest for first-years | RP-29, RP-28, RP-03 | Reference section | Printed rules sheet at the entrance | Re-ask the awareness questions to first-years a month later |
| IP-11 | FP12 · SF-08 | HMW give one place to start any search? | "Start here" page linking OPAC, theses, e-journals, open access and IRINS | audit "start here", RP-46 | Library web staff | Printed card at the reference desk | Clicks on the page; re-ask "first place you looked" |
| IP-12 | FP6 · SF-14, SF-37 | HMW make sure a fault reported in the library gets back to the person who reported it? | "Report a problem" note per zone (QR to the CFS or IT category, plus a paper fault book at the counter); the library keeps its own log and posts "fixed" | none yet; audit suggests RP-53 onward | Desk staff; CFS and IT (boundary) | Paper fault book at the counter | Faults logged; days to fix |
| IP-13 | FP14 · SF-26, SF-27 | HMW make sure someone is named when something goes wrong at 2 AM? | Post who holds the first-aid box, who leads evacuation by day and night, and the health centre number beside the box and the fire poster; ask CFS about assisted evacuation | none yet (new) | Librarian with CFS and security (boundary) | Printed card beside the first-aid box | Roles named and posted; drill held |
| IP-14 | FP13 · SF-19 | HMW let anyone get lost things back, day or night? | Written lost-property route with security (place, hours, retention); the held-items shelf doubles as the daytime lost and found | audit "lost-property route", RP-08 | Library with security (boundary) | Paper log at the counter | Items logged and returned |
| IP-15 | FP7 · SF-03, SF-31 | HMW make sure a hold can't lapse while the counter is shut? | Confirm and write down the ready-notice channel; email with the pickup deadline; count the 24 hours in counter hours; "On loan? Reserve it" line on OPAC | RP-03, brief Part 1 | Circulation section | Holds list at the counter | Lapsed holds per month |
| IP-16 | FP7 · SF-02 | HMW let people return books when the counter is shut? | One book drop at the entrance, cleared next working day with an email receipt | RP-16 | Circulation section | The drop is physical; receipt by email or at the counter | Drop returns per month |
| IP-17 | FP5 · SF-07 | HMW let students read a call number without a helper? | Call-number explainer and a printed floor map at the entrance | RP-48 (printed map first) | Reference section | The printed map | Re-ask "rack-finding hard" |
| IP-31 | Study visits · SF-49 | HMW turn what visitors and visiting librarians learn into changes here? | A one-page visit note after every study visit, either way (what we saw, what we'd try, owner, check date); visiting groups leave one suggestion; notes go to the LAC and the "you said, we did" board | new | Librarian | Notes kept in the LAC minutes | Ideas tried per semester |
| IP-32 | FP2 · SF-42, SF-01, SF-15 | HMW use the broken fingerprint reader as the moment to drop a step, not repair one? | Retire the fingerprint reader. Pilot one week of ID card barcode or QR scan at the door into the gate record, with a sign saying what the record is for | RP-05 | Librarian with security and IT (boundary) | Paper register at the desk | Time 5 students through entry before and after; re-ask the entry question (baseline 6 of 11) |
| IP-33 | FP2 · SF-43, SF-01 | HMW stop asking for the same laptop details every visit? | Register a laptop once (make, colour, last four characters of the serial). Paper laptop card in the ID holder first; later the card tap shows "Taking your laptop in? Yes" and one tap confirms | RP-05 | Security (boundary) with the librarian | Guard looks the laptop up by roll number on a sheet | Seconds at the door with a laptop; lost tokens per month |
| IP-34 | SF-45, SF-19 | HMW keep a student charged at a desk with no socket? | Charger and cable lending at the desk: phone chargers, laptop cables, power banks, headphones | RP-31 | Circulation section | Paper loan sheet at the desk | Loans per week; chargers left behind at closing |
| IP-35 | FP14 · SF-10, SF-11 | HMW make sure a night user always knows whom to call? | Night help card in the reading room: who's on site after midnight, a phone number, the way out after the main floor shuts | audit "after-midnight route" | Librarian with security (boundary) | The card is the offline version | Re-ask "whom would you call at 1 AM?" |
| IP-36 | SF-50 | HMW let students pass on what they no longer need? | Resource exchange corner: a shelf and board where students swap notes, books, calculators and lab kits; nothing with a name or graded work on it; desk staff clear unclaimed items each month | new | Desk staff | It's physical; a paper "wanted" sheet on the board | Items placed and taken per month (totals) |
| IP-37 | SF-50, SF-17 | HMW give donated books a clear route? | Book donation corner: leave books at the desk with a slip; the library checks duplicates and condition, then adds them to the collection or puts them on the exchange shelf; the donor gets an email saying which | new | Acquisition section | Paper donation slip | Donations received; share added to the collection |
| IP-38 | FP12 · SF-33, SF-05 | HMW teach the rules that matter before a student breaks one? | Top 10 rules card handed out in induction week, drawn from the one rules sheet (IP-10) | RP-29, RP-03 | Reference section | Card at the entrance | Re-ask a rules question to first-years a month later |
| IP-39 | FP11 · SF-20, SF-08 | HMW make Google, where students start, lead back to the library? | Google Scholar library links set to IIITH, so results show "full text via IIITH"; explained in the "reading from home" guide (IP-09) | audit "start here" | E-resource staff | Printed guide at the reference desk | Re-ask "first place you looked" (baseline 7 of 11 Google) |
| IP-40 | FP10 · SF-24, SF-30, SF-11, SF-29 | HMW give every request one door, one owner and a number? | One request door on the Help Portal "Library Office" project: categories for a book, a paper, ILL, an accessible format, a fault and "can't find it on the shelf"; one queue owner and a named backup; auto reply with the next step | RP-24, RP-15 | One assistant librarian as queue owner; IT (portal, boundary) | Paper request slip at the desk, logged by staff | Requests acknowledged within 2 working days; requests per month by type |
| IP-41 | FP5 · SF-28 | HMW make "available" mean on the shelf? | Rolling RFID stock check: one section a week with a handheld reader; items not found marked "missing, being searched" in the OPAC | new | Assistant librarian for the collection | "Can't find it" slip at the shelf end | Share of stock checked in the last 12 months; not-on-shelf reports |
| IP-42 | FP7 · SF-46, SF-02, SF-03 | HMW get a returned book back on the shelf, or to the person waiting, the next morning? | Returns routine: check in the drop at 10 AM with the previous day's date; hold check at check-in; trolley sorted by floor ranges; reshelve the same day | RP-16 | Circulation section | Returns at the counter as today | Hours from check-in to shelf; misshelved items found per read |
| IP-43 | FP7 · SF-03, SF-31 | HMW make a ready hold easy to see and collect? | Holds shelf by the entrance, books labelled by ticket number, issued at the counter | RP-17 | Circulation section | Holds list at the counter | Holds collected before expiry |
| IP-44 | FP12 · SF-11, SF-33, SF-08 | HMW give scholars time with someone who knows the databases? | Book a librarian: 15-minute research consultations before project and thesis deadlines | RP-32 | Reference section | Walk-in at the reference desk | Sessions booked per term; re-ask the help question |
| IP-45 | FP4 · SF-32, SF-39, SF-23 | HMW let decisions see demand without watching anyone? | Counts without surveillance: hourly headcount totals in exam weeks (seats in use, seats with items and nobody, people turned away), then gate totals; a monthly one-page dashboard to the LAC and posted for students | RP-44, RP-07 | Librarian; queue owner prepares the page | Printed page at the entrance | Dashboard posted each month; LAC decisions that cite it |

> [!TIP]
> **Fix for FP3 · Held seats (IP-04)**
> - **Blueprint fix (lectures p24):** away limit, fixed staff rounds in exam weeks, held-items shelf with a log
> - **Before ➜ after:** a notice with nobody behind it ➜ a rule with an owner, a round and a way to get things back
> - **New handoffs:** 👤➜🏢 staff round frees the seat and moves items; 🏢➜👤 student collects items with a slip
> - **Model inside the library:** the noise rule already works this way (sign plus a person on the spot,)
> - **Not yet tested**. Counter-evidence says held seats may block few people; the exit card checks it

> [!TIP]
> **Fix for FP1 · Official hours at the door and online (IP-01, IP-02)**
> - **Blueprint fix:** move the problem from the frontstage page to the backstage owner. One record, one named role, a date on every page
> - **New handoff:** exam calendar ➜ named owner ➜ hours record ➜ every page and poster
> - **Not yet tested** 

> [!TIP]
> **Fix for FP10 · Invisible ILL (IP-07)**
> - **Blueprint fix:** give the existing practice a frontstage (a page and a form) and a backstage log
> - **New handoffs:** 💻➜👤 form to librarian with a ticket; 👤➜💻 status emails: received, checked our subscriptions, asking another library, ready
> - **Not yet tested**. Research scholars weren't surveyed; talk to ten before scaling

### 10.2 Medium term (this year; needs the LAC, LIBSYS settings or IT)

| IP | Fail point · fragments | HMW | Improvement | RP | Owner | Offline fallback | How we'd know |
|---|---|---|---|---|---|---|---|
| IP-18 | FP2 · SF-01, SF-15 | HMW record a visit once? | Drop one redundant entry record with security's agreement; move to ID card tap with the laptop on the same record | RP-05 | Librarian, security and IT (boundary) | Register kept as backup when the tap fails | Entry time; confusion count |
| IP-19 | FP8 · SF-04, SF-34 | HMW renew without a trip and before a fine? | Online renewal unless reserved; pre-due reminder email, if LIBSYS10 can do it | audit gaps | Circulation with the LIBSYS vendor | Renew at the counter as today | Fines issued; renewals online |
| IP-20 | FP10 · SF-30 | HMW promise a turnaround we can keep? | After a semester of logs, publish a typical turnaround; consider DELNET if demand shows | RP-26 | Librarian; LAC (budget) | Email requests continue | Median days to fill |
| IP-21 | SF-23, SF-32, SF-39 | HMW let users' problems reach decisions? | A student member on the LAC; a "you said, we did (and didn't)" board after each meeting; a semester totals page | RP-43, RP-44 | LAC | Printed board at the entrance | Items on the log per semester |
| IP-22 | FP7, FP14 · SF-02, SF-10 | HMW have someone at the desk after 8 PM in exams? | Paid student assistants or interns as night stewards | RP-18 | Librarian; LAC (budget) | Posted security number | 9 PM headcount; transactions after 8 PM |
| IP-23 | SF-21 | HMW show what theses exist and how to read them? | Thesis how-to, reconciled count, links to PDFs where they exist, roll numbers removed from the public list | RP-04, RP-22 | Reference section with the Thesis Cell (boundary) | Printed list at the reference desk | Thesis reads |
| IP-24 | FP14 · SF-27 | HMW serve a user who can't climb stairs or read print? | Marked accessible seats, a fetch service, an audiobook service for every student, accessible formats, and braille on request | RP-38, RP-39, RP-36 | Librarian | Staff fetch on request at the counter | Requests served |
| IP-25 | FP3 · SF-06 | HMW give students somewhere to pause without leaving their seat looking taken? | Break spot just outside the reading room for food and calls | RP-11 | Library with CFS (boundary) | Back-by card | Away-time question |
| IP-26 | SF-40 | HMW have course books on the shelf before week 1? | Reading-list check with one willing instructor | RP-20 | Library with an instructor | Printed short-loan list | Titles matched before term |
| IP-46 | FP5 · SF-07, SF-44, SF-28 | HMW let anyone, sighted or not, go from catalogue to shelf alone? | Find It: every OPAC record shows floor and range with a "Map it" link, built from a range table with an owner. Accessible mode: spoken step-by-step directions, braille and large-print shelf-end labels, and staff fetch on request | RP-48 | Reference section (range table); LIBSYS vendor; a student map project | Printed map; staff fetch at the counter | Re-ask "finding a book on the racks was hard" (baseline 3 of 11); fetch requests served |
| IP-47 | SF-47, SF-08 | HMW show that a book can also be heard? | Audiobook editions flagged in the catalogue with a format note and a "listen" link | new | Cataloguing | Printed list of audio titles at the desk | Audio records found in searches |
| IP-48 | SF-47, SF-27 | HMW offer listening to every student, not only those with a disability? | Audiobook service for every student: a licensed library audiobook platform chosen by the LAC, plus free and public-domain collections; headphones on loan; a step-free listening corner on the ground floor. Breaks out the audiobook part of IP-24 | RP-31, RP-36 | Librarian; LAC (licence) | Headphones and the desk PC | Audiobook loans per month |
| IP-49 | SF-48, SF-27 | HMW let a print-disabled student ask once for any format, braille included? | Accessible formats and braille on request: the library joins Sugamya Pustakalaya and Bookshare as a member organisation, uses the Drishti route, and for braille sends a braille-ready file to a braille press; the student hears the expected date and when it's ready. Breaks out the formats part of IP-24 | RP-36, RP-39 | Librarian | Request taken by staff at the desk | Requests served and days to fill |
| IP-50 | SF-45, SF-14 | HMW make sure every desk has working power? | Socket audit of every carrel, dead ones into the fault log, CFS-approved power strips where there are gaps; power at every desk is the target | RP-52 | Library with CFS (boundary) | Charger lending (IP-34) | Carrels with working power, before and after |
| IP-51 | FP7 · SF-03, SF-31 | HMW give a hold a window people can actually use? | Kinder hold rules: a 5-day pickup window, email notice with the deadline, no fine for a lapsed hold | new | Circulation section; LAC (rule) | Holds list at the counter | Holds collected before expiry |
| IP-52 | FP14 · SF-26, SF-27 | HMW make sure nobody is left on the first floor in an alarm? | Evacuation plan for disabled users: a refuge point, a sign, and a voluntary list security can check | new | Librarian with CFS and security (boundary) | Printed plan at the desk and the refuge point | Plan posted; next drill includes it |
| IP-53 | SF-21 | HMW make every thesis findable in one search? | Open thesis repository: one handoff from the Thesis Cell at award (print copy and Shodhganga handle together), the Shodhganga link in each OPAC record, one public count | RP-04, RP-22 | Thesis Cell and library, one named person each | Printed theses list at the reference desk | One count on every page; share of theses with both a record and a link |
| IP-54 | SF-40 | HMW have every course's books ready in week 1? | Course-ready shelves: reading lists come four weeks before term and are matched to holdings, with reserve copies on a short-loan shelf. Scales up IP-26 | RP-20 | Acquisition section with instructors | Printed short-loan list | Courses with lists matched before term |
| IP-55 | FP9 · SF-17, SF-29 | HMW stop a Rs 600 textbook waiting for a committee meeting? | Faster approvals with a term budget: the LAC sets an envelope each term; the librarian approves single copies under Rs 2000 within 5 working days; larger items by e-approval; the LAC ratifies | new | Librarian; LAC chair | Meeting approval as today | Days from request to order (target under 10 working days) |
| IP-56 | FP9 · SF-17, SF-29 | HMW make sure the person who asked for a book knows the day it is ready? | Keep the 2 to 3 days of in-house technical processing (due date, book card, labelling, asset management entry); place a hold for the requester at accession and email them. Copy cataloguing from IndCat only if volume grows | new | Acquisition and cataloguing | In-house processing as today, no notice | Requesters told within a day of processing (from none); processing stays at 2 to 3 days |
| IP-57 | FP8 · SF-18, SF-31, SF-34, SF-35 | HMW keep one loan record and send the notices that matter? | One loan record: LIBSYS only, the paper card stops, no fingerprint at issue. Full notices with IP-19: hold-ready email with the deadline, pre-due reminder, overdue on days 1, 7 and 15; staff match gateway payments so nobody brings a receipt | new | Circulation section; LIBSYS vendor | Outage-only issue sheet | Records per loan (target 1); receipts users bring (target 0) |

### 10.3 Long term (new building or research partnerships)

| IP | Fragments | Improvement | RP | Owner | Offline fallback | How we'd know |
|---|---|---|---|---|---|---|
| IP-27 | SF-20 | Federated login (INFED or similar) for papers; plan for ONOS Phase 2 if IIITH becomes eligible | benchmark 8.4 | LAC with IT (boundary) | VPN stays | Off-campus access tickets |
| IP-28 | SF-32 | Zone-level busy and comfort display on the Living Lab platform: door counters and CO2 only, under the charter in 9.3 | RP-35 | Library with the Living Lab | The hourly whiteboard tally | Privacy review done; display used |
| IP-29 | SF-21 | OCR of thesis abstracts into the catalogue, then "similar theses" | RP-34, RP-47 | Reference section with CVIT | Printed theses list | Thesis searches that hit |
| IP-30 | SF-01, SF-02, SF-06, SF-27 | New building: card-tap gate designed with security, holds lockers, power at every desk, a break area, step-free routes, walk-in group pods; trial each in the old building first | RP-45, RP-17, RP-52, RP-14, RP-19 | Librarian and LAC | Current arrangements | Use counts from each trial |
| IP-58 | SF-09 | A "talk allowed" corner in the new building, sized to how groups already behave and kept outside the silent zone. Noise isn't a problem today; this gives groups a place inside instead of other buildings | RP-13, RP-14 | Librarian and LAC with the building team | Signpost to rooms in other buildings | Groups using it in exam weeks (totals) |
| IP-59 | SF-02, SF-03, SF-04 | One after-8 PM self-service kiosk in the new building for issue and return, judged by service hours added, not queue length | RP-19 | Library committee | Counter in its hours; book drop | LIBSYS transactions after 8 PM |
| IP-60 | SF-46 | Return sorter from the drop in the new building only, and only if LIBSYS returns volume shows a drop and a trolley can't cope | new | Library committee | Book drop and labelled trolley | Returns per day; staff hours on sorting |

### 10.4 To-be blueprint, seat stages only

The same columns as the as-is table in 7.2. ⭐ marks a changed cell.

|  | **BEFORE** | **DURING** | **DURING** | **AFTER** |
|---|---|---|---|---|
| **Stage** | 1 Check hours | 3 Find a seat | 4 Step away and come back | 8 Leave |
| 🧾 **Physical evidence** | ⭐ Official hours board at door and online; Exam Mode poster | ⭐ Seat tally board at the door; "If full, try" board | ⭐ "Back by" card or desk corner; ⭐ slip on a freed desk | ⭐ Closing warning; ⭐ held-items shelf |
| 👩‍🎓 **Customer actions** | Reads one answer | Checks the tally, finds a seat or goes to tonight's listed room | Writes a return time; collects items from the shelf if late | Takes everything; claims items at the shelf or from security |
| ━━━ | **━━━ LINE OF INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟨 **Frontstage actions** | No frontstage | ⭐ Desk staff post the hourly tally | ⭐ Staff round at fixed times: valid time, leave it; expired, free it | ⭐ Staff announce closing |
| ━━━ | **━━━ LINE OF VISIBILITY ━━━** | ━━━ | ━━━ | ━━━ |
| 🟪 **Backstage actions** | ⭐ Named owner updates the record when the calendar changes | ⭐ Tally kept as totals only | ⭐ Items logged: seat, time, objects, no names | ⭐ Unclaimed items handed to security with the log |
| ━━━ | **━━━ LINE OF INTERNAL INTERACTION ━━━** | ━━━ | ━━━ | ━━━ |
| 🟦 **Support processes** | Exam calendar ⬜ | Academic office supplies the open-rooms list ⬜ | ⭐ LAC approves the rule and accepts liability for the shelf | Security lost and found ⬜ |
| **What changed** | Owner behind the page | Demand becomes visible | A person behind the notice | One log from desk to security |

### 10.5 What we deliberately don't propose

- **No seat-booking app.** It moves hoarding online (book, don't show) and the brief rules it out. The timed rule with a person and a shelf does the job.
- **No cameras, Wi-Fi logging or seat sensors tied to people.** Every count is a total. The held-items log records seat, time and objects, never who. No individual surveillance of any kind.
- **No noise redesign.** Noise was checked and isn't a problem (section 6.7, brief Part 6). The silence norm and staff on the spot already work; we borrow that model for seats instead.
- **No fines or penalties for leaving items.** The problem is a rule with no backstage, not bad students. Items get left for many reasons, including sitting an exam.
- **No kiosk to fix a queue that doesn't exist.** Everyone issued in under 5 minutes. If a kiosk comes, it's judged on service hours added after 8 PM (RP-19).
- **No 24x7 push.** The issue is one honest answer about hours, not longer hours. Count first.
- **No redesign of CFS, IT, security, hostel or academic office processes.** Where a library fix needs them, we name the dependency and stop.

---

## 11. Improvement points we selected

Sixty improvement points is too many to build at once, and some of them pull against each other. So we put each one through the same six questions. They're plain on purpose: a librarian should be able to use them without us in the room.

1. **Does it fix a fragment students actually feel?** Not a tidier process for its own sake. It has to trace to an SF in section 6 that changes what a user meets.
2. **How strong is the evidence?** A survey count, a photo, something the team saw or was told, or a clear absence in the library's own documents. Points that rest on absence (accessible formats, audiobooks, donations) are kept small and measured, so the pilot itself becomes the evidence.
3. **How many people does it reach, and how often?** Every visit beats once a term; every student beats one group, unless the harm to that group is high (evacuation, accessible formats).
4. **What does it cost?** Staff time, printing and a form come first. Hardware only after a paper trial has shown people use it.
5. **Can the library own it?** The library has to be able to run it, or propose it to a named boundary unit (security, CFS, IT) and stop there. We don't redesign other units' processes.
6. **Does it respect privacy and access?** Totals, never individuals. No step that someone with a disability can't use. Every digital step has a paper or staff fallback.

A point that passes all six is **selected** and sits under one of the five interventions, in phase 1 (pilot this semester) or phase 2 (made permanent next year). A point that passes on value but fails on cost or ownership today, or needs numbers first, goes to a **later phase** with a trigger. An idea that fails on privacy, solves a problem users don't have, or costs far more than a cheaper fix that does the same job is **not selected**. These decisions match [14-redesign-concept.md](14-redesign-concept.md), sections 8 and 9.

```mermaid
flowchart LR
  IP["60 improvement points"] --> Q{"Six questions"}
  Q -->|"selected, 50"| S["Redesign concept: Tap, Find, Hold, Ask"]
  Q -->|"later, 10"| L["Phase 2 or the new building, each with a trigger"]
  S --> T["Tap In: 6"]
  S --> F["Find It: 8"]
  S --> H["Hold It: 7"]
  S --> A["Ask Once: 15"]
  S --> B["Backstage Loop: 14"]
  X["15 other ideas from the wishes and benchmarks"] -->|"not selected"| N["Not doing, reasons in the table"]
```

<details open>
<summary><b>Every improvement point and what we decided</b></summary>

| IP | What it is | Decision | Intervention | Phase | Why |
|---|---|---|---|---|---|
| **Selected for the redesign concept** | | | | | |
| IP-03 | Write down what each entry record is for; door sign | Selected | Tap In | 1 | Every visit; 6 of 11 had entry friction; the library and security can do it now |
| IP-10 | Orientation email, rules sheet, Library Quest | Selected | Tap In (first visit) | 1 | Root of most awareness gaps (SF-33) |
| IP-18 | One record at the door: card tap with the laptop on it | Selected | Tap In | 2 | The permanent version; needs security and IT to agree |
| IP-32 | Retire the fingerprint reader; card or QR scan pilot | Selected | Tap In | 1 | The reader already doesn't work, so dropping it costs nothing |
| IP-33 | Laptop registered once, confirmed with one tap | Selected | Tap In | 1 on paper, 2 on the tap record | The most repeated step at the door |
| IP-38 | Top 10 rules card at induction | Selected | Tap In (first visit) | 1 | Near zero cost; rules learnt before being corrected |
| IP-11 | "Start here" search page | Selected | Find It | 1 | 7 of 11 went to Google first |
| IP-17 | Call-number explainer and printed floor map | Selected | Find It | 1 | 3 of 11 found the racks hard; cheapest wayfinding there is |
| IP-23 | Thesis how-to, one count, roll numbers removed | Selected | Find It | 2 | 6 of 11 didn't know theses exist; four counts on library pages |
| IP-26 | Reading-list check with one instructor | Selected | Find It | 1 | Cheap test before IP-54 |
| IP-41 | Rolling RFID stock check | Selected | Find It | 1 | Uses RFID the library already has; makes "available" true |
| IP-46 | OPAC map link with an accessible mode | Selected | Find It | 2 | Lets anyone find a book alone; accessible mode covers blind and low-vision users (SF-44) |
| IP-53 | Open thesis repository with Shodhganga links | Selected | Find It | 2 | One search, one count |
| IP-54 | Course-ready shelves with reserve copies | Selected | Find It | 2 | Scales IP-26 once it works |
| IP-04 | Back-by rule, staff rounds, held-items shelf | Selected | Hold It | 1 | Strongest evidence: 10 of 11 leave items; finding a seat isn't the problem, holding one is |
| IP-05 | Hourly seat tally, totals only | Selected | Hold It | 1 | The learning loop for IP-04 |
| IP-06 | "If full, try" board | Selected | Hold It | 1 | Points students somewhere when the room is full |
| IP-14 | Lost-property route; held-items shelf as daytime lost and found | Selected | Hold It | 1 | Same shelf and log as IP-04 |
| IP-34 | Charger and cable lending | Selected | Hold It | 1 | Fills the gap while power is fixed |
| IP-35 | Night help card | Selected | Hold It | 1 | Near zero cost; nobody knows whom to call at night |
| IP-50 | Socket audit, then power at every desk | Selected | Hold It | 1 audit, 2 power | A desk you can stay at is half of holding it; CFS does the wiring |
| IP-07 | Paper and ILL page with one route and a ticket | Selected | Ask Once | 1 | A real service 6 of 11 didn't know about |
| IP-08 | Requester emails and a status line for purchases | Selected | Ask Once | 1 | Silence from submit to shelf |
| IP-09 | "Reading from home" guide written with IT | Selected | Ask Once | 1 | 4 of 11 didn't know off-campus access exists |
| IP-15 | Hold notice with a deadline in counter hours; "On loan? Reserve it" | Selected | Ask Once | 1 | 5 of 11 didn't know holds exist |
| IP-24 | Accessible seats, fetch service, accessibility basics | Selected | Ask Once | 1 to 2 | No accessibility service in any document; the absence is the finding |
| IP-36 | Resource exchange corner | Selected | Ask Once (corner) | 1 | A shelf and a board; the library owns it outright |
| IP-37 | Book donation corner with a clear route | Selected | Ask Once (corner) | 1 | Uses the acquisition duplicate check that already exists |
| IP-39 | Google Scholar library links | Selected | Ask Once | 1 | Free; meets students where they already start |
| IP-40 | One request door on the Help Portal | Selected | Ask Once | 1 | The portal category exists with 0 tickets; one owner and a backup |
| IP-43 | Holds shelf by the entrance | Selected | Ask Once | 1 | Makes a ready hold visible |
| IP-44 | Book a librarian | Selected | Ask Once | 1 | Staff time only; scholars weren't surveyed, so it's a measured pilot |
| IP-47 | Audiobook editions flagged in the catalogue | Selected | Ask Once | 2 | Needs a LIBSYS field |
| IP-48 | Audiobook service for every student, headphones, listening corner | Selected | Ask Once | 1 free collections and headphones, 2 licensed platform | The team's decision; for every student, not only print-disabled users |
| IP-49 | Accessible formats and braille on request through a braille press | Selected | Ask Once | 1 | The team's decision; most content exists free, and a press means no embosser to buy |
| IP-52 | Evacuation plan for disabled users | Selected | Ask Once (with the accessible corner) | 1 | Rare, but the worst outcome of any fragment |
| IP-01 | Official hours board at the door and online | Selected | Backstage Loop | 1 | Official timings posted at the entrance and online |
| IP-02 | Exam Mode notice and checklist | Selected | Backstage Loop | 1 | Every exam season |
| IP-12 | Fault loop: QR stickers, fault book, library's own log | Selected | Backstage Loop | 1 | Printing only; needed before new power and screens |
| IP-13 | Safety roles posted | Selected | Backstage Loop | 1 | Names a person for 2 AM |
| IP-16 | Book drop | Selected | Backstage Loop | 1 | A box, not software; the now version of any kiosk |
| IP-19 | Online renewal and pre-due reminder | Selected | Backstage Loop | 2 | Needs the LIBSYS vendor |
| IP-21 | Student voice on the LAC; "you said, we did" | Selected | Backstage Loop | 2 | Needs the LAC |
| IP-31 | Visit notes after every study visit | Selected | Backstage Loop | 1 | One page; feeds "you said, we did" |
| IP-42 | Returns to shelf by the next morning | Selected | Backstage Loop | 1 | Routine, not hardware |
| IP-45 | Counts without surveillance and a monthly dashboard | Selected | Backstage Loop | 1 | Gives every other point a number to be judged by |
| IP-51 | Kinder hold rules: 5-day window, email notice | Selected | Backstage Loop | 2 | Policy only, but needs the LAC to change the rule |
| IP-55 | Faster approvals with a term budget | Selected | Backstage Loop | 2 | One LAC minute removes the biggest wait |
| IP-56 | Hold and email for the requester when processing ends | Selected | Backstage Loop | 1 | Small: a hold and an email template |
| IP-57 | One loan record and the full set of notices | Selected | Backstage Loop | 1 paper card stops, 2 notices | Saves staff time; ends receipts by hand |
| **Selected for a later phase** | | | | | |
| IP-20 | Published ILL turnaround; DELNET | Later | Ask Once | 2 | Trigger: one semester of request log shows demand |
| IP-22 | Paid student assistants on exam-week evenings | Later | Backstage Loop | 2 | Needs budget; trigger: entries per hour after 8 PM |
| IP-25 | Break spot outside the reading room | Later | Hold It | 3 | Needs space from CFS; trigger: exit cards show dinner drives away time |
| IP-27 | Single sign-on for e-resources (federated login) | Later | Ask Once | 2 | IT decision; trigger: VPN tickets are a large share of the log |
| IP-28 | Zone busy display, door counters and CO2 only | Later | Hold It | 3 | Needs the Living Lab and the charter in 9.3 |
| IP-29 | Thesis abstract OCR | Later | Find It | 2 | Research partnership; trigger: thesis requests show interest |
| IP-30 | New building: card-tap gate, holds lockers, power, step-free routes, group pods | Later | All | 3 | Each item trialled in the old building first |
| IP-58 | "Talk allowed" corner | Later | Hold It | 3 | Needs space; noise isn't a problem today |
| IP-59 | After-8 PM self-service kiosk | Later | Backstage Loop | 3 | No queue today; trigger: LIBSYS shows after-8 PM demand |
| IP-60 | Return sorter from the drop | Later | Backstage Loop | 3 | Only if returns volume beats a drop and a trolley |
| no IP | Opt-in face lane, template on the user's phone or card, card lane always open | Later | Tap In | 3 | Only after a DPDP review with IT and the institute's data owner |
| no IP | Sign-language and read-aloud versions of the hours, rules and request pages (RP-37) | Later | Ask Once | 2 | The tools are prototypes; pilot with the researchers first |
| **Not selected** | | | | | |
| no IP | Conveyor belts for issue | Not selected | | | Issue already takes under five minutes; most cost, least benefit |
| no IP | Return sorter in the current building | Not selected | | | A drop and a labelled trolley do the job at this size |
| no IP | Self-check kiosk now | Not selected | | | No queue to fix; reconsidered for the new building (IP-59) |
| no IP | Face recognition as the default entry, or any central face database | Not selected | | | Consent can't be free when the other lane is slower; a card tap meets every need |
| no IP | Repairing the fingerprint reader | Not selected | | | Nobody can say what its record is for; its failure is the chance to retire it |
| no IP | Digital note desks or smart surfaces | Not selected | | | Costly, fragile, and they store what students write; write-on film does the job |
| no IP | LED shelf lights | Not selected | | | Wiring per shelf; a map link plus accurate shelves gets most of the benefit |
| no IP | Shelf-reading robots | Not selected | | | Research systems; the RFID handheld does the same job today |
| no IP | A braille embosser in the library | Not selected | | | Expensive, loud, needs upkeep; braille still comes on request from a press (IP-49) |
| no IP | A seat-booking app | Not selected | | | Moves hoarding online (book, don't show); we keep 100% free seating |
| no IP | Penalties, fines or points for held seats | Not selected | | | The problem is a rule with no backstage, not bad students |
| no IP | Cameras, Wi-Fi tracking or seat sensors tied to people | Not selected | | | No individual surveillance; every count is a total |
| no IP | A noise redesign | Not selected | | | Checked, not a problem (section 6.7) |
| no IP | A group-room booking system | Not selected | | | Not a library service; we signpost the rooms |
| no IP | Redesigning CFS, IT, security or academic office processes | Not selected | | | Out of scope (DEC-010); we name the dependency and stop |

</details>

---

## 12. How we're improving it: the redesign concept

### 12.1 Name and promise

**Tap, Find, Hold, Ask.**

> *Tap in once, find any book or paper without asking twice, step away without losing your spot, and always know where your request stands.*

The library already has the expensive parts: RFID tags, LIBSYS, an ID card, sockets, staff on the floor, and a librarian who'll fetch a paper from another institution. What's missing is the link between each touchpoint the user meets and the backstage work that makes it true. So each intervention pairs one thing the user sees with one owner and one log behind it. The counter works, so the concept spends nothing on it. Nothing needs an app, and every digital step has a paper or staff fallback. The full concept, with the wish-by-wish reasoning, is in [14-redesign-concept.md](14-redesign-concept.md).

```mermaid
flowchart TB
  P["Promise: tap in once, find it alone, step away safely, know where your request stands"]
  P --> T["Tap In: card tap, laptop saved once"]
  P --> F["Find It: map link from every record, accessible mode, shelves that match"]
  P --> H["Hold It: power at the desk, back-by time, staff round, held-items shelf"]
  P --> A["Ask Once: one door, a ticket, statuses; audiobooks and braille on request"]
  A --> C["New corners: listening and accessible reading, resource exchange, book donation"]
  T --> B["Backstage Loop: owners, returns to shelf, fault log, counts to decisions"]
  F --> B
  H --> B
  A --> B
  B -->|"monthly numbers, you said we did"| P
```

### 12.2 The five interventions

#### Tap In

| | |
|---|---|
| **What changes for the user** | One ID card tap, or a QR from the ID, at the door. The screen says "Laptop: grey Dell, ends 4F2. Taking it in?" and one tap confirms. Bag to a numbered shelf. No register to sign, no fingerprint, no laptop details to write again. A top 10 rules card on the first visit |
| **What changes backstage** | The broken fingerprint reader is retired. One gate record with a written purpose (headcount and laptop check) and a retention period. Hourly totals from it feed Hold It's seat tally. Security reads the same record at exit |
| **Fragments** | SF-01, SF-15, SF-42, SF-43, SF-41, SF-05, SF-33 (first visit) |
| **Improvement points** | IP-03, IP-10, IP-18, IP-32, IP-33, IP-38 |
| **Owner** | Librarian, with security (laptop rule) and IT (hosting) as boundary partners |
| **Fallback** | Paper register at the desk when the scanner fails or a card is forgotten; staff look up a laptop by roll number |
| **Prototype** | [Tap In](../docs/prototypes/tap-in.html) |

#### Find It

| | |
|---|---|
| **What changes for the user** | Every catalogue record shows floor and range with a "Map it" link, and the shelf-end label matches. A call-number card at the entrance and stairs. "On loan? Reserve it" on the record. A "start here" page for digital searches, theses with their Shodhganga link in one search, and course books on a short-loan shelf in week 1. Accessible mode for blind and low-vision users: spoken step-by-step directions, braille and large-print shelf-end labels, and staff fetch on request |
| **What changes backstage** | A range table (start and end call number per shelf) with an owner. One RFID shelf read a week; missing items marked so the OPAC stops saying "available". One thesis handoff at award and one count. Reading lists matched four weeks before term |
| **Fragments** | SF-07, SF-44, SF-28, SF-08, SF-21, SF-40, SF-05 |
| **Improvement points** | IP-11, IP-17, IP-23, IP-26, IP-41, IP-46, IP-53, IP-54 |
| **Owner** | Reference section (map, range table, start here page), circulation (shelf reads), Thesis Cell and library (theses) |
| **Fallback** | Printed map and call-number card; helpers and staff fetch in counter hours |
| **Prototype** | [Find It](../docs/prototypes/find-it.html) |

#### Hold It

| | |
|---|---|
| **What changes for the user** | A desk with working power, or a charger to borrow. Stepping away in exam weeks means writing a return time on the desk corner or a "back by" card; the away limit, 45 or 60 minutes, is agreed with students. If a round finds an expired time, items go to a held-items shelf and a slip on the desk says where. Seat total at the door, an "If full, try" board, a night help card in the reading room, and a closing warning. Finding a seat isn't the problem; holding one is, so the card is permission to step away, not a punishment |
| **What changes backstage** | Fixed staff rounds in exam weeks. Held-items log by seat, time and items, never names. Hourly totals. Socket audit into the fault log, then power strips where CFS approves. Unclaimed items go to security with the log |
| **Fragments** | SF-13, SF-06, SF-32, SF-09, SF-19, SF-45, SF-10, SF-12 |
| **Improvement points** | IP-04, IP-05, IP-06, IP-14, IP-34, IP-35, IP-50 |
| **Owner** | Librarian (rule), desk staff (rounds and tally), LAC (liability for the shelf), CFS (power, boundary) |
| **Fallback** | The paper card is both the fallback and the main tool. No app |
| **Prototype** | [Hold It](../docs/prototypes/hold-it.html) |

#### Ask Once

| | |
|---|---|
| **What changes for the user** | One door for anything the library can get for you: a paper you can't open, an inter-library loan, a book to buy, a hold, a thesis, a database that won't load off campus, a book in another format, a donation. One form on the Help Portal gives a ticket number, and statuses come by email: received, checking our subscriptions, asking another library, ready. A holds shelf by the entrance. A "reading from home" guide and Google Scholar links that say "full text via IIITH". Fifteen minutes with a librarian before a deadline. Audiobooks for every student, with headphones on loan. Braille and accessible formats on request |
| **What changes backstage** | One shared request log with a queue owner and a named backup. Each request has an owner and a status. Membership of Sugamya Pustakalaya and Bookshare, the Drishti route, and a braille press for braille-ready files. Audio editions flagged in the catalogue. An evacuation plan with a refuge point and a voluntary list security can check |
| **Fragments** | SF-30, SF-24, SF-29, SF-11, SF-20, SF-31, SF-03, SF-27, SF-47, SF-48, SF-50, SF-26 |
| **Improvement points** | IP-07, IP-08, IP-09, IP-15, IP-24, IP-36, IP-37, IP-39, IP-40, IP-43, IP-44, IP-47, IP-48, IP-49, IP-52 |
| **Owner** | Reference section (front door and queue), acquisition and circulation (their request types), librarian (accessible formats and audiobooks), IT (portal and VPN, boundary) |
| **Fallback** | Paper request slip at the desk; staff log it and phone or email the user |
| **Prototype** | [Ask Once](../docs/prototypes/ask-once.html) |

#### Backstage Loop

| | |
|---|---|
| **What changes for the user** | Mostly things that stop going wrong: official hours on a board at the door and online, a book drop that works when the counter's shut, returned books back on the shelf by the next morning, a socket that gets fixed and a "fixed" note on the wall, a five-day hold window, a reminder before the due date, no receipt to carry to the counter, and a "you said, we did" board |
| **What changes backstage** | One hours record and an Exam Mode checklist. Book drop checked in each morning with the previous day's date; trolley sorted by floor. Faster approvals inside a term budget; a hold for the requester at accession. One loan record in LIBSYS. A fault log with a Friday chase. Hourly and monthly totals, never individuals, in a one-page dashboard to the LAC. Visit notes after every study visit |
| **Fragments** | SF-16, SF-22, SF-02, SF-14, SF-37, SF-17, SF-18, SF-34, SF-35, SF-46, SF-39, SF-23, SF-49, SF-32 |
| **Improvement points** | IP-01, IP-02, IP-12, IP-13, IP-16, IP-19, IP-21, IP-31, IP-42, IP-45, IP-51, IP-55, IP-56, IP-57 |
| **Owner** | Librarian names a role for each loop; the LAC reviews the numbers |
| **Fallback** | Printed hours sheet, paper fault book, counter returns, outage-only issue sheet |
| **Prototype** | The staff view in each prototype, and the [explainer page](../docs/index.html) |

### 12.3 The new corners

| Corner | What it is | Where and who | Fragments and IPs |
|---|---|---|---|
| **Listening and accessible reading corner** | Audiobooks for every student, headphones on loan, a screen-reader PC, a scanner, and the desk where accessible formats and braille are requested | Ground floor, step-free, by the request desk. Librarian owns it | SF-47, SF-48, SF-27 · IP-24, IP-48, IP-49 |
| **Resource exchange corner** | A shelf and board where students swap notes, books, calculators and lab kits; nothing with a name or graded work on it; unclaimed items cleared monthly | Near the entrance. Desk staff | SF-50 · IP-36 |
| **Book donation corner** | Books left at the desk with a slip. The library checks duplicates and condition, then adds them to the collection or puts them on the exchange shelf, and emails the donor which | Next to the exchange corner. Acquisition section | SF-50, SF-17 · IP-37 |

### 12.4 To-be journeys

**One student, one exam evening.** An M.Tech student checks the hours on the library website from the hostel: building open to 1 AM this week, reading room 24x7. At 7:40 PM she taps her ID card at the door and confirms her laptop with one tap. The OPAC says "on shelf, first floor, range 12" with a map link, and the shelf-end label matches. Her carrel has power. At 8:50 she writes "back by 9:40" on the desk corner and goes to dinner; the 9:30 round sees a valid time and moves on. A paper she needs isn't in IIITH's subscriptions, so she asks once and gets a ticket number. Two days later the status reads "asking another library", then "ready", with the PDF attached. On her way out she leaves last term's calculator on the exchange shelf.

```mermaid
journey
  title One exam evening after the redesign, student side
  section Before
    Checks official hours online: 4: Student
    Requests a paper online, gets a ticket: 4: Student
  section Arrive
    Taps ID card, confirms laptop: 5: Student
    Bag to a numbered shelf: 4: Student
  section Find
    OPAC shows floor, range and map: 4: Student
    Shelf-end label matches: 5: Student
  section Study
    Desk with power: 4: Student
    Writes a back-by time, goes to dinner: 4: Student
    Round sees a valid time, desk kept: 5: Student, Desk staff
  section After
    Ticket says asking another library: 4: Student
    PDF arrives with a ready email: 5: Student
```

**Desk staff, the same evening.** Before the shift, the Exam Mode checklist is already done: hours posted, security and CFS told, book drop open. At 8 PM the staff member writes the hourly seat total on the board and does the first round with the held-items log: seat, time, items, no names. Between rounds they work the shared request queue: two new paper requests, one checked against subscriptions and closed with a link, one sent to a partner library with the ticket updated. A student reports a dead socket by the QR sticker; it goes into the fault log with the CFS ticket number. At closing, unclaimed items go to security with the log page. The next morning the drop is checked in with the previous day's date, a returned book with a hold goes to the holds shelf, and the hold-ready email goes out on its own.

### 12.5 Rollout in three phases

| Phase | What gets done | Owner | Gate before the next phase |
|---|---|---|---|
| **1. Pilot this semester** | Retire the fingerprint reader; card scan and paper laptop card at the door; printed map, call-number card, shelf labels; back-by rule, rounds and held-items shelf in one exam week; socket audit and charger lending; night help card; one request door with a shared log; Sugamya and Bookshare membership, one screen-reader PC, headphones; braille on request through a press; exchange and donation corners; book drop, returns routine and fault book; hourly totals and the first monthly dashboard | Librarian and desk staff; the team runs the measurement | Entry time drops; exit cards show seats freed without complaints; a month of request log; at least one accessible-format request handled end to end |
| **2. Next academic year** | Card tap on one gate record with laptop confirmation; OPAC map link with accessible mode; weekly RFID shelf reads; power where the audit found gaps; status emails from the log; kinder hold rules and the full notice set; faster approvals and a hold for the requester when a book is processed; licensed audiobook platform; course-ready shelves and the thesis repository; single sign-on, DELNET and student assistants if the numbers support them | Librarian with security, IT, CFS (boundary), LIBSYS vendor; LAC for rules and budget | One semester of numbers; security agrees which entry record goes; the LAC signs off the seat rule and the term budget |
| **3. New library building** | Design in what phases 1 and 2 proved: card-tap gate with a laptop lane, power at every desk, a step-free listening and accessible reading corner by the entrance, a break spot, a talk-allowed corner; a self-check kiosk for after 8 PM, holds lockers and a return sorter only if the numbers justify them; an opt-in phone-held face lane only after a DPDP review | Librarian and LAC with the building team | Each new-building item has a phase 1 or 2 trial and a use count |

### 12.6 See the redesign

> [!TIP]
> - **Explainer page:** [docs/index.html](../docs/index.html), the redesign end to end. Live link: https://prathyushakalluri.github.io/service_design_library_project/ (live once GitHub Pages is enabled on the main branch, `/docs` folder)
> - **Prototypes** (demo data only, no real student data): [Tap In](../docs/prototypes/tap-in.html) · [Find It](../docs/prototypes/find-it.html) · [Ask Once](../docs/prototypes/ask-once.html) · [Hold It](../docs/prototypes/hold-it.html)
> - **Video walkthrough:** [Video walkthrough: link to be added]
> - **Detailed concept:** [14-redesign-concept.md](14-redesign-concept.md); backstage: [research/19-backstage-redesign.md](../research/19-backstage-redesign.md)

---

## 13. Unknowns and questions for the librarian

Ask "what happens today" and "which is current", not "is it fine". Each question names the fragment it settles. Where a question belongs to CFS, IT or security, record "boundary: unit" and ask only for the library's side (DEC-010). The five brief-specific questions are in [The Option 16 brief, part by part](#open-questions-for-the-librarian); the list below covers the rest.

<details>
<summary><b>Hours, nights and closing</b> (4)</summary>

1. Who keeps the Working Hours page and entrance hours notices updated when exam hours start? (SF-16)
2. After the main library closes at midnight (1 AM in exams), how do people enter or leave the reading room? Who's on duty, and whom do they call? (SF-10)
3. Who decides the exam-mode extension, when does it start and end, and how are students told? Is there a dated notice? (SF-22)
4. Is there a closing announcement? When and by whom? (SF-12)

</details>

<details>
<summary><b>Entry</b> (4)</summary>

5. What is each record for (gate register, biometric, laptop token, property counter, reading-room register)? Who reads them, and how long are they kept? (SF-01, SF-15)
6. Are the gate and property counter run by library staff or by security?
7. What should a student do after losing a laptop token? (SF-01)
8. Is there an RFID security gate? Who maintains the biometric and RFID devices: library, IT or a vendor? (SF-15)

</details>

<details>
<summary><b>Seats, breaks and belongings</b> (6)</summary>

9. How many seats are in the main library and on the benches by the racks, beyond the 54 in the reading room? Do the reading-room rules apply there? (SF-13)
10. Does anyone act on unattended seats? Is there a time limit? Who has authority, and what happens to items? (SF-13)
11. Does the library count occupancy or hear complaints in exam weeks? Any rough numbers? (SF-32)
12. Where should a student go to eat, take a call or rest without losing their place? (SF-06)
13. What happens to items security collects at closing: where, for how long, and how are they claimed? Is there a daytime lost and found? (SF-19)
14. When the reading room is full, does the library tell students about the classrooms opened in exams? (SF-09)

</details>

<details>
<summary><b>Facilities and safety, library's side only</b> (8)</summary>

15. Who reports facility faults (furniture, AC, lights, sockets, cleaning, pests, washrooms, water)? Through which channel, and how does the library know they're fixed? (SF-14)
16. Is the library air-conditioned? Are there washrooms and drinking water in the building?
17. What is the cleaning schedule, including around night opening and exam weeks?
18. Is there pest control for the collection? How often?
19. Is there a lift to the first floor and a ramp at the entrance? What help exists for users with disabilities? (SF-27)
20. Where are the extinguishers and the alarm? Are there drills? Who leads evacuation by day and at night? Who holds the first-aid box, and is anyone trained? (SF-26)
21. Is there UPS or generator backup for the library, its desktops and the reading room at night?
22. Is there CCTV inside the library? Who views it?

</details>

<details>
<summary><b>Counter, reservations, returns</b> (6)</summary>

23. How is a reservation intimation sent? Does the 24 h window count Sundays and after 8 PM? How many holds lapse? (SF-03, SF-31)
24. Can LIBSYS10 do online renewal, shelf holds and pre-due reminders? Are they switched off on purpose? (SF-04, SF-34)
25. In issue, which record is the real one (card, LIBSYS, biometric)? Why is the ID taken? (SF-18)
26. Is there a book drop for returns outside counter hours? (SF-02)
27. How do online fine payments reach the circulation record? (SF-35)
28. How does no-dues link to the Help Portal "No Dues" category and to academic clearance? (SF-36)

</details>

<details>
<summary><b>Finding and help</b> (4)</summary>

29. What does a call number on a rack look like? Is there a floor map? Who teaches it? (SF-07)
30. When OPAC says "available" but the book isn't on the shelf, what does staff do? Where is the stock-verification missing list published? (SF-28)
31. Who handles what in the team (circulation, acquisition, e-resources, theses, reference)? What are the reference desk hours? (SF-11)
32. Does OPAC work off campus? (SF-08)

</details>

<details>
<summary><b>Not held: purchases, papers, ILL</b> (6)</summary>

33. How is a requester told of approval, arrival or rejection? End-to-end time including the LAC wait and 2 to 3 days of processing? Requests per semester? (SF-29)
34. Is there one log for requests from all channels? (SF-17)
35. Paper requests and ILL (about 10 to 20 inter-library loan requests per semester, per the library team): which partner libraries or networks (DELNET?), cost, typical wait, copyright rule, split by user group, and who covers when the librarian is away? (SF-30)
36. Why does the Help Portal Library Office show 0 tickets? (SF-24)
37. What can a student do for a book over Rs 2000? Which password does the request form want? (SF-29)
38. How are journal subscription requests handled? (SF-29)

</details>

<details>
<summary><b>Digital</b> (4)</summary>

39. When VPN or a publisher login fails, who helps, library or IT? Does the library ever see IT's VPN tickets? (SF-20)
40. Has a publisher ever blocked campus access? How were users told? (SF-38)
41. Is there any onboarding on e-resources? Which usage statistics exist? (SF-33, SF-39)
42. How many desktops are there? Who fixes faults, and how fast? (SF-37)

</details>

<details>
<summary><b>Theses and archives</b> (4)</summary>

43. How do print theses reach the library from the Thesis Cell? Which are online in full and which paper only? Which count is right (1,749 / 1,917 / 1,877 / 1,497)? (SF-21)
44. How does a PhD scholar get a faculty recommendation for a reference loan?
45. Reprography: where, hours, cost, payment, operator, copy limit? (S21)
46. Who binds back volumes?

</details>

<details>
<summary><b>Governance, people, data</b> (9)</summary>

47. How often does the LAC actually meet? Is the Deputy Librarian post filled? Has there ever been a student member? Are minutes shared beyond members? (SF-23)
48. Is there a complaints or suggestions log? (SF-23)
49. Staff headcount, shifts and night roster, roles only.
50. Aggregate data the library can share: circulation by month and programme, holds, requests, footfall by hour (normal vs exam), e-resource usage. (SF-32, SF-39)
51. How does the library hear about placement or academic use of nearby spaces? (SF-25)
52. Visitors and alumni: how many come, how are they let in at the gate, do alumni get any access? (SF-41)
53. Orientation for first-years: what happens, and how is a new account set up? (SF-33)
54. Which audits apply to the library?
55. Who is the LIBSYS support vendor, where is it hosted, and what happens when it's down?
56. Has IIITH registered for the ONOS Phase 2 consultation? (8.4)

</details>

---

## 14. Sources

### 14.1 Our own research

| What | When | Where it's used |
|---|---|---|
| Photos taken in the library: reading-room rules, the "do not reserve seats" notice, held carrels, fire poster, first-aid box, e-resource screens | 26 Nov onward | 3.4, 2.2, 6.2, 7.2, brief Part 5 |
| Conversation with the librarian | 26 Nov | 3.2, 6.3 |
| Conversation with the academic office | 26 Nov | 3.2 |
| Student survey, 11 responses | 27 to 28 Nov | 3.3 and throughout |
| The team's own use of the library: how issue works, entry steps, paper requests, automation since 2018, noise handled on the spot | 24 to 29 Nov | throughout |

### 14.2 Library documents (`sources/library/`, captured 26 Nov 2026)

Library manual 2026 · Library Rules & Services · Desktop usage policy · FAQs · Working Hours · Guidelines (fair use of e-resources) · Library Team · OPAC · Book Request Form · Help Portal "Books" overview and Projects list · Library HomePage · e-journals · Events · Library Collections · printed brochure (photos).

### 14.3 Photos embedded in this document

| File | Where used |
|---|---|
| `research/photos/3.jpeg` | 3.4, 6.2 |
| `research/photos/4.jpeg` | 3.4, 6.2, brief Part 5 |
| `research/photos/5.jpeg` | 3.4, 6.2, brief Part 5 |
| `research/photos/2.jpeg` | 6.2 |
| `research/photos/WhatsApp Image 2026-11-24 at 17.20.43.jpeg` | 6.2 |
| `research/photos/6.jpeg` | 2.2 |
| `research/photos/7.jpeg` | 2.2 |
| `research/photos/8.jpeg` | 3.4 |
| `research/photos/9.jpeg`, `10.jpeg` | 3.4, 4.4, brief Part 4 |
| `research/photos/library brochure 1.jpeg`, `library brochure 2.jpeg` | 3.4 |
| `research/photos/web/*.jpg` (9 library photos, 6 team headshots) | 2.1, 3.4, brief Part 4 |

Captions follow `research/photos/web/SOURCES.md`. Headshots appear only in section 2.1 with role titles.

### 14.4 Team files this document draws on

- `research/18-ecosystem-evidence-pack.md`: stakeholders, lenses, services, journeys, SF-01 to SF-41, librarian questions
- `research/16-global-library-benchmarks.md`: section 8
- `research/17-iiith-research-relevance.md`: section 9
- `research/photos/web/SOURCES.md`: photo captions and brochure transcription
- `deliverables/13-brief-breakdown.md`: the brief section
- `deliverables/02-library-ecosystem-map.md`: first ecosystem map
- `deliverables/06-as-is-blueprint-draft-v0.md`: first blueprint and H1 to H9
- `deliverables/10-reimagined-library.md`: RP-01 to RP-52
- `deliverables/11-fragment-points-audit.md`: FP-01 to FP-78 and the gap list
- `deliverables/14-redesign-concept.md`: the "Tap, Find, Hold, Ask" concept, sections 11 and 12, and IP-32 to IP-60
- `research/19-backstage-redesign.md`: backstage processes P1 to P15, the source of IP-40, IP-41, IP-45 and IP-55 to IP-57
- `deliverables/15-showcase-plan.md` and `docs/`: the explainer page and prototypes linked in 12.6
- `project/DECISIONS.md`: DEC-009, DEC-010, DEC-012
- `sources/local/references/2025204040_2025204001_A2.pdf`: the team's hospital front stage and backstage map, the layout model for section 2

### 14.5 Course sources

| Concept | Source |
|---|---|
| Journey as steps; visible vs invisible; service to system; product, experience, service, system ladder | lec1 p11 to 16, p23, p30 to 31 |
| Map Your Morning five questions | lec1 p20 |
| Service ingredients incl. Time | lec1 p27 |
| Backstage failure fails the service; fragmentation | lec1 p35 to 37 |
| Invisible Service Game; IDENTIFY list; who is the customer; did you design a service or map a system; front and back stage | Lecture_2 p2 to 11 |
| Before, during, after; who else experiences it; people groups; technology; physical by zone; processes; line of visibility; information table | lectures p2 to 15 |
| Blueprint purpose, 5 layers, 3 lines, red flags, bottlenecks, phygital, stages as columns, key handoffs, offline fallback | lectures p18 to 25 |
| University as a service system; methods; benchmarking; ecosystem map; gaps; affinity; three problem levels; HMW | lectures p29 to 45 |
| Emotional journey and dramatic arc | This Is Service Design Doing, local PDF p47, p57 to 58, p81 |
