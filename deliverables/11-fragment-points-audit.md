# 11. Fragment points audit: every break we can find in today's library service

Version 1.0 | 2026-11-29 | Status: AUDIT, as-is only. Nothing here is a proposal that the team has agreed. Scope: library services and the Option 16 brief only (DEC-010). Other units (security, IT, CFS, academic office, hostels) show up only where a library service hands off to them.

## 1. How we searched and what counts

**What we read.** Every library capture in `sources/library/` (24 web pages, the 2026 Library Manual, the Help Portal pages, the publications theses page) through text extraction, plus the brochure notes (SRC-21). The team's registers: `evidence/REGISTER.md` (E-001 to E-005), the reported context R-11 to R-47 in `project/01-brief-and-campus-context.md`, the contradiction register C-1 to C-11 and service catalogue LS-01 to LS-20 in `deliverables/02-library-ecosystem-map.md`, handoffs H1 to H9 in `deliverables/06-as-is-blueprint-draft-v0.md`, the survey signals in report section 04, the as-is chapter 09, the librarian questions in `research/11`, and the redesign points RP-01 to RP-52 in `deliverables/10-reimagined-library.md` and report section 11b. Raw survey responses weren't opened; only the aggregate counts already in E-005 and section 04 are used.

**How.** We walked the service stage by stage (Discover, Access, Use, Return, Feedback, which is before, during and after) and for each service asked six questions: do two library sources disagree? does information get lost when the case passes from one person, system or channel to another? does the student hit a point with no next step? is there a service nobody can see? does anything tell the library it went wrong? and does the written rule match what people report happens? Then we checked each point against F1 to F3 and the RP list.

**What counts as a fragment point.** Any place where the student or staff member has to stitch the service together themselves: by checking a second source, repeating information, chasing a reply, guessing, or giving up. A point counts even if it's small or rare, as long as we can point to where it comes from. Things we checked and didn't find (noise conflicts, issue queues) aren't listed as fragments; see the note at the end of section 2.

**Labels.** PS = published library source (web capture, manual, brochure). OBSERVED = team photo or observation. INTERVIEW = librarian, as reported by the team. SURVEY = E-005, n=11, counts only. REPORTED = team or user report (R-xx). INFERRED = our reading of the sources, not stated anywhere. HYPOTHESIS = plausible, untested. UNKNOWN = nobody has the answer yet.

**Source shorthand.** All files under `sources/library/` unless noted.
[Hours] `Working Hours.pdf` · [FAQ] `FAQs.pdf` · [Rules] `Library Rules & Services.pdf` · [Desktop] `Library Rules and Services.pdf` (desktop usage policy) · [Manual] `library manual 2026.pdf` (section named) · [Form] `Book Request Form.pdf` · [eJ] `e-journals.pdf` · [eB] `e-Books.pdf` · [eJList] `e-Journals List.pdf` · [Guide] `Guidelines.pdf` · [Coll] `Library Collections.pdf` · [About] `Library HomePage.pdf` · [Team] `Library Team.pdf` · [Events] `Events.pdf` · [NewArr] `New Arrivals.pdf` · [HP-Books] `Overview - Books - Help Portal, IIIT.pdf` · [HP-Proj] `Projects - Help Portal, IIIT.pdf` · [Pubs] `IIIT.pdf` (publications portal, theses) · [Brochure] SRC-21 · [Map] `deliverables/02-library-ecosystem-map.md` · [BP] `deliverables/06-as-is-blueprint-draft-v0.md` · [Sec04] `deliverables/report/sections/04-library-services-exercise.tex` survey signals.

**Who feels it.** FY first-year · ST any UG/PG student · EX student in exam week · RS research scholar · FAC faculty · FAM staff and family members · VIS external visitor · DIS user with a disability · OFF user off campus · STF library staff (their hidden workload).

## 2. Master table

Severity = how much it hurts the people who meet it, times how many meet it, with a one-word reason. "Covered" names the existing fix: F1 (hours), F2 (entry), F3 (seat claiming) and RP-xx from section 11b. "Partly" means the RP touches it but doesn't solve this exact break. "No" means no redesign point covers it today.

