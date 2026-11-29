# IIITH research that could power a reimagined IIITH Library

Desk research, compiled 28 Nov 2026. Every claim has a source in the table or the sources list. Anything I couldn't confirm is marked UNKNOWN. The library is the service here; the centres are partners it would work with.

## Baseline: what the library runs today

- The library uses LIBSYS10 (acquisition, cataloguing, circulation, serials, Web OPAC) and says it's "automated and enabled with RFID technology." [S1]
- Holdings listed on the homepage: 49,344 books, 26,236 e-books, 1,749 theses, 5,767 e-journals, plus databases like IEEE, ACM, Scopus and JSTOR. The page shows a new-arrivals list for October 2026. [S1]
- Theses appear as a list (ID, title, author, supervisor) on an "MS and PhD theses" page. It looks like a catalogue, not a full-text repository. [S2]
- The library is the nodal point for IRINS, the INFLIBNET research-profile system; the institute's instance is iiit.irins.org and a Deputy Librarian is the nodal officer. [S3][S4]
- The e-resource policy bans robots, spiders and intelligent agents from systematic downloading. That matters for any AI idea that touches licensed content. [S5]

## 1. Centre/lab map

| Centre / lab | What it verifiably does (source) | Library touchpoint it could power | Readiness | Risks |
|---|---|---|---|---|
| **LTRC** (Language Technologies Research Centre) | Released BhashaVerse MT resources for its 25th anniversary; a related paper covers translation across 36 Indian languages [S6][S7]. Built a cascaded speech-to-speech video translation system (ASR + MT + TTS) for Indian languages [S8]. IIITH is a consortium lead on Bhashini's speech technologies project [S9]. A 2021 report said IIITH's speech-to-speech translation launched via web APIs in nine Indian languages, not real-time [S10]. | Translated library guides, signage and orientation material; read-aloud of notices; multilingual query box in OPAC | Research prototype / APIs (via Bhashini) | MT errors in rules or policy text; needs human check. Dependence on Bhashini API uptime. |
| **IREL** (Information Retrieval and Extraction Lab, part of LTRC) | Lab homepage says it's part of LTRC and publishes at ACL, EMNLP, CIKM, AAAI [S11]. A separate IIITH study on legal precedent retrieval won a JURIX 2024 best paper (lab not named) [S12]. | Better search over theses and the IIITH research output; "find similar theses" | Idea (no library-specific system found) | Specific LLM/search projects UNKNOWN. Licence limits on indexing subscribed full text [S5]. |
| **CVIT** (Centre for Visual Information Technology) | Printed-text OCR for 13 Indian languages (10 scripts), beats Tesseract 5 and Google Cloud Vision on 8 of 13; code, models and data released; APIs integrated into Bhashini [S13][S14]. Indic handwriting datasets covering 10 scripts and an ICDAR 2023 competition [S15]. Handwriting recognition and word-spotting demo on the DIA Imprint site [S16]. | Digitising and full-text-searching the 1,749 theses, old print records, institute documents; word-spotting for handwritten registers | Research prototype with public models/APIs | Copyright on theses needs author/institute consent. OCR errors in old scans. Who maintains the pipeline after a student graduates. |
| **IIITH Regional Mega Scanning Centre** (Digital Library of India, historical) | A 2006 CVIT-hosted paper says IIITH's Regional Mega Scanning Centre contributed a major share of Indian content for the Universal Digital Library / Million Book Project, with a full scan-process-QC-host workflow [S17]. DLI is now listed as inactive [S18]. | Precedent and institutional memory for an in-house digitisation desk | Past programme (ended) | Current state of equipment or staff UNKNOWN. Whether CVIT specifically ran it is UNKNOWN. |
| **Drishti Library** (Bhashini, IIITH; reader app by IIITH Product Labs) | Online library converting higher-education textbooks to Braille and audiobooks; starts with Punjabi, aims at all Indian languages; uses consortium OCR, proofreading, Indian-language TTS; free PDF-to-Braille tools; limited audiobooks behind login due to copyright; reported Jan 2026 [S19][S20]. Platform URL given as a QA domain [S20]. | Accessible-format service at the IIITH library: request a course text in audio/Braille-ready form; audiobook reader for print-disabled students | Exists as a product (early, QA-stage) | Copyright exceptions for disabled users must be checked. Punjabi TTS quality flagged as weak [S19]. Coverage of English STEM texts UNKNOWN. |
| **RRC** (Robotics Research Center) | Works on robot vision, navigation, manipulation, multi-robot systems, UAVs [S21]. A 2024 master's thesis proposed MVRackLay, multi-view layout estimation for warehouse racks and shelves [S22]. Code transferred to Ati Robotics for camera-based AMR navigation in warehouses [S23]. | Shelf-reading robot that checks call-number order; returns-cart sorting; later, book fetch for closed stacks | Research prototype (warehouse context, not libraries) | Cost and maintenance; robot in quiet spaces; cameras pointed at shelves must not capture readers. The RFID tags already in place [S1] may solve shelf audit more cheaply. |
| **Smart City Living Lab** (campus IoT) | Campus test bed set up with MeitY, Smart Cities Mission and Telangana govt support; began operating Dec 2020; 100+ live nodes; smart classrooms use occupancy and CO2 sensors with data to a dashboard [S24]. Air quality updated every 15 seconds; OM2M (oneM2M) platform; security cameras used to count people and flag mask violations during the pandemic [S25]. | Aggregate "how full is the reading room" display; CO2/temperature/noise comfort indicator per zone; ventilation nudges | Exists for classrooms; library deployment UNKNOWN | Camera-based counting is a surveillance risk; use non-camera aggregate sensors only. No published privacy safeguards beyond authentication [S24][S25]. |
| **SPCRC** (Signal Processing and Communications Research Centre) IoT lab | IoT lab builds and validates algorithms on real devices; urban air-pollution network; water-level and flow monitoring [S26]. | Sensor hardware and calibration for the comfort indicator; low-cost air-quality nodes | Research prototype / campus deployments | Low-cost sensor drift; needs recalibration owner. |
| **Cognitive Science Lab + LTRC (reading research)** | Eye-tracking studies of reading in Hindi and Telugu, including effects of jumbled letters [S27]; LTRC study on transliteration and readability [S28]. | Evidence base for how bilingual guides and signage should be written and laid out | Research findings | Applying findings to signage is a design step, not a product. No eye-tracking of library users. |
| **KCIS** (Kohli Centre on Intelligent Systems) | Set up 2015 with TCS funding; coordinates intelligent-systems research across groups; runs fellowships [S29]. | Umbrella for a funded student project or fellowship on library AI | Funding / coordination body | Library-specific programmes UNKNOWN. |
| **IHub-Data** (TIH for Data Banks, Data Services, Data Analytics) | DST NM-ICPS hub building large datasets and applied solutions; sectors include sustainable buildings [S30]. Ran the India Driving Dataset, released publicly [S31]. | Hosting/curating open IIITH research datasets alongside theses; data-management support for researchers | Exists as an organisation; library tie-in is an idea | Dataset licensing and personal data in research data. |
| **LSI** (Lab for Spatial Informatics) | Geospatial research, Web-GIS, shortest-path and network algorithms, open-source tools (LSIViewer 2.0) [S32]. | Indoor map of the library: where's the QA section, which zone is quiet, step-free route | Idea (no IIITH indoor-navigation project found) | Indoor map upkeep when layouts change. |
| **CIE** (Centre for Innovation and Entrepreneurship) + Product Labs | CIE runs three incubators and claims 450+ startups housed; runs a CV Labs-Bhashini workshop for Indian-language NLP/speech startups [S33]. Product Labs is a pre-incubation programme seeding products from research [S33]; it built the Drishti audiobook reader [S19]. | Route to turn a library pilot into a maintained product; library as a test site for language-tech startups | Exists as a programme | Startup may fold; library needs exit/data-return terms. Any edtech/library startup in the portfolio UNKNOWN. |
| **IRINS** (INFLIBNET; library is nodal) | Institute IRINS instance at iiit.irins.org, with library as nodal office [S3]. IRINS pulls from Scopus, ORCID, Google Scholar and offers faceted expert search [S4]. | "Find an IIITH expert" kiosk/search; link theses and papers to faculty profiles | Exists as a product | Profile data quality depends on faculty updates. |

