// Uttarakhand — YojanaSetu State Schemes
// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD A NEW SCHEME:
//   1. Copy any block below, paste it above the closing ];
//   2. Give it a unique id like "uttarakhand_new_scheme"
//   3. Update name, benefit, docs, match() and save.
//   No other file needs to change.
// ─────────────────────────────────────────────────────────────────────────────

export const UTTARAKHAND_SCHEMES = [

  {
    id: "uk_vatsalya",
    icon: "👶", color: "#BE185D", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Women Empowerment & Child Dev.", hi: "उत्तराखंड महिला सशक्तिकरण एवं बाल विकास" },
    name:    { en: "Mukhyamantri Vatsalya Yojana (Uttarakhand)",      hi: "मुख्यमंत्री वात्सल्य योजना (उत्तराखंड)" },
    benefit: { en: "₹3,000/month + free education & healthcare for children orphaned by COVID/any cause", hi: "COVID/किसी कारण से अनाथ बच्चों को ₹3,000/माह + मुफ्त शिक्षा व स्वास्थ्य" },
    tag:     { en: "Child / Women", hi: "बच्चे / महिला" },
    annual: 36000,
    apply:   { en: "https://wecd.uk.gov.in", hi: "wecd.uk.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card","Parents' Death Certificate","Child's Birth Certificate","Guardian ID","Bank Account"],
               hi: ["आधार कार्ड","माता-पिता का मृत्यु प्रमाण","बच्चे का जन्म प्रमाण","अभिभावक पहचान पत्र","बैंक खाता"] },
    match: (a) => a.state === "Uttarakhand" && ["below1","1to3"].includes(a.income),
  },

  // ── WOMEN / GIRL CHILD ────────────────────────────────────────────────────

  {
    id: "uk_nanda_gaura",
    icon: "👧", color: "#DB2777", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Women Empowerment & Child Dev. Dept.", hi: "उत्तराखंड महिला सशक्तिकरण एवं बाल विकास विभाग" },
    name:    { en: "Nanda Gaura Devi Kanya Dhan Yojana (Uttarakhand)",
               hi: "नंदा गौरा देवी कन्या धन योजना (उत्तराखंड)" },
    benefit: { en: "₹51,000 one-time grant deposited as FD in the girl child's name on passing Class 12 from a government/aided school in Uttarakhand; for SC/ST/OBC/EWS/BPL families with annual income ≤ ₹72,000 (rural) / ≤ ₹96,000 (urban); girl must be unmarried and aged ≤ 25 at the time of application; amount released on reaching age 18",
               hi: "उत्तराखंड के सरकारी/सहायता प्राप्त विद्यालय से कक्षा 12 उत्तीर्ण करने पर बालिका के नाम ₹51,000 एकमुश्त FD; SC/ST/OBC/EWS/BPL परिवार जिनकी वार्षिक आय ₹72,000 (ग्रामीण) / ₹96,000 (शहरी) तक; आवेदन के समय बालिका अविवाहित व आयु ≤ 25 वर्ष; 18 वर्ष होने पर राशि जारी" },
    tag:     { en: "Women / Girl Child / Education", hi: "महिला / बालिका / शिक्षा" },
    annual: 0,
    apply:   { en: "https://wecd.uk.gov.in", hi: "escholarship.uk.gov.in / विद्यालय प्राचार्य कार्यालय" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (girl and parent)", "Class 12 Marksheet (govt./aided school)", "Income Certificate (≤ ₹72,000 rural / ≤ ₹96,000 urban)", "Caste Certificate (SC/ST/OBC) or BPL/EWS certificate", "Uttarakhand Domicile Certificate", "Bank Account (girl's name, Aadhaar-linked)", "Unmarried Status Certificate", "Passport Photo"],
               hi: ["आधार कार्ड (बालिका व अभिभावक)", "कक्षा 12 अंकसूची (सरकारी/सहायता प्राप्त विद्यालय)", "आय प्रमाण पत्र (ग्रामीण ₹72,000 / शहरी ₹96,000 तक)", "जाति प्रमाण पत्र (SC/ST/OBC) या BPL/EWS प्रमाण पत्र", "उत्तराखंड डोमिसाइल प्रमाण पत्र", "बैंक खाता (बालिका के नाम, आधार-लिंक्ड)", "अविवाहित स्थिति प्रमाण पत्र", "पासपोर्ट फोटो"] },
    keywords: ["class12"],
    match: (a) => a.state === "Uttarakhand" && a.who === "women" && ["below1","1to3"].includes(a.income),
  },

  // ── SOCIAL PENSION ────────────────────────────────────────────────────────

  {
    id: "uk_old_age_pension",
    icon: "👴", color: "#6D28D9", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Social Welfare", hi: "उत्तराखंड समाज कल्याण विभाग" },
    name:    { en: "Uttarakhand Social Pension Scheme — Old Age / Widow / Disabled",
               hi: "उत्तराखंड सामाजिक पेंशन योजना — वृद्धावस्था / विधवा / दिव्यांग" },
    benefit: { en: "Monthly pension paid directly to bank account — Old Age (60+ years): ₹1,200/month; Widow/Destitute Women: ₹1,200/month; Differently-abled (40%+): ₹1,200/month; beneficiaries above 80 years receive ₹1,500/month; combined with central IGNOAPS/IGNDPS/IGNWPS where eligible; ~23 lakh beneficiaries in Uttarakhand",
               hi: "सीधे बैंक खाते में मासिक पेंशन — वृद्धावस्था (60+ वर्ष): ₹1,200/माह; विधवा/निराश्रित महिला: ₹1,200/माह; दिव्यांगजन (40%+): ₹1,200/माह; 80 वर्ष से अधिक को ₹1,500/माह; पात्र होने पर केंद्रीय IGNOAPS/IGNDPS/IGNWPS के साथ संयुक्त; उत्तराखंड में ~23 लाख लाभार्थी" },
    tag:     { en: "Senior / Widow / Disabled / Pension", hi: "वृद्ध / विधवा / दिव्यांग / पेंशन" },
    annual: 14400,
    apply:   { en: "ssp.uk.gov.in / BDO or Tehsil office (offline)", hi: "ssp.uk.gov.in / BDO या तहसील कार्यालय (ऑफलाइन)" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card", "Age Proof (Birth Certificate / Voter ID) — for elderly", "Husband's Death Certificate + Marriage Certificate — for widows", "Disability Certificate (40%+, from Chief Medical Officer) — for disabled", "Uttarakhand Domicile / Residence Proof", "BPL Ration Card (if applicable)", "Bank Account (Aadhaar-linked)", "Two Passport Photos"],
               hi: ["आधार कार्ड", "आयु प्रमाण (जन्म प्रमाण पत्र / मतदाता ID) — वृद्ध के लिए", "पति का मृत्यु प्रमाण पत्र + विवाह प्रमाण पत्र — विधवा के लिए", "दिव्यांगता प्रमाण पत्र (40%+, मुख्य चिकित्सा अधिकारी से) — दिव्यांग के लिए", "उत्तराखंड डोमिसाइल / निवास प्रमाण", "BPL राशन कार्ड (यदि लागू)", "बैंक खाता (आधार-लिंक्ड)", "दो पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttarakhand" && (a.who === "senior" || a.age === "above60" || (a.disability != null && a.disability !== "none")),
  },

  // ── HEALTH ────────────────────────────────────────────────────────────────

  {
    id: "uk_atal_ayushman",
    icon: "🏥", color: "#0F766E", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Health & Family Welfare", hi: "उत्तराखंड स्वास्थ्य एवं परिवार कल्याण विभाग" },
    name:    { en: "Atal Ayushman Uttarakhand Yojana — AAUY",
               hi: "अटल आयुष्मान उत्तराखंड योजना — AAUY" },
    benefit: { en: "₹5 lakh per family per year cashless treatment at government and empanelled private hospitals for all Uttarakhand domicile families; covers all residents including those not covered under PM-AYAN / PMJAY; Golden Card issued; 1,500+ treatment packages covered including cancer, heart surgery, kidney transplant, orthopaedics; no income ceiling — universal coverage for Uttarakhand residents",
               hi: "सभी उत्तराखंड डोमिसाइल परिवारों को सरकारी और सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख कैशलेस उपचार; PM-AYAN/PMJAY में शामिल न होने वाले सभी निवासी भी पात्र; गोल्डन कार्ड जारी; कैंसर, हृदय शल्य चिकित्सा, किडनी प्रत्यारोपण, अस्थि रोग सहित 1,500+ उपचार पैकेज; कोई आय सीमा नहीं — उत्तराखंड निवासियों के लिए सार्वभौमिक कवरेज" },
    tag:     { en: "Health / Cashless Treatment / Universal", hi: "स्वास्थ्य / कैशलेस उपचार / सार्वभौमिक" },
    annual: 500000,
    apply:   { en: "https://ayushmanuttarakhand.org", hi: "ayushmanuttarakhand.org / निकटतम सरकारी अस्पताल / CSC (कॉमन सर्विस सेंटर)" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (all family members)", "Uttarakhand Domicile / Residence Proof (Ration Card / Voter ID)", "Family Register copy (Pariwar Register)", "Bank Account (Aadhaar-linked)", "Passport Photo", "Mobile Number"],
               hi: ["आधार कार्ड (सभी परिवार के सदस्य)", "उत्तराखंड डोमिसाइल / निवास प्रमाण (राशन कार्ड / मतदाता ID)", "परिवार रजिस्टर की नकल", "बैंक खाता (आधार-लिंक्ड)", "पासपोर्ट फोटो", "मोबाइल नंबर"] },
    match: (a) => a.state === "Uttarakhand",
  },

  // ── STUDENT / EDUCATION ───────────────────────────────────────────────────

  {
    id: "uk_medhavi_chhatravriti",
    icon: "🎓", color: "#7C3AED", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Higher Education", hi: "उत्तराखंड उच्च शिक्षा विभाग" },
    name:    { en: "Mukhyamantri Medhavi Chhatravriti Yojana (Uttarakhand)",
               hi: "मुख्यमंत्री मेधावी छात्रवृत्ति योजना (उत्तराखंड)" },
    benefit: { en: "Merit scholarship for students scoring 70%+ in Class 10 (Uttarakhand Board) — ₹600/month for Class 11–12 students; ₹1,000–₹2,000/month for undergraduate students; ₹2,500/month for postgraduate students; paid directly to bank account for academic year duration; open to all categories with family income ≤ ₹6 lakh",
               hi: "उत्तराखंड बोर्ड की कक्षा 10 में 70%+ अंक लाने वाले छात्रों के लिए मेरिट छात्रवृत्ति — कक्षा 11–12: ₹600/माह; स्नातक: ₹1,000–₹2,000/माह; स्नातकोत्तर: ₹2,500/माह; पूरे शैक्षणिक वर्ष सीधे बैंक खाते में; सभी वर्गों के लिए, पारिवारिक आय ₹6 लाख तक" },
    tag:     { en: "Student / Merit Scholarship", hi: "छात्र / मेरिट छात्रवृत्ति" },
    annual: 24000,
    apply:   { en: "https://he.uk.gov.in/scholarship-portal", hi: "escholarship.uk.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Class 10 Marksheet (Uttarakhand Board, 70%+)", "Income Certificate (family ≤ ₹6 lakh)", "Uttarakhand Domicile Certificate", "Current Admission / College ID", "Bank Account (student's, Aadhaar-linked)", "Caste Certificate (if SC/ST/OBC)", "Passport Photo", "Mobile Number & Email"],
               hi: ["आधार कार्ड", "कक्षा 10 अंकसूची (उत्तराखंड बोर्ड, 70%+)", "आय प्रमाण पत्र (परिवार ₹6 लाख तक)", "उत्तराखंड डोमिसाइल प्रमाण पत्र", "वर्तमान प्रवेश / कॉलेज ID", "बैंक खाता (छात्र का, आधार-लिंक्ड)", "जाति प्रमाण पत्र (SC/ST/OBC के लिए)", "पासपोर्ट फोटो", "मोबाइल नंबर व ईमेल"] },
    keywords: ["class10","class12"],
    match: (a) => a.state === "Uttarakhand" && a.who === "student" && ["below1","1to3","3to6"].includes(a.income),
  },

  {
    id: "uk_post_matric_scholarship",
    icon: "📚", color: "#1D4ED8", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Social Welfare / Tribal Welfare", hi: "उत्तराखंड समाज कल्याण / जनजातीय कल्याण विभाग" },
    name:    { en: "Post-Matric Scholarship — SC/ST/OBC (Uttarakhand)",
               hi: "पोस्ट-मैट्रिक छात्रवृत्ति — SC/ST/OBC (उत्तराखंड)" },
    benefit: { en: "Full tuition fee reimbursement + maintenance allowance for SC/ST/OBC students pursuing Class 11 and above (including professional courses — Engineering, Medical, Law, MBA) in Uttarakhand; maintenance allowance ₹300–₹1,200/month based on course level and hosteller/day scholar status; funded jointly by central and state governments",
               hi: "उत्तराखंड में SC/ST/OBC छात्रों को कक्षा 11 और उससे ऊपर (इंजीनियरिंग, चिकित्सा, कानून, MBA सहित) की पूर्ण ट्यूशन फीस प्रतिपूर्ति + रखरखाव भत्ता; पाठ्यक्रम स्तर व हॉस्टलर/दिन-विद्वान के अनुसार ₹300–₹1,200/माह; केंद्र व राज्य सरकार द्वारा संयुक्त वित्त पोषण" },
    tag:     { en: "Student / SC-ST-OBC / Scholarship", hi: "छात्र / SC-ST-OBC / छात्रवृत्ति" },
    annual: 14400,
    apply:   { en: "https://socialjustice.gov.in/schemes/25", hi: "scholarships.gov.in (राष्ट्रीय छात्रवृत्ति पोर्टल)" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Caste Certificate (SC/ST/OBC — issued by Uttarakhand govt.)", "Income Certificate (OBC: ≤ ₹2.5 lakh / SC/ST: ≤ ₹6 lakh)", "Class 10 Marksheet", "Current Course Admission Proof / Fee Receipt", "Bank Account (student's, Aadhaar-linked)", "Uttarakhand Domicile Certificate", "Passport Photo", "Mobile Number & Email"],
               hi: ["आधार कार्ड", "जाति प्रमाण पत्र (SC/ST/OBC — उत्तराखंड सरकार द्वारा जारी)", "आय प्रमाण पत्र (OBC: ₹2.5 लाख तक / SC/ST: ₹6 लाख तक)", "कक्षा 10 अंकसूची", "वर्तमान पाठ्यक्रम प्रवेश प्रमाण / फीस रसीद", "बैंक खाता (छात्र का, आधार-लिंक्ड)", "उत्तराखंड डोमिसाइल प्रमाण पत्र", "पासपोर्ट फोटो", "मोबाइल नंबर व ईमेल"] },
    keywords: ["class10","class12"],
    match: (a) => a.state === "Uttarakhand" && a.who === "student" && ["sc","st","obc"].includes(a.caste),
  },

  // ── FARMER / AGRICULTURE ─────────────────────────────────────────────────

  {
    id: "uk_parvatiya_krishi",
    icon: "🌾", color: "#15803D", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Agriculture / Horticulture", hi: "उत्तराखंड कृषि / उद्यान विभाग" },
    name:    { en: "Parvatiya Krishi Unnati Yojana — Hill Farming Support (Uttarakhand)",
               hi: "पर्वतीय कृषि उन्नति योजना — हिल फार्मिंग सपोर्ट (उत्तराखंड)" },
    benefit: { en: "Up to 75% subsidy on certified seeds, organic fertilisers, and agricultural tools for hill/terrace farmers in Uttarakhand; additional support for horticulture (apple, pear, kiwi, off-season vegetables) — 50% subsidy on plant material and drip irrigation; ₹2,000 crop incentive per farmer per season; direct bank transfer; priority to SC/ST/small/marginal farmers",
               hi: "उत्तराखंड के पहाड़ी/सीढ़ीदार खेती करने वाले किसानों को प्रमाणित बीज, जैविक उर्वरक और कृषि उपकरण पर 75% तक सब्सिडी; बागवानी (सेब, नाशपाती, कीवी, ऑफ-सीजन सब्जियां) पर 50% सब्सिडी; प्रति किसान प्रति सीजन ₹2,000 फसल प्रोत्साहन; सीधे बैंक में; SC/ST/छोटे/सीमांत किसानों को प्राथमिकता" },
    tag:     { en: "Farmer / Hill Farming / Subsidy", hi: "किसान / पहाड़ी खेती / सब्सिडी" },
    annual: 4000,
    apply:   { en: "agriculture.uk.gov.in / nearest Block Agriculture Office", hi: "agriculture.uk.gov.in / निकटतम ब्लॉक कृषि कार्यालय" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card", "Land Records / Khasra-Khatauni (Uttarakhand)", "Farmer Registration Certificate", "Bank Account (Aadhaar-linked)", "Uttarakhand Domicile Certificate", "Caste Certificate (SC/ST for priority subsidy)", "Passport Photo", "Mobile Number"],
               hi: ["आधार कार्ड", "भूमि अभिलेख / खसरा-खतौनी (उत्तराखंड)", "किसान पंजीकरण प्रमाण पत्र", "बैंक खाता (आधार-लिंक्ड)", "उत्तराखंड डोमिसाइल प्रमाण पत्र", "जाति प्रमाण पत्र (SC/ST प्राथमिकता सब्सिडी के लिए)", "पासपोर्ट फोटो", "मोबाइल नंबर"] },
    match: (a) => a.state === "Uttarakhand" && a.who === "farmer",
  },

  // ── YOUTH / EMPLOYMENT ────────────────────────────────────────────────────

  {
    id: "uk_saur_swarojgar",
    icon: "☀️", color: "#D97706", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Renewable Energy Dev. Agency (UREDA) / Labour Dept.", hi: "उत्तराखंड अक्षय ऊर्जा विकास एजेंसी (UREDA) / श्रम विभाग" },
    name:    { en: "Mukhyamantri Saur Swarojgar Yojana (Uttarakhand)",
               hi: "मुख्यमंत्री सौर स्वरोजगार योजना (उत्तराखंड)" },
    benefit: { en: "25 kW solar plant set up on lease land with 70% bank loan + 25% state subsidy (only 5% own contribution); beneficiary earns by selling electricity to UPCL at ₹4.07/unit; estimated income ₹1–1.5 lakh/year; targeted at migrant workers, unemployed youth, and farmers of Uttarakhand; 10,000 units planned; 25-year agreement with UPCL",
               hi: "पट्टे की भूमि पर 25 kW सोलर प्लांट — 70% बैंक ऋण + 25% राज्य सब्सिडी (केवल 5% स्वयं का योगदान); लाभार्थी UPCL को ₹4.07/यूनिट पर बिजली बेचकर कमाता है; अनुमानित आय ₹1–1.5 लाख/वर्ष; उत्तराखंड के प्रवासी मजदूरों, बेरोजगार युवाओं और किसानों के लिए; 10,000 यूनिट नियोजित; UPCL के साथ 25 वर्ष का करार" },
    tag:     { en: "Youth / Solar / Self-Employment", hi: "युवा / सौर / स्वरोजगार" },
    annual: 100000,
    apply:   { en: "https://ureda.uk.gov.in", hi: "ureda.uk.gov.in / जिला उद्योग केंद्र" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Uttarakhand Domicile Certificate", "Age Proof (18–45 years)", "Land Lease Agreement (for solar plant site)", "Bank Account details (for loan processing)", "Income Certificate", "Passport Photo", "Mobile Number"],
               hi: ["आधार कार्ड", "उत्तराखंड डोमिसाइल प्रमाण पत्र", "आयु प्रमाण (18–45 वर्ष)", "भूमि पट्टा करार (सोलर प्लांट स्थल के लिए)", "बैंक खाता विवरण (ऋण प्रसंस्करण के लिए)", "आय प्रमाण पत्र", "पासपोर्ट फोटो", "मोबाइल नंबर"] },
    match: (a) => a.state === "Uttarakhand" && (a.who === "farmer" || a.who === "business" || a.who === "general") && ["18to35","35to60"].includes(a.age),
  },

  {
    id: "uk_swarozgar_yojana",
    icon: "💼", color: "#0369A1", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Industry / MSME", hi: "उत्तराखंड उद्योग / MSME विभाग" },
    name:    { en: "Mukhyamantri Swarozgar Yojana (Uttarakhand)",
               hi: "मुख्यमंत्री स्वरोजगार योजना (उत्तराखंड)" },
    benefit: { en: "Loans up to ₹25 lakh for manufacturing and ₹10 lakh for service sector",
               hi: "उद्योग के लिए ₹25 लाख तक और सेवा क्षेत्र के लिए ₹10 लाख तक ऋण" },
    tag:     { en: "Youth / Self-Employment / MSME Loan", hi: "युवा / स्वरोजगार / MSME ऋण" },
    annual: 0,
    apply:   { en: "https://msme1connect.up.gov.in/Home/SchemesList/5", hi: "msy.uk.gov.in / जिला उद्योग केंद्र (DIC)" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Uttarakhand Domicile Certificate (3 years)", "Age Proof (18–45 years)", "Educational Qualification Certificate", "Project Report / Business Plan", "Bank Account (Aadhaar-linked)", "Income Certificate (family)", "Caste Certificate (if SC/ST)", "Disability / Ex-serviceman Certificate (if applicable)", "Two Passport Photos"],
               hi: ["आधार कार्ड", "उत्तराखंड डोमिसाइल प्रमाण पत्र (3 वर्ष)", "आयु प्रमाण (18–45 वर्ष)", "शैक्षिक योग्यता प्रमाण पत्र", "प्रोजेक्ट रिपोर्ट / व्यापार योजना", "बैंक खाता (आधार-लिंक्ड)", "आय प्रमाण पत्र (परिवार)", "जाति प्रमाण पत्र (SC/ST के लिए)", "दिव्यांगता / भूतपूर्व सैनिक प्रमाण पत्र (यदि लागू)", "दो पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttarakhand" && (a.who === "business" || a.who === "general") && ["18to35","35to60"].includes(a.age),
  },

  // ── HOUSING ───────────────────────────────────────────────────────────────

  {
    id: "uk_awas_yojana",
    icon: "🏠", color: "#B45309", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Dept. of Rural Development / Housing", hi: "उत्तराखंड ग्रामीण विकास / आवास विभाग" },
    name:    { en: "Mukhyamantri Awas Yojana — Rural Housing (Uttarakhand)",
               hi: "मुख्यमंत्री आवास योजना — ग्रामीण आवास (उत्तराखंड)" },
    benefit: { en: "₹1.30 lakh financial assistance in installments for construction of a pucca house for rural BPL/houseless families (plain areas: ₹1.20 lakh; hilly/tribal areas: ₹1.30 lakh); supplemented with PMAY-G assistance where applicable; beneficiary list prepared through Awaas+ survey; priority to SC/ST/women-headed/disabled households; toilet construction mandatory",
               hi: "ग्रामीण BPL/बेघर परिवारों के लिए पक्के मकान निर्माण हेतु किस्तों में वित्तीय सहायता (मैदानी क्षेत्र: ₹1.20 लाख; पहाड़ी/जनजातीय क्षेत्र: ₹1.30 लाख); जहां लागू हो PMAY-G सहायता से पूरक; आवास+ सर्वेक्षण से लाभार्थी सूची; SC/ST/महिला-मुखिया/दिव्यांग परिवारों को प्राथमिकता; शौचालय निर्माण अनिवार्य" },
    tag:     { en: "Housing / Rural / BPL", hi: "आवास / ग्रामीण / BPL" },
    annual: 0,
    apply:   { en: "pmayg.nic.in / Gram Panchayat / Block Development Office", hi: "pmayg.nic.in / ग्राम पंचायत / ब्लॉक विकास कार्यालय" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card", "BPL / Awaas+ Survey Registration", "Land Ownership Proof / Patta document", "Bank Account (Aadhaar-linked)", "Uttarakhand Domicile / Residence Proof", "Passport Photo", "Caste Certificate (SC/ST for priority)", "Disability Certificate (if applicable)"],
               hi: ["आधार कार्ड", "BPL / आवास+ सर्वेक्षण पंजीकरण", "भूमि स्वामित्व प्रमाण / पट्टा दस्तावेज़", "बैंक खाता (आधार-लिंक्ड)", "उत्तराखंड डोमिसाइल / निवास प्रमाण", "पासपोर्ट फोटो", "जाति प्रमाण पत्र (SC/ST प्राथमिकता के लिए)", "दिव्यांगता प्रमाण पत्र (यदि लागू)"] },
    match: (a) => a.state === "Uttarakhand" && a.area === "rural" && ["below1","1to3"].includes(a.income),
  },

  // ADD MORE UTTARAKHAND SCHEMES ABOVE THIS LINE ↓
  // {
  //   id: "uttarakhand_new_scheme",
  //   icon: "🆕", color: "#123456", scope: "state", state: "Uttarakhand",
  //   ministry: { en: "Dept. Name", hi: "विभाग का नाम" },
  //   name:    { en: "Scheme Name", hi: "योजना का नाम" },
  //   benefit: { en: "Benefit details", hi: "लाभ विवरण" },
  //   tag:     { en: "Tag", hi: "टैग" },
  //   annual: 0,
  //   apply:   { en: "website.gov.in", hi: "website.gov.in" }, applyType: "online",
  //   docs:    { en: ["Aadhaar Card"], hi: ["आधार कार्ड"] },
  //   match: (a) => a.state === "Uttarakhand",
  // },

  // <auto-scheme id="uk_deendayal_upadhyay_sahkarita"> researched + verified on 2026-10-07 · source: https://cooperative.uk.gov.in/?p=1031
  {
    id: "uk_deendayal_upadhyay_sahkarita",
    icon: "🌾", color: "#138808", scope: "state", state: "Uttarakhand",
    ministry: { en: "Cooperative Department, Uttarakhand", hi: "सहकारिता विभाग, उत्तराखंड" },
    name:    { en: "Deendayal Upadhyay Sahkarita Kisan Kalyan Yojana (Uttarakhand)", hi: "दीनदयाल उपाध्याय सहकारिता किसान कल्याण योजना (उत्तराखंड)" },
    benefit: { en: "Interest-free loan up to ₹3 lakh for farm & allied work (SHGs up to ₹5 lakh)", hi: "कृषि व संबद्ध कार्यों हेतु ₹3 लाख तक ब्याज-मुक्त ऋण (स्वयं सहायता समूह को ₹5 लाख तक)" },
    tag:     { en: "Farmer / Interest-free Loan", hi: "किसान / ब्याज-मुक्त ऋण" },
    annual: 0,
    apply:   { en: "https://cooperative.uk.gov.in/?p=1031", hi: "https://cooperative.uk.gov.in/?p=1031" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card","Cooperative society (PACS) membership proof","Land record (Khatauni)","Bank Passbook","Passport-size Photo"],
               hi: ["आधार कार्ड","सहकारी समिति (PACS) सदस्यता प्रमाण","भूमि अभिलेख (खतौनी)","बैंक पासबुक","पासपोर्ट साइज फोटो"] },
    autoAdded: "2026-10-07", source: "https://cooperative.uk.gov.in/?p=1031",
    match: (a) => a.state === "Uttarakhand" && a.who === "farmer" && ["below1","1to2","2to5"].includes(a.landHolding),
  },
  // </auto-scheme id="uk_deendayal_upadhyay_sahkarita">

  // <auto-scheme id="uk_mahalaxmi_kit"> researched + verified on 2026-10-07 · source: https://wecd.uk.gov.in/scheme/chief-minister-mahalakshmi-kit-scheme/
  {
    id: "uk_mahalaxmi_kit",
    icon: "🤱", color: "#9D174D", scope: "state", state: "Uttarakhand",
    ministry: { en: "Dept. of Women Empowerment & Child Development, Uttarakhand", hi: "महिला सशक्तिकरण एवं बाल विकास विभाग, उत्तराखंड" },
    name:    { en: "Mukhyamantri Mahalaxmi Kit Yojana (Uttarakhand)", hi: "मुख्यमंत्री महालक्ष्मी किट योजना (उत्तराखंड)" },
    benefit: { en: "Free Mahalaxmi kit with iron, calcium & protein supplements for new mothers", hi: "गर्भवती व धात्री माताओं को आयरन, कैल्शियम व प्रोटीन पूरक सहित निःशुल्क महालक्ष्मी किट" },
    tag:     { en: "Maternity / Nutrition Kit", hi: "मातृत्व / पोषण किट" },
    annual: 0,
    apply:   { en: "https://wecd.uk.gov.in/scheme/chief-minister-mahalakshmi-kit-scheme/", hi: "https://wecd.uk.gov.in/scheme/chief-minister-mahalakshmi-kit-scheme/" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card","Anganwadi registration","Mother & Child Protection (MCP) Card"],
               hi: ["आधार कार्ड","आंगनवाड़ी पंजीकरण","मातृ एवं शिशु सुरक्षा (MCP) कार्ड"] },
    autoAdded: "2026-10-07", source: "https://wecd.uk.gov.in/scheme/chief-minister-mahalakshmi-kit-scheme/",
    match: (a) => a.state === "Uttarakhand" && (a.who === "women" || a.gender === "female"),
  },
  // </auto-scheme id="uk_mahalaxmi_kit">

  // <auto-scheme id="uk_veer_chandra_singh"> researched + verified on 2026-10-07 · source: https://pauri.nic.in/tourism-department/
  {
    id: "uk_veer_chandra_singh",
    icon: "💼", color: "#6B21A8", scope: "state", state: "Uttarakhand",
    ministry: { en: "Tourism Department, Uttarakhand", hi: "पर्यटन विभाग, उत्तराखंड" },
    name:    { en: "Veer Chandra Singh Garhwali Paryatan Swarozgar Yojana", hi: "वीर चन्द्र सिंह गढ़वाली पर्यटन स्वरोजगार योजना" },
    benefit: { en: "25–33% subsidy (max ₹10–15 lakh) on tourism vehicles & units for local youth", hi: "स्थानीय युवाओं को पर्यटन वाहन व इकाइयों पर 25–33% अनुदान (अधिकतम ₹10–15 लाख)" },
    tag:     { en: "Business / Tourism Self-Employment", hi: "व्यवसाय / पर्यटन स्वरोजगार" },
    annual: 500000,
    apply:   { en: "https://pauri.nic.in/tourism-department/", hi: "https://pauri.nic.in/tourism-department/" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card","Uttarakhand Permanent Residence Certificate","Project Report","Bank Loan Application / Sanction","Driving Licence (for vehicle projects)","Passport-size Photo"],
               hi: ["आधार कार्ड","उत्तराखंड स्थायी निवास प्रमाण पत्र","परियोजना रिपोर्ट","बैंक ऋण आवेदन / स्वीकृति","ड्राइविंग लाइसेंस (वाहन परियोजना हेतु)","पासपोर्ट साइज फोटो"] },
    autoAdded: "2026-10-07", source: "https://pauri.nic.in/tourism-department/",
    match: (a) => a.state === "Uttarakhand",
  },
  // </auto-scheme id="uk_veer_chandra_singh">

  // <auto-scheme id="uk_kisan_pension"> researched + verified on 2026-10-07 · source: https://socialwelfare.uk.gov.in/service/tourist-visa/
  {
    id: "uk_kisan_pension",
    icon: "🏛️", color: "#7C3AED", scope: "state", state: "Uttarakhand",
    ministry: { en: "Social Welfare Department, Uttarakhand", hi: "समाज कल्याण विभाग, उत्तराखंड" },
    name:    { en: "Kisan Pension Yojana (Uttarakhand)", hi: "किसान पेंशन योजना (उत्तराखंड)" },
    benefit: { en: "Monthly state pension for farmers aged 60+ cultivating up to 2 hectares", hi: "2 हेक्टेयर तक भूमि पर खेती करने वाले 60+ आयु के किसानों को मासिक राज्य पेंशन" },
    tag:     { en: "Pension / Farmer", hi: "पेंशन / किसान" },
    annual: 0,
    apply:   { en: "https://socialwelfare.uk.gov.in/service/tourist-visa/", hi: "https://socialwelfare.uk.gov.in/service/tourist-visa/" }, applyType: "online",
    docs:    { en: ["Certified copy of Khatauni (land record)","Affidavit on ₹10 stamp paper (self-cultivation ≤2 ha)","Land certificate from Revenue / Asst. Agriculture Officer","Bank Passbook (CBS account)","Attested Photograph","Aadhaar Card"],
               hi: ["खतौनी (भूमि अभिलेख) की प्रमाणित प्रति","₹10 स्टाम्प पेपर पर शपथ पत्र (2 हेक्टेयर तक स्वयं खेती)","राजस्व / सहायक कृषि अधिकारी से भूमि प्रमाण पत्र","बैंक पासबुक (CBS खाता)","प्रमाणित फोटो","आधार कार्ड"] },
    autoAdded: "2026-10-07", source: "https://socialwelfare.uk.gov.in/service/tourist-visa/",
    match: (a) => a.state === "Uttarakhand" && a.who === "farmer" && a.age === "above60" && ["below1","1to2","2to5"].includes(a.landHolding),
  },
  // </auto-scheme id="uk_kisan_pension">

  // <auto-scheme id="uk_teelu_rauteli_pension"> researched + verified on 2026-10-07 · source: https://socialwelfare.uk.gov.in/service/teelurautelipension/
  {
    id: "uk_teelu_rauteli_pension",
    icon: "🦽", color: "#4F46E5", scope: "state", state: "Uttarakhand",
    ministry: { en: "Social Welfare Department, Uttarakhand", hi: "समाज कल्याण विभाग, उत्तराखंड" },
    name:    { en: "Teelu Rauteli Pension Yojana (Uttarakhand)", hi: "तीलू रौतेली पेंशन योजना (उत्तराखंड)" },
    benefit: { en: "Monthly pension for rural people disabled (20–40%) while doing farm work", hi: "खेती का काम करते हुए दिव्यांग (20–40%) हुए ग्रामीण लोगों को मासिक पेंशन" },
    tag:     { en: "Disability / Pension", hi: "दिव्यांगता / पेंशन" },
    annual: 0,
    apply:   { en: "https://socialwelfare.uk.gov.in/service/teelurautelipension/", hi: "https://socialwelfare.uk.gov.in/service/teelurautelipension/" }, applyType: "online",
    docs:    { en: ["Family register copy (from Village Pradhan)","Gram Panchayat open meeting resolution","Medical disability certificate (20–40%)","Bank Passbook (CBS account)","Aadhaar Card"],
               hi: ["परिवार रजिस्टर की प्रति (ग्राम प्रधान से)","ग्राम पंचायत खुली बैठक प्रस्ताव","चिकित्सीय दिव्यांगता प्रमाण पत्र (20–40%)","बैंक पासबुक (CBS खाता)","आधार कार्ड"] },
    autoAdded: "2026-10-07", source: "https://socialwelfare.uk.gov.in/service/teelurautelipension/",
    match: (a) => a.state === "Uttarakhand" && ["18to35","35to60"].includes(a.age) && a.area === "rural" && (a.disability == null || a.disability !== "none"),
  },
  // </auto-scheme id="uk_teelu_rauteli_pension">

  // <auto-scheme id="uk_yuva_bhavishya_nirman"> added by Scheme Discovery agent on 2026-10-16 · source: https://thenewsmill.com/2026/09/uttarakhand-cm-dhami-launches-scheme-for-free-online-coaching-of-youth/
  {
    id: "uk_yuva_bhavishya_nirman",
    icon: "🎯", color: "#D97706", scope: "state", state: "Uttarakhand",
    ministry: { en: "Ministry of Youth Affairs and Sports", hi: "युवा एवं खेल विभाग" },
    name:    { en: "Mukhyamantri Yuva Bhavishya Nirman Yojana", hi: "मुख्यमंत्री युवा भविष्य निर्माण योजना" },
    benefit: { en: "Free online coaching & study materials for competitive exams", hi: "प्रतिस्पर्धी परीक्षाओं के लिए मुफ्त ऑनलाइन कोचिंग एवं अध्ययन सामग्री" },
    tag:     { en: "Online Coaching", hi: "ऑनलाइन कोचिंग" },
    annual: 0,
    apply:   { en: "https://thenewsmill.com/2026/09/uttarakhand-cm-dhami-launches-scheme-for-free-online-coaching-of-youth/", hi: "https://thenewsmill.com/2026/09/uttarakhand-cm-dhami-launches-scheme-for-free-online-coaching-of-youth/" }, applyType: "online",
    docs:    { en: ["Aadhaar Card"],
               hi: ["आधार कार्ड"] },
    autoAdded: "2026-10-16", source: "https://thenewsmill.com/2026/09/uttarakhand-cm-dhami-launches-scheme-for-free-online-coaching-of-youth/",
    match: (a) => a.state === "Uttarakhand" && a.who === "student" && a.educationLevel === "undergrad",
  },
  // </auto-scheme id="uk_yuva_bhavishya_nirman">

  // <auto-scheme id="uk_baini_bhuli"> added by Scheme Discovery agent on 2026-12-25 · source: https://www.livemint.com/money/personal-finance/uttarakhands-baini-bhuli-yojana-5-23-lakh-women-to-get-rs-20-000-aid-in-2-instalments-check-who-will-benefit-11795522896531.html
  {
    id: "uk_baini_bhuli",
    icon: "👩", color: "#BE185D", scope: "state", state: "Uttarakhand",
    ministry: { en: "Uttarakhand Rural Development Ministry", hi: "उत्तराखंड ग्रामीण विकास मंत्रालय" },
    name:    { en: "Baini-Bhuli Yojana", hi: "बैनी‑भुली योजना" },
    benefit: { en: "₹20,000 in two instalments to eligible rural women", hi: "पात्र ग्रामीण महिलाओं को ₹20,000 दो किस्तों में" },
    tag:     { en: "Self-Help Group", hi: "स्व-समर्थन समूह" },
    annual: 20000,
    apply:   { en: "https://www.livemint.com/money/personal-finance/uttarakhands-baini-bhuli-yojana-5-23-lakh-women-to-get-rs-20-000-aid-in-2-instalments-check-who-will-benefit-11795522896531.html", hi: "https://www.livemint.com/money/personal-finance/uttarakhands-baini-bhuli-yojana-5-23-lakh-women-to-get-rs-20-000-aid-in-2-instalments-check-who-will-benefit-11795522896531.html" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card"],
               hi: ["आधार कार्ड"] },
    autoAdded: "2026-12-25", source: "https://www.livemint.com/money/personal-finance/uttarakhands-baini-bhuli-yojana-5-23-lakh-women-to-get-rs-20-000-aid-in-2-instalments-check-who-will-benefit-11795522896531.html",
    match: (a) => a.state === "Uttarakhand" && a.who === "women" && a.area === "rural",
  },
  // </auto-scheme id="uk_baini_bhuli">

  // <auto-scheme id="uk_kishori_balika"> added by Scheme Discovery agent on 2026-12-29 · source: https://web.umang.gov.in/landing/scheme/detail/kbyuk.html
  {
    id: "uk_kishori_balika",
    icon: "👩", color: "#BE185D", scope: "state", state: "Uttarakhand",
    ministry: { en: "Department of Women Empowerment & Child Development, Government of Uttarakhand", hi: "विभाग महिला सशक्तीकरण एवं बाल विकास, सरकार उत्तराखंड" },
    name:    { en: "Kishori Balika Yojana", hi: "किशोरी बालिका योजना" },
    benefit: { en: "Supplementary nutrition (fortified rice and wheat) for 300 days a year", hi: "300 दिन प्रति वर्ष फोर्टिफाइड चावल और गेहूं का पोषण" },
    tag:     { en: "Nutrition", hi: "पोषण" },
    annual: 0,
    apply:   { en: "https://web.umang.gov.in/landing/scheme/detail/kbyuk.html", hi: "https://web.umang.gov.in/landing/scheme/detail/kbyuk.html" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card","Birth Certificate"],
               hi: ["आधार कार्ड","जन्म प्रमाणपत्र"] },
    autoAdded: "2026-12-29", source: "https://web.umang.gov.in/landing/scheme/detail/kbyuk.html",
    match: (a) => a.state === "Uttarakhand" && a.who === "women",
  },
  // </auto-scheme id="uk_kishori_balika">

];
