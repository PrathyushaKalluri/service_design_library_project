# IIITH research that the library service could draw on

Desk research, 29 Nov 2026. This builds on `research/14-iiith-research-for-the-library.md` (cited here as "note 14") and the RP-34 to RP-49 rows in `deliverables/10-reimagined-library.md`. I've tried not to repeat them. Where note 14 already covers a lab, this file adds the newer or more specific work I found and a sharper pilot.

How to read the evidence tags:
- **[V]** I opened the page and read it.
- **[S]** I only saw a search snippet or a summary of search results. Treat it as a lead, not a fact.
- **UNKNOWN** means I looked and couldn't confirm it.

Two access problems: `cvit.iiit.ac.in`, `cbs.iiit.ac.in` and `web2py.iiit.ac.in` didn't resolve from my machine (DNS failure), so CVIT and CBS claims come from arXiv, Hugging Face, the IIITH blog, the NLTM OCR site and snippets. `iiit.irins.org` returned 403. The IIITH thesis index at `iiit.ac.in/publications/thesis.php` failed on an expired certificate.

The library context I'm mapping onto comes from `deliverables/02-library-ecosystem-map.md`: LIBSYS plus RFID, 1,749 to 1,917 theses held as reference-only print (C-8), no group rooms (LS-15), no ILL (LS-16), a 54-seat reading room (LS-13), undocumented seating in the main library (LS-14), many repositories with separate guides, and an e-resource policy that bans robots and bulk download.

---

## 1. Summary table

Maturity scale: **Deployed** (people use it today) / **Released** (code, model or API is public but not a service) / **Prototype** (built and tested, not released) / **Paper** (findings only) / **Org** (a body or programme, not a technology).