## 2. IIITH-powered library ideas

**1. Searchable thesis archive (CVIT row).** The library already lists 1,749 theses [S1] but the list page shows metadata, not full text [S2]. CVIT's Indic and English page OCR models are public and sit behind Bhashini APIs [S13][S14], so the library could scan older theses that only exist on paper and make them full-text searchable inside the OPAC. Start with a batch where author consent is easy to get, measure OCR error by hand on a sample, and agree up front that the library owns the pipeline, not a student who'll graduate.

**2. Accessible-format desk with Drishti (Drishti Library row).** A print-disabled student asks the library for a course text; the library routes it through the Drishti pipeline (OCR, proofreading, TTS or Braille-ready file) and the student reads it in the Product Labs audiobook app [S19][S20]. The library would act as the front door and the request tracker. Check the copyright exception for disabled readers first, and test whether English STEM content works, since the published pilot starts with Punjabi.

**3. Guides and signage in the reader's language (LTRC row).** Translate orientation guides, borrowing rules and how-to pages into Telugu, Hindi and other languages with LTRC/Bhashini MT [S6][S9], then have a fluent staff member or student volunteer check each one before it goes up. Add a read-aloud button using Bhashini TTS. The eye-tracking work on Hindi/Telugu reading and on transliteration [S27][S28] can guide whether to use native script, transliteration or both on signs.

