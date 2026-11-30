# IIITH Library: backstage redesign

This note redesigns what happens behind the line of visibility at the IIITH library. It starts from the as-is backstage in `research/18-ecosystem-evidence-pack.md` (sections 3.4, 5.7 to 5.12, 6.2, 6.3) and `deliverables/12-library-service-ecosystem-and-blueprint.md` (sections 6 and 7), and the 2026 Library Manual. It adds outside practice and tools with numbers where we found them.

**How to read the numbers.** Web research ran on 29 Nov 2026: 20 searches, then three pages opened in full (DELNET, INFLIBNET ONOS, SOUL features) after a usage limit paused the tools. Every other outside figure comes from search-result summaries. The sources table says which is which. Treat every outside number as a starting point for a quote or a check, not as a fact about IIITH. Rupee figures for US sources aren't converted. Library numbers (54 reading-room seats, about 46,000 books, Rs 2000 request cap, 2 to 3 days processing, stock check every 5 years) come from the manual, brochure and team reports.

**Design stance.** Most of the breaks are handoffs with no owner and no loop back, not missing software. So the order is: fix the handoff and the record first, then switch on what LIBSYS 10 may already do, and only then buy hardware or change systems. Data is collected as counts and totals, never as a record of who sat where or who came in when.

## Contents