| # | Lab / centre | Relevant work (newest first) | Library problem it helps | Pilot idea | Maturity | Main risk |
|---|---|---|---|---|---|---|
| 1 | **CVIT + NLTM OCR consortium** | NLTM OCR site: printed OCR for 22 Indic languages, handwritten and scene-text OCR for 13 each, 305 APIs and 65 datasets listed [V]. Deployable Indic OCR, ICPR 2024 [S]. ICDAR 2024 handwritten-document VQA competition [S] | Theses and archive digitisation; regional-language collection discovery | OCR the title pages, abstracts and contents pages of 50 print-only theses through the NLTM APIs and load them into OPAC records | Released (APIs) | Who runs the pipeline after the student leaves; author consent for full text |
| 2 | **BharatGen at IIITH (Patram)** | Patram-7B-Instruct, a document vision-language model for question answering over scanned documents, launched 2 Jun 2025, Apache 2.0, English only so far, gated download [V] | "Ask this thesis" or "ask the rules" over scanned IIITH-owned documents | Run Patram on 20 scanned English theses; staff test 30 real reference questions and score answers by hand | Released (model weights) | Wrong answers stated confidently; GPU cost; must never touch licensed e-content |
| 3 | **CVIT + Product Labs (Drishti Library, Akhar, SignPlug)** | Drishti Library audiobook and Braille platform, Jan 2026, login-gated for copyright [V]. Akhar Indic Braille word processor and sign-language QA shown at the June 2025 Special Education Symposium [V]. SignPlug, a browser plugin that signs selected web text in Indian Sign Language via a 3D avatar, 89% of sentences understood by deaf signers, ICVGIP 2026 [V] | Accessibility (RP-36, RP-39); library website for deaf users | Add SignPlug to the library's rules and FAQ pages and test them with deaf students through the symposium's partner network | Drishti: deployed (early, QA domain). SignPlug: prototype | Copyright exceptions; no facial grammar in the avatar yet; public release of SignPlug UNKNOWN |
| 4 | **CVIT scene text (IndicSTR12, IIIT-IndicSTR-Word)** | IndicSTR12: 27K+ word images, 12 languages, ICDAR 2023 workshops [V]. IIIT-IndicSTR-Word, about 250K roadside word images [S] | Reading spine labels and shelf signs from photos (inventory, shelf order) | Photograph 10 shelves of spine labels and test whether scene-text models can read call numbers; compare with an RFID sweep | Released (datasets) | Model trained on roadside text, not spines; it's a feasibility test only |
| 5 | **LTRC (MT, speech, BhashaVerse)** | BhashaVerse MT across 36 Indian languages and a decoder LLM for summarisation and QA, Dec 2024 [V]. Speech Processing Lab: ASR, TTS, speech translation [V]. Telugu ASR in Kaldi, IEEE Access, Jan 2025 [S]. 2026 summer school on speech LLMs [V] | Multilingual help, guides, read-aloud (RP-37); voice queries | A Telugu and Hindi "ask the desk" voice line for five common questions (hours, fines, renewals), answers pre-checked by staff | Released (models) / prototype (speech) | Translation errors in rules; speech data from users is personal data |
| 6 | **IREL (Vasudeva Varma)** | XAlign / XAlignV2 cross-lingual fact-to-text for 8 to 12 Indian languages, 2022 to 2023 [S]. Long record in multi-document summarisation since 2005 and cross-language search (webKhoj, CLIA) [V]. Scientific-paper summarisation (Summaformers, 2020) [S] | Thesis summaries; cross-language search (RP-47) | Generate a plain-language and a Telugu or Hindi summary for 20 thesis abstracts; supervisors check them | Paper / prototype | Summaries misrepresent the work; supervisor sign-off needed |
| 7 | **Data Sciences and Analytics Centre (Vikram Pudi)** | Paper2vec, text plus citation-graph embeddings, ECIR 2017 [S]. Master's thesis on search and recommendation in citation networks, 2019 [S]. Knowledge graph of aims, methods and results from papers, master's thesis 2021 [S]. Recommender work in music, news, e-learning [S] | "Related theses", "who else worked on this", finding research gaps (research support) | Build a small graph of IIITH theses (title, supervisor, centre, abstract) and show "similar theses" and "same supervisor" links for one centre | Paper | Graph goes stale unless fed by cataloguing; only IIITH-owned metadata |
| 8 | **Smart City Living Lab + SA4S (Vaidhyanathan, Gangadharan)** | Campus IoT on oneM2M; 291 to 370+ nodes across eight verticals (counts differ) [S]. WF-IoT 2023 distributed data-platform paper [S]. Smart Spaces room counts occupancy and adjusts AC, lighting, ventilation [V]. Crowd vertical used six security cameras during the pandemic [S] | Occupancy display, comfort (RP-35); avoids a second sensor system | Put two library zones onto the existing Living Lab platform as a new "smart space" using door counters and CO2 only | Deployed (campus); library UNKNOWN | Camera-based counting is already in the crowd vertical and must be excluded from the library |
| 9 | **SPCRC IoT (Sachin Chaudhari)** | Low-cost noise nodes calibrated against a reference meter (Random Forest R² 0.937), arXiv Aug 2025 [V]. AirIoT campus PM network, 10 nodes in 2019; city-scale network, Frontiers 2024 [S] | Noise in quiet zones; air and comfort | One calibrated sound-level node per zone showing a dB band ("quiet / talking / loud") and nothing else | Prototype (sensors exist) | Must log only decibel levels, never audio; sensor drift needs a calibration owner |
| 10 | **Centre for IT in Building Science (CBS)** | Labs for fault detection, advanced lighting, daylight controls [S]. Circadian light from tubular daylight devices, HDR imaging [S]. Personal comfort systems, iSPACE patent with LBNL [S]. Founding head now at Plaksha [S] | Lighting, glare, heat at reading desks; new-building brief | Measure lux at 20 reading-room desks at noon and 10 pm and compare with a reading standard; feed results into the new-building brief | Paper / lab | Centre's current activity UNKNOWN after the founding head left |
| 11 | **SERC usability lab + Human-Centred Design (Raman Saxena, Raghu Reddy)** | Virtual Human Interaction Lab for usability studies, opened Aug 2019, participant and observer rooms [S]. HCD and HCI listed as research areas [V] | OPAC and website usability; confusing procedures | Run a 6-person usability test of "reserve a book" and "find a thesis" in the SERC lab | Org (facility) | Lab booking and staff time; findings need a library owner to act |
| 12 | **Perception and Cognition lab (Kavita Vemuri) + BCCL (Bapi Raju)** | Eye-tracking studies of decisions and attention (riders 2026, investors 2024) [S]; EyeLink 1000 Plus eye tracker [S]. BCCL: skill learning, time perception [S] | Signage, OPAC screens, how students scan shelves | Lab eye-tracking of the floor map and rule sheet with recruited volunteers, never in the library itself | Paper / lab | Must stay a consented lab study; no gaze or camera data from library users |
| 13 | **CSTAR + PreCog (privacy)** | CSTAR lists security and privacy; Ankit Gangwal lists privacy [V]. PreCog: privacy attitudes in India, PET 2005; home-location inference from check-ins, 2012 [V] | Privacy review for sensors, logs, recommender data | Ask CSTAR for a one-page privacy review of the RP-35 sensor design before any install | Org / paper | Review only advises; library must still own the decision |
| 14 | **IRINS (INFLIBNET; library is nodal)** | Expert search, ORCID sync, Scopus and CrossRef citations, co-author networks [V] | Research support; "find an IIITH expert" (RP-46) | Link IRINS expert search from each thesis record and from the OPAC result page | Deployed | Profiles only as good as faculty updates |
| 15 | **iHub-Data, KCIS, RCTS, Product Labs, CIE** | iHub-Data fellowships, six-month induction then placement in centres [S]. KCIS Kohli Research Fellowships [V]. RCTS model: partners pose problems, corporates build [S]. Product Labs (est. Jan 2018) turns research into products and built the Drishti app [V][S]. CIE: 450+ startups supported, three incubators [V] | Funding, people and a route to a maintained product | Put two library problems (thesis OCR, comfort display) into the next fellowship or Product Labs call | Org | Projects end when funding ends; need hand-over terms |
| 16 | **LSI (spatial informatics)** | Remote sensing, GeoAI, Web-GIS, drone and IoT data [V]. No indoor or wayfinding work found [V] | Indoor map (RP-48) | Student project: a simple indoor floor map using open GIS tools, maintained by library staff | Org (no indoor work) | Weakest match; map upkeep |

---

## 2. Detail by lab

### 2.1 CVIT and the NLTM OCR consortium

**What it does.** The NLTM OCR site (part of the national language mission under MeitY) describes a consortium of IIITH, IIT Delhi, IIT Jodhpur, IIT Bombay, CDAC Noida and Punjabi University. It lists printed OCR for 22 Indic languages, handwritten OCR and scene-text OCR for 13 languages each, and counts 305 APIs, 65 datasets, 3 applications and 16 publications [V, ilocr.iiit.ac.in]. Note 14 already covers the 13-language printed-text models and the ICDAR 2023 handwriting work. The new pieces are: the 22-language coverage now on the consortium site, Minesh Mathew's PhD thesis (Jan 2024) that set up DocVQA and InfographicVQA, and a CVIT and AWS competition on recognition and VQA over handwritten Indian-language documents at ICDAR 2024 [S].