### A. Information, hours and rules

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-01 | Reading room closing time has three answers: 24x7 on the Hours page, 9 AM to 3 AM in the FAQ and brochure | Discover (before) | Hours, reading room | Contradiction | ST, EX | [Hours] "Reading Room: Open 24 X 7"; [FAQ] timing Q; [Brochure]; C-1 (PS). Survey: 6 said 3 AM, 3 said 24 h, 1 midnight, 1 didn't know (SURVEY) | High (widespread) | F1, RP-01 | One hours record, others link to it |
| FP-02 | Exam-period hours exist only as a generic line ("upto 01.00 am during end semester examinations"); the dated notice (9 AM to 1 AM, Sundays 10 AM to 1 AM) isn't on the website, and nothing says when exam mode starts and stops | Discover | Hours | Channel gap | EX | [Hours], [FAQ] (PS); C-2; R-25 notice not found as dated (REPORTED) | Med (seasonal) | F1, RP-02 | Exam Mode notice with start and end dates on the single hours page |
| FP-03 | Main library closes at midnight (1 AM in exams) while the first-floor reading room is said to run to 3 AM or 24x7. No source says how you get in or out after the main floor shuts, who's on duty, or which rules apply then | Access, Use (during) | Hours, reading room | Dead end | EX, RS | [Hours] vs [FAQ] (PS); the gap itself INFERRED; who staffs nights UNKNOWN (`research/11` B5) | Med (night users) | Partly F1, RP-18 | State the after-midnight route and contact on the hours page |
| FP-04 | Holidays: Hours page says "closed for only 6 National holidays", then lists festivals with moving dates (Sankranthi, Ramzan, Dusshera) and gives no dates; Sundays and holidays are also "10 AM to 5 PM", so it's unclear which holidays close and which run short hours | Discover | Hours | Contradiction | ST | [Hours] (PS); reading INFERRED | Low (few days) | No | Publish a dated holiday list each semester |
| FP-05 | Research scholar loan limit is 5 books in the manual but 10 (full-time) or 5 (part-time) on the Rules page; PGSSP is missing from the manual's table | Discover, Use | Borrowing | Contradiction | RS, ST | [Manual] Circulation Section table vs [Rules] Circulation table (PS); C-3 | Med (research) | RP-03 | Librarian rules on one table; manual and web copy it |
| FP-06 | Renewal: FAQ says "Only one Time (After the first 14 days)"; the manual says books "can be renewed unless they are reserved", with no limit | Return (after) | Renewal | Contradiction | ST, RS | [FAQ] renewal Q vs [Manual] Renewals (PS); not in C-list (new) | Low (rarely asked) | Partly RP-03 | Add renewal limit to the one rules sheet |
| FP-07 | Lost book that's out of print: "present cost" (Rules, FAQ) vs "double of the cost" (manual); the summer block adds "replace within one week" | Return | Loss and fines | Contradiction | ST | [Rules], [FAQ], [Manual] Loss of Books (PS); C-4 | Low (rare) | RP-03 | One loss rule, with an example cost |
| FP-08 | Summer vacation block on the Rules page says "maximum of two books per member" and "₹5.00 per day" fines, which clashes with the category limits and the Rs 1/Rs 2 fines above it; no summer dates given | Discover, Return | Borrowing, fines | Contradiction | ST, RS | [Rules] Extended Borrowing Period vs Circulation (PS); C-10 | Low (seasonal) | RP-03 | Say whether summer replaces or adds to normal limits, with dates |
| FP-09 | OPAC login: FAQ says "no need to give Password"; the activation page needs roll number, password and email activation | Access | OPAC, My Account | Contradiction | FY, ST | [FAQ] checked-out books Q vs SRC-18 (PS); C-6 | Med (first login) | RP-03 | One login how-to, linked from OPAC |
| FP-10 | Fine payment: manual says pay online, then bring or email the receipt with name, roll number and signature; FAQ says pay online or by digital payment at the counter. The student does the reconciliation, and the online link isn't on the page we captured | Return | Fines | Broken handoff | ST | [Manual] Mode of Book Overdue, [FAQ] fine payment Q (PS); C-5; link location UNKNOWN | Low (8 of 11 never paid, SURVEY) | Partly RP-03 | Pay once, and the record clears without a receipt run |
| FP-11 | Who can use the library: FAQ lists students, faculty and staff only; Rules and manual add family members, whose card is applied for to the LAC Chair (Annexure II) | Discover, Access | Membership | Contradiction | FAM | [FAQ] who can use Q vs [Rules], [Manual] Annexure II (PS) | Low (small group) | No | List every member type in one place with how to join |
| FP-12 | Collection counts disagree: theses 1,749 (About, Collections) vs 1,917 (theses list) vs 1,877 (publications portal); e-books 26,236 (About) vs 26,244 (Collections) | Discover | Collections, theses | Contradiction | RS, ST | [About], [Coll], [Pubs] "Total Theses: 1877" (PS); C-8; e-book gap is new | Low (trust) | RP-04 (theses only) | One counts table, auto-updated or dated |
| FP-13 | Manual contradicts itself: LAC "Deputy Librarian as the Member Secretary" but its own list names the Librarian as "Secretary & Convener"; no deputy on the Team page; LAC meets "at least three times in each semester" vs "quarterly" reported | Feedback (backstage) | Governance | Contradiction | STF, FAC | [Manual] LAC section and Library Committee list, [Team] (PS); C-9; R-28 (REPORTED) | Low (backstage) | No | Correct the manual; publish the meeting calendar |
| FP-14 | E-resource lists differ between manual and web: manual's e-books are ACS, EBSCO, Springer LNCS; the e-Books page shows Cengage/Pearson/TMH/Wiley core textbooks, Wiley, PACKT, ACS, LNCS and no EBSCO. HBR is listed under e-journals but lives in Edzter | Discover | E-resources | Contradiction | ST, RS | [Manual] E-Resources vs [eB], [eJ] (PS); which is current INFERRED | Low (confusing) | No | Website is the list; manual points to it |
| FP-15 | No page carries a date or owner. Every page shows "Since April 15th 2020"; nobody named keeps hours, FAQ or rules current. This is the root of FP-01 to FP-14 | Discover | Website, all | Ownership gap | All | All captures (PS); page owner UNKNOWN ([BP] S1 backstage; `research/11` D1) | Med (root cause) | Partly RP-01 | Name a page owner and show "last checked" dates |
| FP-16 | FAQ dead end: "Is entry/exit mandatory?" answers "Refer to library rules section", but the Rules page says nothing about entry or exit | Discover, Access | Entry | Dead end | FY, VIS | [FAQ] entry/exit Q vs [Rules] (PS) | Low (small but telling) | Partly F2 | Write the entry steps where the FAQ points |
| FP-17 | Desktop policy forbids "Desktop equipment/s with personal accessories" and, two lines later, tells users to "save their work on personal storage devices" | Use | Library computers | Contradiction | ST | [Desktop] (PS) | Low (rare use; 9 of 11 never used, SURVEY) | No | Say which devices are allowed |
| FP-18 | Rules, signs and guides appear only in English | Discover, Use | Information | Accessibility | FY, VIS, FAM | Web captures and E-001, E-002 sign photos (PS, OBSERVED); "only English" INFERRED from what we've seen | Low (unmeasured) | RP-37 | Translate the one-page essentials first |