**4. Reading-room comfort and fullness display (Smart City Living Lab + SPCRC rows).** The Living Lab already runs occupancy and CO2 sensors in smart classrooms [S24], and SPCRC builds and calibrates campus air nodes [S26]. Put non-camera sensors (CO2, temperature, a sound-level meter, a door counter or seat sensors) in library zones and show only zone-level numbers: "Reading Room 2: busy, CO2 high, quiet." No cameras, no per-person tracking, no Wi-Fi device logs, data kept as aggregates and deleted on a short schedule. The pandemic-era camera counting of people and mask violations [S25] is exactly what this design should rule out.

**5. Shelf-order check robot (RRC row).** RRC has shelf/rack layout estimation work from a warehouse setting [S22] and camera-based navigation code already moved to industry [S23]. A student project could test a small robot or a handheld camera rig that reads spine labels and flags misshelved books after closing hours. Compare it honestly with the RFID the library already has [S1], which might do shelf audits for much less.

**6. "Find an IIITH expert" from the library (IRINS row).** The library already runs IRINS [S3]. Put IRINS's faceted expert search [S4] next to the catalogue so a student searching "Indic OCR" sees the theses, the papers and the faculty who work on it. This is mostly a linking and interface job, not new research, so it's the quickest win.

**7. Thesis similarity search (IREL row).** Once theses are full text (idea 1), IREL-style retrieval could offer "theses like this one" and better keyword search across them. Keep it to IIITH-owned content, because the e-resource policy bans automated harvesting of licensed material [S5]. IREL's current LLM/search projects are UNKNOWN, so this starts as a proposal to the lab.

**8. Indoor library map (LSI row).** LSI does Web-GIS and shortest-path work with open-source tools [S32]. A floor map showing sections, quiet zones, printers and step-free routes could sit on the library site and a kiosk, and later show the aggregate fullness data from idea 4. Someone has to own map updates whenever furniture moves.

**9. Library as a pilot site for campus startups (CIE + Product Labs row).** CIE runs a Bhashini workshop for Indian-language startups and Product Labs turns research into products [S33]. The library could offer itself as a real test site with real users, under a short agreement that covers data return and what happens if the startup stops.

## 3. Sources