**Library problem.** The theses are reference-only print with conflicting counts (C-8). The theses list is metadata, not full text. Regional-language books and any old registers are hard to search.

**Pilot.** Don't start with full text. Scan the title page, abstract and contents pages of 50 print-only theses, OCR them through the NLTM APIs, and add the text to the LIBSYS record so the OPAC can search abstracts. That avoids most copyright questions, since abstracts are routinely public, and it tests OCR error on real IIITH scans. Track two numbers: character error on a hand-checked sample and how many OPAC searches now hit a thesis.

**Maturity.** Released APIs and datasets. Not a library service anywhere at IIITH that I could find.

**Risk.** Ownership: the scanning workflow has to sit with library staff, not a student project. Consent: full text needs author and institute permission. Quality: old scans may have high error.

### 2.2 BharatGen at IIITH: Patram

**What it does.** IIITH is a founding member of BharatGen, led by IIT Bombay; Prof. Ravi Kiran Sarvadevabhatla leads IIITH's vision work [V, IIITH blog Sep 2025]. Patram-7B-Instruct is a vision-language model trained from scratch for document understanding: extractive and abstractive question answering, key-value extraction, table and chart reading. It's Apache 2.0, gated on Hugging Face, and English only for now with Indian languages listed as upcoming. Benchmarks are self-reported [V, Hugging Face card]. The blog says a multi-page version that highlights text is planned [V].

**Library problem.** Students ask the same questions about rules and procedures, and the rules contradict each other across pages (C-1 to C-10). Researchers want to know what's in a thesis without reading it.

**Pilot.** Two narrow tests. First, feed Patram scanned pages of the library manual and rules and ask it the 30 questions that the desk gets most. Score it against what staff would answer. The point is less the model and more to expose where the documents contradict each other: if Patram gives two answers, so would a student. Second, try "ask this thesis" on 20 scanned English theses that the authors have cleared.

**Maturity.** Released model. No deployment in a library.

**Risk.** It will state wrong answers confidently, so it can't speak for the library on fines or rules without a human check. It needs a GPU, which raises the question of who pays and maintains it. It must never be pointed at licensed e-journals, because the e-resource policy bans automated agents.

### 2.3 Accessibility: Drishti Library, Akhar, SignPlug and the Special Education Symposium

**What it does.**
- **Drishti Library.** Built by Krishna Tulsiyan under Prof. C V Jawahar and Prof. Gurpreet Singh Lehal, with the reader app from IIITH Product Labs (led by Prakash Yalla and Satish Kathirisetti). It converts higher-education textbooks to audiobooks and Braille-ready files, starts with Punjabi, uses Bhashini OCR and TTS, and keeps audiobooks behind a login for copyright. It's meant to let volunteers, NGOs and institutions contribute content. Published 22 Jan 2026; URL still a QA domain [V].
- **Special Education Symposium, 12 Jun 2025**, run by CVIT and the Raj Reddy Centre for Technology and Society. Demos included sign-language question answering, gloss-to-sign generation, a hands-free voice assistant for visually impaired users, the audiobook platform, and **Akhar**, an Indic word processor for Braille conversion [V].
- **SignPlug.** A browser plugin by two CVIT BTech students, supervised by Jawahar and Vinay Namboodiri. Select text on any web page and a 3D avatar signs it in Indian Sign Language, reordering words to ISL order and fingerspelling unknown words. Deaf and hard-of-hearing signers understood about 89% of sentences. No facial expressions yet. Runs without a GPU. Accepted at ICVGIP 2026; release status UNKNOWN [V, Deccan Chronicle, 18 Nov 2026].

**Library problem.** No accessibility service appears in any library document (RP-39). The website's rules and FAQ are dense text.

**Pilot.** Note 14 already proposes the Drishti request desk (RP-36). Add two cheaper things. Ask the SignPlug authors to try their plugin on the library's FAQ, rules and hours pages, and test with deaf students through the symposium's partner organisations. Ask whether Akhar can produce a Braille version of the one-page rule sheet. The library becomes the first real campus user of CVIT's accessibility tools, which helps the researchers too.

**Maturity.** Drishti: early deployment. Akhar and SignPlug: prototypes.

**Risk.** Copyright for converted textbooks. SignPlug can't yet carry ISL grammar carried on the face, so it may mislead on precise rules. Dependence on a student project that might not be maintained.

### 2.4 CVIT scene-text recognition

**What it does.** IndicSTR12 (Lunia, Mondal, Jawahar; ICDAR 2023 workshops, LNCS 14193): over 27,000 real word images in 12 Indian languages plus synthetic data, benchmarked with PARSeq, CRNN and STARNet [V, arXiv 2403.08007]. A follow-up, IIIT-IndicSTR-Word, is built from Indian roadside images at about 250K word images [S].

**Library problem.** Misshelved books. The library does 100% stock verification only every five years (LS-19).

**Pilot.** A feasibility check, not a product: photograph ten shelves and see whether a scene-text model reads Dewey call numbers on spine labels well enough to flag out-of-order books. Spine labels are mostly Latin script and numbers, so an English scene-text model may do better than the Indic one. Run an RFID sweep on the same shelves and compare. This is the honest version of RP-49.

**Maturity.** Released datasets; nothing for spines.

**Risk.** Wrong domain. Photos must point only at shelves, after hours, so no readers are captured.

### 2.5 LTRC: translation and speech