### B. Entry and the door

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-19 | One visit is recorded up to four ways: visitor register, biometric, laptop token, property counter | Access | Entry | Broken handoff | ST, EX | [Brochure] register and property counter (PS); R-23 token and biometric (REPORTED); 6 of 11 had a delay or confusion: register/token queue 4, bag counter 3, register vs biometric 3 (SURVEY) | High (every visit) | F2, RP-05 | Keep the one record that's actually used; drop the rest |
| FP-20 | The reading room has its own sign telling "every reader entering" to sign the Visiting/Gate Register, after the student has already passed the gate | Access | Reading room entry | Broken handoff | EX | E-001 (OBSERVED); whether it's a second register UNKNOWN | Med (repeat step) | F2, RP-05 | Confirm; one sign-in per visit |
| FP-21 | Nobody can see what the register and biometric records are for, who reads them, or how long they're kept | Access (backstage) | Entry | Ownership gap | ST, STF | [BP] S2 backstage "purpose UK"; chapter 09 blueprint (UNKNOWN) | Med (unowned data) | F2 | Ask security and library what each record is used for; drop, don't add, records |
| FP-22 | Lost laptop token: no published route for what to do | Access, exit | Entry | Dead end | ST | 1 of 11 lost a token (SURVEY); no source mentions it (PS by absence) | Low (rare) | RP-06 | Lost-token route on a sign at the counter |
| FP-23 | Property counter full or unclear | Access | Bag storage | Rule-practice gap | EX | 3 of 11 (SURVEY); [Brochure] property counter (PS) | Med (peak) | RP-06 | Numbered shelves sized for exam weeks |
| FP-24 | Book rules split by floor: personal or issued books aren't allowed in the main library or stacks, only in the first-floor reading room. A student coming to return a book, or carrying their own notes, has to work out the route through the bag counter themselves | Access | Entry, reading room | Rule-practice gap | ST, EX | [FAQ] "Can I bring my books" Q, [Rules], [Brochure] (PS); the routing problem INFERRED | Low (confusing) | No | Show the route: where returns go, where own books go |

### C. Seats, breaks and closing

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-25 | "Do not reserve seats" is a sign with nobody behind it: no time limit, no rounds, no release, no record | Use (during) | Reading room | Rule-practice gap | EX | E-002 notice, E-003 carrels with items and no person (OBSERVED); 10 of 11 leave some or all items when stepping away; 2 away over an hour (SURVEY); R-33 (REPORTED) | High (exam weeks) | F3, RP-08, RP-09, RP-10 | Back-by rule with staff rounds and a held-items shelf |
| FP-26 | 54 seats and no way to know if one's free before walking over | Access | Reading room | Missing feedback | EX | [Manual] Reading Room Facility, 54 seats (PS); 4 of 11 sometimes or often found no seat last exams (SURVEY) | High (exam weeks) | RP-07 | Totals-only count at the door and online |
| FP-27 | Benches by the racks are a second study service nobody documents: no seat count, no rules, no hours | Use | Study seating | Invisible service | ST, EX | LS-14 (PS by absence); R-40 (REPORTED) | Med (unknown size) | No | Count and describe them; same away rule as the reading room |
| FP-28 | No food, no calls in the reading room and nowhere close to go with your bag, so stepping away means leaving things on the desk | Use | Reading room | Rule-practice gap | EX | E-001 no food or phones (OBSERVED); 10 of 11 leave items (SURVEY) | Med (drives FP-25) | RP-11 | A break spot near the door |
| FP-29 | The library asks you to keep valuables with you and says it isn't responsible for loss, but gives you no locker or held-items shelf, and lost and found is only described for items left "at the library closing time". Daytime losses have no route | Use | Belongings, lost and found | Dead end | EX | E-001, E-002 (OBSERVED); [FAQ] Lost and Found Q; [Desktop] "not responsible" (PS) | Med (common) | Partly RP-08 | Held-items shelf with a log, open all day |
| FP-30 | At closing, security holds forgotten items. Where they go, how long they're kept and how to claim them the next day isn't written, and the case crosses into security | After | Lost and found | Broken handoff | ST, EX | [FAQ] (PS); process UNKNOWN (`research/11` B4); H4 in chapter 09 | Med (stressful) | No | Written claim route: place, hours, how long kept |
| FP-31 | No closing announcement or warning is described anywhere, while 10 of 11 students give a closing time that's either wrong or unconfirmable | During, after | Closing | Missing feedback | EX | 6/3/1/1 split (SURVEY); closing practice UNKNOWN | Med (caught out) | Partly F1 | Fixed warning at 30 and 10 minutes, same time every night |
| FP-32 | When the reading room is full, the library doesn't point anywhere: classrooms opened in exams are run by the academic office and never mentioned by the library | Use | Reading room overflow | Broken handoff | EX | R-30 classrooms (REPORTED); no library source mentions overflow (PS by absence); handoff gap INFERRED | Med (exam weeks) | Partly RP-07 | "If full, try" board with tonight's open rooms (boundary partner supplies the list) |
| FP-33 | Students can't easily tell library spaces from the workspace next door; even the team first read a workspace email as being about reading rooms | Discover | Study places | Channel gap | FY, ST | R-34 and its correction (REPORTED); reading INFERRED | Low (confusing) | No | Clear signs of who runs which space and its rules |
| FP-34 | Comfort basics are unknown: working sockets, light, air at each seat | Use | Reading room | Missing feedback | EX | UNKNOWN; not in any source | Low (unmeasured) | RP-52, RP-35 | Count working sockets once |

