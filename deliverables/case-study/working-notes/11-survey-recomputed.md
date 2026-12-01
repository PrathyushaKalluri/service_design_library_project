# 11 · Student survey recomputed from the workbook

Source: `research/IIIT-H Library Services_ Student Experience Survey (Responses).xlsx`, sheet "Form responses 1", 11 data rows × 42 columns (A–AP). Recomputed with Python/openpyxl on 1 Dec 2026 (script kept outside the repo; it reads the workbook only). Responses timestamped 27 Nov 2026 17:48 – 28 Nov 2026 14:13. Evidence type for every item: **self-report** (participant self-report, aggregated). Respondent rows are referred to as r1–r11 (sheet order) only for consistency checks; no row is identifying.

Note on the instrument: `research/13-student-survey-google-form.gs` is an earlier version (different numbering and some options, e.g. "Library e-resources", "Bought it"). The workbook headers are the deployed wording and are used here. In the script, the three request follow-ups appear only after "Yes, I requested it from the library"; the workbook suggests the same routing (see S-26).

## 1. Sample and limits

- n = 11; all 11 consented (col B). Programme (A1): B.Tech/Dual degree 6, M.Tech 5. No MS, PhD/research scholars, PGSSP, faculty, staff, visitors or family members. First-year status, gender, disability and hostel are not asked, so those groups are unknown.
- Self-selected online convenience sample shared through team channels; recruitment denominator unknown; no weighting. Counts only; percentages would overstate precision.
- Visit frequency (A2): several times a week 3, about monthly 3, almost daily 2, 1–2 times 1, about weekly 1, never 1. Light and heavy users are both present.
- Recall answers about "last visit", "last exam time", "recent visits"; no observed timings.
- Open question (AP): 9 blank, 2 non-substantive ("NA", "-"). No free-text stories exist to quote.

## 2. Per-question results

All single-choice items: n = 11, missing 0 unless stated. BT = B.Tech/Dual (n=6), MT = M.Tech (n=5).

### S-01…S-19 · Service grid (cols E–W), n = 11 each, missing 0

| S | Service | Didn't know | Knew, not used | Easy | Neutral | Hard | Used | BT used / didn't know | MT used / didn't know |
|---|---|---|---|---|---|---|---|---|---|
| S-01 | Website / FAQ / hours | 2 | 6 | 1 | 2 | 0 | 3 | 1/0 | 2/2 |
| S-02 | Entry without laptop | 1 | 3 | 5 | 2 | 0 | 7 | 5/0 | 2/1 |
| S-03 | Entry with laptop | 0 | 0 | 7 | 3 | 1 | 11 | 6/0 | 5/0 |
| S-04 | Web OPAC search | 4 | 5 | 1 | 1 | 0 | 2 | 0/2 | 2/2 |
| S-05 | Finding a book on racks by number | 1 | 4 | 2 | 1 | 3 | 6 | 4/0 | 2/1 |
| S-06 | Reference desk / staff help | 1 | 7 | 3 | 0 | 0 | 3 | 3/0 | 0/1 |
| S-07 | Issuing at counter | 0 | 5 | 5 | 1 | 0 | 6 | 4/0 | 2/0 |
| S-08 | Reserving an issued book | 5 | 5 | 1 | 0 | 0 | 1 | 0/2 | 1/3 |
| S-09 | Reading room | 0 | 1 | 6 | 4 | 0 | 10 | 5/0 | 5/0 |
| S-10 | Library desktops | 1 | 9 | 1 | 0 | 0 | 1 | 0/0 | 1/1 |
| S-11 | E-books / e-magazines | 2 | 8 | 1 | 0 | 0 | 1 | 0/0 | 1/2 |
| S-12 | E-journals / databases on campus | 1 | 10 | 0 | 0 | 0 | 0 | 0/0 | 0/1 |
| S-13 | E-resources off campus (VPN) | 4 | 6 | 1 | 0 | 0 | 1 | 0/1 | 1/3 |
| S-14 | Theses / reference-only books | 6 | 3 | 2 | 0 | 0 | 2 | 1/3 | 1/3 |
| S-15 | Requesting a book purchase | 4 | 6 | 1 | 0 | 0 | 1 | 0/2 | 1/2 |
| S-16 | Asking staff for an inaccessible paper | 6 | 4 | 1 | 0 | 0 | 1 | 0/2 | 1/4 |
| S-17 | Returning books | 0 | 5 | 5 | 1 | 0 | 6 | 4/0 | 2/0 |
| S-18 | Renewing books | 0 | 6 | 5 | 0 | 0 | 5 | 3/0 | 2/0 |
| S-19 | Paying fines | 0 | 8 | 2 | 1 | 0 | 3 | 2/0 | 1/0 |