- [S1] IIITH Library home: https://library.iiit.ac.in/ (accessed 28 Nov 2026; new-arrivals list Oct 2026)
- [S2] IIITH Library, MS and PhD theses: https://library.iiit.ac.in/MS%20and%20PhD%20theses.html
- [S3] IIITH Library, IRINS page: https://library.iiit.ac.in/IRINS.html (portal https://iiit.irins.org/)
- [S4] INFLIBNET, What is IRINS: https://irins.inflibnet.ac.in/about
- [S5] IIITH Library, e-resources fair-use guidelines: https://library.iiit.ac.in/guidelines-eresources.html
- [S6] LTRC Silver Jubilee: https://ltrc.iiit.ac.in/silver-jubilee/ and https://blogs.iiit.ac.in/?p=26273
- [S7] BhashaVerse paper (arXiv 2412.04351): https://arxiv.org/pdf/2412.04351v2.pdf
- [S8] Mujadia et al., EACL 2023 demo: https://aclweb.org/anthology/2023.eacl-demo.19.pdf
- [S9] Bhashini speech technologies consortium (IIT Madras site): https://www.iitm.ac.in/donlab/indictts/resource/NptelTechCourpus/overview
- [S10] Telangana Today, 22 Aug 2021: https://telanganatoday.com/iiit-h-tech-to-offer-speech-to-speech-translation-in-nine-indian-languages
- [S11] IREL homepage: https://irel.iiit.ac.in/
- [S12] IIITH blog, legal precedent retrieval: https://blogs.iiit.ac.in/?p=27330
- [S13] CVIT, Towards Deployable OCR Models for Indic Languages: https://cvit.iiit.ac.in/usodi/tdocrmil.php
- [S14] arXiv 2205.06740: https://arxiv.org/abs/2205.06740v2
- [S15] CVIT ICDAR 2023 Indic HTR report: https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2023/icdar2033_tr.pdf
- [S16] DIA Imprint HTR and word spotting: https://bhaasha.iiit.ac.in/dia-imprint/imgws
- [S17] Ambati, Sankar et al. 2006, Digital Library of India: https://cdn.iiit.ac.in/cdn/cvit.iiit.ac.in/images/ConferencePapers/2006/vamshi06Thedigital.pdf
- [S18] Wikipedia, Digital Library of India: https://en.wikipedia.org/wiki/Digital_Library_of_India
- [S19] Telangana Today, 22 Jan 2026, Drishti Library: https://telanganatoday.com/iiit-hyderabad-initiative-expands-learning-access-for-visually-impaired-learners
- [S20] IIITH blog, Drishti Library (Jan 2026): https://blogs.iiit.ac.in/?p=29697
- [S21] Robotics Research Center: https://robotics.iiit.ac.in/
- [S22] IIITH master's thesis record (MVRackLay, 2024): https://web2py.iiit.ac.in/research_centres/publications/view_publication/mastersthesis/1451
- [S23] The Machine Maker, IIIT-H robotics to factory floor: https://themachinemaker.com/news/iiit-h-robotics-research-moves-from-laboratory-to-factory-floor-through-industry-partnership/
- [S24] IIITH, Living Lab feature: https://iiit.ac.in/?p=17263
- [S25] IIITH, A Smart Space For Exploring Urban City Solutions: https://www.iiit.ac.in/?p=16848 ; Living Lab site https://smartcityresearch.iiit.ac.in/
- [S26] SPCRC IoT: https://spcrc.iiit.ac.in/IoT.html
- [S27] Ambati et al., eye-tracking on jumbled Hindi/Telugu words: https://web.iitd.ac.in/~samar/data/jumbling-iiit.pdf
- [S28] Effect of transliteration on readability: https://typeset.io/pdf/effect-of-transliteration-on-readability-3gls78gt5i.pdf
- [S29] KCIS about: https://kcis.iiit.ac.in/about-kcis
- [S30] IHub-Data: https://ihub-data.iiit.ac.in and https://www.indiascienceandtechnology.gov.in/technologyinnovationhubs/iiit-h-data-i-hub-foundation
- [S31] IIITH blog, IDD: https://blogs.iiit.ac.in/?p=28522
- [S32] LSI: https://lsi.iiit.ac.in/ and OSGeo: https://www.osgeo.org/geo-for-all-labs/lab-spatial-informatics-iiit-hyderabad
- [S33] CIE about: https://cie.iiit.ac.in/about (plus CIE newsletters, e.g. https://cie.iiit.ac.in/monthly-newsletter-november-2025/)

## 4. What I couldn't verify

- Any current collaboration between the IIITH library and any research centre: UNKNOWN. None of the library pages I read mention one [S1][S3].
- Whether the theses list links to full text or only metadata: looks like metadata only, but not confirmed [S2].
- Whether IIITH theses are deposited in Shodhganga at scale: one Shodhganga collection lists IIITH with a small sub-collection; the arrangement is UNKNOWN.
- Whether the Living Lab has any sensors inside the library building: UNKNOWN. Current node count also conflicts across pages (100+ vs 300).
- A dedicated IIITH HCI or design lab working on libraries or reading spaces: none found.
- IREL's current LLM or RAG projects: UNKNOWN.
- Any IIITH indoor navigation project: none found.
- Any library or edtech startup in the CIE portfolio: UNKNOWN.
- Whether Drishti Library handles English STEM textbooks, and its public URL beyond the QA domain: UNKNOWN.
- Who actually ran the Regional Mega Scanning Centre (CVIT or a separate unit) and whether its equipment still exists: UNKNOWN.
- The library's opening hours and remote-access setup weren't on the pages I read.