### D. Counter hours, reservations, returns and after-hours

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-35 | Circulation runs 10 AM to 8 PM while the building is open to midnight (1 AM in exams): four to five hours a day when you can be inside but can't borrow or return. Exam hours don't extend the counter | Use, Return | Issue, return | Channel gap | ST, EX, RS | [Hours] Opening vs Circulation Hours; [Rules] (PS) | Med (daily) | RP-16, RP-18 | Drop box now; after-8 PM help later |
| FP-36 | Sundays and holidays: "Returns and Renewals" only, so no borrowing on the day students have most time | Use | Issue | Dead end | ST | [Hours] Circulation Sunday row; [Manual] Circulation Desk Timings (PS) | Low (weekly) | Partly RP-17 | Allow pickup of holds on Sundays |
| FP-37 | A reserved book must be collected "within 24 hours of intimation", but how you're told is unwritten and the counter is shut after 8 PM and for issue on Sundays. A Saturday-evening notice can expire before you can act | Use | Reservation | Broken handoff | ST, RS | [Manual] Reserving the Documents (PS); intimation channel UNKNOWN; expiry risk INFERRED; 5 of 11 didn't know reservation exists (SURVEY) | Med (silent loss) | RP-17 | Say how you'll be told; count the window in counter hours |
| FP-38 | You can only reserve a book that's on loan. A book on the shelf can't be held for someone off campus or in class, and the limit is two | Use | Reservation | Rule-practice gap | RS, OFF | [Manual], [FAQ] reserve Qs (PS) | Low (narrow) | No | Allow a short hold on shelf copies |
| FP-39 | Renewal needs the book in your hands at the counter; no online renewal is described | Return | Renewal | Channel gap | RS, OFF, ST | [Manual] Renewals "bring the books" (PS); OPAC renewal UNKNOWN | Med (needless trip) | No | Renew in My Account unless someone's waiting |
| FP-40 | Emails come only once a book is overdue; there's no due-date reminder, and if the email doesn't arrive the FAQ puts it on the student to contact the counter | Return | Reminders | Missing feedback | ST, RS | [FAQ] notices Q (PS); no pre-due reminder INFERRED | Low (fines small) | No | A reminder two days before the due date |
| FP-41 | Issue is called "fully automated" with RFID, yet staff also fill a card, take the ID card, enter software and use biometric. Fast for students, but the same transaction is kept two or three ways | Use (backstage) | Issue | Rule-practice gap | STF | [Manual] Circulation Desk Timings, [About] RFID (PS) vs R-13, R-24 (REPORTED); C-7; issues took under 5 minutes, 7 of 11 never delayed (SURVEY) | Low (hidden cost) | Partly RP-19 | Find which record is the real one; retire the others |
| FP-42 | No-dues certificate is a separate step at the counter; the Help Portal has a "No Dues" category, and how it links to fine records and the academic office's clearance isn't written | After (exit) | No-dues | Broken handoff | ST, RS | [Manual], [FAQ] no-dues Q, [HP-Proj] Library Office "No Dues" (PS); link UNKNOWN | Low (once, but at a crunch) | No | One no-dues status students can check |

### E. Finding things

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-43 | The call number is handed over as a "code" nobody explains, and finding a book on the racks by its number is the hardest task in the survey. Shelf codes like D1/D2 for print journals aren't explained either | Use | Finding a book | Broken handoff | FY, ST | R-13 code "not understood" (REPORTED); 3 of 11 found rack-finding hard, the highest "hard" count (SURVEY); [Manual] Technical Processing; [Print Journals] locations (PS) | Med (common) | Partly RP-48, RP-28 | Floor map and a "how to read a call number" card at the OPAC terminal |
| FP-44 | No single search: OPAC covers books; e-journals (5,767), conference proceedings (55,827), e-books, theses and open access each sit on their own list. Students go to Google first | Discover | OPAC, e-resources | Channel gap | ST, RS | [OPAC], [eJList], [e-Conference Proceedings], [eB], theses list (PS); 7 of 11 used Google first; 4 didn't know OPAC (SURVEY); split INFERRED | Med (wide) | Partly RP-21, RP-46 | One "start here" search page that points into each list |
| FP-45 | OPAC can say "available" when the book isn't on the shelf, and there's no "I can't find it" route. Stock is checked every 5 years and the manual's list of missing books is to be "publicized", nowhere we can find | Use | Finding a book | Dead end | ST | [Manual] Stock Verification (PS); mismatch HYPOTHESIS; where publicized UNKNOWN | Low (unmeasured) | Partly RP-15, RP-49 | "Not on shelf" slip at the desk that triggers a search |
| FP-46 | Who handles what is invisible: the Team page lists names but no tasks, three people share extension 1305, and there are separate addresses (library@, librarian@, personal). The reference desk's hours aren't published; 7 of 11 knew it existed and never used it | Discover, Use | Help | Invisible service | All | [Team], [FAQ], [Rules] Reference Desk (PS); 7 of 11 (SURVEY) | Med (where to ask) | Partly RP-15 | "Ask here for…" table by task, one front address |
| FP-47 | OPAC from off campus: whether it works outside the campus network is unclear (the blueprint notes an internal address) | Discover | OPAC | Accessibility | OFF, RS | [BP] S3 support "internal address" (PS as noted by team); current behaviour UNKNOWN | Med (if true) | No | Check; if campus-only, say so and give the VPN route |
| FP-48 | IRINS, IIIT-H Publications, the theses list and OPAC are four separate systems in the top menu, none linked to the others | Discover | Discovery | Channel gap | RS, FAC | Nav bar on every capture; [Pubs] (PS) | Low (research) | RP-46 | Link IRINS and publications from OPAC results |