**What it does.** LTRC has four labs: Anusaaraka, IREL, MT-NLP and Speech Processing [V]. It released BhashaVerse translation models across 36 Indian languages, a decoder LLM for summarisation and QA in those languages, and the Bhashik datasets of about 10 billion tokens, all in Dec 2024 [V]. IIITH and IIT Madras lead the Bhashini speech consortium, including a spontaneous-speech corpus for Bangla, Malayalam and Telugu [S]. A Jan 2025 IEEE Access paper describes Telugu ASR built in Kaldi as part of that work [S]. LTRC's 2026 summer school was on speech LLMs [V].

**Library problem.** Rules and guides exist only in English. Note 14 covers translated guides (RP-37).

**Pilot.** Go one step past translated signs: a short voice line or kiosk where a student asks in Telugu or Hindi "when does the reading room close?" and gets a recorded, staff-approved answer. Keep the answer set fixed (about five questions) so a mistranslation can't invent a rule. This also gives LTRC real-world speech queries, if students opt in.

**Maturity.** Released MT models; speech is research or Bhashini APIs.

**Risk.** Voice recordings are personal data, so the default must be no recording; any data donation is opt-in. Rules change, and the fixed answers need an owner.

### 2.6 IREL: summarisation and cross-language access

**What it does.** Prof. Vasudeva Varma's page lists multi-document summarisation since 2005 (top system at DUC and TAC 2006 to 2010), webKhoj (described as India's first cross-language search engine), the CLIA project (2007 to 2010), and enterprise search projects [V]. XAlign (2022) and XAlignV2 align English facts with sentences in 8 and then 12 Indian languages to generate text such as Wikipedia articles [S]. Summaformers (2020 scholarly document processing workshop) summarised research papers [S]. Current LLM or RAG projects in IREL: UNKNOWN; the lab homepage lists none [V].

**Library problem.** Thesis abstracts are technical and in English. Students searching in a regional language get nothing.

**Pilot.** For 20 thesis abstracts, generate a plain-English summary and a Telugu or Hindi one, and ask each supervisor to approve or fix it. Show the approved summaries in the OPAC record. This is a small, checkable step towards RP-47.

**Maturity.** Papers and research prototypes.

**Risk.** Summaries can misstate findings. Supervisor time.

### 2.7 Data Sciences and Analytics Centre: recommenders and scholarly graphs

**What it does.** Prof. Vikram Pudi's group: Paper2vec (Ganguly and Pudi, ECIR 2017) represents papers by text and citations together [S]; a 2019 master's thesis on using full text to improve search, retrieval and recommendation in citation networks [S]; a 2021 master's thesis that extracts aim, method and result from papers into a knowledge graph and uses it to spot saturated and under-explored fields [S]; a 2012 paper recommending authors and topics from DBLP [S]; e-learning content recommendation [S].

**Library problem.** No ILL (LS-16), so when a student can't find a paper they need, the library has nothing to suggest. Research students also want to know what's been done at IIITH before.

**Pilot.** Build a graph from the theses list (title, supervisor, centre, year) plus OCR'd abstracts from 2.1. Show "similar IIITH theses", "same supervisor" and "same centre, recent" on each thesis record for one centre. Later, the aim/method/result graph could power a "what's under-studied here" view for new PhD students.

**Maturity.** Papers and theses. Nothing running.

**Risk.** Recommender data on borrowing history is sensitive; this pilot uses only catalogue metadata, not who borrowed what. Graph decay if cataloguing doesn't feed it.

### 2.8 Smart City Living Lab and the SA4S group

**What it does.** The Living Lab runs on oneM2M with a data lake and IUDX link [S]. A 2023 IEEE WF-IoT paper by Pranavasri VJS and others with Karthik Vaidhyanathan and Deepak Gangadharan proposes a four-layer distributed platform tested on the Living Lab, reporting 291 nodes; a 2024 paper reports 370+ nodes across eight verticals [S]. The Smart Spaces page says one room measures energy, weather, CO2 and movement, counts people, and adjusts AC, lighting and ventilation; it mentions no privacy policy [V]. The crowd vertical reused software from the Godavari Pushkaralu project and ran on six security cameras in 2022 [S]. Vaidhyanathan leads SA4S, a group on sustainable and self-adaptive software [S].

**Library problem.** No seat or occupancy information (LS-14). Room hoarding in exams.

**Pilot.** Don't build a library-only sensor system. Ask the Living Lab to treat two library zones as a new smart space on the existing platform, using only door counters (beam type) and CO2. Show a zone-level "busy / quiet" display. This is cheaper and the lab already maintains the stack. The ask to SA4S is to make the library feed aggregate at the node, so per-minute raw counts never leave it.

**Maturity.** Deployed on campus; library coverage UNKNOWN.

**Risk.** The Living Lab already does camera-based crowd counting. The library agreement has to rule out cameras, Wi-Fi device logging and seat-level identity in writing. The pages I read state no privacy policy.

### 2.9 SPCRC IoT: noise and air

**What it does.** "IoT-based Noise Monitoring using Mobile Nodes for Smart Cities" (Manthina, Gujar, Chaudhari, Vemuri, Chhirolya; arXiv Aug 2025): low-cost sound sensors calibrated against a reference meter, Random Forest R² 0.937, 436,420 points over 27 days on vehicles in Hyderabad. The paper doesn't say whether raw audio is stored [V]. AirIoT put 10 PM nodes on campus before Diwali 2019 [S]; a 2024 Frontiers paper reports a 49-device city network with seasonal calibration [S].

**Library problem.** Noise conflict between silent study and group work (brief); stuffy rooms in exam weeks.

**Pilot.** One calibrated sound-level node per zone that shows a coloured band only. The firmware stores the decibel level, not audio; say that on a sign. Pair it with the CO2 reading from 2.8. After two exam weeks, check whether the "quiet" zone really is quieter and whether the group area spills over.

