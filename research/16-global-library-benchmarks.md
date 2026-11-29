# Global benchmarks: how other academic libraries run the services IIITH runs

Desk research, 29 November 2026. Builds on research/12, research/15 and deliverables/09. I tried not to repeat what's already there (seat-hogging card limits, writable desks, pods, nap pods, LSE noise study, ULiège seat booking, Guelph self-check, Rutgers lockers, Edinburgh and HKUST occupancy). Where I reuse one of those, I say so.

**How to read the evidence tags**
- **[V]** I opened the page and read it.
- **[S]** I only saw a search-result summary. Treat it as unverified until someone opens the link.
- **[T]** Already in the team's files (research/12, research/15, deliverables/09). Tag kept as the team recorded it.

Couldn't reach: Shodhganga (bot wall), IIT Bombay library site (fetch failed), IISc site (expired certificate), Monash, Melbourne and Deakin library pages (403 or bot check), HU Berlin (bot check), MIT DSpace (rate limit). Nothing found on KAIST, Peking or Tokyo hours worth using. Reddit not tried.

---

## 1. Comparison matrix

Cells are short. Tags apply to the source behind each cell (see section 2 for links).

| Service area | IIITH now | IIT Delhi | IIIT Delhi | IIT Hyderabad | Ashoka | IIM Ahmedabad | NTU / NUS | DTU (Denmark) | Stanford / MIT | Strathclyde (UK) |
|---|---|---|---|---|---|---|---|---|---|---|
| Hours | Library 9 AM to midnight; 54-seat reading room "24x7" vs "9 AM to 3 AM" (pages disagree) | Reading 8/9 AM to 3 AM; 24 hrs in end-sem exams [V] | Several floors 24/7 [V] | Reading 9 AM to 1:50 AM; ground floor 24x5 [V] | 24x7 except Friday night [V] | 24x7 [V] | NUS: some spaces 24/7 by card; Central L6 24/7 in exam run-up [S] | Building 24/7 by card + PIN; staffed 9 to 18 [V] | Stanford: all-night space 5 nights, ID only [V] | Not checked |
| Entry / access | Register + biometric + laptop token; property counter | Property counter; alumni barred in exams [V] | Not checked | Not checked | Not checked | Kiosk slip shown at security desk [V] | Card door to separate 24/7 entrance [S] | Card + 4-digit code after hours; public free in staffed hours [V] | Clear building at midnight, readmit ID holders [V] | App has digital student card [V] |
| Seats / anti-hogging | Sign says don't reserve seats; no backstage | First come; leave over ~1 hr and seat may be reassigned [V] | "Occupancy" menu item, no detail [V] | Not checked | 520+ seats, outlet at every station [V] | Not checked | NTU: over 75% free seating, 15-min QR check-in for the rest [V] | Not checked | Not checked | Live occupancy in app [V] |
| Group vs silent | Silent library; no group room | Not checked | Carrels, quiet, group, casual; bookable rooms [V] | Discussion rooms (team snippet) [T] | Quiet zones, group rooms, bookable cabins [V] | Discussion rooms and pods, intranet booking [V] | NTU 23 discussion pods [T] | Not checked | Stanford: bookable group rooms in night space [V] | Noisy area redesignated group zone [V] |
| Holds / pickup | Hold only if on loan, max 2, 24-hr pickup | Not checked | Online hold [V] | Koha hold, pickup in 24 working hours [V] | Not checked | Not checked | Not checked | Not checked | MIT: 24/7 lockers, 5 business days, no fines [V] | 98% priority items in 1 working day [V] |
| Self-check / book drop | RFID since 2018, but card + ID + biometric reported | Kiosk and book drop round the clock [V] | 24/7 book drop [V] | Not on how-to page [V] | Self-check kiosks [V] | Kiosk 24 hrs, email receipt, 1-book drop [V] | Not checked | Not checked | MIT lockers have built-in book drops [V] | Self-service kiosks [V] |
| ILL / document delivery | Exists informally, undocumented | Other IITs, Delhi libraries, DELNET, cost recovery [V] | DELNET search + online form [V] | "Borrow from other libraries", no procedure [V] | ILL listed [V] | Not checked | Not checked | Not checked | Not checked | ILL opened to all students (2025) [V] |
| Off-campus e-access | VPN | Remote login [S] | IdP portal, VPN as backup [V] | VPN + identity portal [V] | Portal and app [V] | MyLOFT [V] | Not checked | Not checked | Not checked | Not checked |
| Theses | Reference only; counts disagree across pages | Theses not lent [V] | Open repository (DSpace) [V] | Not on how-to page [V] | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked |
| Feedback loop | Email, Help Portal (0 tickets) | Not checked | Not checked | Feedback how-to [V] | Not checked | Not checked | Not checked | Not checked | Not checked | 58-item "You said, we did" log, 2021 to 2026 [V] |
| Staffing model | Librarian + 3 asst + 1 assistant + intern; counter till 8 PM | Not checked | Not checked | Not checked | Not checked | Staffed circulation 9 AM to 10 PM [V] | Not checked | Staff 9 to 18; building unstaffed at night [V] | Library + security staff on site at night [V] | Enquiries to 19:00 weekdays [V] |