1. [The redesign in one table](#1-the-redesign-in-one-table)
2. [Process by process](#2-process-by-process)
3. [To-be backstage swimlane](#3-to-be-backstage-swimlane)
4. [Quick wins that need no new software](#4-quick-wins-that-need-no-new-software)
5. [Questions to settle before committing](#5-questions-to-settle-before-committing)
6. [Sources](#6-sources)

## 1. The redesign in one table

| # | Process | Main break today | Main change | Fragments it closes |
|---|---|---|---|---|
| P1 | Request intake (books, papers, ILL) | Three channels, personal inboxes, no log | One form, one shared queue with ticket numbers | SF-17, SF-24, SF-29, SF-30 |
| P2 | Purchase approval | Every title waits for an LAC meeting | Librarian approves single copies under Rs 2000 inside a term budget; LAC ratifies | SF-17, SF-29 |
| P3 | Ordering, receipt, cataloguing, processing | About 2 to 3 days from arrival to issue, all in house | Keep in-house processing (2 to 3 days); requester gets a hold and an email. Shelf-ready supply not needed now | SF-17, SF-29, SF-40 |
| P4 | Paper requests and ILL | Real service with no page, owner or log | Same queue; written steps; DELNET or named partners; turnaround target | SF-30, SF-24 |
| P5 | Circulation records | Loan kept in LIBSYS, on a paper card and by biometric | LIBSYS is the only loan record | SF-18, SF-15 |
| P6 | Notices (holds, due dates, fines) | Overdue email only; hold notice channel unknown | Pre-due reminder, hold-ready notice, gateway payment matched by staff | SF-31, SF-34, SF-35, SF-03 |
| P7 | Returns outside counter hours | No book drop | Locked book drop checked in each morning | SF-02 |
| P8 | Stock verification and shelf accuracy | Full check every 5 years; not-found list unpublished | Rolling RFID handheld checks each semester; missing items flagged in the OPAC | SF-28 |
| P9 | Facilities faults | Tickets vanish into CFS and IT queues | QR fault form tagged "Library", desk fault sheet, weekly chase, fixed board | SF-14, SF-37 |
| P10 | Seat and footfall data | No counts at all | Hourly headcount sweep in exam weeks, then gate counter totals; monthly dashboard | SF-32, SF-13, SF-39 |
| P11 | E-resource usage and access support | Statistics collected, not used; VPN failures invisible | COUNTER R5 via SUSHI, cost per use at renewal; shared triage with IT | SF-20, SF-38, SF-39 |
| P12 | Theses deposit | Two owners, four counts | One handoff from Thesis Cell to library at award; one count | SF-21 |
| P13 | Extended hours and exam mode | Owner, staff and notice unknown | Written exam-mode checklist, dated notice, student assistant roster | SF-22, SF-16, SF-02 |
| P14 | No-dues | Counter, Help Portal and academic clearance not linked | Batch run from the leaver list, status email to each leaver | SF-36 |
| P15 | ILMS platform | LIBSYS features unknown | Ask the vendor first; migrate only if the checklist fails | all notice fragments |

## 2. Process by process

Each process gives: as-is steps, where it breaks, to-be steps, owner, tool, rough cost, and the metric that shows it works.

### P1. Request intake: one door for books, papers and ILL

**As-is.** A user asks for a book by the web form (title, author, cost cap Rs 2000), by email, or at a vendor exhibition. Faculty send requisitions. Paper and ILL requests go by personal email to the librarian. The Help Portal already has a "Library Office" project with Books, Journals, Magazines and No Dues categories, with 0 tickets in our snapshot, and the library site doesn't link to it.

**Where it breaks.** No single log, so nobody can say how many requests came in, how old they are, or which were dropped. Work depends on one inbox with no cover when that person is away. The user gets no acknowledgement or status.

**To-be.**
1. One request form on the library site with a type field: buy a book, get a paper, borrow from another library, report a problem.
2. Each submission opens a ticket in one shared queue with a number and an automatic reply that states the next step and the expected wait.
3. Exhibition slips and faculty emails are typed into the same form by staff the same day.
4. Status changes (received, approved, ordered, arrived, ready, closed with reason) send the user a short message.
5. A weekly export gives volume, age of open items and median turnaround.

**Owner.** One assistant librarian as queue owner, one named backup.
**Tool.** First choice: the existing Help Portal "Library Office" project, adding "Paper request", "Inter-library loan" and "Facilities fault" categories. Fallback: a Google or Microsoft form writing to a shared sheet. A third option is a free helpdesk such as osTicket run by IT; we named it from general knowledge and didn't check its current features in this round.
**Cost.** Nil for the Help Portal or a form. Staff time to set up: about a day.
**Metric.** Share of requests acknowledged within 2 working days (target 100%). Requests per month by type. Median days open.

### P2. Purchase approval: move the wait out of the committee calendar

**As-is.** Staff compile requests, check duplicates, and place the list before the LAC. The manual says the LAC meets at least three times a semester; the team heard quarterly. The acquisition section "initiates its actions only after having approval of LAC". Faculty can buy urgently online after a non-availability certificate.

**Where it breaks.** A Rs 600 textbook and a Rs 5 lakh database pass through the same gate. A request made just after a meeting waits for the next one, which can be weeks or most of a term. The users' promise (4 weeks Indian, 6 to 8 weeks foreign) doesn't count this wait.

**To-be.**
1. At the first meeting of each term, the LAC sets a budget envelope for user requests and a per-title threshold. The form's existing cap of Rs 2000 is a natural threshold.
2. Single copies under the threshold, in scope of the collection policy, are approved by the librarian within 5 working days of the request.
3. Items above the threshold, multiple copies and subscriptions go to the LAC by e-approval: an email with the list, a 5 working day window, approval on no objection or majority reply. Only disputed or large items wait for a meeting.
4. Each LAC meeting ratifies the delegated list and sees spend against the envelope.
5. Purchase on request is the default, not the exception, for in-scope titles. Studies of patron-driven print buying (Nixon and Saunders 2010; Brigham Young University) found user-requested books circulate more and cost less per use than books chosen in the usual way. A later study at Nebraska-Lincoln questioned how much of that advantage holds once other factors are controlled, so present it as a reasonable bet, not a proven gain.

**Procurement rules.** If the institute follows the central government's GeM rules, GeM's own pages allow direct purchase up to Rs 25,000 and lowest-price buying from Rs 25,000 to Rs 5 lakh, with bids above that. Librarians on public forums argue that GFR 2017 rule 143 leaves library books outside the "goods" that must go through GeM, but that is a forum reading, not an official ruling. IIITH's own finance rules decide this; ask finance once and write the answer into the manual.

**Owner.** Librarian (delegated approval); LAC chair (envelope and ratification).
**Tool.** The queue from P1 plus a shared approval sheet. No new software.
**Cost.** Nil. Needs one LAC decision recorded in the minutes.
**Metric.** Median days from request to order (target under 10 working days for under-threshold titles). Share of requests approved, refused with a reason, or bought elsewhere.

### P3. Ordering, receipt, cataloguing and processing

**As-is.** Order with a recognised vendor (discount up to 20% Indian, 25% foreign). Receive books, certify the invoice, send to finance. Accession number on the title page, secret page and invoice; AACR2 entry in LIBSYS; Dewey call number; RFID tag (the manual doesn't say, we infer it); shelf. About 2 to 3 days from arrival to issue (team report). The requester isn't told.

**Where it breaks.** Processing itself is quick: 2 to 3 days of technical work (due date, book card, labelling, asset management entry). What breaks is that the requester can't see it and doesn't get the book first. Because in-house processing is already fast, a shelf-ready vendor contract is not a priority; the studies below are kept as background only.

**To-be.**
1. Keep the 2 to 3 days of in-house technical processing (due date, book card, labelling, asset management entry). An optional shelf-ready vendor contract is only worth considering if future volume outgrows in-house capacity.
2. For titles the vendor can't supply records for, copy catalogue first. IndCat, INFLIBNET's free union catalogue of Indian university libraries, gives records in MARC21 and MARCXML, with an Online Copy Cataloguing System for "copy" and "copy as new". WorldCat is the paid alternative. Original cataloguing only for local items such as theses and reports.
3. On receipt, staff check the record and tag against the book rather than create them, then place a hold for the requester so the first issue goes to the person who asked.
4. The OPAC shows "on order" and "in processing" records, so users see that a title is coming.
5. Course reading lists come to acquisitions four weeks before each term and are matched against holdings (SF-40).

**What the evidence says about speed and cost.**
- A Birmingham cost-benefit study, as summarised in a review, found shelf-ready books took 47% less processing time and reached the shelf 33 days sooner.
- At the University of Florida the vendor charged $2.08 a book for processing against $1.58 in house, and domestic books reached the shelf within a week of receipt. The library judged the extra $0.50 worth the staff time.
- Another library's shelf-ready books cost $10.76 each once the vendor's annual system fee was spread over the books, and were slower order to shelf (28 days against 10), which shows that a badly set up shelf-ready contract can make things worse.
- Studies quoted in one review put shelf-ready receipt to shelf at 3 to 7 days.
These are US and UK figures from before 2016. Indian vendors' processing charges need a quote and can be weighed against the discount the library already gets.

**Cataloguing standard.** The Library of Congress moved from AACR2 to RDA on 31 March 2013, and most large libraries switched between 2013 and 2015. MARC21 carries both. We didn't find evidence on Indian adoption. Practical line: keep MARC21, accept RDA records as they come from copy cataloguing and vendors, and don't spend staff time converting old AACR2 records.

**Owner.** Acquisitions and cataloguing staff; librarian for the vendor contract.
**Tool.** LIBSYS cataloguing module with MARC import (ask the vendor whether LIBSYS 10 imports MARC21 files and supports Z39.50 search); IndCat.
**Cost.** IndCat free. Hold and email for the requester: zero extra cost (uses existing email/LIBSYS).
**Metric.** Days from receipt to shelf (stay at 2 to 3). Days from request to "ready" message for requested titles. Share of records copied rather than created.

### P4. Paper requests and inter-library loan

**As-is.** A user who already knows to do it emails the librarian. The librarian downloads the paper from a subscription or asks another institution, checks copyright, and sends a PDF or print. No page, form, log, stated wait or cover. 6 of 11 surveyed students didn't know the service exists.

**Where it breaks.** Invisible to most users, dependent on one person, and leaves no evidence of volume or turnaround to argue for budget or subscriptions.

**To-be.**
1. Request through the P1 form, type "paper" or "ILL", with the citation or DOI.
2. Staff check, in order: own subscriptions, national access (ONOS and e-ShodhSindhu titles), open access copies. If found, send the link or file and close.
3. If not held, request from DELNET or a named partner library, log the partner, and tell the user the expected wait.
4. Copyright check recorded on the ticket (digital or print copy).
5. Each closed ticket records source and days taken. Titles requested three or more times a year go to the LAC as subscription or purchase candidates.
6. A one-page "Get a paper we don't have" guide on the site, linked from the e-journals page and the OPAC.

**Networks and tools.**
- DELNET's overview page (opened) lists 10,286 member libraries and these rates for Indian institutions: Rs 5,000 one-time admission plus Rs 11,500 a year (Rs 16,500 in the first year), plus 18% GST. There's no fixed ILL fee; members pay actual photocopy and courier charges. Whether IIITH is already a member isn't known.
- ONOS (One Nation One Subscription), coordinated by INFLIBNET, covers about 13,000 journals from 30 publishers for 2025 to 2027 (years per the government release). INFLIBNET's ONOS page (opened) names the beneficiaries as "6500+ government academic and R&D institutions" and says nothing about private or deemed universities. IIITH runs as a not-for-profit deemed university, so it may not be covered; ask INFLIBNET. If it is, some paper requests will close at step 2.
- Koha's ILL module tracks requests through statuses such as new, requested, requested from partners and reverted, with custom statuses allowed; from version 24.11 its default backend is called "Standard". This is the pattern to copy even without Koha: fixed statuses the user can see.
- ILLiad is the common US tool; it's built for large volumes and isn't needed here.

**Owner.** One named assistant librarian, with the librarian as backup.
**Tool.** Shared queue from P1; DELNET membership if not already held.
**Cost.** Nil for the queue. DELNET Rs 13,570 a year with GST after the first year (Rs 19,470 in the first), plus copy and courier costs per item.
**Metric.** Requests per month; share filled; median days to fill (target 2 working days for held items, 7 for ILL); requests per title for buying decisions.

### P5. Circulation records: one record for one loan

**As-is.** At issue, staff fill a paper card with the roll number, take the ID, enter the loan in LIBSYS, and a biometric step is used (biometric at entry currently not working). The manual calls the library "fully automated".

**Where it breaks.** The same loan is recorded two or three ways. Each extra record costs staff time, and fingerprint data is held with no stated purpose or retention.

**To-be.**
1. LIBSYS (with RFID at the counter) is the loan record. The paper card stops for new loans.
2. To cover a system outage, staff keep a short offline issue sheet used only when LIBSYS is down, and LIBSYS takes a nightly backup.
3. The ID card is scanned, not held.
4. Retire biometric for circulation. If entry needs a record at all, a gate counter gives a total without identity (P10).
5. Write down which records exist, who reads them and how long they're kept.

**Owner.** Librarian (decision); circulation staff.
**Tool.** LIBSYS and the RFID station already in place.
**Cost.** Nil; saves card stock and staff time.
**Metric.** Records per loan (target 1). Seconds per issue (already under 5 minutes per the survey, so this is about staff time, not queues).

### P6. Notices: holds, due dates, fines

**As-is.** LIBSYS emails overdue notices after the due date. The hold-ready notice channel isn't documented, and a hold lapses 24 hours after notice even when the counter is shut. Fines are paid online, then the user brings or emails the receipt with name, roll number and signature.

**Where it breaks.** No reminder before the due date, so fines are avoidable. A hold can lapse before the user can act. Payment reconciliation rests on the user.

**To-be.**
1. Pre-due reminder 2 days before the due date, by email.
2. Hold-ready notice by email the moment the book is set aside, stating the pickup deadline.
3. Change the rule so the 24-hour clock counts counter hours only, or make it 2 counter days.
4. Overdue notice on day 1, day 7 and day 15 (the day the fine rate doubles).
5. Fine payment: staff match the gateway's transaction list to user accounts each day; the user doesn't submit a receipt.
6. Later, if the library wants a phone channel: SMS or WhatsApp for hold-ready only, the message that matters most.

**What tools can do.** INFLIBNET's SOUL 3.0 brochure lists email and SMS alerts for issue, return and reminders, though the SOUL features page (opened) doesn't mention patron notices. Other systems (OCLC OLIB, Innovative) send hold-ready and due-soon notices by SMS or email as standard. We found nothing public on LIBSYS 10's notice settings, so the first step is to ask the vendor which notices it can send and whether pre-due and hold-ready are already there but switched off. WhatsApp Business utility messages in India were priced about Rs 0.11 to Rs 0.145 each across 2025 and 2026 per resellers, so 10,000 hold-ready messages would cost roughly Rs 1,100 to Rs 1,450 plus the reseller's fee. SMS through a gateway is a similar order of cost.

**Owner.** Circulation staff; LIBSYS vendor for configuration.
**Tool.** LIBSYS notices; payment gateway report from finance.
**Cost.** Email nil. SMS or WhatsApp a few paise to a rupee per message plus a provider fee.
**Metric.** Holds collected before expiry (share). Fines per 100 loans (should fall after pre-due reminders). Receipts the user has to bring (target 0).

### P7. Returns outside counter hours

**As-is.** Returns only at the counter, 10 AM to 8 PM; Sundays and holidays for returns and renewals. The building stays open later. No book drop was found.

**Where it breaks.** Late users can't return, and fines run on days they were in the building.

**To-be.**
1. A locked book drop by the entrance or reading-room door.
2. First task at 10 AM: check in the drop with the previous day's date so no fine runs.
3. Renewal online without bringing the book, where the book isn't reserved (needs the rule in the manual changed).

**Evidence.** Automated return sorters bring return-to-shelf time from 3 to 6 days to about 24 hours per one vendor, and one 3M example claimed a sorter saved the work of one staff member. Vendors say sorters suit mid-sized and large libraries with high circulation. A 46,000-book library with a small sampled borrowing rate doesn't need one. An RFID self-return unit is a middle step if after-hours returns grow.

**Owner.** Circulation staff.
**Tool.** A plain locked box; LIBSYS backdated check-in.
**Cost.** A few thousand rupees for a box. RFID return units and sorters need quotes and aren't advised now.
**Metric.** Items returned through the drop per week; overdue fines charged for days the counter was shut (target 0).

### P8. Stock verification and shelf accuracy

**As-is.** 100% physical verification every 5 years by an LAC team; 5 losses per 1000 items used is accepted; a list of books not found is to be "publicised", with no stated place. RFID tags have been in use since 2018.

**Where it breaks.** Between checks, the OPAC can say "available" for a book that isn't there, and nothing triggers a search.

**To-be.**
1. Rolling inventory: scan one section a week with a handheld RFID reader so the whole stock is covered each semester or year, instead of one large exercise every 5 years.
2. Shelf reading for order at the same time (handhelds can flag items out of call-number order).
3. Items not found go to "missing, being searched" in the OPAC so users don't hunt for them; after a term unseen, they go to the LAC for replace or withdraw.
4. A "can't find it on the shelf" option in the P1 form starts a search for that item.

**Evidence.** Vendor and press accounts say a handheld wand reads a whole collection in hours, or a day or so for a very large one. The Vatican Library reportedly cut inventory of tagged items from a month to several hours, and Joplin Public Library said its wand saves "many, many hours" on its annual inventory. One vendor claims ten times faster than barcode sweeps. These are vendor-sourced. At 46,000 books, even a cautious reading suggests days of staff time, not weeks.

**Owner.** Assistant librarian for the collection; RFID vendor for the reader.
**Tool.** Handheld RFID reader with inventory software. Check first whether the 2018 RFID package already included one; many do.
**Cost.** Nil if a reader exists. Otherwise a quote from the existing RFID vendor; we couldn't find an Indian price. INFLIBNET published an RFID tender in 2019 that can serve as a spec reference.
**Metric.** Share of stock checked in the last 12 months (target 100%). Items flagged missing. "Not on shelf" reports per month.

### P9. Facilities fault loop

**As-is.** Faults (furniture, power, A/C, cleaning, pests) go to CFS, and desktops, UPS and Wi-Fi go to IT, as Help Portal tickets. Whether library staff raise them, and how fast they're fixed, isn't known. Nothing tells the library or the user that a fault is fixed.

**Where it breaks.** The library can't see the status of faults in its own building. Users have no reason to report.

**To-be.**
1. A small QR sticker in each zone (reading room, stacks, desktops, washrooms) that opens a short form: zone, what's wrong, optional photo. No login, no name needed.
2. The form goes to the P1 queue as "Facilities fault". The desk raises the CFS or IT ticket and writes its number on a shared fault sheet with the zone and date.
3. Every Friday the queue owner checks open faults and chases anything older than 7 days with CFS or IT.
4. A "reported, being fixed, fixed" board by the entrance, on paper or a screen, lists open faults by zone.
5. Each month, faults by zone and days to fix go to the LAC with the other figures.

**Evidence.** Several universities use QR posters linking to their estates helpdesk (Sussex, Corvinus, Canterbury Christ Church). Vendor claims of 60% faster response aren't independently checked. The value here is the loop, not the QR.

**Owner.** Queue owner (P1); CFS and IT stay the fixers.
**Tool.** Form and sheet; QR stickers; existing Help Portal.
**Cost.** Printing only.
**Metric.** Open faults by age; median days to fix; share of faults where the library knew it was fixed (target 100%).

### P10. Seat and footfall data

**As-is.** No seat or footfall counts. The librarian says "everything is fine" while a "do not reserve seats" notice is up. Entry is logged in a register, a token and (when working) biometric, with no stated use.

**Where it breaks.** Exam crowding never reaches a decision. The seat rule (SF-13) can't be tuned without a number.

**To-be.**
1. Exam weeks first: a staff member or student assistant walks the 54-seat reading room every hour and writes three totals on a sheet: seats in use, seats with items and no person, people waiting or turned away. No names, no photos, no seat-by-seat record.
2. Monthly, a one-page dashboard in a shared sheet: footfall, peak occupancy, held-but-empty share, loans, requests by type, ILL fill rate, faults open, e-resource use. It goes to the LAC and is posted for students.
3. Second step: check whether the RFID security gates have a built-in counter (many do) and read its daily totals. If not, a door counter sensor gives totals. An industry guide puts basic sensors at $50 to $300 and mid-range at $300 to $700 each, plus installation; stereo video is the most accurate at 98% or better.
4. One-sentence privacy note on the door and site: what is counted, that nobody is identified, how long totals are kept.

**Owner.** Librarian; queue owner prepares the monthly page.
**Tool.** Paper sheet, then gate counter or sensor; a shared spreadsheet.
**Cost.** Nil to start; sensors a few hundred dollars each if needed.
**Metric.** Peak occupancy as a share of 54 seats in exam weeks; held-but-empty share. These become the trigger for seat rules and for opening overflow rooms.

### P11. E-resource usage and access support

**As-is.** The library negotiates licences, including usage statistics, and buys some through eSS consortium pricing. Statistics aren't shared. VPN problems go to IT tickets the library can't see. A publisher can block the whole campus for bulk downloading, with no channel to tell users.

**Where it breaks.** Renewal decisions lack cost-per-use. Off-campus failures have no owner the user can find.

**To-be.**
1. Harvest COUNTER Release 5 reports from each publisher by SUSHI each quarter. Free options include the COUNTER 5 Report Tool, EBSCO's free R5 harvester and the pycounter Python library.
2. Cost per use for each resource at renewal: annual price divided by total item requests. Low-use titles go to the LAC with the ILL request counts from P4.
3. Agree with IT that VPN tickets tagged "e-resource" are copied to the library queue, and keep a one-page "can't get in from off campus" guide with a single contact.
4. When a publisher blocks campus access, post a dated status line on the e-journals page with the expected restore time.
5. Check each year what ONOS now covers, and drop overlapping direct subscriptions if IIITH is eligible.

**Owner.** E-resources assistant librarian; IT for VPN.
**Tool.** SUSHI harvester; spreadsheet.
**Cost.** Free tools; staff time a few hours a quarter.
**Metric.** Cost per use per resource; share of renewals decided with usage data (target 100%); off-campus access tickets per month and days to close.

### P12. Theses deposit

**As-is.** The Thesis Cell runs plagiarism checks and uploads to Shodhganga and the publications system. The library holds print copies and a theses list. Four sources give four different counts. How print theses reach the library isn't documented.

**Where it breaks.** Two owners, no handoff, no rule users can read on what is online and what is print only.

**To-be.**
1. Agree one handoff: when a degree is awarded, the Thesis Cell sends the library the print copy and the Shodhganga handle together.
2. The library catalogues the thesis with the Shodhganga link in the record, so one OPAC search finds both.
3. One count, updated each term, used on every page.
4. A short public rule: which theses are online, which are print only and why (embargo), how to read them.

**Context.** UGC's 2016 M.Phil./Ph.D. regulations require the university to send a soft copy of the awarded thesis for hosting on Shodhganga within 30 days; the institute signs an MoU with INFLIBNET, a registered submitter uploads, and INFLIBNET validates before the full text goes live. A plagiarism check under the 2018 UGC regulations comes first. Whether IIITH, as a deemed university, deposits all theses or a subset is a question for the Thesis Cell.

**Owner.** Thesis Cell and the library jointly; one named person each side.
**Tool.** LIBSYS record with a link field; Shodhganga.
**Cost.** Nil.
**Metric.** One published count; share of theses with both a print record and an online link; days from award to catalogue.

### P13. Extended hours and exam mode

**As-is.** The counter runs Mon to Sat 10 AM to 8 PM; the building runs 9 AM to midnight (1 AM in exams; Sun and holidays 10 AM to 5 PM); and the reading room is open 24x7. Who triggers the exam extension, staffs it and announces it isn't written down, and there is no official hours board at the door.

**Where it breaks.** Students plan on rumours; nobody is at the counter in the evening when the building is busiest.

**To-be.**
1. One owner (the librarian) keeps the official hours board at the entrance and the Working Hours page on the website in step.
2. An exam-mode checklist two weeks before each exam period: confirm extended hours with administration, tell security and CFS (lights, A/C, cleaning), post a dated notice, start the P10 headcount, open the book drop, set the roster.
3. Evening cover in exam weeks, 8 PM to closing, by paid student assistants under one staff supervisor on call: returns, simple issues, the headcount, fault reports. Security stays responsible for the building.
4. After each exam period, a short review of headcounts and faults decides the next period's hours.

**Evidence.** Dartmouth found that regular staff covering late shifts wasn't sustainable and cut staffed late hours. Iowa State ran 24/7 in finals with 10 to 20 staff volunteers a semester. Missouri staffs its late desk with its safety team and offers 24-hour chat. San Diego State reopened 24/7 space on one-time university funding. The common thread: late hours last when the staffing plan is written and funded, not when it relies on goodwill.

**Owner.** Librarian; security and CFS as named contacts.
**Tool.** Checklist and roster sheet; hours page.
**Cost.** Student assistant hours: about 5 hours a night times nights in exam weeks times the institute's hourly rate (not known to us). Two exam periods of two weeks at 6 nights a week is about 120 hours a year per assistant post.
**Metric.** Hours notice posted at least 7 days before exams (yes or no); evening returns and issues handled; entrance board and website match.

### P14. No-dues

**As-is.** A no-dues certificate is issued at the counter on clearance; there is also a Help Portal "No Dues" category and an academic clearance step. The link between the three isn't written.

**Where it breaks.** Leavers run between offices in their last week; the counter gets a peak.

**To-be.**
1. One month before term end, academic office sends the leaver list; the library runs a LIBSYS report of loans and fines for those users.
2. Each leaver gets an email with their status and what to clear.
3. Clear accounts are marked cleared in the Help Portal "No Dues" category, which academic clearance reads. No paper certificate unless asked.
4. Remote access ends on the exit date, which the email states.

**Owner.** Circulation staff.
**Tool.** LIBSYS report; Help Portal.
**Cost.** Nil.
**Metric.** Leavers cleared without a counter visit (share); days between leaver list and full clearance.

### P15. ILMS platform: ask before migrating

**As-is.** LIBSYS 10 with Web OPAC; RFID since 2018. What it can do for holds, reminders, online renewal, MARC import, SUSHI, ILL and NCIP isn't known to us.

**To-be.** Send the LIBSYS vendor a checklist and decide on the answers.

| Need | Question for the LIBSYS vendor | Why |
|---|---|---|
| Pre-due and hold-ready notices | Can it send them by email now? By SMS? | P6 |
| Online renewal | Can users renew in My Account when no hold exists? | P7, SF-04 |
| MARC21 import and Z39.50 | Can it load vendor and IndCat records? | P3 |
| On order and in processing records | Can the OPAC show them? | P3 |
| Data export | Can we export full bibliographic, item, user and circulation data in MARC21 or CSV? | P15 exit route |
| NCIP or SIP2 for RFID | Is the RFID link standard? | self-service later |
| Reports | Loans, holds, fines by month without vendor help? | P10 dashboard |

**Options if the answers are poor.**
- **Koha** (open source). One Indian hosting vendor advertises cloud Koha at Rs 46,500 a year plus GST; a competitor puts self-hosting at Rs 2 to 5 lakh a year in server, admin and training; these are vendor marketing figures. Indian libraries that moved from LIBSYS include NIT Rourkela (with RFID integration), IIM Ahmedabad, St. Xavier's College Kolkata, NISCAIR, NEHU Shillong and the Indian Institute of Astrophysics. The repeated pain is getting data out of LIBSYS: St. Xavier's reported no export function, and others exported reports to Excel, cleaned them and converted to MARC. IIM Ahmedabad reported less time on routine reminders afterwards. Koha has holds notices, pre-due reminders, online renewal and an ILL module.
- **SOUL 3.0** from INFLIBNET. The features page (opened) confirms NCIP 2.0 for RFID with self check-in and check-out, and online copy cataloguing from MARC21 databases; it links to a price page without figures and doesn't mention ILL. The brochure lists email and SMS alerts. A secondary source says the software is free; training carries a fee. Familiar to staff trained in Indian LIS programmes.

**Recommendation.** Don't migrate to fix the service problems in this note; nearly all are process fixes. Ask the vendor the checklist now, and make the export question a condition of the next annual maintenance renewal so the library keeps an exit route.

**Owner.** Librarian and LAC (the manual gives the LAC the job of watching library automation).
**Cost.** Nil to ask. Migration, if chosen, is mainly staff time for data cleaning plus hosting or support fees.
**Metric.** Checklist answered in writing; features switched on.

## 3. To-be backstage swimlane

Three flows share one queue: A is a book request, B a paper or ILL request, C a facilities fault. Dotted lines are information, not handoffs of work. Rendered and checked with mermaid-cli.

```mermaid
flowchart LR
  subgraph U["USER, front stage"]
    direction TB
    u1["A1 Submits book request on one form"]
    u2["B1 Submits paper or ILL request on the same form"]
    u3["C1 Scans fault QR on the desk or wall"]
    u4["Gets status messages: received, approved, ordered, ready"]
    u5["Gets paper by email, or book on hold"]
    u6["Sees fixed notice on the fault board"]
  end
  subgraph Q["SHARED LIBRARY QUEUE, Help Portal Library Office or osTicket"]
    direction TB
    q1["Ticket opens with a number and auto reply"]
    q2["Tagged: purchase, paper, ILL, fault"]
    q3["Weekly report: volume, age, turnaround"]
  end
  subgraph L["LIBRARY STAFF, backstage"]
    direction TB
    l1["A2 Duplicate check in the ILMS"]
    l2{"A3 Single copy under Rs 2000 and inside the term budget?"}
    l3["A4 Librarian approves now"]
    l4["A5 Bigger item: e-approval by email, 5 working days"]
    l5["A6 Order with rate contract vendor"]
    l6["A7 Technical processing (2 to 3 days): accession, copy MARC from IndCat, due date, book card, label, RFID tag"]
    l7["A8 Hold placed for the requester"]
    l8["B2 Check own subscriptions and ONOS or eSS access"]
    l9["B3 Not held: ask DELNET or partner library"]
    l10["C2 Desk logs ticket number on the fault sheet"]
    l11["C3 Friday check of open faults, chase over 7 days"]
  end
  subgraph G["LAC, governance"]
    direction TB
    g1["Sets term budget envelope and threshold"]
    g2["Ratifies the approved list at each meeting"]
    g3["Reviews dashboard: requests, fill rate, usage, counts"]
  end
  subgraph S["SUPPORT: vendor, finance, CFS, IT, DELNET"]
    direction TB
    s1["Vendor supplies books under rate contract"]
    s2["Finance pays certified invoice"]
    s3["DELNET or partner sends copy"]
    s4["CFS or IT fixes and closes the ticket"]
  end
  u1 --> q1
  u2 --> q1
  u3 --> q1
  q1 --> q2
  q2 --> l1 --> l2
  l2 -- yes --> l3 --> l5
  l2 -- no --> l4 --> l5
  g1 -.-> l2
  l3 -.-> g2
  l5 --> s1 --> l6 --> l7 --> u5
  l6 --> s2
  q2 --> l8
  l8 -- held --> u5
  l8 -- not held --> l9 --> s3 --> u5
  q2 --> l10 --> s4
  s4 --> l11 --> u6
  q1 -.-> u4
  q3 -.-> g3
```

What changes against the as-is blueprint (section 7 of the main deliverable):

| Handoff | As-is | To-be |
|---|---|---|
| User to library, requests | Form, personal email, exhibition slip; no reply | One form, ticket number, auto reply |
| Library to LAC | Every title waits for a meeting | Envelope set once a term; delegated approval; ratification |
| Vendor to cataloguing | Book arrives bare; 2 to 3 days in house | Same 2 to 3 days; hold and email for the requester at the end |
| Cataloguing to requester | Nothing | Hold placed and "ready" message |
| Library to other libraries | Librarian's own contacts, no log | DELNET or named partners, logged on the ticket |
| Library to CFS and IT | Ticket raised, no loop back | Ticket number on the fault sheet, weekly chase, fixed board |
| Library to LAC, data | Nothing | Monthly one-page dashboard of totals |

## 4. Quick wins that need no new software

All of these use the Help Portal, LIBSYS as it is, a form, a sheet or paper. Most can start this semester.

1. **Turn on the Help Portal "Library Office" project** with paper, ILL and fault categories and link it from the library home page. Gives a ticket number and a log at once (P1, P4).
2. **Auto reply on library@** stating where to send each kind of request and the expected wait (P1).
3. **LAC delegation minute**: librarian approves single copies under Rs 2000 within a term envelope; e-approval by email for the rest (P2).
4. **Hold for the requester**: when a requested book is processed, place a hold in their name and email them (P3).
5. **Copy catalogue from IndCat** before creating a record (P3). Free.
6. **Ask the vendor the LIBSYS checklist** in section P15, and switch on any notice already available (P6).
7. **Stop the paper loan card** for new loans; keep an outage-only sheet (P5).
8. **Count the 24-hour hold window in counter hours** in the manual (P6).
9. **Staff match gateway payments to fines** each day instead of asking users for receipts (P6).
10. **A locked book drop** checked in each morning with the previous day's date (P7). A box, not software.
11. **Check whether the 2018 RFID package includes a handheld reader**, and start one section a week (P8).
12. **QR stickers to a fault form, a fault sheet with ticket numbers, a Friday chase and a "fixed" board** (P9).
13. **Hourly headcount totals in exam weeks** on a paper sheet; no names (P10).
14. **One hours page with a "last checked" date**; other pages link to it (P13).
15. **Exam-mode checklist** two weeks before each exam period (P13).
16. **Leaver list to no-dues email** a month before term end (P14).
17. **A one-page "Get a paper we don't have" guide** linked from the e-journals page (P4).

## 5. Questions to settle before committing

Short list, library only.

1. Does LIBSYS 10, as licensed, send pre-due and hold-ready emails, allow online renewal, import MARC21 and export full data?
2. Did the 2018 RFID contract include a handheld inventory reader and gate counters?
3. Do IIITH finance rules apply GeM or GFR to library books? What sanction limit does the librarian hold?
4. Is IIITH a DELNET member, and is it eligible for ONOS?
5. Can the Help Portal "Library Office" project take new categories, and who administers it?
6. How do print theses reach the library from the Thesis Cell?
7. Does the institute have an hourly rate for student assistants?

## 6. Sources

Opened means the full page was read. Three outside pages were opened; every other outside row comes from the search engine's result summary for that URL. Re-open the key ones (IndCat, shelf-ready studies, Koha prices) before quoting numbers in the final report.

### 6.1 Project sources (opened)

| Source | Used for | Opened |
|---|---|---|
| `research/18-ecosystem-evidence-pack.md` sections 3.4, 5.7 to 5.12, 6.2, 6.3 | As-is backstage processes, provider journeys, fragments SF-13 to SF-41 | Yes |
| `deliverables/12-library-service-ecosystem-and-blueprint.md` sections 6 and 7 | Fragment diagrams and as-is blueprint | Yes |
| `sources/library/library manual 2026.pdf` (via pdftotext) | LAC rules, acquisition, accessioning, AACR2, Dewey, circulation, fines, stock verification, request form cap Rs 2000 | Yes |

### 6.2 Outside sources (search summaries only)

| Topic | Source | URL | What we took | Opened |
|---|---|---|---|---|
| Shelf-ready | Library Resources and Technical Services article | https://journals.ala.org/index.php/lrts/article/view/5264/6399 | $10.76 a book total; 28 days vs 10 | No |
| Shelf-ready | CORE paper | https://core.ac.uk/download/77952213.pdf | Birmingham 47% less time, 33 days sooner; Florida $2.08 vs $1.58, shelf within a week | No |
| Shelf-ready | CARLI guide | https://WWW.CARLI.ILLINOIS.EDU/sites/files/files/2015TechnicalServices_ExplShelfReadyMaterials.pdf | Fixed yearly plus per-item costs | No |
| Shelf-ready | Gale (Ready or not?) | https://go.gale.com/ps/anonymous?id=GALE%7CA376680884 | 3 to 7 days range | No |
| Patron-driven buying | BYU study | https://www.doi.org/10.1108/01604951211199128 | Higher use, lower cost per use | No |
| Patron-driven buying | UNL (Tyler et al.) | https://digitalcommons.unl.edu/libraryscience/292 | Advantage tested with regression | No |
| Patron-driven buying | Educause Review | https://er.educause.edu/articles/2012/9/the-new-supply-chain-and-its-implications-for-books-in-libraries | Cornell: about 45% of print books circulated in 20 years | No |
| GeM | GeM advantages | https://gem.gov.in/gem-advantages | Direct purchase to Rs 25,000; L1 to Rs 5 lakh | No |
| GeM and books | Librarians' forum | https://groups.google.com/g/ilosc/c/4yxBBcAqxIs | GFR rule 143 reading on books (unofficial) | No |
| Copy cataloguing | IndCat about | https://indcat.inflibnet.ac.in/index.php/main/about | Free union catalogue; MARC21 and MARCXML | No |
| Copy cataloguing | IndCat OCS | https://indcat.inflibnet.ac.in/index.php/main/about_ocs | Online Copy Cataloguing System | No |
| RDA | NLM technical bulletin | https://www.nlm.nih.gov/pubs/techbull/ma13/brief/ma13_rda.html | RDA from 31 Mar 2013 | No |
| RDA | Library of Congress | https://loc.gov/aba/pcc/rda/RDA%20Resources.html | RDA guidance; MARC21 carries RDA | No |
| RFID inventory | Bibliotheca | https://www.bibliotheca.com/rfid-in-libraries-technology-that-helps-extend-impact/ | Collection read in hours (vendor) | No |
| RFID inventory | Computerworld | https://www.computerworld.com/article/1648755/getting-a-read-on-book-inventories.html | Vatican: a month to several hours | No |
| RFID inventory | Tech Logic case studies | https://uploads-ssl.webflow.com/5dfcf65cd9df4b6e43be0ece/5e40e2bbf77105f1a7d914bd_CircTRAK%20SM%20Case%20Studies%20E%C6%92.pdf | Joplin: "many, many hours" saved | No |
| RFID tender | INFLIBNET RFID tender 2019 | https://www.inflibnet.ac.in/tenders/RFIDTender2019.pdf | Spec reference | No |
| Sorters | Library Journal | https://libraryjournal.com/story/materials-hand-materials-handling | Return to shelf 3 to 6 days vs 24 hours (vendor) | No |
| Sorters | 3M release | https://news.3m.com/2009-01-23-3M-Library-Systems-Announces-Space-Saving-Automated-Materials-Handling-System | One staff member's work saved (vendor) | No |
| Sorters | Library Technology Guides | https://librarytechnology.org/document/21512 | Suits mid-sized and large libraries | No |
| SOUL 3.0 | INFLIBNET brochure | https://www.inflibnet.ac.in/downloads/brochure/soul.pdf | Email and SMS alerts | No |
| SOUL 3.0 | SOUL features | https://soul.inflibnet.ac.in/features.php | NCIP 2.0 for RFID, self check, MARC21 copy cataloguing; no notice or ILL feature listed | Yes |
| SOUL cost | IJIRT paper | https://ijirt.org/publishedpaper/IJIRT204750_PAPER.pdf | Free distribution (secondary) | No |
| Notices | OCLC OLIB reservation alerts | https://help.oclc.org/Library_Management/OLIB/Circulation/Reservations/Reservations_alerts | Hold-ready by SMS, email or both | No |
| WhatsApp cost | Meta pricing | https://developers.facebook.com/docs/whatsapp/pricing | Per-message pricing from 1 Jul 2025 | No |
| WhatsApp cost | MyOperator | https://support.myoperator.com/portal/en/kb/articles/whatsapp-has-shifted-to-per-message-pricing-effective-july-1-2025-based-on-message-categories-and-your-recipient-s-country-in-india-there-are-three-paid-categories | India utility Rs 0.13 (2025) | No |
| WhatsApp cost | AiSensy | https://m.aisensy.com/blog/whatsapp-api-new-pricing/ | India utility Rs 0.145 (2026) | No |
| ILL | DELNET overview | https://www.delnet.in/overview.html | 10,286 members; Rs 5,000 admission, Rs 11,500 a year, plus GST; actual copy and courier charges | Yes |
| ILL | Koha manual, ILL | https://koha-community.org/manual/23.05/en/html/ILL_requests.html | ILL statuses, custom statuses | No |
| ILL | Koha manual (latest source) | https://koha-community.org/manual/latest/uk/html/_sources/ILL_requests.rst.txt | "Standard" backend from 24.11 | No |
| ONOS | PIB release | https://education.gov.in/sites/upload_files/mhrd/files/PIB2089179.pdf | About 13,000 journals, 30 publishers, 6,300+ institutions | No |
| ONOS | INFLIBNET ONOS | https://www.inflibnet.ac.in/activities/onos.php | 30 publishers, about 13,000 journals; beneficiaries named as government institutions only | Yes |
| Shodhganga | INFLIBNET brochure | https://www.inflibnet.ac.in/downloads/brochure/shodhganga.pdf | Deposit via MoU | No |
| Shodhganga | UGC guidelines (Kakatiya) | https://kakatiya.ac.in/downloads/UGC_Guidelines_for_Shodhganga.pdf | Soft copy within 30 days of award | No |
| Shodhganga | NIT Trichy guidelines | https://nitt.edu/home/students/facilitiesnservices/library/circulars_and_notices/Guidelines%20for%20Submission%20of%20E-Thesis%20in%20Shodhganga%20Repository.pdf | Submission forms, plagiarism form | No |
| Usage data | NISO SUSHI tools | https://www.niso.org/standards-committees/sushi/sushi-tools | Free harvesters, pycounter | No |
| Usage data | EBSCO R5 harvester | https://about.ebsco.com/news-center/press-releases/ebsco-develops-free-tool-assist-librarians-counter-r5 | Free R5 harvester | No |
| Footfall | SenSource | https://sensourceinc.com/the-state-of-people-counting/ | $50 to $700 a sensor; stereo video 98%+ | No |
| Footfall | ARL assessment list | https://groups.google.com/a/arl.org/g/arl-assess/c/NsPUlq0dZyY | Gate counts say little about where people sit | No |
| Footfall | PeopleCounter (GitHub) | https://github.com/RonBulaon/PeopleCounter | Gate counters pushing totals to a server | No |
| Fault QR | University of Sussex estates | https://www.sussex.ac.uk/estates/newsandevents?id=69095 | QR posters for maintenance requests | No |
| Fault QR | Corvinus University | https://www.uni-corvinus.hu/post/hir/qr-kodos-azonnali-takaritasi-igeny-es-muszaki-hibabejelentes/?lang=en | QR codes to the campus helpdesk | No |
| Fault QR | Manchester library | https://www.staffnet.manchester.ac.uk/library/resources/spaces/reporting-issues-with-library-spaces/report-a-spaces-issue/ | Library spaces report form | No |
| Late hours | Iowa State | https://inside.iastate.edu/article/2019/05/09/libraryhours | 10 to 20 volunteers a semester for 24/7 finals | No |
| Late hours | Dartmouth (EBLIP summary) | https://journals.library.ualberta.ca/eblip/index.php/EBLIP/article/download/23403/17978?inline=1 | Late shift not sustainable on regular staff | No |
| Late hours | University of Missouri | https://library.missouri.edu/news/?p=37480 | Safety team at the late desk; 24-hour chat | No |
| Late hours | San Diego State | https://library.sdsu.edu/news/2025/open-247 | 24/7 restored on one-time funding | No |
| Migration | NIT Rourkela (slides) | https://www.slideshare.net/slideshow/switching-from-libsys-to-koha-with-rfid-integration-a-migratory-experiment-in-central-library-nit-rourkela-80418724/80418724 | LIBSYS to Koha with RFID | No |
| Migration | St. Xavier's Kolkata (LPP) | https://digitalcommons.unl.edu/libphilprac/2559/ | No export in LIBSYS | No |
| Migration | IIM Ahmedabad (slides) | https://fr2.slideshare.net/HAnilKumar/implementing-koha-in-an-indian-academic-library | Excel to MARC route; less time on reminders | No |
| Migration | INFLIBNET IR | https://ir.inflibnet.ac.in/ir/handle/1944/2048 | NISCAIR steps | No |
| Koha cost | BestBook Buddies | https://bestbookbuddies.com/lp1 | Rs 46,500 a year plus GST (vendor) | No |
| Koha cost | Librynt comparison | https://librynt.vercel.app/librynt-vs-koha | Self-host Rs 2 to 5 lakh a year (competitor claim) | No |
| Koha support | Koha community support list | https://koha-community.org/?p=1513 | Indian support companies exist | No |