**Maturity.** Prototype sensors with published calibration.

**Risk.** Students will assume a microphone means recording. The design must be checkable (level-only hardware or firmware, a public statement) or it'll damage trust. Drift needs a calibration owner.

### 2.10 Centre for IT in Building Science

**What it does.** Per snippets of the CBS site: labs for fault detection and diagnostics, advanced lighting and daylight controls; research on building energy simulation, early design tools, cool roofs [S]. Papers include a 2019 review of personal thermal and visual comfort controls, a study of circadian light under tubular daylight devices using HDR imaging, and a 2019 thesis on HDR-based daylight estimation [S]. Vishal Garg co-developed the patented iSPACE personal comfort system with LBNL [S]. Garg, founding head of CBS, is now Dean Academics at Plaksha University [S]. Whether CBS is still active, and who leads it: UNKNOWN. Nothing on acoustics found.

**Library problem.** Reading comfort (glare, heat, night lighting) and the new-building brief (RP-45).

**Pilot.** A lux and temperature walk: measure 20 reading-room desks at noon and 10 pm across a week and compare with a reading-task lighting target. Ask CBS (or building-science students) to read the results into the new-building brief: daylight, desk lighting, and whether personal desk fans or lamps beat cooling the whole room.

**Maturity.** Papers and lab facilities; current state UNKNOWN.

**Risk.** The centre may be much smaller now. Spot measurements aren't a study.

### 2.11 SERC usability lab and human-centred design

**What it does.** SERC's Virtual Human Interaction Lab opened Aug 2019 for usability studies of web, mobile and VR apps, with participant and observer rooms [S]. SERC's homepage lists HCI as a research area but showed no projects when I opened it [V]. Raman Saxena is Professor of Practice in SERC with human-centred design and HCI listed as research areas [S]. No IIITH lab works on libraries or reading spaces specifically [S, and note 14].

**Library problem.** Confusing procedures across many pages; OPAC password rules that contradict the FAQ (C-6).

**Pilot.** Six students, two tasks ("reserve a book that's on loan", "find whether a 2015 thesis exists and where to read it"), in the SERC lab with think-aloud. The output is a ranked list of fixes the library can make on its own pages.

**Maturity.** Facility exists.

**Risk.** Low. Needs a faculty contact and lab time.

### 2.12 Cognitive science: Perception and Cognition lab and BCCL

**What it does.** Kavita Vemuri's work uses eye tracking for attention and decisions: novice versus experienced riders on a 3.9 km route (thesis 2026, novices put 56.8% of fixations in the central field) and investors reading charts (2024, attention goes to peaks) [S]. Her lab page says an EyeLink 1000 Plus was bought with MHRD Virtual Labs support [S]. Bapi Raju's BCCL works on skill learning, time perception, brain-LLM alignment [S]. Note 14's Hindi and Telugu reading eye-tracking work still stands. I found nothing on study spaces or libraries.

**Library problem.** Do students notice the signs and rules at all? How do they scan a shelf or an OPAC result list?

**Pilot.** A lab study, not a library one: volunteers look at the draft floor map, the one-page rule sheet and the OPAC result page on the eye tracker. Use it to fix layouts before printing. Never put eye trackers or cameras in the reading room.

**Maturity.** Methods and equipment exist; no library work.

**Risk.** Scope creep into watching people in the library. Keep it in the lab with consent forms.

### 2.13 Privacy: CSTAR and PreCog

**What it does.** CSTAR's page lists security and privacy as an area, with Ankit Gangwal naming privacy as an interest and Ashok Kumar Das working on authentication protocols [V]. PreCog's privacy page (headed IIIT Hyderabad) lists studies of privacy attitudes in India (PET 2005) and of home-location inference from Foursquare check-ins (2012) [V]. That last one is a direct warning: even "harmless" timestamps of where someone is can reveal more than intended.

**Library problem.** Every data idea here (sensors, recommendations, voice) can drift into surveillance.

**Pilot.** Before anything is installed, ask CSTAR or PreCog for a one-page privacy review of the RP-35 design: what is collected, where it's aggregated, how long it's kept, and whether combining it with entry logs could identify anyone. Publish the review next to the display.

**Maturity.** Expertise, not a tool.

**Risk.** A review is advice; the library and the institute stay accountable.

### 2.14 IRINS

**What it does.** INFLIBNET's IRINS pulls citations from Scopus and CrossRef, syncs ORCID, shows Google Scholar metrics and co-author networks, and has expert search [V]. The library is IIITH's nodal office (note 14). The institute portal returned 403 to my fetch, so I couldn't check its current state.

**Pilot.** As RP-46, plus: on each thesis record, link the supervisor's IRINS profile, so a student sees the supervisor's later papers.

**Risk.** Profile quality depends on faculty.

### 2.15 Funding and translation bodies: iHub-Data, KCIS, RCTS, Product Labs, CIE

- **iHub-Data**: DST hub with MS and PhD fellowships; 2022 call inducted fellows for six months then placed them in IIITH centres [S]. Its site rendered only a title when I fetched it [V, empty].
- **KCIS**: set up 2015 with TCS Foundation funds; runs Kohli Research Fellowships; lists CVIT, RRC, LTRC, Cognitive Science and the Data Science centre among associated labs [V].
- **RCTS (Raj Reddy Centre)**: works from problems posed by NGOs, then brings in corporate partners to build; a 2023 report says funding covers a team of 7 to 8 [S]. Co-ran the 2025 Special Education Symposium [V].
- **Product Labs**: product arm of the Technology Transfer Office since Jan 2018; built the Drishti reader app [V][S].
- **CIE**: three incubators (Deeptech 2008, MedTech 2018, Social Tech 2019), 450+ startups supported [V]. No library or edtech startup found.