Reading: only two services drew any "hard" rating (racks 3 of 6 users; laptop entry 1 of 11). Most remote/research services are unused (e-journals 0 users). Every "used" rating for S-11, S-13, S-15, S-16 comes from one respondent (r5), whose answers are internally inconsistent (§4); excluding r5, these four services have 0 users.

### S-20 · C1 Entry time, last visit
Under 1 min 7 (BT 4, MT 3); 1–2 min 3 (1, 2); 3–5 min 1 (1, 0); over 5 min 0.

### S-21 · C2 Entry/exit delays or confusion (multi-select)
Respondents 11, selections 15, respondents with >1 selection 4.

| Option | Respondents | BT | MT |
|---|---|---|---|
| None, worked without delays | 4 | 2 | 2 |
| Queue to write in register or collect/return laptop token | 4 | 2 | 2 |
| Bag counter/rack full or unsure where to keep bag | 3 | 2 | 1 |
| Unsure whether to use register or biometric scanner | 3 | 2 | 1 |
| Misplaced laptop token while exiting | 1 | 0 | 1 |

**7 of 11 respondents selected at least one issue** (not 6, see 13-prior-reports-audit). Combinations: queue + bag 2; queue + misplaced token 1; register/biometric + bag 1. Issue respondents vs entry time: of the 7, 5 entered in under 1 min, 2 in 1–2 min; the single 3–5 min respondent reported "None". Friction here is confusion/queueing, not long waits.

### S-22 · C3 Last attempt to issue a physical book
Completed in 2–5 min 4 (BT 4, MT 0); completed in under 2 min 3 (0, 3); never issued or returned 4 (2, 2). Failed/abandoned: 0. Of 7 who completed, all within 5 min.

### S-23 · C4 Delays/failures in finding, issuing or returning (multi-select)
Respondents 11, selections 12, >1 selection 1. Never faced a delay 7; never issued/returned 3; no physical ID card 1; book already issued and didn't know how to reserve 1 (both from the same BT respondent, who also completed an issue in 2–5 min).

### S-24 · C5 First source last time a study resource was needed
Google/open web 7 (BT 3, MT 4); library physical books 2 (1, 1); GitHub/docs 1 (1, 0); friends/seniors 1 (1, 0). Library e-resources, course page, bought: 0.

### S-25 · C6 Ever needed something the library didn't have or couldn't access
Never 6 (BT 2, MT 4); yes, found it elsewhere 4 (3, 1); yes, didn't know I could ask the library 1 (1, 0); yes, requested it from the library 0.