---

## 2. Service areas: what the best do, what fails, takeaway for IIITH

### 2.1 Opening hours and 24x7 models

**Three working models.**
1. **Whole building 24x7, staffed light.** IIM Ahmedabad says it's open 24x7 ([IIMA facilities](https://library.iima.ac.in/facilities.html) [V]). Ashoka's HDFC Library is 24x7 except Friday nights ([Ashoka](https://library.ashoka.edu.in/) [V]).
2. **Unstaffed building, card plus code.** DTU Lyngby: students and staff get in "day and night, all week" with an activated card and a four-digit code. Staff are on duty only Mon to Fri 9:00 to 18:00 and 12:00 to 16:00 at weekends. The public gets in only during staffed hours. Card access shuts over Christmas ([DTU opening hours](https://www.bibliotek.dtu.dk/en/about-and-contact/opening-hours) [V]). Aalto's Learning Centre lets students in 7:00 to 24:00 through one side door, using a transit card they register online ([Aalto](https://www.aalto.fi/en/news/early-and-evening-access-to-harald-herlin-learning-centre) [V]).
3. **One zone stays open at night, the rest closes.** IIT Hyderabad keeps reading areas open to 1:50 AM and runs only the ground floor 24x5 ([IITH timings](https://library.iith.ac.in/timings/) [V]). Stanford's Green East is open midnight to 8 AM, Sunday to Thursday in term. Everyone leaves at midnight, then staff let ID holders back in. Library and security staff stay on site, and it was set up with the student government and campus police ([Stanford](https://library.stanford.edu/news/green-east-after-hours-study-now-open-all-night-5-nights-week) [V]). NUS opens a Central Library Level 6 reading area 24/7 in the weeks before exams, reached through a separate card-access door ([NUS 24-hour spaces](https://nus.edu.sg/nuslibraries/spaces/24-hour-study-spaces) [S]). Michigan's Shapiro needs a student card from midnight to 8 AM ([Michigan hours](https://www.lib.umich.edu/hours) [S]).

**Exam-only 24x7 is the most common Indian pattern.** IIT Delhi normally runs 8 AM to 3 AM and went to 24 hours from 27 April to 6 May 2026. The notice mentions decorum and theft but says nothing about staffing or security, and it bars alumni ([IITD 24x7 notice](https://library.iitd.ac.in/announcements/24x7-library-timings/) [V]). ISB runs 8 AM to 2 AM and goes 24x7 "based on demand" in exams ([ISB LRC](https://www.isb.edu/learning-resource-centre) [S]). BITS extends to 1 AM in exams ([BITS FAQ](https://library.bits-pilani.ac.in/misc/faq) [S]).

**Numbers on demand.**
- University of Melbourne student union survey, August 2025: 879 responses, 95% wanted a 24/7 library space (56% "I need it"). 53% always commute over 20 minutes, and 64% have jobs. The union's table shows every other Go8 university, Monash included, had some 24/7 library space. Deakin and Victoria University staff theirs with a security guard ([UMSU paper](https://umsu.unimelb.edu.au/pageassets/make-difference/education-public/campaigns/24-7_study_space/final-paper-1.pdf) [V, PDF read]).
- Monash piloted a 24/7 space in Semester 1, 2025. Changes included swipe entry by one door, better sightlines at that entrance, a security review and patrols, plus a safety app for reporting ([Monash news](https://www.monash.edu/library/about/news/2025/new-247-study-space-pilot-set-to-kick-off-at-the-matheson-library) [S]).
- IIT Bombay (Insight, 17 Nov 2023): 409 students surveyed, and longer hours plus more seats were the top asks. There are 550 seats plus 200 in the 24/7 Reading Hall, and the librarian wants seats for 10% of students. The library has 39 staff. Over 20 retired in five years and weren't replaced, so it stopped staying open to 1 AM in exams ([Insight IITB](https://insightiitb.org/central-library-issues-and-admin-response/) [V]).

**What fails.**
- Staffing caps hours (IIT Bombay above).
- Long hours without data: Strathclyde turned down year-round 24/7 because entry data didn't support it [T].
- Building open, help absent: LSE's building is open to cardholders 8 AM to midnight, but staff are "usually" there only 9 to 5 on weekdays, and bank holidays have no staffed service ([LSE hours](https://www.lse.ac.uk/library/using-the-library/opening-hours) [V]).

**Takeaway for IIITH.** IIITH already sits in the "one zone at night" model, with a 54-seat reading room open late. The gap isn't hours. It's that the pages disagree about those hours and nobody has written down the night arrangement. Pick one published time. Write down who is on site at night and how to reach help. Count headcount by hour for two exam weeks before arguing for more.

### 2.2 Entry and access control

**Card instead of paperwork.**
- DTU uses card plus PIN and nothing else after hours [V].
- Michigan: "Anyone may enter" by day. Extended-hours buildings need a valid student card ([Michigan access policy](https://www.lib.umich.edu/about-us/policies/building-access-policy) [V]).
- Cambridge UL: students are registered automatically, so the University card is the library card. Bags go in free code lockers, and a clear plastic bag is free at the desk ([Cambridge UL](https://www.lib.cam.ac.uk/register/university-library-usage) [S]).

**Duplication exists elsewhere too.** IIM Ahmedabad's kiosk prints a slip that you hand to the security desk on the way out ([IIMA kiosk](https://library.iima.ac.in/kiosk.html) [V]). That's the same "machine record plus human check" pattern the team found at IIITH's counter.

**Takeaway.** IIITH asks for three proofs at the door (register, biometric, laptop token). No benchmark I read does that. The usual pattern is one credential at the door and lockers for bags. Ask which of the three the library actually uses afterwards. For example, does anyone ever read the paper register?

### 2.3 Seat finding, occupancy and anti-hogging (new material only)

**Partial booking, not full.** NTU's humanities library started booking on 1 March 2025 after a three-month trial. You can book up to 6 hours a day, 3 days ahead, with 3 active bookings, and you must check in by QR within 15 minutes. More than 75% of seats stay free seating ([NTU LibFAQ](https://libfaq.ntu.edu.sg/faq/276211) [V]).

**Hard penalties exist, and they create markets.**
- Nankai University: miss check-in by 30 minutes or leave a room for 90 minutes and you lose 100 credit points. Three breaches suspend room booking for 15 days. Seat breaches are counted separately, and 10 breaches suspend seat booking for 3 days ([Nankai](https://enlib.nankai.edu.cn/25606/list.htm) [V]).
- In China, students resold or rented library seats online, and one university rented private study rooms at Rmb800 a year ([Times Higher Education, July 2023](https://www.timeshighereducation.com/news/rent-desk-space-chinese-university-libraries) [V]).
- Takeaway from both: scarcity plus booking can turn seats into property.

**A written rule plus a time limit.** IIT Delhi: seats can't be reserved. If you leave for "about one hour or longer," take your things, or the seat may be reassigned. Belongings left overnight may be cleared at closing ([IITD rules](https://library.iitd.ac.in/page/library-rules-regulations/) [V]). That's the nearest Indian peer to the team's "Back by" idea, and its limit is 60 minutes.

**Help people find the right space.**
- Michigan tested other universities' finders with 15 students, then a prototype with 10. Lessons: students trust photos over feature lists, and noise words confuse people. The labels changed twice before settling on "Conversational / Low noise / Quiet". The features list went from 10 to 6. The tool launched 13 Aug 2025 with 30+ spaces and has been a top-10 page on the library site since ([Michigan Tiny Studies](https://blogs.lib.umich.edu/tiny-studies/helping-students-find-study-space-through-iterative-research-and-design) [V]).
- Cambridge's Spacefinder covers 180+ spaces ([Cambridge](https://www.lib.cam.ac.uk/node/18702) [S]).
- Strathclyde added live occupancy to its app in 2025 ([Strathclyde YSWD](https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid) [V]).

**Takeaway.** IIITH doesn't need booking. The cheap fix is to copy IIT Delhi: one written time limit plus a named person who acts on it. Leave most seats free, as NTU does. Avoid point systems.

### 2.4 Group vs silent zoning

- **Waterloo Davis Centre:** three colour zones. Silent (beige) means no talking. Quiet (green) allows low talk. Group (grey) allows moderate talk. Staff "actively monitor" the zones and can ask people to leave. If police have to escort someone out more than once, their privileges are suspended for the term ([Waterloo](https://uwaterloo.ca/lib/services/study-zones-davis-centre-library) [V]).
- **Ashoka:** quiet zones, whiteboard collaborative areas, group rooms and bookable cabins in one 520-seat building [V].
- **IIM Ahmedabad:** discussion rooms and pods with displays, booked on the intranet [V].
- **IIT Bombay:** three discussion rooms inside the 24/7 Reading Hall [V].
- **Strathclyde:** changed a noisy computer floor into a group zone rather than fighting it ([Strathclyde YSWD](https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid) [V]).
- **What fails:** the LSE silent-zone study [T]. Signs alone don't hold.

**Takeaway.** IIITH has no group space and the team found no noise conflict. So the realistic move isn't zoning the silent library. Name one room or corner as "talk allowed" and see if it fills. Strathclyde's move of zoning to match how people already behave fits.

### 2.5 Holds, pickup and lockers

- **IIT Hyderabad:** Koha "Hold", pickup within 24 working hours ([IITH how-tos](https://library.iith.ac.in/how-tos/) [V]). That's almost the same as IIITH's 24-hour rule.
- **MIT:** request online and choose a locker. You get an email, scan your ID, and the item is checked out when the door opens. The door opens once. Items wait 5 business days with no fines, and most lockers have a built-in book drop ([MIT lockers](https://libraries.mit.edu/?p=32948) [V]).
- **Strathclyde:** a published service target. 98% of priority print items were available within 1 working day against a 96% target ([Strathclyde YSWD](https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid) [V]).
- **What fails:** Rutgers found only about 14% of locker pickups happened after hours [T]. Lockers are a convenience, not a fix.

**Takeaway.** The weak point in IIITH's hold isn't the 24-hour window. It's how "intimation" is sent, which isn't documented. Steal MIT's rules: a 5-day window, email notice, no fine. A shelf by the entrance is enough, no locker needed.

### 2.6 Self-checkout, RFID kiosks and book drops

- **IIT Delhi:** RFID self check-in and check-out and the book drop are available "round the clock" at the kiosk. Counter hours are 9:00 to 17:15 on weekdays ([IITD rules](https://library.iitd.ac.in/page/library-rules-regulations/) [V]). RFID there since 2010 ([search summary](https://library.iitd.ac.in/page/about-us/) [S]).
- **IIM Ahmedabad:** kiosk open at all hours. Every transaction sends an email, returns produce an email acknowledgement, and the book drop takes one book at a time and confirms by email ([IIMA kiosk](https://library.iima.ac.in/kiosk.html) [V], [IIMA facilities](https://library.iima.ac.in/facilities.html) [V]).
- **IIIT Delhi:** 24/7 book drop. Items are cleared from accounts the next working day ([IIITD services](https://libweb.iiitd.ac.in/services) [V]).
- **Ashoka:** self-check kiosks [V].
- **What fails:** Guelph's broken machines, and Kansas State, where placement mattered [T].

**Takeaway.** IIITH has had RFID since 2018 but reportedly still runs card plus ID plus biometric at the counter. Peers use RFID to take the counter out of the loop after 8 PM. A 24-hour book drop with an email receipt is the smallest version and needs no new hardware decision.

### 2.7 Inter-library loan and document delivery

**India.**
- **DELNET:** Rs 11,500 + 18% GST a year, plus Rs 5,000 one-time admission. 10,286 member libraries. Members pay actual photocopy and courier costs. No turnaround time is published ([DELNET overview](https://delnet.in/overview.html) [V]).
- **IIT Delhi:** borrows from Delhi libraries, gets article copies from other IITs "under a formal resource-sharing agreement," and uses DELNET. Requests go to the counter or by email, on cost recovery. No turnaround time is stated ([IITD ILL](https://library.iitd.ac.in/page/ill/) [V]).
- **IIIT Delhi:** check the DELNET discovery site, then submit an online form [V].
- **IIT Hyderabad:** only says rare books can be requested from other libraries. No procedure [V].

**Abroad.**
- **Subito (Germany):** normal orders processed within 72 working hours, express within 24. Prices start at 5 EUR, depending on user group ([TU Freiberg on subito](https://tu-freiberg.de/en/node/5212) [V]).
- **RapidILL:** members commit to filling article requests within 24 weekday hours. The vendor reports about 10 hours on average and a 97% fill rate in 2024 ([RapidILL service expectations](https://knowledge.exlibrisgroup.com/RapidILL/Product_Documentation/Rapid_Workflow/015Service_Expectations) [S], [IGeLU 2025 slides](https://igelu.org/wp-content/uploads/2025/10/Room13_Monday_RapidILL-Product-Conversation.pdf) [S]; vendor figures).
- **Strathclyde:** opened ILL to all registered students in 2025 and dropped a renewal charge in 2021 [V].

**What fails.** No Indian page I read publishes a turnaround time or a status tracker, including IIT Delhi.

**Takeaway.** IIITH's informal service is about where most Indian peers are, minus the page and form. The cheapest step up is IIIT Delhi's: one page, one form, DELNET named as the source. Add something none of the Indian peers have: a stated target ("we reply within 2 working days") and a status email. DELNET at about Rs 13,600 a year is small next to a journal subscription.

### 2.8 Off-campus e-resource access

**What peers use instead of VPN.**

| Library | Method | Source |
|---|---|---|
| IIIT Delhi | IdP portal (VPN as backup) | [V] |
| IIIT Bangalore | Shibboleth for students, VPN for faculty | ([IIITB](https://iiitb.ac.in/library-collection) [V]) |
| IIM Ahmedabad | MyLOFT | [V] |
| ISB | RemoteXs | ([ISB FAQ](https://www.isb.edu/en/research-thought-leadership/initiatives/learning-resource-centre/LRC-FAQs.html) [V]) |
| BITS | OpenAthens | [S] |
| IISc | Single sign-on "without a VPN" | ([IISc search summary](https://library.iisc.ac.in/library-service) [S]) |
| IIT Hyderabad | VPN for faculty and scholars, plus an identity portal | [V] |

- **The national route:** INFED, INFLIBNET's Shibboleth federation and a member of eduGAIN. It can host the user database for institutions that don't run their own identity provider ([INFED](https://infed.inflibnet.ac.in/about) [S]). ONOS uses campus IP on site and INFED off campus ([INFLIBNET ONOS](https://www.inflibnet.ac.in/activities/onos.php) [V]).
- **Browser extensions:** LibKey Nomad gives one-click full text from PubMed, Wikipedia and publisher sites. I found no independent study showing it raises use; the claims come from library help pages ([search summary](https://addons.mozilla.org/addon/libkey-nomad/) [S]).

**Takeaway.** Among the Indian peers I could check, IIITH and IIT Hyderabad are the ones still leaning on VPN. Changing the login method is an IT decision (boundary). The library-owned piece is a one-page "reading from home" guide and an onboarding moment.

### 2.9 Theses repositories

- **IIIT Delhi:** an open institutional repository (DSpace) for theses, papers, technical reports and lecture notes ([IIITD services](https://libweb.iiitd.ac.in/services) [V]).
- **IISc:** runs etd@IISc ([IISc](https://library.iisc.ac.in/library-service) [S]; site returned 502 when I tried).
- **IIT Delhi:** theses aren't lent [V].
- **Shodhganga:** UGC's 2016 PhD regulations require an e-copy to be deposited with INFLIBNET. More than 1.96 lakh theses from 343 universities were in it by July 2018 ([INFLIBNET brochure](https://www.inflibnet.ac.in/downloads/brochure/shodhganga.pdf) [S]).

**Takeaway.** IIITH has a public theses list with counts that disagree (1,749 / 1,877 / 1,917). An open repository like IIIT Delhi's fixes discovery and gives one count. If IIITH is under UGC PhD rules, Shodhganga deposit may already apply. Check with the librarian.

### 2.10 Onboarding and orientation

- **NUS:** orientation workshops each semester, virtual tours of six libraries, self-guided e-maps, and a "Great Library Quest" game in 2024 ([NUS new2nus](https://libguides.nus.edu.sg/new2nus) [S]).
- **NC State:** a "Top 10 things to do at the Libraries" page plus a downloadable welcome PDF ([NCSU](https://www.lib.ncsu.edu/orientation) [V]).
- **Strathclyde:** talked to 1,100+ students at Freshers' Fair and pushes daily app notifications from the start of term [V].
- **Evidence gap:** escape-room orientations are liked but learning isn't measured [T].

**Takeaway.** IIITH students learn rules "by correction." A one-page "top 10" in the NCSU style, given out in induction week, is the lowest-cost fix.

### 2.11 Feedback loops

- **Strathclyde** keeps a dated log of 58 changes (2021 to 2026), each tied to a channel: feedback form, app reports, votes, trials, Freshers' Fair, occupancy reviews. Examples:
  - 132 sockets added in 2022 and 370+ in 2021.
  - Quieter keyboards chosen by student vote, 58% to 42%.
  - Noise reporting by QR code on silent floors.
  - A security partner fixed early closures.
  - A Family Study Room.
  - Membership-expiry reminders.

  ([Strathclyde YSWD](https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid) [V])
- **Strathclyde also publishes "we did not"** [T].

**Takeaway.** IIITH's Help Portal shows 0 tickets. A low count can mean "fine" or "nobody knows where to say it." The Strathclyde log shows that small fixes, like sockets, chairs and keyboards, make up most of a credible loop.

### 2.12 Facilities: cleaning, maintenance reporting, safety, accessibility

**Reporting faults.**
- Central Michigan has QR codes in every library restroom for cleaning requests. Everything else goes to the service desk ([CMU blog, Sept 2026](https://www.cmich.edu/blog/university-libraries/2026/09/29/help!-who-can-i-contact-for-this) [V]).
- Queen Mary, Georgetown and Clemson use an app button or a web form ([search summary](https://qmul.libanswers.com/faq/267745) [S]).

**Fire and first aid.**
- Bath: anyone who may struggle with stairs tells the security officer at the entrance, who logs when they arrive and leave. Refuge areas sit on the stair landings. Security and some library staff are first aiders, and the security desk holds the accident forms ([Bath](https://www.bath.ac.uk/guides/library-safety-procedures/) [V]).
- Warwick: accessible study rooms have a wall phone with speed-dial for library help, first aid and emergency. Refuge points are marked "R" on floor plans, the alarm is tested every Thursday at 8:30, and personal evacuation plans (PEEPs) are offered ([Warwick](https://warwick.ac.uk/services/library/using/accessibility/safety) [V]).

**Night welfare.** Michigan: staff do one wellness check on a sleeper and call campus police if there's no response. Someone woken three times in a day for blocking exits or snoring is asked to leave until the next day [V].

**Accessibility.** Cambridge gives registered disabled students higher loan limits, Click & Collect from hard-to-reach shelves, and a proxy borrower who needn't be a university member ([Cambridge](https://libguides.cam.ac.uk/accessibility/borrowing) [V]).

**What fails.** IIT Bombay students listed broken ACs, sockets, chairs and washrooms, and a Reading Hall washroom job meant to take "2 more weeks" was still unfinished months later [V].

**Takeaway.** IIITH's library can't fix things itself (CFS is the boundary), but it owns the front door of the report. A QR "report a problem" sticker per zone, routed to the CFS Help Portal category, plus a posted night contact for the reading room, is the library-side piece.

### 2.13 Staffing models

- **Unstaffed nights, with tech or security instead of staff:** DTU card plus PIN [V], LSE building open with no staff after 5 [V], Aalto card entry [V].
- **Staff and security together at night:** Stanford [V]. Deakin and Victoria University use guards in exam 24/7 [V, UMSU paper].
- **Student assistants:** NC State hires students for desk and stacks work, typically 6 to 12 hours a week ([NCSU job post](https://careers.insidehighered.com/job/2201413/natural-resources-library-student-assistant/) [S]).
- **India:** IIT Bombay leaned on 5 interns (2 more pending) because 20+ retirements weren't replaced [V].

**Takeaway.** With 5 to 6 staff, IIITH can't staff nights. Peers that open late either accept unstaffed hours with card entry and a security number, or pair security with a student worker. Paid student assistants are the realistic Indian lever, and IIT Bombay already uses interns.

### 2.14 Makerspaces and learning commons

- **NC State Maker Studio (Hunt):** free to the NC State community, with a required online safety orientation before the first visit ([NCSU Maker Studio](https://www.lib.ncsu.edu/node/65442) [S]).
- **A failure case:** during COVID, the Hunt makerspace was closed after "data showed low student traffic" ([Technician](https://technicianonline.com/?p=98098) [S]).
- **Aalto:** the 2016 Learning Centre reopening ran its makerspace 7:00 to 24:00 ([Aalto](https://www.aalto.fi/en/news/aalto-university-library-was-transformed-into-harald-herlin-learning-centre) [S]).

**Takeaway.** IIITH has labs and clubs. A library makerspace duplicates them unless it's tied to collections, which is the logic of the team's "touch it, then read it" corners in deliverables/09.

---

## 3. Indian context: what's realistic

**ONOS (One Nation One Subscription).**
- **What it is:** Phase 1 started 1 January 2025. About Rs 6,000 crore covers calendar years 2025 to 2027. It gives about 13,000+ journals from 30 publishers to roughly 6,380 government institutions ([ThePrint](https://theprint.in/india/one-nation-one-subscription-phase-1-access-to-13k-journals-for-over-6k-institutes-from-1-january/2396743) [V]; [INFLIBNET](https://www.inflibnet.ac.in/activities/onos.php) [V]).
- **Access:** campus IP on site and INFED off campus [V].
- **Eligibility:** private institutions weren't eligible in Phase 1 ([ONOS FAQ](https://onos.gov.in/faq) [S]; the page I opened had headings only). On 9 Sept 2026 the Centre was "considering" Phase 2 for private and private deemed-to-be universities, with registration for a consultation closing 18 Sept 2026. No fee model or date was announced ([Organiser](https://organiser.org/2026/09/09/379590/bharat/one-nation-one-subscription-2-0-private-universities-may-soon-gain-access-to-over-13000-global-journals/) [V]).
- **What this means for IIITH:** don't assume eligibility. Ask the librarian whether IIITH registered for the Phase 2 consultation. If ONOS arrives, IIITH would likely need INFED login, which is a reason to plan the off-campus guide around federated login and not only VPN.

**e-ShodhSindhu.** IIITH buys through the eSS consortium (ecosystem map, boundary node). INFED doesn't propose to charge e-ShodhSindhu core members ([INFED TNC19 slides](https://refeds.org/wp-content/uploads/2019/06/UpdatedTNC19_INFED.pdf) [S]).

**DELNET.** About Rs 13,600 a year with GST, plus Rs 5,900 once. It's the cheapest formal ILL network open to IIITH today [V].

**Budgets and staff.** The real constraint in India is people, not kit (IIT Bombay). What's affordable at IIITH's size:
- Card entry (already has biometric and RFID).
- One 24-hour book drop.
- A DELNET membership.
- Paid student assistants or interns for evening hours.
- QR feedback and report stickers.
- A single "rules and hours" page.

Not realistic now: automated storage, full seat-booking platforms, lockers with network work, staffed 24x7.

**Peers that are realistic models for IIITH (similar size and funding):** IIIT Delhi (24/7 spaces, DELNET form, IdP, open repository) and IIT Hyderabad next door (24x5 ground floor, Koha hold, identity portal). Ashoka and IIM Ahmedabad show what a well-funded private campus does. The Western examples are useful for mechanisms (Stanford's clear-and-readmit, MIT's locker rules, DTU's card plus PIN, Strathclyde's log), not for scale.

---

## 4. Sources

| # | Source | Used for | Status |
|---|---|---|---|
| 1 | https://www.inflibnet.ac.in/activities/onos.php | ONOS scale, IP + INFED access | V |
| 2 | https://theprint.in/india/one-nation-one-subscription-phase-1-access-to-13k-journals-for-over-6k-institutes-from-1-january/2396743 | ONOS start date, Rs 6,000 cr, private in Phase 2 | V |
| 3 | https://organiser.org/2026/09/09/379590/bharat/one-nation-one-subscription-2-0-private-universities-may-soon-gain-access-to-over-13000-global-journals/ | Phase 2 consultation, 18 Sept 2026 | V |
| 4 | https://onos.gov.in/faq | Private not eligible Phase 1 | S (page opened but answers not rendered) |
| 5 | https://delnet.in/overview.html | DELNET fees, 10,286 members | V |
| 6 | https://library.iitd.ac.in/page/ill/ | IITD ILL partners, cost recovery | V |
| 7 | https://library.iitd.ac.in/page/library-rules-regulations/ | IITD hours, kiosk, seat 1-hr rule, loans | V |
| 8 | https://library.iitd.ac.in/announcements/24x7-library-timings/ | IITD exam 24x7, 27 Apr to 6 May 2026 | V |
| 9 | https://libweb.iiitd.ac.in/services | IIITD 24/7, book drop, DELNET form, IdP, repository | V |
| 10 | https://library.iith.ac.in/how-tos/ | IITH VPN, Koha hold, no ILL procedure | V |
| 11 | https://library.iith.ac.in/timings/ | IITH 24x5 ground floor | V |
| 12 | https://library.ashoka.edu.in/ | Ashoka 24x7, 520+ seats, kiosks, ILL | V |
| 13 | https://library.iima.ac.in/facilities.html | IIMA 24x7, book drop, MyLOFT, rooms | V |
| 14 | https://library.iima.ac.in/kiosk.html | IIMA kiosk, slip to security, emails | V |
| 15 | https://insightiitb.org/central-library-issues-and-admin-response/ | IITB survey 409, seats, staff 39, hours cut | V |
| 16 | https://iiitb.ac.in/library-collection | IIITB Shibboleth / VPN | V |
| 17 | https://www.isb.edu/en/research-thought-leadership/initiatives/learning-resource-centre/LRC-FAQs.html | ISB RemoteXs | V |
| 18 | https://www.isb.edu/learning-resource-centre | ISB 8 AM to 2 AM, 24x7 on demand | S |
| 19 | https://library.bits-pilani.ac.in/misc/faq | BITS OpenAthens, 1 AM exams | S (certificate error) |
| 20 | https://library.iisc.ac.in/library-service | IISc SSO without VPN, etd@IISc | S |
| 21 | https://www.bibliotek.dtu.dk/en/about-and-contact/opening-hours | DTU card + PIN 24/7, staffed hours | V |
| 22 | https://www.aalto.fi/en/news/early-and-evening-access-to-harald-herlin-learning-centre | Aalto card entry 7 to 24 | V |
| 23 | https://www.lse.ac.uk/library/using-the-library/opening-hours | LSE building vs staffed hours | V |
| 24 | https://library.stanford.edu/news/green-east-after-hours-study-now-open-all-night-5-nights-week | Stanford clear-and-readmit, staff + security | V |
| 25 | https://www.lib.umich.edu/about-us/policies/building-access-policy | Michigan access, sleeping, emergencies | V |
| 26 | https://www.lib.umich.edu/hours | Shapiro card midnight to 8 AM | S |
| 27 | https://blogs.lib.umich.edu/tiny-studies/helping-students-find-study-space-through-iterative-research-and-design | Michigan study-space finder research | V |
| 28 | https://umsu.unimelb.edu.au/pageassets/make-difference/education-public/campaigns/24-7_study_space/final-paper-1.pdf | Melbourne 879-response survey, Go8 table, guards | V (PDF read) |
| 29 | https://www.monash.edu/library/about/news/2025/new-247-study-space-pilot-set-to-kick-off-at-the-matheson-library | Monash 24/7 pilot security design | S (403 on fetch) |
| 30 | https://www.library.unsw.edu.au/about-unsw-library/opening-hours | UNSW exam 24/7, card swipe | S |
| 31 | https://nus.edu.sg/nuslibraries/spaces/24-hour-study-spaces | NUS 24/7 card-door spaces | S (page empty on fetch) |
| 32 | https://libfaq.ntu.edu.sg/faq/276211 | NTU seat booking rules, 75% free seating | V |
| 33 | https://enlib.nankai.edu.cn/25606/list.htm | Nankai credit-point penalties | V |
| 34 | https://www.timeshighereducation.com/news/rent-desk-space-chinese-university-libraries | Seat resale in China | V |
| 35 | https://library.hkust.edu.hk/blog/2025/02/11/pplcounting-2025 | HKUST gate counters (re-checked) | V |
| 36 | https://uwaterloo.ca/lib/services/study-zones-davis-centre-library | Waterloo zones and enforcement | V |
| 37 | https://www.lib.cam.ac.uk/node/18702 | Cambridge Spacefinder 180+ spaces | S |
| 38 | https://www.lib.cam.ac.uk/register/university-library-usage | Cambridge card, lockers, clear bags | S |
| 39 | https://libguides.cam.ac.uk/accessibility/borrowing | Cambridge accessibility borrowing | V |
| 40 | https://libraries.mit.edu/?p=32948 | MIT 24/7 lockers rules | V |
| 41 | https://www.strath.ac.uk/professionalservices/library/more/feedback/yousaidwedid | Strathclyde 58-item log | V |
| 42 | https://tu-freiberg.de/en/node/5212 | Subito 72 h / 24 h, from 5 EUR | V |
| 43 | https://knowledge.exlibrisgroup.com/RapidILL/Product_Documentation/Rapid_Workflow/015Service_Expectations | RapidILL 24-hour commitment | S |
| 44 | https://igelu.org/wp-content/uploads/2025/10/Room13_Monday_RapidILL-Product-Conversation.pdf | RapidILL 10.41 h avg, 97% fill (vendor) | S |
| 45 | https://infed.inflibnet.ac.in/about | INFED Shibboleth, hosted IdP | S |
| 46 | https://refeds.org/wp-content/uploads/2019/06/UpdatedTNC19_INFED.pdf | INFED no fee for eSS core members | S |
| 47 | https://www.inflibnet.ac.in/downloads/brochure/shodhganga.pdf | Shodhganga 1.96 lakh theses (2018), UGC mandate | S |
| 48 | https://addons.mozilla.org/addon/libkey-nomad/ | LibKey Nomad function | S |
| 49 | https://www.lib.ncsu.edu/orientation | NCSU top-10 welcome page | V |
| 50 | https://libguides.nus.edu.sg/new2nus | NUS orientation, tours, quest | S |
| 51 | https://www.cmich.edu/blog/university-libraries/2026/09/29/help!-who-can-i-contact-for-this | Restroom QR cleaning reports | V |
| 52 | https://qmul.libanswers.com/faq/267745 | QMUL app "report a problem" | S |
| 53 | https://www.bath.ac.uk/guides/library-safety-procedures/ | Bath evacuation, first aid, security log | V |
| 54 | https://warwick.ac.uk/services/library/using/accessibility/safety | Warwick refuge points, PEEPs, alarm test | V |
| 55 | https://www.lib.ncsu.edu/node/65442 | NCSU Maker Studio free, safety orientation | S |
| 56 | https://technicianonline.com/?p=98098 | Hunt makerspace closed for low traffic | S |
| 57 | https://careers.insidehighered.com/job/2201413/natural-resources-library-student-assistant/ | NCSU student assistants 6 to 12 hrs/wk | S |
| 58 | https://library.iitd.ac.in/page/about-us/ | IITD RFID since 2010 | S |

**Gaps worth knowing.**
- No Indian library I found publishes ILL turnaround times or usage numbers.
- No evaluation outcome found for the Monash pilot.
- No independent evidence that LibKey raises use.
- No night-staffing numbers for any Indian library.
- IIT Bombay, IIT Madras, IIT Kanpur and IISc pages couldn't be read directly.