**How this helps.** These are the routes for people and money. The RCTS model is the useful one to copy: the library writes problems the way an NGO would, and a lab or partner picks them up.

**Risk.** Fellowship projects end. Every agreement needs a hand-over plan.

### 2.16 Lab for Spatial Informatics

Remote sensing, geospatial data science, GeoAI, Web-GIS, drone and IoT data, workshops through 2024 [V]. No indoor mapping or wayfinding project found, and no IIITH indoor navigation work turned up in a wider search [S]. This is the weakest match. An indoor map (RP-48) is a student-project job, not a research partnership.

### 2.17 Checked and found little

- **Robotics Research Center.** Beyond note 14: Imagine2Servo (2024) guides a robot to items on shelves from a language command, and MVRackLay builds rack layouts for counting objects and estimating free space; neither reports deployment [V, IIITH newsletter June 2024]. RackLay is the earlier work by Anurag Sahu [S]. An MoU with Ati Motors on warehouse robotics is dated Sep 2024 [S]. Still a warehouse setting; scene text in 2.4 is the cheaper test.
- **Centre for Exact Humanities.** Ontological engineering and cultural informatics [S]. Nothing on reading or libraries. Possible link to a regional-literature collection (RP-41), but that's a stretch.
- **IIITH Indic RAG.** No IIITH paper on retrieval-augmented generation over Indic content found. Closest: BhashaVerse's decoder LLM [V] and Patram [V].
- **Full-text IIITH thesis repository.** A 2013-era document says PhD theses were uploaded publicly on the web2py publications site [S]; IIITH thesis PDFs do appear on `cdn.iiit.ac.in` in search results [S]. Whether that's complete or the library's: UNKNOWN. If it exists, the library may already hold most of the full text it needs for 2.1, 2.6 and 2.7, and should link to it from the theses page. Worth asking first.

---

## 3. Research-to-service map by journey stage

Stages follow the lifecycle in `02-library-ecosystem-map.md` §3.

### Before the visit (B1 need, B2 learn what exists, B3 decide channel)

| Stage | Student need | IIITH work | Service element |
|---|---|---|---|
| B2 | Find out if IIITH holds a thesis on my topic | NLTM OCR (2.1), Pudi graphs (2.7), IRINS (2.14) | Searchable abstracts, "similar theses", supervisor link |
| B2 | Understand the rules in my language | BhashaVerse MT, speech (2.5), XAlign-style summaries (2.6) | Checked Telugu and Hindi rule sheet, voice answers to five fixed questions |
| B2 | Read the website as a deaf or blind student | SignPlug, Akhar, Drishti (2.3) | ISL plugin on FAQ and rules; Braille rule sheet; audiobook requests |
| B2 | Find answers that don't contradict each other | Patram (2.2) as a contradiction finder | Fix conflicting rules (C-1 to C-10) before any chatbot goes live |
| B3 | Is it worth going now? | Living Lab platform (2.8), SPCRC sensors (2.9) | Zone-level busy and noise display on the website |
| B2 | Is the OPAC usable? | SERC usability lab (2.11), PAC eye tracking (2.12) | Fixed OPAC and page layouts, tested before launch |

### During the visit (D1 get in to D6 study in place)

| Stage | Student need | IIITH work | Service element |
|---|---|---|---|
| D2a | Find the shelf | LSI (2.16, weak), PAC lab-tested map (2.12) | Floor map at entrance and on phone |
| D2a | The book should be where the catalogue says | Scene text (2.4), RRC rack work (2.17), RFID already owned | After-hours shelf-order check |
| D2c | Book or paper not held | Pudi recommenders (2.7), IRINS (2.14) | "Related IIITH theses" and "ask this IIITH expert" as a stopgap where there's no ILL |
| D5 | Use a print thesis | OCR (2.1), Patram (2.2), summaries (2.6) | Read the abstract and summary before requesting the print copy |
| D6 | Find a quiet seat | Living Lab (2.8), noise nodes (2.9) | Zone display; quiet-zone dB band |
| D6 | Comfortable light and air | CBS (2.10), CO2 nodes (2.8) | Lux walk results; ventilation nudge when CO2 is high |
| D6 | Accessible seat and format | Drishti, Akhar (2.3) | Formats on request; accessible seats (RP-38) |

### After the visit (A1 return to A4 feedback)

| Stage | Student need | IIITH work | Service element |
|---|---|---|---|
| A3 | Deposit my own thesis | OCR and summaries (2.1, 2.6) | Deposit flow that captures abstract text and an approved plain summary |
| A4 | Tell the library what didn't work | SERC usability (2.11), RCTS problem-posing model (2.15) | Problems published as open briefs for student projects |
| A4 | See what changed | Living Lab data (2.8) | Semester totals page (RP-44) with busy hours from aggregate data |
| Ongoing | Research support | IRINS (2.14), Pudi aim/method graph (2.7) | "What's been done here" view for new PhD students |

---

## 4. The library as a living lab for IIITH research

The reason to do this is mutual. Labs need real users and real data to test on; the library has neither the budget nor the staff to build tools itself. The risk is that the library becomes a testbed where students are measured without having asked for it. The setup below is meant to make the first possible without the second.

### 4.1 Governance