### S-26 · C6 follow-ups (heard back / time to use / told when ready)
n = 0 of 11; all missing. Structural, not non-response: no respondent chose the requesting route, so the questions were not shown (consistent with the form script's routing). The survey therefore has **no evidence about request turnaround or notification**.

### S-27 · D1 E-resource access experience (multi-select)
Respondents 11, selections 11, none multiple. Never needed them 8 (BT 3, MT 5); didn't know IIIT-H provides them / didn't know off-campus VPN possible 3 (BT 3). No respondent reported a technical access failure.

### S-28 · D2 Who would you ask first if an e-resource/VPN failed (hypothetical)
Library staff 4 (2, 2); don't know 3 (2, 1); friends/seniors 2 (0, 2); nobody 2 (2, 0).

### S-29 · D3 Last exam time, ever not found a seat
Always found one 5 (3, 2); sometimes not 3 (2, 1); often not 1 (1, 0); did not go 2 (0, 2). Among 9 who went: 4 had some difficulty.

### S-30 · D4 What did you do then
Not applicable 6; went elsewhere on campus 3; went back to hostel 1; sat at a seat with someone's belongings 1. Of the 4 who lacked a seat: 2 elsewhere on campus, 1 hostel, 1 sat at a seat with belongings. One "elsewhere on campus" answer comes from a respondent who "always found one" (§4).

### S-31 · D5 Stepping away from a seat
Leave some items 7 (4, 3); leave everything 3 (1, 2); take everything 1 (1, 0). 10 of 11 leave something.

### S-32 · D6 Time away when items are left
Under 15 min 3; 15–60 min 5; 1–3 h 1; over 3 h 1; not applicable 1 (the "take everything" respondent, consistent). Over 1 h: 2 (both BT).

Cross-tab D3 × D5/D6 (row-level, aggregated): all 4 who sometimes/often lacked a seat also leave items (2 some, 2 everything); 2 of those 4 are away over an hour; 3 of the 4 visit several times a week or daily. The 5 who always found a seat: 4 leave items.

### S-33 · D7 Noise disturbance
Rarely 6 (2, 4); never 3 (2, 1); sometimes 2 (2, 0); often 0.

### S-34 · D8 How rules were learnt (multi-select)
Respondents 11, selections 19, >1 selection 5. Signs in the library 6 (BT 5, MT 1); friends 4 (1, 3); staff told me when I did something wrong 3 (2, 1); orientation 2 (2, 0); never really learnt 2 (0, 2); brochure 1; website/FAQ 1. Only-one-channel respondents: signs only 2, friends only 1, staff correction only 1, website only 1, "never really learnt" only 1.

### S-35 · Belief about reading-room closing time
Till 3 AM 6 (BT 5, MT 1); 24 hours 3 (1, 2); till midnight 1 (0, 1); don't know 1 (0, 1). Matches the published conflict (24x7 vs 9 AM–3 AM, 10-library-documents C-01); the survey cannot say which is in force.

### S-36 · Open text (AP)
9 blank, "NA" 1, "-" 1. Nothing quotable.

## 3. Programme differences (descriptive only; n too small for tests)

- BT respondents more often used physical services (racks, issue, return, staff help) and all 3 "didn't know e-resources/VPN" answers were BT; MT respondents more often "didn't know" research-facing services (paper requests 4 of 5, VPN 3 of 5, reservations 3 of 5) and 2 of 5 did not go in exam time.
- Rules learnt from signs: BT 5 of 6 vs MT 1 of 5; "never really learnt" only MT (2).
- Reading-room belief "3 AM": BT 5 of 6 vs MT 1 of 5.

## 4. Internal inconsistencies (kept as recorded)

| # | Rows | Inconsistency |
|---|---|---|
| IC-1 | r5 (MT) | A2 "Never" visited this semester, yet entry time "under 1 min", issue completed under 2 min, and "Used, easy" for 16 of 19 services incl. VPN, paper request, purchase request, reservation, desktops. May refer to earlier semesters; uniform "easy" suggests straight-lining. Drives all single "used" counts in S-11/13/15/16. |
| IC-2 | r5 | Grid says used e-books and VPN, but D1 says "never needed them". |
| IC-3 | r1, r10 | D1 "didn't know IIIT-H provides them / didn't know VPN possible" but grid says "Knew, haven't used" for both e-journals and VPN (the D1 option merges two ideas, so partly ambiguous). |
| IC-4 | r1 | C6 "didn't know I could ask the library" but grid "Knew, haven't used" for asking staff for a paper. |
| IC-5 | r4 (MT) | C3 "completed under 2 min" but grid issuing and returning "Knew, haven't used". |
| IC-6 | r11 | C3 "never issued or returned" but C4 "never faced a delay" (not "never issued"); explains C3 = 4 vs C4 = 3 never-issued. |
| IC-7 | r3 | D3 "always found a seat" but D4 "went to another place on campus". |
| IC-8 | r6 | Grid entry without laptop "didn't know it existed" (plausible: always carries a laptop). |
| IC-9 | all | Grid row S-02 includes "biometric" though team report R-49 says the reader is not working; respondents' "used" may mean the register/bag steps only. |

## 5. What the survey can and cannot support

Can: counts of self-reported awareness, use and ease; that entry involves confusion for some; that last issues were quick for those who issued; that leaving items when stepping away is common in this sample; that noise was rarely a disturbance; that respondents hold divergent beliefs about reading-room hours; that Google is a common first source.

Cannot: prevalence for the student body; anything about research scholars, faculty, staff, visitors, disabled users or first-years; request turnaround (S-26 empty); actual access failures (none reported); seat occupancy, duration of held seats or harm to others; why students choose Google; whether biometric/register steps occur as described.