### F. Not on the shelf: purchase requests, papers and inter-library loan

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-49 | Paper request (staff download and email a paper you couldn't open) exists only by word of mouth: no page, form, owner or status | Discover, Use | Document delivery | Invisible service | RS, FAC, ST | R-39 (REPORTED); 6 of 11 didn't know (SURVEY); no source (PS by absence) | High (research need) | RP-24, RP-25 | Name it, one form, tracked |
| FP-50 | Inter-library loan happens (library sources from other institutions, gives digital or print copy by copyright) but partners, wait, cost and the copyright rule aren't written. The manual only states an aim "to ensure networking among the libraries" | Discover, Use | ILL | Invisible service | RS, FAC | R-46 (REPORTED); [Manual] Aims (PS); details UNKNOWN | Med (demand unknown) | RP-25, RP-26 | ILL page once the librarian confirms the facts |
| FP-51 | After a purchase request, the requester isn't told about approval, arrival or rejection (at least not in any document), and the ~14 days of processing after arrival is invisible | After | Book request | Missing feedback | ST, FAC | [Form], [Manual] Acquisition (PS); R-36 ~14 days (REPORTED); notification UNKNOWN (`research/11` E2) | Med (silent wait) | RP-23, RP-27 | Status line plus "your book is in" email and first hold |
| FP-52 | The form promises 4 weeks (Indian) or 6 to 8 weeks (foreign), but every request waits for LAC approval first and then ~14 days of processing, neither of which the promise counts | Use (backstage) | Book request | Rule-practice gap | ST, FAC | [Form] (PS) vs [Manual] "initiates its actions only after having approval of LAC" (PS); R-36 (REPORTED); mismatch INFERRED | Med (broken promise) | RP-26, RP-27 | Promise only what tracker data supports |
| FP-53 | Three request channels (email, web form, book exhibitions) with no shared record. The manual's "three modes of acquisition" leave out the student web form, and it mentions separate forms for general and textbooks while the web has one | Use | Book request | Broken handoff | ST, STF | [Manual] Mode of Book Acquisition and Book Request Form (PS) vs [Form]; R-36, R-42 (REPORTED) | Low (backstage) | Partly RP-24 | Every request, any channel, lands in one log |
| FP-54 | Books over Rs 2000: the student form caps cost and gives no route for anything dearer. Faculty have an "urgent online purchase" route, students don't | Use | Book request | Dead end | ST, RS | [Form] cap; [Manual] online ordering by faculty (PS) | Low (rare) | No | Say what to do above the cap (ask the desk, or a faculty sponsor) |
| FP-55 | The request form asks for institutional email and "Password" without saying which password, and doesn't say what happens after "submit" | Use | Book request | Dead end | FY, ST | [Form] (PS); which password UNKNOWN | Low (small) | No | Name the login and show a confirmation |
| FP-56 | Recommending a new journal: "An authorized user can send the request … to the Library", with no form, address, criteria or reply | Use | Periodicals | Dead end | FAC, RS | [FAQ] journal subscription Q (PS) | Low (rare) | No | Same tracked form as book requests |
| FP-57 | The Help Portal's Library Office project has Books, Journals, Magazines and No Dues, and shows 0 open, 0 closed tickets. No category for e-resource access or paper requests, and the library website doesn't link to it at all | Feedback | Help channel | Channel gap | ST, RS | [HP-Books], [HP-Proj] (PS); not in library nav (PS by absence) | Med (unused channel) | Partly RP-24 | Link it from the library site; add "can't open a paper" |
| FP-58 | Book exhibitions are said to run "every semester beginning", but the Events page shows only August 2022 and August 2026. Students who recommend at an exhibition don't hear what was bought; new arrivals are monthly PDF lists not linked to who asked | Discover, after | Acquisition, new arrivals | Missing feedback | ST, FAC | [FAQ] exhibitions Q, [Events], [NewArr] (PS); "every semester" gap INFERRED (page may be incomplete) | Low (trust) | Partly RP-23 | Post each exhibition; tell recommenders what came in |

### G. Digital resources and off-campus access

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-59 | Off-campus access sends you to IT: the e-journals page has a "Get VPN Details" link and the VPN sits under IT on the Help Portal. When VPN or a publisher login fails, there's no library help route | Access | VPN, e-resources | Ownership gap | OFF, RS, ST | [eJ] "Get VPN Details"; [FAQ] remote access Q; [HP-Proj] VPN under IT (PS); 4 of 11 didn't know VPN (SURVEY); support route UNKNOWN (H7) | High (blocks research) | Partly RP-21 | Library owns "can't open a paper", passes VPN faults to IT and follows up |
| FP-60 | Each of ~15 resources has its own publisher user guide ("Please refer to the user guide before using"); there's no IIITH-specific how-to | Use | E-resources | Channel gap | ST, RS | [eJ], [eB], e-Database page (PS) | Med (wide) | RP-21 | One local "where to find it" card |
| FP-61 | A rich digital offer is almost unused: 10 of 11 knew e-journals and never used them, 3 didn't know IIIT-H provides them or that off-campus works, HBR via Edzter goes unnoticed | Discover | E-resources | Invisible service | ST, FY | SURVEY (E-005, Sec04); R-12, R-41 (REPORTED) | Med (need unproven) | RP-21, RP-28 | Show it at the moment of need (course pages, Ask desk) |
| FP-62 | Systematic downloading can get the whole campus blocked by a publisher, but the only warning is a page note; who tells users if access is cut, and how it's restored, isn't written | Use | E-resources | Missing feedback | All | [Guide] (PS); recovery UNKNOWN | Low (rare, campus-wide) | No | A status note on the e-resources page when a publisher blocks access |
| FP-63 | Remote access is for "current" students, faculty and staff only. Visitors get print only; students lose access at graduation with no warning or handover | Access, after | Membership, VPN | Dead end | VIS, ST at exit | [FAQ] remote access and visitor Qs (PS); end-of-access warning INFERRED | Low (edge) | No | Tell leavers what stops and when; point to open access list |

### H. Theses, reference and reprography

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-64 | Theses are "reference only, in the library" per the FAQ, while the publications portal shows abstract and PDF links for recent theses. Which theses can be read online, and which only on paper, isn't said | Discover | Theses | Contradiction | RS, ST | [FAQ] thesis Q vs [Pubs] "Abs PDF" (PS); 6 of 11 didn't know theses are available (SURVEY) | Med (research) | Partly RP-22, RP-34 | One theses page: online, on paper, how to read each |
| FP-65 | How you actually get a paper thesis (open shelf or ask staff, where, when) isn't written | Use | Theses | Dead end | RS, ST | No source (PS by absence); UNKNOWN (`research/11` F2) | Med (archives brief) | Partly RP-22 | Three-step "read a thesis" note on the page and at the desk |
| FP-66 | PhD scholars can borrow reference books "with recommendation of faculty", but there's no form or step for getting that recommendation to the counter | Use | Reference | Broken handoff | RS | [Manual] Reference Service (PS) | Low (narrow) | No | A short recommendation form |
| FP-67 | The online theses list shows author names with roll numbers | Discover | Theses | Ownership gap (privacy) | ST, RS | SRC-19 register note on the theses list (PS) | Low (dignity) | No | Drop roll numbers from the public list |
| FP-68 | Reprography is listed "as per copyright", with no cost, hours, operator, payment method or page limit; thesis photocopying is allowed with the same undefined limit | Use | Print and photocopy | Invisible service | ST, RS | [Rules], [Manual] Reprographic Facility, [FAQ] thesis Q (PS); details UNKNOWN | Low (unasked) | No | One line: where, when, cost, how to pay, what you can copy |

### I. Onboarding and first contact

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-69 | No onboarding touchpoint: students learn rules from signs (6), friends (4), staff correcting them (3), orientation (2); 2 never really learnt them | Discover (before) | Information | Missing feedback | FY | SURVEY (Sec04); R-37 (REPORTED); H9 | High (shapes everything) | RP-28, RP-29 | Orientation-week email plus a 30-minute trail |
| FP-70 | Registration of new users is a circulation task in the manual, but a first-year's path to a working account (ID card active, OPAC password emailed) isn't described | Access | Membership, OPAC | Broken handoff | FY | [Manual] Circulation Section; SRC-18 (PS); actual path UNKNOWN | Med (first week) | Partly RP-29 | "Your first week" checklist with the account steps |

### J. Faculty and research

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-71 | Course textbooks are bought "in multiple copies", but there's no step that matches a course's reading list to holdings before term; the faculty urgent-purchase route needs the library's certificate of non-availability plus approval and sanction | Before | Acquisition | Broken handoff | FAC, ST | [Manual] Print books and online ordering (PS) | Low (seasonal) | RP-20 | Reading-list check before week 1 |
| FP-72 | Faculty and students see no usage data: a professor wonders why so few borrow, while the library collects circulation and e-resource statistics it doesn't publish | Feedback | Governance | Missing feedback | FAC, STF | R-17 (REPORTED); [Manual] Circulation stats and E-Resources Procurement usage statistics (PS) | Low (slow harm) | RP-44 | Three numbers per semester on the website |

### K. Accessibility

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-73 | No document mentions any accessibility service: accessible formats, accessible seats, a screen-reader desktop, help fetching books, or a step-free route to the first-floor reading room (lift UNKNOWN). Entry by handwritten register and biometric may not suit everyone | All | All | Accessibility | DIS | All captures, manual (PS by absence); route UNKNOWN; entry barrier INFERRED | Med (high for few, unmeasured) | RP-36, RP-38, RP-39, RP-48 | Publish what help exists today and who to ask |

### L. Feedback and governance

| ID | Fragment point | Stage | Service | Type | Who | Evidence (label) | Severity | Covered? | Fix direction |
|---|---|---|---|---|---|---|---|---|---|
| FP-74 | The only feedback route is "drop an email"; no form, no complaints log we know of, and nothing tells users what changed because of their feedback | Feedback (after) | Communication | Missing feedback | All | [FAQ] recommend-a-book Q (PS); log UNKNOWN | Med (no learning loop) | Partly RP-43 | Short form plus "you said, we did" board |
| FP-75 | The library committee has no student member and its minutes go only to members | Feedback | Governance | Ownership gap | ST, RS | [Team], [Manual] LAC (PS) | Med (no voice) | RP-43 | One student seat; publish a summary |
| FP-76 | The provider says "everything is fine" while its own notice names a known problem (seat reserving). Problems that don't reach a desk don't get recorded as problems | Feedback | Governance | Missing feedback | STF, EX | E-004 (INTERVIEW) vs E-002 (OBSERVED) | Med (blind spot) | Partly RP-44 | Count a few things on purpose each exam week (totals, not people) |
| FP-77 | The manual claims Wi-Fi "anywhere in the campus" for e-resources; a hostel study area reportedly has no LAN or Wi-Fi. Boundary issue, but the library's own document over-promises | Use | E-resources | Contradiction | ST | [Manual] E-Resources (PS) vs R-11 (REPORTED); C-11 | Low (boundary) | Partly RP-42 | Drop the claim or say where it holds |
| FP-78 | The brief's group study room booking isn't a library service; groups go to rooms in other buildings, and no library page tells them where | Discover | Group study | Dead end | ST | LS-15 (PS by absence); R-22 (REPORTED) | Low (not a pain here) | Partly RP-14 | One line on the website pointing to the rooms and who books them |

**Checked and not counted as fragments.** Noise conflict between quiet and group zones: 6 of 11 rarely, 3 never noticed it (SURVEY), and the librarian agrees (R-35). Issue queues: everyone who issued did so in under 5 minutes (SURVEY, R-47). Both stay on the map as "checked, not found".

**Total: 78 fragment points.**

## 3. Clusters and how they link

| Cluster | Points | What's going on |
|---|---|---|
| A. One source of truth | FP-01 to FP-18 | Many pages say the same thing differently, and nobody owns them (FP-15 is the root) |
| B. The door | FP-19 to FP-24 | Several records and rules at entry, with unclear purpose |
| C. Seats, breaks, closing | FP-25 to FP-34 | Rules with no backstage; nowhere to take a break; closing and lost property hand off to security without a written route |
| D. Counter time | FP-35 to FP-42 | Everything that needs the 10 AM to 8 PM counter, and windows (reservation, renewal) that don't fit around it |
| E. Finding | FP-43 to FP-48 | Many separate lists, a call number nobody explains, no "who to ask" |
| F. Not on the shelf | FP-49 to FP-58 | Real services (papers, ILL, purchases) that run on email with no status, promise or feedback |
| G. Digital and off campus | FP-59 to FP-63 | Access depends on IT's VPN, with no library help when it fails |
| H. Theses and copies | FP-64 to FP-68 | Archive access unclear between paper and online |
| I. Onboarding | FP-69, FP-70 | No first contact; rules learnt by being corrected |
| J. Faculty and research | FP-71, FP-72 | Course lists and usage data don't meet |
| K. Accessibility | FP-73 | Nothing written at all |
| L. Feedback | FP-74 to FP-78 | Nothing comes back to the library, and nothing goes back to users |

**Where one fix solves several.**
- **A + I + C (FP-31) + B (FP-16).** A named page owner with one rules sheet and one hours page (FP-15) is also the content of the orientation email (FP-69), the closing-time warning (FP-31) and the missing entry steps (FP-16). Fix A first; I is then cheap.
- **F + G + L + E (FP-46).** One tracked request route ("ask once, see where it is") covers paper requests (FP-49), ILL (FP-50), purchase status (FP-51, FP-53), journal requests (FP-56), VPN and login failures (FP-59) and the empty Help Portal (FP-57). Its data then feeds the feedback board and usage numbers (FP-72, FP-74, FP-76). The same route answers "who do I ask" (FP-46).
- **C + D + B.** A held-items shelf with a log (FP-29) is also the daytime lost and found and the morning claim point for items security collects (FP-30). A break spot (FP-28) cuts the reason for leaving items (FP-25). A drop box and after-8 PM help (FP-35) fix the reservation window (FP-37) and Sunday pickup (FP-36), and give the night reading room someone to ask (FP-03).
- **E + H + G.** One "start here" search page (FP-44) is where the thesis how-to (FP-64, FP-65), the e-resource card (FP-60, FP-61) and the off-campus OPAC answer (FP-47) belong.
- **B + K.** Dropping redundant entry records (FP-19, FP-21) also removes the handwriting and biometric barrier (FP-73).
- **L feeds everything.** Without FP-74 to FP-76 fixed, the library can't tell whether any other fix worked.

## 4. Gaps not yet covered by any redesign point

These have "No" in the Covered column. We suggest adding them as RP-53 onward, grouped so they don't become 30 separate points.

| Suggested new point | Closes | Effort |
|---|---|---|
| **Page owner and "last checked" date on every page** (owner named, not just one hours record) | FP-15 (and keeps RP-01/RP-03 from going stale) | Low |
| **After-midnight route for the reading room**: how to get in and out, who's on duty, which rules apply | FP-03 | Low |
| **Dated holiday and exam-mode calendar** each semester | FP-04 (FP-02 partly) | Low |
| **Member types page**, including family and visitors, with how to join and what each gets | FP-11, FP-63 | Low |
| **Fix the manual's own contradictions** (LAC secretary, e-resource list, acquisition modes, forms) and point it to the website for anything that changes | FP-13, FP-14, FP-53 | Low |
| **Desktop policy wording** on personal devices | FP-17 | Low |
| **Show the book route at the door**: returns here, own books to the reading room | FP-24 | Low |
| **Bench seating described and counted** | FP-27 | Low |
| **Written lost-property claim route** with security (place, hours, how long kept) | FP-30 | Low |
| **Closing warnings at fixed times** | FP-31 | Low |
| **"If full, try" board** naming tonight's other rooms, supplied by the boundary owner | FP-32 | Low |
| **Signs that say who runs each study space** | FP-33 | Low |
| **Online renewal and short shelf holds** in OPAC, unless someone's waiting | FP-38, FP-39 | Med (LIBSYS settings) |
| **Pre-due reminder email** | FP-40 | Low (LIBSYS setting, if available) |
| **No-dues status** a student can check | FP-42 | Med |
| **"Start here" search page** linking OPAC, e-journal list, proceedings, theses, open access | FP-44 | Low |
| **Off-campus OPAC check**, and a line saying whether it works | FP-47 | Low |
| **Above-cap and journal requests** put on the same tracked form, with a named login | FP-54, FP-55, FP-56 | Low |
| **Help Portal linked from the library site**, with a "can't open a paper" category | FP-57 | Low |
| **Publisher-block status note** for e-resources | FP-62 | Low |
| **Leaver notice**: what access stops at no-dues and what open alternatives remain | FP-63 | Low |
| **Thesis how-to (paper and online)** on the theses page | FP-64, FP-65 | Low |
| **Faculty recommendation form** for PhD reference loans | FP-66 | Low |
| **Remove roll numbers from the public theses list** | FP-67 | Low |
| **Reprography facts line** (where, when, cost, payment, copy limit) | FP-68 | Low |
| **Library's Wi-Fi claim corrected** in the manual | FP-77 | Low |
| **Signpost to group rooms** outside the library | FP-78 (partly RP-14) | Low |

Most are one-line or one-page fixes the library controls. Three (online renewal, shelf holds, pre-due reminder) depend on what LIBSYS10 can do, which is UNKNOWN.

## 5. Questions to ask the librarian

Grouped for one sitting. Ask "what happens today" and "which is current", not "is it fine".

**Hours and closing**
1. Which reading-room hours are current: 24x7 or 9 AM to 3 AM? When the main library shuts at midnight, how do people reach or leave the reading room, and who's on duty? (FP-01, FP-03)
2. When does exam mode start and end each semester, and where is that notice published? (FP-02)
3. Which holidays close the library, and which run 10 AM to 5 PM? (FP-04)
4. Is there a closing announcement? When? (FP-31)

**Rules**
5. One ruling each on: research scholar and PGSSP loan limits, renewal limit, lost-book cost, summer limits and dates, fine payment and the receipt step, OPAC password. (FP-05 to FP-10)
6. Who updates the website, FAQ and manual, and how is a rule change passed on? (FP-15)

**Entry and seats**
7. What is each entry record (register, biometric, token, reading-room sign-in) used for, and who looks at it? Is the reading-room register a second one? (FP-19 to FP-21)
8. What should a student do after losing a laptop token? (FP-22)
9. How many seats are on the benches by the racks, and do the reading-room rules apply there? (FP-27)
10. What happens to items security collects at closing: where, for how long, and how are they claimed? Is there any daytime lost and found? (FP-29, FP-30)

**Counter and reservations**
11. How is a student told a reserved book is ready (email, SMS, OPAC)? Does the 24-hour window count Sundays and after 8 PM? How many reservations lapse? (FP-37)
12. Can LIBSYS10 do online renewal, shelf holds or a pre-due reminder? Are they switched off on purpose? (FP-38 to FP-40)
13. In the issue process, which record is the real one: card, software, biometric? Why keep all of them? (FP-41)
14. How does no-dues work with fines and the academic office? (FP-42)

**Finding and help**
15. Does OPAC work off campus? (FP-47)
16. When a book shows "available" but isn't on the shelf, what does staff do? Where is the missing-books list publicised? (FP-45)
17. Who handles what among the team (requests, e-resources, circulation, theses)? What are the reference desk's hours? (FP-46)

**Requests, papers and ILL**
18. How is a requester told about approval, arrival or rejection? How long does a request take end to end, including the committee wait and processing? (FP-51, FP-52)
19. What can a student do for a book over Rs 2000? Which password does the form want? (FP-54, FP-55)
20. For paper requests and ILL: which partner libraries or networks, typical wait, any cost, the copyright rule for digital vs print, and rough volume by user group? (FP-49, FP-50)
21. Why does the Help Portal "Books" project show no tickets? Do people email or walk in instead? (FP-57)
22. Do exhibitions run every semester, and are recommenders told what was bought? (FP-58)

**Digital**
23. When a student can't open a paper off campus, who helps: library or IT? How do they reach that person? (FP-59)
24. Has a publisher ever blocked campus access for bulk downloading? How were users told? (FP-62)
25. What happens to a student's e-resource access at graduation? (FP-63)

**Theses, reference, copies**
26. Which theses are online in full and which only on paper? How does a student get a paper thesis? (FP-64, FP-65)
27. How does a PhD scholar get a faculty recommendation for a reference loan? (FP-66)
28. Reprography: where, hours, cost, payment, and what copyright limit applies? (FP-68)

**Onboarding, access, feedback**
29. Is there any orientation for first-years? How does a new student's account get set up? (FP-69, FP-70)
30. What happens today when a blind student, or a student who can't use stairs, needs a book or the reading room? Is there a lift to the first floor? (FP-73)
31. Is there a complaints or suggestions log? Has the committee ever had a student member, and are minutes shared? (FP-74, FP-75)
32. Which usage numbers does the library already have (circulation by month, e-resource usage, footfall by hour), as totals only? (FP-72, FP-76)

## 6. Limits of this audit

Web captures are from 2026-11-26 and the manual is dated 10 Oct 2026; pages may have changed. The survey is 11 self-selected students with no research scholars or identified first-years, so research-side points (FP-49, FP-50, FP-59, FP-64) may be under-rated. Points marked INFERRED, HYPOTHESIS or UNKNOWN need the librarian's answers in section 5 before they go on the poster.