- **One library research charter**, approved by the Library Advisory Committee, which already meets at least three times a semester and approves plans (02 §1). The charter lists what kinds of studies are allowed in library spaces, what's banned, and who signs off.
- **Banned outright:** cameras for counting or behaviour, face or gait recognition, Wi-Fi or Bluetooth device logging, linking sensor data to ID-card entry logs, seat-level identity, microphones that store audio, eye tracking or physiological sensing in public library spaces, and any automated access to licensed e-resources.
- **Allowed by default:** aggregate counters, CO2, temperature, lux, level-only sound meters, usability tests in labs with recruited volunteers, and work on IIITH-owned documents with author consent.
- **Each project gets a one-page agreement** with: the lab, a named library owner, what data, where it's stored, retention (for example, aggregates kept for a year, raw readings deleted after seven days), who maintains it after the student graduates, and an exit plan that leaves the library with a working service or a clean removal.
- **Ethics review.** Any study with people goes through the institute's ethics process. Whether IIITH has a standing ethics committee for studies like these: UNKNOWN; the library should ask the Dean R&D office.

### 4.2 Consent and transparency

- Signs at each sensor saying what it measures and what it doesn't, with a QR link to the privacy review (2.13).
- Opt-in only for anything personal: voice samples for LTRC, user testing, accessibility formats.
- At least one zone with no sensors at all, so nobody has to be measured to use the library.
- A public log of active studies on the library website, with end dates.

### 4.3 Privacy by design

- Aggregate at the device, so only zone totals leave it (ask SA4S to do this on the Living Lab platform).
- Coarse time bins (15 minutes) so the data can't single out a person entering at an odd hour. PreCog's location-inference work is the reason.
- No joins with LIBSYS borrowing records or entry logs. Recommenders use catalogue metadata, not borrowing history.
- An annual review by CSTAR or PreCog faculty.

### 4.4 Students and courses as the channel

- **Course projects.** Each semester the library posts three to five problem briefs (thesis OCR, comfort display, SignPlug on library pages, similar-theses links, usability fixes). Fits courses in HCI, IoT, NLP, IR and design, and service design courses like this one. Specific IIITH course codes: UNKNOWN; check with faculty.
- **Honours and independent-study projects** under a lab faculty member, with the library as client.
- **Fellowships.** Put library problems into KCIS, iHub-Data and Product Labs calls, which come with a stipend and a supervisor.
- **Product route.** If a pilot works, Product Labs or a CIE startup takes it on under a maintenance agreement, as Product Labs did for the Drishti reader.
- **What the library gives back.** A real test site, named credit, anonymised aggregate datasets for teaching (with a k-anonymity check), and a short letter for students' portfolios.

### 4.5 Order of work

1. Now, no new tech: usability test (2.11), lux walk (2.10), privacy review (2.13), IRINS links (2.14), ask about the existing full-text thesis repository (2.17).
2. Next, low risk: abstract OCR (2.1), SignPlug and Akhar on the rule pages (2.3), checked translations (2.5), Patram as a contradiction finder (2.2).
3. Then, needs governance: zone display with door counters, CO2 and level-only sound (2.8, 2.9).
4. Later, if the earlier steps work: similar theses graph (2.7), voice answers (2.5), shelf-order check (2.4).

---

## 5. Sources

V = opened and read by me on 29 Nov 2026. S = search snippet or search summary only. F = tried to open and failed.

| # | Source | URL | Status |
|---|---|---|---|
| 1 | NLTM OCR consortium home | https://ilocr.iiit.ac.in/ | V |
| 2 | NLTM OCR, Special Education Symposium report (16 Aug 2025) | https://ilocr.iiit.ac.in/blog/special-education-symposium/ | V |
| 3 | IndicSTR12 arXiv page | https://arxiv.org/abs/2403.08007 | V |
| 4 | IIIT-IndicSTR-Word project page | https://cvit.iiit.ac.in/usodi/istr.php | F (DNS); content S |
| 5 | IndicSTR12 CVIT paper PDF | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2023/IndicSTR12-A-Dataset-for-Indic-Scene-Text-Recognition.pdf | S |
| 6 | Minesh Mathew PhD thesis (Jan 2024) | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/Thesis/Phd/Minesh-Mathew/minesh_post_defense_thesis_jan26.pdf | S |
| 7 | ICDAR 2024 handwritten VQA competition | https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2024/Competition_on_Recognition_and_VQA_on_Handwritten_Documents.pdf | S |
| 8 | IIITH blog, BharatGen and Patram (Sep 2025) | https://blogs.iiit.ac.in/?p=28764 | V |
| 9 | Patram-7B-Instruct model card | https://huggingface.co/bharatgenai/patram-7b-instruct | V |
| 10 | Analytics India Mag, Patram launch | https://analyticsindiamag.com/ai-news-updates/iiit-hyderabad-launches-patram-indias-first-vision-language-foundational-model-for-docs | S |
| 11 | IIITH blog, Drishti Library (Jan 2026) | https://blogs.iiit.ac.in/?p=29687 | V |
| 12 | CVIT blog, accessibility through AI | https://cvit.iiit.ac.in/news-updates/blog/reimagining-accessibility-through-ai-and-language-technologies | F (DNS) |
| 13 | Deccan Chronicle, SignPlug (18 Nov 2026) | https://www.deccanchronicle.com/technology/in-other-news/iiit-h-develops-accessibility-tool-for-hearing-impaired-2005482 | V |
| 14 | LTRC home | https://ltrc.iiit.ac.in/ | V |
| 15 | Bhashini speech consortium (IIT Madras) | https://www.iitm.ac.in/donlab/indictts/resource/NptelTechCourpus/overview | S |
| 16 | IEEE Access Jan 2025, Telugu ASR | https://doaj.org/article/2daaf9e5d5354b95896da164d4dcbfe7 | S |
| 17 | IREL home | https://irel.iiit.ac.in/ | V |
| 18 | Vasudeva Varma research areas | https://irel.iiit.ac.in/vasu/research.html | V |
| 19 | XAlign arXiv | https://arxiv.org/pdf/2202.00291v2.pdf | S |
| 20 | XF2T, INLG 2023 | https://aclanthology.org/2023.inlg-main.2.pdf | S |
| 21 | Summaformers record | https://web2py.iiit.ac.in/research_centres/publications/view_publication/inproceedings/1652 | S |
| 22 | Vikram Pudi faculty page | https://www.iiit.ac.in/faculty/~vikram | S |
| 23 | Pudi research synopsis | https://faculty.iiit.ac.in/~vikram/ResearchSynopsis.pdf | S |
| 24 | Ganguly thesis record (citation networks) | https://web2py.iiit.ac.in/research_centres/publications/view_publication/mastersthesis/672 | S |
| 25 | Agarwal thesis record (knowledge graph) | https://web2py.iiit.ac.in/research_centres/publications/view_publication/mastersthesis/947 | F (DNS); content S |
| 26 | Living Lab research page | https://smartcitylivinglab.iiit.ac.in/research/ | V |
| 27 | Living Lab Smart Spaces | https://smartcitylivinglab.iiit.ac.in/research/focus_area/smartspaces | V |
| 28 | IIITH, A Smart Space For Exploring Urban City Solutions | https://www.iiit.ac.in/?p=16848 | S (note 14 cites it) |
| 29 | IIITH blog, crowd monitoring and camera count | https://blogs.iiit.ac.in/?p=19979 | S |
| 30 | WF-IoT 2023 distributed architecture paper (TechRxiv record) | https://openpolar.no/Record/crieeecr:10.36227%2Ftechrxiv.24118458/Details | S |
| 31 | oneM2M interoperability study, 2024 | https://authorea.com/doi/full/10.36227/techrxiv.171216709.99620106/v1 | S |
| 32 | Green Software Foundation interview, Vaidhyanathan | https://greensoftware.foundation/articles/building-sustainable-systems-by-design-meet-dr-karthik-vaidhyanathan-of-iiit-hyde/ | S |
| 33 | IoT noise monitoring, arXiv Aug 2025 | https://arxiv.org/abs/2509.00979 | V |
| 34 | AirIoT campus PM preprint | https://arxiv.org/abs/2005.05936 | S |
| 35 | Frontiers in IoT 2024, dense PM network | https://www.frontiersin.org/journals/the-internet-of-things/articles/10.3389/friot.2024.1332322/full | S |
| 36 | CBS home | https://cbs.iiit.ac.in | F (DNS); content S |
| 37 | Plaksha, Vishal Garg profile | https://plaksha.edu.in/team-details/dr-vishal-garg | S |
| 38 | IIITH patent news, iSPACE | https://www.iiit.ac.in/patent/ | S |
| 39 | SERC home | https://serc.iiit.ac.in/ | V |
| 40 | SERC Design Innovation Center / VHI lab | https://serc.iiit.ac.in/dic.html | F (404); content S |
| 41 | Raman Saxena profile | https://iiit.ac.in/?p=24967 | S |
| 42 | Kavita Vemuri lab page | https://faculty.iiit.ac.in/~kvemuri | F (certificate); content S |
| 43 | Vemuri rider eye-tracking thesis note | https://blogs.iiit.ac.in/monthly_news/prerak-srivastava/ | S |
| 44 | BCCL home | https://bccl.iiit.ac.in | S |
| 45 | CSTAR home | https://cstar.iiit.ac.in | V |
| 46 | PreCog privacy research | https://precog.iiit.ac.in/research/research-pages/privacy.html | V |
| 47 | IRINS about | https://irins.inflibnet.ac.in/about | V |
| 48 | IIITH IRINS portal | https://iiit.irins.org | F (403) |
| 49 | IHub-Data home | https://ihub-data.iiit.ac.in | V (page rendered only a title) |
| 50 | IHub-Data fellowships | https://www.iiit.ac.in/?p=17103 | S |
| 51 | KCIS home | https://kcis.iiit.ac.in | V |
| 52 | RCTS | https://rcts.iiit.ac.in | S |
| 53 | Product Labs | https://pdm.iiit.ac.in/?p=216 | S |
| 54 | CIE about | https://cie.iiit.ac.in/about | V |
| 55 | LSI home | https://lsi.iiit.ac.in/ | V |
| 56 | IIITH newsletter, Imagine2Servo and MVRackLay (Jun 2024) | https://blogs.iiit.ac.in/?p=24814 | V |
| 57 | MoU RRC and Ati Motors | https://blogs.iiit.ac.in/monthly_news/mou-between-rrc-and-ati-motors/ | S |
| 58 | Centre for Exact Humanities | https://web2py.iiit.ac.in/research_centres/default/view_area/17 | S |
| 59 | IIITH thesis index | https://iiit.ac.in/publications/thesis.php?start=1620 | F (expired certificate); content S |

### What I couldn't verify

- Whether IIITH already has a public full-text thesis repository that the library could link to.
- Current state and leadership of CBS after its founding head moved.
- Whether SignPlug, Akhar or the voice assistant are publicly released.
- Whether Patram's Indian-language version is out.
- Whether the Living Lab still runs camera-based crowd counting, and whether any sensor is inside the library.
- IREL's current LLM or RAG projects.
- Whether IIITH has an ethics committee that reviews campus studies like the sensor pilots.
- Any CIE startup working on libraries, documents or accessibility.
