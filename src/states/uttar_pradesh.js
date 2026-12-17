// Uttar Pradesh — YojanaSetu State Schemes
// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD A NEW SCHEME:
//   1. Copy any block below, paste it above the closing ];
//   2. Give it a unique id like "up_new_scheme"
//   3. Update name, benefit, docs, match() and save.
//   No other file needs to change.
// ─────────────────────────────────────────────────────────────────────────────

export const UTTAR_PRADESH_SCHEMES = [

  // ── GIRL CHILD / WOMEN ────────────────────────────────────────────────────

  {
    id: "up_kanya",
    icon: "👧", color: "#E11D48", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Women Welfare Dept.", hi: "उत्तर प्रदेश महिला कल्याण विभाग" },
    name:    { en: "Mukhyamantri Kanya Sumangala Yojana (UP)",
               hi: "मुख्यमंत्री कन्या सुमंगला योजना (उत्तर प्रदेश)" },
    benefit: { en: "₹25,000 total in 6 milestone-based installments for girl children from birth to graduation — ₹2,000 at birth, ₹1,000 at vaccination (1 year), ₹2,000 at Class 1 admission, ₹3,000 at Class 6 admission, ₹5,000 at Class 9 admission, ₹7,000 at graduation/diploma admission; family income must be below ₹3 lakh/year; amount was increased from ₹15,000 in April 2024",
               hi: "जन्म से स्नातक तक 6 चरणों में ₹25,000 — जन्म पर ₹2,000, टीकाकरण (1 वर्ष) पर ₹1,000, कक्षा 1 में ₹2,000, कक्षा 6 में ₹3,000, कक्षा 9 में ₹5,000, स्नातक/डिप्लोमा प्रवेश पर ₹7,000; पारिवारिक आय ₹3 लाख/वर्ष से कम; राशि अप्रैल 2024 में ₹15,000 से बढ़ाकर ₹25,000 की गई" },
    tag:     { en: "Girl Child / Education", hi: "बालिका / शिक्षा" },
    annual: 25000,
    apply:   { en: "https://missionvatsalyaup.in", hi: "mksy.up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (parent/guardian)", "Girl Child's Birth Certificate", "Family Income Certificate (< ₹3 lakh/year)", "UP Domicile / Residence Proof", "Bank Account (Aadhaar-linked, parent/guardian)", "School Enrollment Certificate (for Class 1/6/9 installment)", "Graduation / Diploma Admission Certificate (for final installment)", "Passport Photo", "Family ID (UP Parivar Pahchan Patra)"],
               hi: ["आधार कार्ड (माता-पिता/अभिभावक)", "बालिका का जन्म प्रमाण पत्र", "पारिवारिक आय प्रमाण पत्र (₹3 लाख/वर्ष से कम)", "UP निवास प्रमाण", "बैंक खाता (आधार-लिंक्ड, माता-पिता/अभिभावक)", "स्कूल नामांकन प्रमाण पत्र (कक्षा 1/6/9 किस्त के लिए)", "स्नातक/डिप्लोमा प्रवेश प्रमाण पत्र (अंतिम किस्त के लिए)", "पासपोर्ट फोटो", "UP परिवार पहचान पत्र"] },
    keywords: ["class10","class12"],
    eligibilityText: { en: ["Girls born on or after 1 April 2019 in families living permanently in Uttar Pradesh", "Family income up to ₹3 lakh a year", "Up to two girls per family (three if the second birth is twins)"],
                       hi: ["1 अप्रैल 2019 या उसके बाद जन्मी बेटियां, जिनका परिवार उत्तर प्रदेश का स्थायी निवासी है", "परिवार की सालाना आय ₹3 लाख तक", "प्रति परिवार अधिकतम दो बेटियां (दूसरे प्रसव में जुड़वां होने पर तीन)"] },
    match: (a) => a.state === "Uttar Pradesh" && ["below1","1to3"].includes(a.income),
  },

  {
    id: "up_samuhik_vivah",
    icon: "💒", color: "#DB2777", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Social Welfare Dept.", hi: "उत्तर प्रदेश समाज कल्याण विभाग" },
    name:    { en: "Mukhyamantri Samuhik Vivah Yojana (UP)",
               hi: "मुख्यमंत्री सामूहिक विवाह योजना (उत्तर प्रदेश)" },
    benefit: { en: "₹51,000 total assistance per couple for daughters of BPL families — ₹35,000 directly to bride's bank account + ₹10,000 worth of household gifted items + ₹6,000 for wedding ceremony expenses; mass marriages organized at district level by the government; bride must be 18+, groom 21+; all castes and religions eligible",
               hi: "BPL परिवारों की बेटियों को प्रति जोड़ा ₹51,000 — ₹35,000 सीधे दुल्हन के बैंक खाते में + ₹10,000 के घरेलू उपहार + ₹6,000 शादी समारोह खर्च; जिला स्तर पर सरकार द्वारा सामूहिक विवाह आयोजित; दुल्हन 18+ और दूल्हा 21+; सभी जाति व धर्म पात्र" },
    tag:     { en: "Women / Marriage Assistance", hi: "महिला / विवाह सहायता" },
    annual: 51000,
    apply:   { en: "https://www.myscheme.gov.in/schemes/msvy", hi: "shadianudan.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (bride and groom)", "Age Proof — Birth Certificate / Voter ID (bride 18+, groom 21+)", "Family Income Certificate (annual income ≤ ₹2 lakh)", "Caste Certificate (SC/ST/OBC/Minority if applicable)", "UP Residence / Domicile Proof", "Bank Account of Bride (Aadhaar-linked)", "Passport Photo (bride and groom)", "Marriage Card / Invitation (if available)"],
               hi: ["आधार कार्ड (वर-वधू दोनों)", "आयु प्रमाण — जन्म प्रमाण पत्र / मतदाता ID (दुल्हन 18+, दूल्हा 21+)", "पारिवारिक आय प्रमाण पत्र (वार्षिक आय ₹2 लाख से कम)", "जाति प्रमाण पत्र (SC/ST/OBC/अल्पसंख्यक हेतु)", "UP निवास प्रमाण", "दुल्हन का बैंक खाता (आधार-लिंक्ड)", "पासपोर्ट फोटो (वर-वधू दोनों)", "विवाह कार्ड/निमंत्रण पत्र (यदि उपलब्ध)"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "women" && ["below1","1to3"].includes(a.income),
  },

  {
    id: "up_bal_seva",
    icon: "👶", color: "#BE185D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Women & Child Development Dept.", hi: "उत्तर प्रदेश महिला एवं बाल विकास विभाग" },
    name:    { en: "Mukhyamantri Bal Seva Yojana (UP)",
               hi: "मुख्यमंत्री बाल सेवा योजना (उत्तर प्रदेश)" },
    benefit: { en: "₹2,500/month financial assistance for children under 18 who have lost one or both parents due to COVID-19 or any other cause; free residential education at Atal Awasiya Vidyalayas; free tablet/laptop for older children; girls get support till marriage or age 21; monthly amount credited to bank account directly",
               hi: "COVID-19 या किसी अन्य कारण से माता-पिता में से एक या दोनों को खोने वाले 18 वर्ष से कम बच्चों को ₹2,500/माह; अटल आवासीय विद्यालयों में निःशुल्क आवासीय शिक्षा; बड़े बच्चों को निःशुल्क टैबलेट/लैपटॉप; लड़कियों को शादी या 21 वर्ष तक सहायता; मासिक राशि सीधे बैंक खाते में" },
    tag:     { en: "Child / Orphan / Social Support", hi: "बच्चे / अनाथ / सामाजिक सहायता" },
    annual: 30000,
    apply:   { en: "https://www.myscheme.gov.in/schemes/upmbsyg", hi: "wecd.up.gov.in / जिला प्रोबेशन अधिकारी कार्यालय" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (child and guardian)", "Child's Birth Certificate", "Death Certificate of parent(s)", "Guardian's ID and Relationship Proof", "Bank Account (child/guardian, Aadhaar-linked)", "UP Residence Proof", "School Enrollment Certificate"],
               hi: ["आधार कार्ड (बच्चे और अभिभावक का)", "बच्चे का जन्म प्रमाण पत्र", "माता-पिता का मृत्यु प्रमाण पत्र", "अभिभावक की पहचान और संबंध प्रमाण", "बैंक खाता (बच्चे/अभिभावक, आधार-लिंक्ड)", "UP निवास प्रमाण", "स्कूल नामांकन प्रमाण पत्र"] },
    match: (a) => a.state === "Uttar Pradesh" && ["below1","1to3"].includes(a.income),
  },

  // ── SOCIAL PENSION ────────────────────────────────────────────────────────

  {
    id: "up_vidhva",
    icon: "👩‍🦳", color: "#7C3AED", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Social Welfare Dept.", hi: "उत्तर प्रदेश समाज कल्याण विभाग" },
    name:    { en: "UP Nirashrit Mahila (Vidhwa) Pension Yojana",
               hi: "उत्तर प्रदेश निराश्रित महिला (विधवा) पेंशन योजना" },
    benefit: { en: "₹1,000/month pension (recently revised from ₹500) for widows and destitute women of any age across UP; paid quarterly directly to Aadhaar-linked bank account; no income limit for women aged 60+ whose name is on the BPL list; all castes and religions eligible",
               hi: "UP में सभी आयु की विधवाओं व निराश्रित महिलाओं को ₹1,000/माह पेंशन (₹500 से हाल ही में संशोधित); सीधे आधार-लिंक्ड बैंक खाते में तिमाही भुगतान; BPL सूची में नाम होने पर 60+ महिलाओं के लिए कोई आय सीमा नहीं; सभी जाति व धर्म पात्र" },
    tag:     { en: "Widow / Pension", hi: "विधवा / पेंशन" },
    annual: 12000,
    apply:   { en: "https://mainpuri.nic.in/hi/scheme/%E0%A4%A8%E0%A4%BF%E0%A4%B0%E0%A4%BE%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A4%BF%E0%A4%A4-%E0%A4%AE%E0%A4%B9%E0%A4%BF%E0%A4%B2%E0%A4%BE-%E0%A4%AA%E0%A5%87%E0%A4%82%E0%A4%B6%E0%A4%A8", hi: "sspy-up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Husband's Death Certificate", "Age Proof (Voter ID / Birth Certificate)", "BPL Ration Card or Income Certificate", "Bank Account (Aadhaar-linked)", "UP Residence / Domicile Proof", "Passport Photo"],
               hi: ["आधार कार्ड", "पति का मृत्यु प्रमाण पत्र", "आयु प्रमाण (मतदाता ID / जन्म प्रमाण पत्र)", "BPL राशन कार्ड या आय प्रमाण पत्र", "बैंक खाता (आधार-लिंक्ड)", "UP निवास प्रमाण", "पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "women" && ["below1","1to3"].includes(a.income),
  },

  {
    id: "up_vridha_pension",
    icon: "👴", color: "#6D28D9", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Social Welfare Dept.", hi: "उत्तर प्रदेश समाज कल्याण विभाग" },
    name:    { en: "UP Vridhavastha Pension Yojana (Old Age Pension)",
               hi: "उत्तर प्रदेश वृद्धावस्था पेंशन योजना" },
    benefit: { en: "₹1,000/month for all senior citizens aged 60 years and above from BPL/economically weaker families; paid quarterly directly to Aadhaar-linked bank account; ~56 lakh beneficiaries across UP; no discrimination on basis of caste or religion",
               hi: "BPL/आर्थिक रूप से कमजोर परिवारों के 60 वर्ष व उससे अधिक के सभी वृद्ध नागरिकों को ₹1,000/माह; सीधे आधार-लिंक्ड बैंक खाते में तिमाही भुगतान; UP में ~56 लाख लाभार्थी; जाति या धर्म के आधार पर कोई भेदभाव नहीं" },
    tag:     { en: "Senior Citizen / Pension", hi: "वृद्धजन / पेंशन" },
    annual: 12000,
    apply:   { en: "https://moradabaddivision.nic.in/scheme/vridha-pension-yojana", hi: "sspy-up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Age Proof — Voter ID / Birth Certificate (60+ years)", "BPL Ration Card or Income Certificate", "Bank Account (Aadhaar-linked)", "UP Residence / Domicile Proof", "Passport Photo", "UP Family ID (Parivar Pahchan Patra) if available"],
               hi: ["आधार कार्ड", "आयु प्रमाण — मतदाता ID / जन्म प्रमाण पत्र (60+ वर्ष)", "BPL राशन कार्ड या आय प्रमाण पत्र", "बैंक खाता (आधार-लिंक्ड)", "UP निवास प्रमाण", "पासपोर्ट फोटो", "UP परिवार पहचान पत्र (यदि उपलब्ध)"] },
    match: (a) => a.state === "Uttar Pradesh" && (a.who === "senior" || a.age === "above60") && ["below1","1to3"].includes(a.income),
  },

  {
    id: "up_divyang_pension",
    icon: "♿", color: "#0891B2", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Divyangjan Empowerment Dept.", hi: "उत्तर प्रदेश दिव्यांगजन सशक्तिकरण विभाग" },
    name:    { en: "UP Divyangjan Pension Yojana",
               hi: "उत्तर प्रदेश दिव्यांगजन पेंशन योजना" },
    benefit: { en: "₹1,000/month pension for persons with 40% or above disability from BPL/economically weaker families, aged 18 and above; paid quarterly to Aadhaar-linked bank account; covers all disability types — physical, visual, hearing, intellectual, mental illness etc.",
               hi: "18 वर्ष व उससे अधिक आयु के 40% या अधिक दिव्यांगता वाले BPL/आर्थिक रूप से कमजोर व्यक्तियों को ₹1,000/माह पेंशन; तिमाही आधार-लिंक्ड बैंक खाते में भुगतान; सभी प्रकार की दिव्यांगता — शारीरिक, दृष्टि, श्रवण, बौद्धिक, मानसिक रोग आदि कवर" },
    tag:     { en: "Divyang / Disability / Pension", hi: "दिव्यांग / पेंशन" },
    annual: 12000,
    apply:   { en: "https://depwd.gov.in", hi: "sspy-up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Disability Certificate (40%+, issued by CMO/Medical Board)", "BPL Ration Card or Income Certificate", "Bank Account (Aadhaar-linked)", "Age Proof (Voter ID / Birth Certificate)", "UP Residence / Domicile Proof", "Passport Photo"],
               hi: ["आधार कार्ड", "दिव्यांगता प्रमाण पत्र (40%+, CMO/चिकित्सा बोर्ड से)", "BPL राशन कार्ड या आय प्रमाण पत्र", "बैंक खाता (आधार-लिंक्ड)", "आयु प्रमाण (मतदाता ID / जन्म प्रमाण पत्र)", "UP निवास प्रमाण", "पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttar Pradesh" && (a.disability == null || a.disability !== "none") && ["below1","1to3"].includes(a.income),
  },

  {
    id: "up_parivarik_labh",
    icon: "🕊️", color: "#475569", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Social Welfare Dept.", hi: "उत्तर प्रदेश समाज कल्याण विभाग" },
    name:    { en: "Rashtriya Parivarik Labh Yojana (UP)",
               hi: "राष्ट्रीय पारिवारिक लाभ योजना (उत्तर प्रदेश)" },
    benefit: { en: "₹30,000 one-time financial assistance to BPL families on the death of the primary bread-earner (aged 18–60 years); amount transferred directly to the widow/family member's bank account; must apply within 1 year of death; covers both natural and accidental deaths",
               hi: "मुख्य कमाने वाले (18–60 वर्ष) की मृत्यु पर BPL परिवारों को ₹30,000 एकमुश्त सहायता; विधवा/परिवार सदस्य के बैंक खाते में सीधे; मृत्यु के 1 वर्ष के भीतर आवेदन करना अनिवार्य; प्राकृतिक और दुर्घटना दोनों प्रकार की मृत्यु कवर" },
    tag:     { en: "BPL / Death of Bread-earner", hi: "BPL / मुखिया की मृत्यु" },
    annual: 30000,
    benefitKind: "other", // paid only after a death / crop loss / calamity — not money to count on
    apply:   { en: "https://www.myscheme.gov.in/schemes/nfbsup", hi: "nfbs.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (deceased and applicant)", "Death Certificate of bread-earner", "BPL Ration Card or Income Certificate (annual income < ₹46,080 rural / ₹56,460 urban)", "Age Proof of deceased (18–60 years)", "Bank Account of widow/applicant (Aadhaar-linked)", "UP Residence Proof", "Relationship Proof (widow/son/daughter)", "Passport Photo (applicant)"],
               hi: ["आधार कार्ड (मृतक और आवेदक का)", "मुखिया का मृत्यु प्रमाण पत्र", "BPL राशन कार्ड या आय प्रमाण (वार्षिक ₹46,080 ग्रामीण/₹56,460 शहरी से कम)", "मृतक का आयु प्रमाण (18–60 वर्ष)", "विधवा/आवेदक का बैंक खाता (आधार-लिंक्ड)", "UP निवास प्रमाण", "संबंध प्रमाण (विधवा/पुत्र/पुत्री)", "पासपोर्ट फोटो (आवेदक)"] },
    match: (a) => a.state === "Uttar Pradesh" && ["below1","1to3"].includes(a.income),
  },

  // ── STUDENT / YOUTH / EDUCATION ───────────────────────────────────────────

  {
    id: "up_free_tablet",
    icon: "📱", color: "#1D4ED8", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP IT & Electronics Dept.", hi: "उत्तर प्रदेश IT और इलेक्ट्रॉनिक्स विभाग" },
    name:    { en: "UP Free Smartphone / Tablet Yojana (DigiShakti)",
               hi: "यूपी मुफ्त स्मार्टफोन/टैबलेट योजना (DigiShakti)" },
    benefit: { en: "Free smartphone or tablet with pre-loaded content and 1-year data SIM for youth currently enrolled in graduation, post-graduation, diploma, ITI, polytechnic, or other skill development courses in UP; device worth approx. ₹12,000 distributed directly through college/institute; scheme covers all categories — SC/ST/OBC/General",
               hi: "UP में स्नातक, स्नातकोत्तर, डिप्लोमा, ITI, पॉलिटेक्निक या अन्य कौशल विकास पाठ्यक्रमों में नामांकित युवाओं को प्री-लोडेड कंटेंट और 1 वर्ष की डेटा SIM के साथ मुफ्त स्मार्टफोन/टैबलेट; लगभग ₹12,000 मूल्य का डिवाइस कॉलेज/संस्था के माध्यम से; SC/ST/OBC/सामान्य सभी श्रेणियां पात्र" },
    tag:     { en: "Student / Youth / Technology", hi: "छात्र / युवा / तकनीक" },
    annual: 12000,
    apply:   { en: "https://negd.gov.in/isl/Directory/statedata/207", hi: "digishakti.up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "College / Institute Enrollment Certificate (current session)", "UP Domicile / Residence Proof", "Bank Account (Aadhaar-linked)", "Student ID Card", "Passport Photo", "Mobile Number (Aadhaar-linked)"],
               hi: ["आधार कार्ड", "कॉलेज/संस्था नामांकन प्रमाण पत्र (वर्तमान सत्र)", "UP अधिवास/निवास प्रमाण", "बैंक खाता (आधार-लिंक्ड)", "छात्र पहचान पत्र", "पासपोर्ट फोटो", "मोबाइल नंबर (आधार-लिंक्ड)"] },
    keywords: ["class12"],
    match: (a) => a.state === "Uttar Pradesh" && a.who === "student",
  },

  {
    id: "up_abhyudaya",
    icon: "🎓", color: "#0369A1", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Planning Dept. (Divisional Level Centres)", hi: "उत्तर प्रदेश योजना विभाग (मंडल स्तरीय केंद्र)" },
    name:    { en: "Mukhyamantri Abhyudaya Yojana — Free Coaching (UP)",
               hi: "मुख्यमंत्री अभ्युदय योजना — निःशुल्क कोचिंग (उत्तर प्रदेश)" },
    benefit: { en: "Completely free coaching for competitive exams — UPSC (IAS/IPS/IFS), UPPSC/PCS, JEE, NEET, NDA, CDS, SSC, Banking (PO/Clerk), UPSSSC, TET and other recruitment exams; direct mentorship by serving IAS/PCS officers; free digital library and study materials; both online classes and offline batches at divisional centres across UP; no fees at any stage",
               hi: "प्रतियोगी परीक्षाओं के लिए पूर्णतः निःशुल्क कोचिंग — UPSC (IAS/IPS/IFS), UPPSC/PCS, JEE, NEET, NDA, CDS, SSC, बैंकिंग (PO/क्लर्क), UPSSSC, TET व अन्य भर्ती परीक्षाएं; सेवारत IAS/PCS अधिकारियों द्वारा सीधी मेंटरशिप; निःशुल्क डिजिटल पुस्तकालय व अध्ययन सामग्री; UP के मंडल केंद्रों पर ऑनलाइन व ऑफलाइन बैचें; किसी भी स्तर पर शुल्क नहीं" },
    tag:     { en: "Student / Free Coaching", hi: "छात्र / निःशुल्क कोचिंग" },
    annual: 0,
    apply:   { en: "https://abhyuday.up.gov.in", hi: "abhyuday.up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "UP Domicile / Residence Proof", "Educational Qualification Certificate (as per exam targeted)", "Age Proof (as per exam eligibility)", "Passport Photo", "Mobile Number (Aadhaar-linked)"],
               hi: ["आधार कार्ड", "UP अधिवास/निवास प्रमाण", "शैक्षिक योग्यता प्रमाण पत्र (लक्षित परीक्षा के अनुसार)", "आयु प्रमाण (परीक्षा पात्रता के अनुसार)", "पासपोर्ट फोटो", "मोबाइल नंबर (आधार-लिंक्ड)"] },
    keywords: ["class12"],
    match: (a) => a.state === "Uttar Pradesh" && a.who === "student",
  },

  {
    id: "up_internship",
    icon: "💼", color: "#0F766E", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Sewayojan / Labour Dept.", hi: "उत्तर प्रदेश सेवायोजन / श्रम विभाग" },
    name:    { en: "UP Internship Scheme (Mukhyamantri Shishushiksha)",
               hi: "यूपी इंटर्नशिप योजना (मुख्यमंत्री शिक्षुता)" },
    benefit: { en: "₹2,500/month stipend for 6 months to 1 year internship with government departments or private sector companies; technical/engineering interns get ₹2,500/month (state contribution ₹1,500 + company ₹1,000); non-technical interns get ₹2,500/month; placement assistance after training completion; open to 10th/12th pass and graduates from UP",
               hi: "सरकारी विभागों या निजी कंपनियों के साथ 6 माह से 1 वर्ष की इंटर्नशिप के लिए ₹2,500/माह वजीफा; तकनीकी/इंजीनियरिंग इंटर्न को ₹2,500/माह (राज्य ₹1,500 + कंपनी ₹1,000); गैर-तकनीकी इंटर्न को ₹2,500/माह; प्रशिक्षण पूरा होने के बाद प्लेसमेंट सहायता; UP के 10वीं/12वीं पास व स्नातकों के लिए खुला" },
    tag:     { en: "Youth / Employment / Internship", hi: "युवा / रोजगार / इंटर्नशिप" },
    annual: 30000,
    apply:   { en: "https://sewayojan.up.nic.in", hi: "sewayojan.up.nic.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Educational Qualification Certificate (10th / 12th / Degree)", "UP Domicile / Residence Proof", "Bank Account (Aadhaar-linked)", "Passport Photo", "Mobile Number (Aadhaar-linked)", "Sewayojan Portal Registration"],
               hi: ["आधार कार्ड", "शैक्षिक योग्यता प्रमाण पत्र (10वीं / 12वीं / डिग्री)", "UP अधिवास/निवास प्रमाण", "बैंक खाता (आधार-लिंक्ड)", "पासपोर्ट फोटो", "मोबाइल नंबर (आधार-लिंक्ड)", "सेवायोजन पोर्टल पंजीकरण"] },
    keywords: ["class10","class12","polytechnic","skill"],
    match: (a) => a.state === "Uttar Pradesh" && (a.who === "student" || (a.who === "business" && ["18to35"].includes(a.age))),
  },

  // ── ENTREPRENEURSHIP / EMPLOYMENT ─────────────────────────────────────────

  {
    id: "up_vishwakarma_shram",
    icon: "🔨", color: "#B45309", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP MSME & Export Promotion Dept.", hi: "उत्तर प्रदेश MSME एवं निर्यात प्रोत्साहन विभाग" },
    name:    { en: "Vishwakarma Shram Samman Yojana (UP)",
               hi: "विश्वकर्मा श्रम सम्मान योजना (उत्तर प्रदेश)" },
    benefit: { en: "₹10,000 to ₹10 lakh financial assistance for traditional artisans and craftsmen to establish or scale small industries + free 6-day skill training at government centres; covers carpenters, tailors, barbers, goldsmiths, potters, basket weavers, cobblers, blacksmiths, hawkers, and other traditional trades; toolkit provided; amount transferred directly to bank account",
               hi: "पारंपरिक कारीगरों व दस्तकारों को छोटे उद्योग स्थापित/विस्तार हेतु ₹10,000 से ₹10 लाख वित्तीय सहायता + सरकारी केंद्रों पर निःशुल्क 6-दिन कौशल प्रशिक्षण; बढ़ई, दर्जी, नाई, सुनार, कुम्हार, बुनकर, मोची, लोहार, फेरीवाले व अन्य पारंपरिक शिल्पकार कवर; टूलकिट प्रदान; सीधे बैंक खाते में राशि" },
    tag:     { en: "Artisan / Self-employment / Skill", hi: "कारीगर / स्वरोजगार / कौशल" },
    annual: 0,
    apply:   { en: "http://msme1connect.up.gov.in", hi: "diupmsme.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Proof of Traditional Trade / Craft (self-declaration or village certificate)", "UP Domicile / Residence Proof", "Bank Account (Aadhaar-linked)", "Caste Certificate (if SC/ST/OBC)", "Passport Photo", "Mobile Number"],
               hi: ["आधार कार्ड", "पारंपरिक व्यापार/शिल्प का प्रमाण (स्व-घोषणा या ग्राम प्रमाण पत्र)", "UP अधिवास/निवास प्रमाण", "बैंक खाता (आधार-लिंक्ड)", "जाति प्रमाण पत्र (SC/ST/OBC हेतु)", "पासपोर्ट फोटो", "मोबाइल नंबर"] },
    match: (a) => a.state === "Uttar Pradesh" && (a.who === "business" || a.who === "labour"),
  },

  {
    id: "up_yuva_udyami",
    icon: "🚀", color: "#7C3AED", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP MSME Dept.", hi: "उत्तर प्रदेश MSME विभाग" },
    name:    { en: "Mukhyamantri Yuva Udyami Vikas Abhiyan (UP)",
               hi: "मुख्यमंत्री युवा उद्यमी विकास अभियान (उत्तर प्रदेश)" },
    benefit: { en: "Interest-free loan up to ₹5 lakh for youth (18–40 years) to start new micro-enterprises or self-employment ventures in manufacturing, service, or trade sector; government bears interest cost for loan repayment; scheme targets 1 lakh youth per year with goal of creating 10 lakh micro units in 10 years; minimum qualification Class 8 (preference to Class 12+)",
               hi: "विनिर्माण, सेवा या व्यापार क्षेत्र में नई सूक्ष्म इकाई/स्वरोजगार शुरू करने के लिए युवाओं (18–40 वर्ष) को ₹5 लाख तक ब्याज-मुक्त ऋण; सरकार ब्याज वहन करती है; प्रति वर्ष 1 लाख युवाओं को लक्षित, 10 वर्षों में 10 लाख सूक्ष्म इकाइयां बनाने का लक्ष्य; न्यूनतम योग्यता कक्षा 8 (कक्षा 12+ को प्राथमिकता)" },
    tag:     { en: "Youth / Entrepreneurship / MSME", hi: "युवा / उद्यमिता / MSME" },
    annual: 0,
    apply:   { en: "https://www.myscheme.gov.in/schemes/myuyb", hi: "msme.up.gov.in / जन सेवा केंद्र (CSC)" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Educational Certificate (Class 8 minimum)", "Age Proof (18–40 years)", "UP Domicile / Residence Proof", "Bank Account (Aadhaar-linked)", "Business Plan / Project Report", "Caste Certificate (if applicable)", "Passport Photo"],
               hi: ["आधार कार्ड", "शैक्षिक प्रमाण पत्र (न्यूनतम कक्षा 8)", "आयु प्रमाण (18–40 वर्ष)", "UP अधिवास/निवास प्रमाण", "बैंक खाता (आधार-लिंक्ड)", "व्यवसाय योजना / परियोजना रिपोर्ट", "जाति प्रमाण पत्र (यदि लागू)", "पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "business" && ["18to35","35to60"].includes(a.age),
  },

  // ── FARMER / AGRICULTURE ─────────────────────────────────────────────────

  {
    id: "up_khet_suraksha",
    icon: "🌿", color: "#15803D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Agriculture Dept.", hi: "उत्तर प्रदेश कृषि विभाग" },
    name:    { en: "Mukhyamantri Khet Suraksha Yojana (UP)",
               hi: "मुख्यमंत्री खेत सुरक्षा योजना (उत्तर प्रदेश)" },
    benefit: { en: "60% subsidy grant of up to ₹1.43 lakh per hectare for installation of solar-powered electric fencing around agricultural land; the 12-volt solar fence gives a mild, harmless shock to stray animals (Nilgai, monkeys, wild boars etc.) and triggers a siren alarm, protecting crops without harming animals; ₹50 crore budget allocated; for small and marginal farmers",
               hi: "कृषि भूमि के चारों ओर सौर ऊर्जा चालित विद्युत बाड़ लगाने के लिए 60% अनुदान ₹1.43 लाख प्रति हेक्टेयर तक; 12-वोल्ट सौर बाड़ आवारा पशुओं (नीलगाय, बंदर, जंगली सूअर आदि) को हल्का, हानिरहित झटका देती है और सायरन बजाती है — पशु को बिना नुकसान पहुंचाए फसल की रक्षा; ₹50 करोड़ बजट; छोटे व सीमांत किसानों के लिए" },
    tag:     { en: "Farmer / Crop Protection", hi: "किसान / फसल सुरक्षा" },
    annual: 143000,
    apply:   { en: "https://www.myscheme.gov.in/hi/schemes/mkusy", hi: "agriculture.up.gov.in / निकटतम कृषि विभाग कार्यालय" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Land Records / Khatauni (UP)", "Bank Account (Aadhaar-linked)", "UP Residence Proof", "Farmer Registration on UP Agriculture Portal", "Passport Photo"],
               hi: ["आधार कार्ड", "भूमि अभिलेख / खतौनी (UP)", "बैंक खाता (आधार-लिंक्ड)", "UP निवास प्रमाण", "UP कृषि पोर्टल पर किसान पंजीकरण", "पासपोर्ट फोटो"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "farmer",
  },

  // ADD MORE UTTAR PRADESH SCHEMES ABOVE THIS LINE ↓
  // {
  //   id: "up_new_scheme",
  //   icon: "🆕", color: "#123456", scope: "state", state: "Uttar Pradesh",
  //   ministry: { en: "Dept. Name", hi: "विभाग का नाम" },
  //   name:    { en: "Scheme Name", hi: "योजना का नाम" },
  //   benefit: { en: "Benefit details", hi: "लाभ विवरण" },
  //   tag:     { en: "Tag", hi: "टैग" },
  //   annual: 0,
  //   apply:   { en: "website.gov.in", hi: "website.gov.in" }, applyType: "online",
  //   docs:    { en: ["Aadhaar Card"], hi: ["आधार कार्ड"] },
  //   match: (a) => a.state === "Uttar Pradesh",
  // },

  // <auto-scheme id="up_yuva_swarojgar"> added by Scheme Discovery agent on 2026-10-08 · source: https://msme1connect.up.gov.in/Home/SchemesList/5
  {
    id: "up_yuva_swarojgar",
    icon: "🎯", color: "#D97706", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "Department of Industries, UPMSME", hi: "उद्योग विभाग, यूपीएमएसएमई" },
    name:    { en: "Mukhyamantri Yuva Swarojgar Yojana", hi: "मुख्यमंत्री युवा स्वरोजगार योजना" },
    benefit: { en: "Bank loan for a new unit — up to ₹25 lakh (industry) or ₹10 lakh (service) — with a 25% margin-money subsidy from the government", hi: "नई इकाई के लिए बैंक ऋण — उद्योग में ₹25 लाख तक या सेवा क्षेत्र में ₹10 लाख तक — सरकार से 25% मार्जिन मनी सब्सिडी के साथ" },
    tag:     { en: "Self‑employment", hi: "स्व‑रोज़गार" },
    annual: 0,
    apply:   { en: "https://msme1connect.up.gov.in/Home/SchemesList/5", hi: "https://msme1connect.up.gov.in/Home/SchemesList/5" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Domicile certificate (UP)", "Class 10 marksheet / certificate", "Project report", "Passport-size photo"],
               hi: ["आधार कार्ड", "मूल निवास प्रमाण पत्र (उ.प्र.)", "कक्षा 10 की अंकतालिका / प्रमाण पत्र", "परियोजना रिपोर्ट", "पासपोर्ट साइज़ फ़ोटो"] },
    autoAdded: "2026-10-08", source: "https://msme1connect.up.gov.in/Home/SchemesList/5",
    match: (a) => a.state === "Uttar Pradesh" && ["general","business"].includes(a.who) && ["18to35","35to60"].includes(a.age) && a.educationLevel !== "class1to8",
  },
  // </auto-scheme id="up_yuva_swarojgar">

  // ══ Added Oct 2026 — researched against official portals / UP Govt statements ══
  // Amounts that recently changed are noted in the benefit text.

  // ── FARMERS ──────────────────────────────────────────────────────────────────

  {
    id: "up_krishak_durghatna",
    icon: "🌾", color: "#B45309", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Revenue Department", hi: "उत्तर प्रदेश राजस्व विभाग" },
    name:    { en: "Mukhyamantri Krishak Durghatna Kalyan Yojana (UP)", hi: "मुख्यमंत्री कृषक दुर्घटना कल्याण योजना (उत्तर प्रदेश)" },
    description: { en: "Money for a farmer's family if the farmer dies or is badly disabled in an accident — no insurance premium to pay.", hi: "दुर्घटना में किसान की मृत्यु या गंभीर दिव्यांगता होने पर परिवार को आर्थिक मदद — कोई बीमा प्रीमियम नहीं।" },
    benefit: { en: "Up to ₹5 lakh if a farmer (or dependent family member) dies or loses both hands, legs or eyes in an accident; smaller amounts for partial disability. Claim within 180 days of the accident.", hi: "दुर्घटना में किसान (या आश्रित परिजन) की मृत्यु या दोनों हाथ/पैर/आंखें खोने पर ₹5 लाख तक; आंशिक दिव्यांगता पर कम राशि। दुर्घटना के 180 दिन के भीतर दावा करें।" },
    tag:     { en: "Farmer / Accident", hi: "किसान / दुर्घटना" },
    annual: 500000,
    benefitKind: "other", // paid only after an accident
    apply:   { en: "Tehsil office (Lekhpal / Tehsildar) — offline claim", hi: "तहसील कार्यालय (लेखपाल / तहसीलदार) — ऑफलाइन दावा" }, applyType: "offline",
    docs:    { en: ["Khatauni (land record) or lease / sharecropping proof", "Aadhaar Card", "Death Certificate + Post-mortem report / FIR (for death)", "CMO Disability Certificate (for disability)", "Legal heir / family proof", "Bank Passbook"],
               hi: ["खतौनी या पट्टा / बटाई का प्रमाण", "आधार कार्ड", "मृत्यु प्रमाण पत्र + पोस्टमार्टम रिपोर्ट / FIR (मृत्यु पर)", "CMO दिव्यांगता प्रमाण पत्र (दिव्यांगता पर)", "उत्तराधिकारी / परिवार प्रमाण", "बैंक पासबुक"] },
    eligibilityText: { en: ["Farmers recorded in the khatauni (khatedar / co-khatedar) in Uttar Pradesh, and their dependent family members", "Lessee (patta) and sharecropping (batai) farmers are also covered", "Death or disability must be caused by an accident; claim within 180 days"],
                       hi: ["उत्तर प्रदेश में खतौनी में दर्ज किसान (खातेदार / सह-खातेदार) और उनके आश्रित परिजन", "पट्टेदार और बटाईदार किसान भी शामिल", "मृत्यु या दिव्यांगता दुर्घटना से हुई हो; 180 दिन के भीतर दावा"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "farmer" && a.age !== "below18",
  },

  {
    id: "up_solar_pump_kusum",
    icon: "☀️", color: "#CA8A04", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Agriculture Department", hi: "उत्तर प्रदेश कृषि विभाग" },
    name:    { en: "Solar Irrigation Pump Subsidy — PM-KUSUM (UP Agriculture Dept.)", hi: "सोलर सिंचाई पंप अनुदान — पीएम-कुसुम (उ.प्र. कृषि विभाग)" },
    description: { en: "UP adds a large state share to the central subsidy so farmers can install a solar irrigation pump and stop paying for diesel.", hi: "केंद्र के अनुदान के साथ उत्तर प्रदेश सरकार भी बड़ा हिस्सा देती है ताकि किसान सोलर सिंचाई पंप लगाकर डीज़ल का खर्च बचा सकें।" },
    benefit: { en: "Fixed subsidy per pump type — e.g. ₹99,947 (2 HP AC submersible), ₹1,32,314 (3 HP AC), ₹1,33,621 (3 HP DC); farmer pays the rest. Booking with ₹5,000 token; e-lottery if bookings exceed the target.", hi: "पंप के प्रकार के अनुसार तय अनुदान — जैसे ₹99,947 (2 HP AC सबमर्सिबल), ₹1,32,314 (3 HP AC), ₹1,33,621 (3 HP DC); बाकी राशि किसान देता है। ₹5,000 टोकन से बुकिंग; लक्ष्य से अधिक बुकिंग पर ई-लॉटरी।" },
    tag:     { en: "Farmer / Solar Pump", hi: "किसान / सोलर पंप" },
    annual: 99947,
    apply:   { en: "https://agriculture.up.gov.in", hi: "agriculture.up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Khatauni (land record)", "Bank Account (Aadhaar-linked)", "Mobile Number", "Registration on the UP Agriculture Dept. portal"],
               hi: ["आधार कार्ड", "खतौनी", "बैंक खाता (आधार-लिंक्ड)", "मोबाइल नंबर", "उ.प्र. कृषि विभाग पोर्टल पर पंजीकरण"] },
    eligibilityText: { en: ["Farmers in Uttar Pradesh with agricultural land", "Booking opens in yearly windows on agriculture.up.gov.in — beware of fake KUSUM websites", "Beneficiaries chosen by e-lottery when bookings exceed the target"],
                       hi: ["कृषि भूमि वाले उत्तर प्रदेश के किसान", "बुकिंग हर साल तय समय पर agriculture.up.gov.in पर खुलती है — नकली कुसुम वेबसाइटों से सावधान", "लक्ष्य से अधिक बुकिंग पर ई-लॉटरी से चयन"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "farmer",
  },

  {
    id: "up_govansh_sahbhagita",
    icon: "🐄", color: "#92400E", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Animal Husbandry Department", hi: "उत्तर प्रदेश पशुपालन विभाग" },
    name:    { en: "Mukhyamantri Nirashrit Govansh Sahbhagita Yojana (UP)", hi: "मुख्यमंत्री निराश्रित / बेसहारा गोवंश सहभागिता योजना (उत्तर प्रदेश)" },
    description: { en: "Families who take care of stray cattle from government cow shelters get money every month for their upkeep.", hi: "सरकारी गो-आश्रय से निराश्रित गोवंश लेकर पालने वाले परिवारों को हर महीने देखभाल के लिए पैसे मिलते हैं।" },
    benefit: { en: "₹1,500 per cow per month (₹50 a day) by DBT, for up to 4 cattle — up to ₹6,000 a month. Raised from ₹900 in 2025.", hi: "प्रति गोवंश ₹1,500 प्रति माह (₹50 प्रतिदिन) DBT से, अधिकतम 4 गोवंश — ₹6,000 प्रति माह तक। 2025 में ₹900 से बढ़ाया गया।" },
    tag:     { en: "Farmer / Livestock", hi: "किसान / पशुपालन" },
    annual: 18000,
    benefitKind: "yearly",
    apply:   { en: "District Chief Veterinary Officer (CVO) / block veterinary office", hi: "जिला मुख्य पशु चिकित्सा अधिकारी (CVO) / ब्लॉक पशु चिकित्सा कार्यालय" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card", "Bank Account (Aadhaar-linked)", "Residence Proof", "Undertaking to care for the cattle"],
               hi: ["आधार कार्ड", "बैंक खाता (आधार-लिंक्ड)", "निवास प्रमाण", "गोवंश की देखभाल का शपथ पत्र"] },
    eligibilityText: { en: ["Farmers / cattle-keepers in Uttar Pradesh willing to take destitute cattle from government shelters", "Up to 4 cattle per family", "Selection by the district animal husbandry office"],
                       hi: ["सरकारी गो-आश्रय से निराश्रित गोवंश लेने को तैयार उत्तर प्रदेश के किसान / पशुपालक", "प्रति परिवार अधिकतम 4 गोवंश", "चयन जिला पशुपालन कार्यालय द्वारा"] },
    match: (a) => a.state === "Uttar Pradesh" && (a.who === "farmer" || a.area === "rural") && a.age !== "below18",
  },

  // ── STUDENTS ─────────────────────────────────────────────────────────────────

  {
    id: "up_scholarship",
    icon: "🎓", color: "#1D4ED8", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Samaj Kalyan / Backward Classes / Minority Welfare Depts.", hi: "उ.प्र. समाज कल्याण / पिछड़ा वर्ग / अल्पसंख्यक कल्याण विभाग" },
    name:    { en: "UP Pre-Matric & Post-Matric Scholarship (Dashmottar Chhatravritti)", hi: "उत्तर प्रदेश पूर्वदशम एवं दशमोत्तर छात्रवृत्ति योजना" },
    description: { en: "Uttar Pradesh's own scholarship for Class 9 to college students of all categories, with fee reimbursement — applied on one state portal.", hi: "कक्षा 9 से कॉलेज तक सभी वर्गों के छात्रों के लिए उत्तर प्रदेश की अपनी छात्रवृत्ति, फीस वापसी सहित — एक ही राज्य पोर्टल पर आवेदन।" },
    benefit: { en: "Class 9–10: fixed yearly scholarship (e.g. about ₹3,000 for General). Class 11 onwards: monthly maintenance allowance (about ₹230–₹1,200 by course) + non-refundable fees reimbursed. Paid by DBT once a year; rates by category on the portal.", hi: "कक्षा 9–10: तय सालाना छात्रवृत्ति (जैसे सामान्य वर्ग को लगभग ₹3,000)। कक्षा 11 से: मासिक भरण-पोषण भत्ता (कोर्स के अनुसार लगभग ₹230–₹1,200) + वापस न होने वाली फीस की प्रतिपूर्ति। साल में एक बार DBT; वर्ग अनुसार दरें पोर्टल पर।" },
    tag:     { en: "Student / Scholarship", hi: "छात्र / छात्रवृत्ति" },
    annual: 3000,
    apply:   { en: "https://scholarship.up.gov.in", hi: "scholarship.up.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Income Certificate", "Caste Certificate (for reserved categories)", "UP Domicile Certificate", "Previous year Marksheet", "Fee Receipt", "Bank Account (Aadhaar-seeded)", "Passport Photo"],
               hi: ["आधार कार्ड", "आय प्रमाण पत्र", "जाति प्रमाण पत्र (आरक्षित वर्ग के लिए)", "उ.प्र. निवास प्रमाण पत्र", "पिछले वर्ष की अंकतालिका", "फीस रसीद", "बैंक खाता (आधार-सीडेड)", "पासपोर्ट फोटो"] },
    eligibilityText: { en: ["Students of Uttar Pradesh in Class 9 and above at a recognised institution, who passed the previous exam", "Family income up to ₹2.5 lakh a year for SC/ST and about ₹2 lakh for General, OBC and Minority (check the current notice)", "Apply every year in the July–December window after One-Time Registration (OTR)"],
                       hi: ["मान्यता प्राप्त संस्थान में कक्षा 9 या ऊपर पढ़ने वाले उत्तर प्रदेश के छात्र, जिन्होंने पिछली परीक्षा पास की हो", "परिवार की सालाना आय SC/ST के लिए ₹2.5 लाख तक, सामान्य / OBC / अल्पसंख्यक के लिए लगभग ₹2 लाख (ताज़ा सूचना देखें)", "वन टाइम रजिस्ट्रेशन (OTR) के बाद हर साल जुलाई–दिसंबर के बीच आवेदन"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "student" && ["below1","1to3"].includes(a.income) && (!a.educationLevel || a.educationLevel !== "class1to8"),
  },

  // ── MARRIAGE ASSISTANCE ──────────────────────────────────────────────────────

  {
    id: "up_shadi_anudan_obc",
    icon: "💍", color: "#DB2777", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Backward Classes Welfare Department", hi: "उत्तर प्रदेश पिछड़ा वर्ग कल्याण विभाग" },
    name:    { en: "Shadi Anudan Yojana — OBC (UP)", hi: "शादी अनुदान योजना — पिछड़ा वर्ग (उत्तर प्रदेश)" },
    description: { en: "A one-time marriage grant for the daughter of a poor OBC family in Uttar Pradesh.", hi: "उत्तर प्रदेश के गरीब पिछड़ा वर्ग परिवार की बेटी की शादी के लिए एकमुश्त अनुदान।" },
    benefit: { en: "₹20,000 one-time marriage grant per daughter by DBT, for up to 2 daughters. Income limit raised to ₹1 lakh a year (rural and urban) in 2024.", hi: "प्रति बेटी ₹20,000 एकमुश्त विवाह अनुदान DBT से, अधिकतम 2 बेटियां। 2024 में आय सीमा ₹1 लाख सालाना (ग्रामीण व शहरी) की गई।" },
    tag:     { en: "Women / Marriage", hi: "महिला / विवाह" },
    annual: 20000,
    benefitKind: "oneTime",
    apply:   { en: "https://shadianudan.upsdc.gov.in", hi: "shadianudan.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (applicant and bride)", "Income Certificate", "OBC Caste Certificate", "Age proof of bride and groom", "Marriage card / proof", "Bank Passbook", "Photo"],
               hi: ["आधार कार्ड (आवेदक और दुल्हन)", "आय प्रमाण पत्र", "पिछड़ा वर्ग जाति प्रमाण पत्र", "दुल्हन और दूल्हे की आयु का प्रमाण", "शादी का कार्ड / प्रमाण", "बैंक पासबुक", "फोटो"] },
    eligibilityText: { en: ["OBC families of Uttar Pradesh (minority backward classes apply under the minority scheme)", "Family income up to ₹1 lakh a year", "Bride at least 18, groom at least 21; apply around the marriage date (usually up to 90 days before / after)"],
                       hi: ["उत्तर प्रदेश के पिछड़ा वर्ग परिवार (अल्पसंख्यक पिछड़े वर्ग अल्पसंख्यक योजना में आवेदन करें)", "परिवार की सालाना आय ₹1 लाख तक", "दुल्हन कम से कम 18, दूल्हा कम से कम 21 वर्ष; शादी के आसपास आवेदन (आमतौर पर 90 दिन पहले / बाद तक)"] },
    match: (a) => a.state === "Uttar Pradesh" && a.caste === "obc" && a.income === "below1" && a.age !== "below18" && a.who !== "student", // for the parents of the bride
  },

  {
    id: "up_shadi_anudan",
    icon: "💍", color: "#BE185D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Samaj Kalyan / Minority Welfare Department", hi: "उ.प्र. समाज कल्याण / अल्पसंख्यक कल्याण विभाग" },
    name:    { en: "Shadi Anudan Yojana — SC / ST / General / Minority (UP)", hi: "शादी अनुदान योजना — अनुसूचित जाति / जनजाति / सामान्य / अल्पसंख्यक (उत्तर प्रदेश)" },
    description: { en: "A one-time marriage grant for the daughter of a very poor SC, ST, General or minority family in Uttar Pradesh.", hi: "उत्तर प्रदेश के बहुत गरीब अनुसूचित जाति, जनजाति, सामान्य या अल्पसंख्यक परिवार की बेटी की शादी के लिए एकमुश्त अनुदान।" },
    benefit: { en: "₹20,000 one-time marriage grant per daughter by DBT, for up to 2 daughters. Family income up to ₹46,080 (rural) or ₹56,460 (urban) a year.", hi: "प्रति बेटी ₹20,000 एकमुश्त विवाह अनुदान DBT से, अधिकतम 2 बेटियां। परिवार की सालाना आय ₹46,080 (ग्रामीण) या ₹56,460 (शहरी) तक।" },
    tag:     { en: "Women / Marriage", hi: "महिला / विवाह" },
    annual: 20000,
    audience: null, // for SC / ST / General as well as minority families — not a minority-only scheme
    benefitKind: "oneTime",
    apply:   { en: "https://shadianudan.upsdc.gov.in", hi: "shadianudan.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card (applicant and bride)", "Income Certificate", "Caste Certificate (SC/ST)", "Age proof of bride and groom", "Marriage card / proof", "Bank Passbook", "Photo"],
               hi: ["आधार कार्ड (आवेदक और दुल्हन)", "आय प्रमाण पत्र", "जाति प्रमाण पत्र (SC/ST)", "दुल्हन और दूल्हे की आयु का प्रमाण", "शादी का कार्ड / प्रमाण", "बैंक पासबुक", "फोटो"] },
    eligibilityText: { en: ["SC, ST, General and minority families of Uttar Pradesh", "Family income up to ₹46,080 a year in villages or ₹56,460 in towns", "Bride at least 18, groom at least 21"],
                       hi: ["उत्तर प्रदेश के अनुसूचित जाति, जनजाति, सामान्य और अल्पसंख्यक परिवार", "परिवार की सालाना आय गांव में ₹46,080 या शहर में ₹56,460 तक", "दुल्हन कम से कम 18, दूल्हा कम से कम 21 वर्ष"] },
    match: (a) => a.state === "Uttar Pradesh" && ["sc","st","general","ews"].includes(a.caste) && a.income === "below1" && a.age !== "below18" && a.who !== "student", // for the parents of the bride
  },

  // ── CONSTRUCTION WORKERS (UP BOCW Welfare Board — registered workers only) ──

  {
    id: "up_bocw_kanya_vivah",
    icon: "👷", color: "#C2410C", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Building & Other Construction Workers Welfare Board (Labour Dept.)", hi: "उ.प्र. भवन एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड (श्रम विभाग)" },
    name:    { en: "Kanya Vivah Sahayata Yojana — Construction Workers (UP BOCW)", hi: "कन्या विवाह सहायता योजना — निर्माण श्रमिक (उ.प्र. BOCW)" },
    description: { en: "Marriage help for the daughter of a registered construction worker — amounts raised in November 2025.", hi: "पंजीकृत निर्माण श्रमिक की बेटी की शादी के लिए सहायता — राशि नवंबर 2025 में बढ़ाई गई।" },
    benefit: { en: "₹65,000 for a normal marriage, ₹75,000 for an inter-caste marriage, ₹85,000 per couple at a Board mass marriage (+₹15,000 for arrangements). Raised from ₹55,000 / ₹61,000 / ₹65,000 in Nov 2025. Up to 2 daughters; also a registered woman worker's own marriage.", hi: "सामान्य विवाह पर ₹65,000, अंतरजातीय विवाह पर ₹75,000, बोर्ड के सामूहिक विवाह में प्रति जोड़ा ₹85,000 (+ व्यवस्था के लिए ₹15,000)। नवंबर 2025 में ₹55,000 / ₹61,000 / ₹65,000 से बढ़ाया गया। अधिकतम 2 बेटियां; पंजीकृत महिला श्रमिक का अपना विवाह भी।" },
    tag:     { en: "Construction Worker / Marriage", hi: "निर्माण श्रमिक / विवाह" },
    annual: 65000,
    benefitKind: "oneTime",
    apply:   { en: "https://upbocw.in", hi: "upbocw.in / जन सेवा केंद्र" }, applyType: "online",
    docs:    { en: ["Labour registration card (renewed)", "Aadhaar Card", "Age proof of bride and groom", "Marriage invitation / registration", "Bank Passbook", "Self-declaration"],
               hi: ["श्रमिक पंजीकरण कार्ड (नवीनीकृत)", "आधार कार्ड", "दुल्हन और दूल्हे की आयु का प्रमाण", "शादी का कार्ड / पंजीकरण", "बैंक पासबुक", "स्व-घोषणा पत्र"] },
    eligibilityText: { en: ["Construction workers registered with the UP BOCW Board for at least 365 days, registration renewed", "Bride at least 18, groom at least 21", "Apply as early as possible after the marriage — check the deadline on upbocw.in"],
                       hi: ["उ.प्र. BOCW बोर्ड में कम से कम 365 दिन से पंजीकृत निर्माण श्रमिक, पंजीकरण नवीनीकृत", "दुल्हन कम से कम 18, दूल्हा कम से कम 21 वर्ष", "शादी के बाद जल्द से जल्द आवेदन करें — अंतिम तिथि upbocw.in पर देखें"] },
    match: (a) => a.state === "Uttar Pradesh" && a.age !== "below18",
  },

  {
    id: "up_bocw_matritva",
    icon: "🤱", color: "#BE123C", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Building & Other Construction Workers Welfare Board (Labour Dept.)", hi: "उ.प्र. भवन एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड (श्रम विभाग)" },
    name:    { en: "Matritva, Shishu evam Balika Madad Yojana — Construction Workers (UP BOCW)", hi: "मातृत्व, शिशु एवं बालिका मदद योजना — निर्माण श्रमिक (उ.प्र. BOCW)" },
    description: { en: "Money at childbirth for registered women construction workers and the wives of registered workers, with extra help when a daughter is born.", hi: "पंजीकृत महिला निर्माण श्रमिक और पंजीकृत श्रमिक की पत्नी को प्रसव पर पैसे, बेटी के जन्म पर अतिरिक्त मदद।" },
    benefit: { en: "Registered woman worker: 3 months' wages + ₹1,000 medical bonus for a hospital delivery. Wife of a registered worker: ₹6,000. Extra ₹20,000 on a son's birth, ₹25,000 on a daughter's (₹50,000 if she is born with a disability). First 2 children. Confirm current amounts on upbocw.in.", hi: "पंजीकृत महिला श्रमिक: संस्थागत प्रसव पर 3 माह की मज़दूरी + ₹1,000 चिकित्सा बोनस। पंजीकृत श्रमिक की पत्नी: ₹6,000। बेटे के जन्म पर ₹20,000, बेटी पर ₹25,000 अतिरिक्त (दिव्यांग बेटी पर ₹50,000)। पहले 2 बच्चे। ताज़ा राशि upbocw.in पर देखें।" },
    tag:     { en: "Construction Worker / Maternity", hi: "निर्माण श्रमिक / मातृत्व" },
    annual: 6000,
    benefitKind: "oneTime",
    apply:   { en: "https://upbocw.in", hi: "upbocw.in / जन सेवा केंद्र" }, applyType: "online",
    docs:    { en: ["Labour registration card (renewed)", "Aadhaar Card", "Hospital discharge slip / Birth certificate", "Bank Passbook"],
               hi: ["श्रमिक पंजीकरण कार्ड (नवीनीकृत)", "आधार कार्ड", "अस्पताल डिस्चार्ज पर्ची / जन्म प्रमाण पत्र", "बैंक पासबुक"] },
    eligibilityText: { en: ["Women construction workers registered with the UP BOCW Board, or wives of registered workers", "Registration must be active (renewed)", "For the first two children"],
                       hi: ["उ.प्र. BOCW बोर्ड में पंजीकृत महिला निर्माण श्रमिक, या पंजीकृत श्रमिक की पत्नी", "पंजीकरण सक्रिय (नवीनीकृत) हो", "पहले दो बच्चों के लिए"] },
    match: (a) => a.state === "Uttar Pradesh" && ["18to35","35to60"].includes(a.age),
  },

  {
    id: "up_bocw_ravidas",
    icon: "📘", color: "#7C2D12", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Building & Other Construction Workers Welfare Board (Labour Dept.)", hi: "उ.प्र. भवन एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड (श्रम विभाग)" },
    name:    { en: "Sant Ravidas Shiksha Protsahan Yojana — Construction Workers' Children (UP BOCW)", hi: "संत रविदास शिक्षा प्रोत्साहन योजना — निर्माण श्रमिकों के बच्चे (उ.प्र. BOCW)" },
    description: { en: "A yearly study allowance for the school-going children of registered construction workers.", hi: "पंजीकृत निर्माण श्रमिकों के स्कूल जाने वाले बच्चों को सालाना पढ़ाई भत्ता।" },
    benefit: { en: "₹150 a month for Class 1–5, ₹200 for Class 6–10, ₹250 for Class 11–12 (paid yearly); higher rates for ITI / diploma / degree as per Board rules. Up to 2 children.", hi: "कक्षा 1–5 के लिए ₹150 प्रति माह, कक्षा 6–10 के लिए ₹200, कक्षा 11–12 के लिए ₹250 (साल में एक बार); ITI / डिप्लोमा / डिग्री के लिए बोर्ड नियम अनुसार अधिक। अधिकतम 2 बच्चे।" },
    tag:     { en: "Construction Worker / Education", hi: "निर्माण श्रमिक / शिक्षा" },
    annual: 3000,
    apply:   { en: "https://upbocw.in", hi: "upbocw.in / जन सेवा केंद्र" }, applyType: "online",
    docs:    { en: ["Labour registration card (renewed)", "Child's Aadhaar Card", "School / institution certificate (enrolment + attendance)", "Previous year Marksheet", "Bank Account"],
               hi: ["श्रमिक पंजीकरण कार्ड (नवीनीकृत)", "बच्चे का आधार कार्ड", "स्कूल / संस्थान प्रमाण पत्र (नामांकन + उपस्थिति)", "पिछले वर्ष की अंकतालिका", "बैंक खाता"] },
    eligibilityText: { en: ["Children (up to 25 years) of construction workers registered with the UP BOCW Board for at least 365 days", "Studying in a recognised institution with at least 60% attendance", "Up to 2 children per worker"],
                       hi: ["उ.प्र. BOCW बोर्ड में कम से कम 365 दिन से पंजीकृत निर्माण श्रमिकों के बच्चे (25 वर्ष तक)", "मान्यता प्राप्त संस्थान में पढ़ाई, कम से कम 60% उपस्थिति", "प्रति श्रमिक अधिकतम 2 बच्चे"] },
    match: (a) => a.state === "Uttar Pradesh",
  },

  {
    id: "up_bocw_mrityu",
    icon: "🕊️", color: "#475569", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Building & Other Construction Workers Welfare Board (Labour Dept.)", hi: "उ.प्र. भवन एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड (श्रम विभाग)" },
    name:    { en: "Nirman Kamgar Mrityu va Divyangta Sahayata Yojana — Construction Workers (UP BOCW)", hi: "निर्माण कामगार मृत्यु व दिव्यांगता सहायता योजना — निर्माण श्रमिक (उ.प्र. BOCW)" },
    description: { en: "Support for the family of a registered construction worker who dies, or for a worker who becomes disabled.", hi: "पंजीकृत निर्माण श्रमिक की मृत्यु पर परिवार को, या दिव्यांग होने पर श्रमिक को सहायता।" },
    benefit: { en: "Accidental death: ₹25,000 for last rites + ₹5 lakh; natural death: ₹25,000 + ₹2 lakh. The main amount is paid to dependants in monthly instalments (principal + interest). Disability support as per Board rules — check upbocw.in.", hi: "दुर्घटना में मृत्यु: अंतिम संस्कार के लिए ₹25,000 + ₹5 लाख; सामान्य मृत्यु: ₹25,000 + ₹2 लाख। मुख्य राशि आश्रितों को मासिक किस्तों (मूलधन + ब्याज) में। दिव्यांगता सहायता बोर्ड नियम अनुसार — upbocw.in देखें।" },
    tag:     { en: "Construction Worker / Death & Disability", hi: "निर्माण श्रमिक / मृत्यु व दिव्यांगता" },
    annual: 500000,
    audience: "construct", // registered construction workers (name mentions disability, but it is a BOCW scheme)
    benefitKind: "other", // paid only after a death / disability
    apply:   { en: "https://upbocw.in", hi: "upbocw.in / जन सेवा केंद्र" }, applyType: "online",
    docs:    { en: ["Death Certificate", "Post-mortem report / FIR (accident)", "CMO Disability Certificate (disability)", "Labour registration card", "Dependant's Aadhaar Card", "Dependant's Bank Account"],
               hi: ["मृत्यु प्रमाण पत्र", "पोस्टमार्टम रिपोर्ट / FIR (दुर्घटना)", "CMO दिव्यांगता प्रमाण पत्र (दिव्यांगता)", "श्रमिक पंजीकरण कार्ड", "आश्रित का आधार कार्ड", "आश्रित का बैंक खाता"] },
    eligibilityText: { en: ["Construction workers aged 18–60 registered with the UP BOCW Board (registration renewed), or their dependants", "Covers accidental death, natural death and disability"],
                       hi: ["उ.प्र. BOCW बोर्ड में पंजीकृत 18–60 वर्ष के निर्माण श्रमिक (पंजीकरण नवीनीकृत), या उनके आश्रित", "दुर्घटना में मृत्यु, सामान्य मृत्यु और दिव्यांगता शामिल"] },
    match: (a) => a.state === "Uttar Pradesh" && ["18to35","35to60"].includes(a.age),
  },

  // ── HEALTH ───────────────────────────────────────────────────────────────────

  {
    id: "up_jan_arogya",
    icon: "🏥", color: "#0F766E", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Medical Health & Family Welfare (SACHIS)", hi: "उ.प्र. चिकित्सा स्वास्थ्य एवं परिवार कल्याण (SACHIS)" },
    name:    { en: "Mukhyamantri Jan Arogya Abhiyan (UP)", hi: "मुख्यमंत्री जन आरोग्य अभियान (उत्तर प्रदेश)" },
    description: { en: "Uttar Pradesh's own free hospital treatment cover — the same benefits as Ayushman Bharat, for families the central list left out.", hi: "उत्तर प्रदेश की अपनी मुफ्त अस्पताल इलाज योजना — आयुष्मान भारत जैसे ही लाभ, उन परिवारों के लिए जो केंद्र की सूची में नहीं हैं।" },
    benefit: { en: "Cashless treatment up to ₹5 lakh per family per year at empanelled government and private hospitals — same benefits as Ayushman Bharat PM-JAY, fully paid by the UP government.", hi: "सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक कैशलेस इलाज — आयुष्मान भारत PM-JAY जैसे लाभ, पूरा खर्च उत्तर प्रदेश सरकार देती है।" },
    tag:     { en: "Health", hi: "स्वास्थ्य" },
    annual: 500000,
    apply:   { en: "Check your name and get the Ayushman card at beneficiary.nha.gov.in, a CSC (Jan Seva Kendra) or the Ayushman desk of an empanelled hospital", hi: "beneficiary.nha.gov.in, जन सेवा केंद्र या सूचीबद्ध अस्पताल के आयुष्मान डेस्क पर नाम जांचें और कार्ड बनवाएं" }, applyType: "offline",
    docs:    { en: ["Aadhaar Card (for e-KYC)", "Ration Card / Family ID (Parivar Pehchan Patra)", "Mobile Number"],
               hi: ["आधार कार्ड (ई-KYC के लिए)", "राशन कार्ड / परिवार पहचान पत्र", "मोबाइल नंबर"] },
    eligibilityText: { en: ["Families of Uttar Pradesh in the state-funded categories who are not in the Ayushman Bharat (SECC 2011) list", "No application form — eligible families are pre-identified; check your name and do e-KYC"],
                       hi: ["राज्य द्वारा तय श्रेणियों के उत्तर प्रदेश के परिवार जो आयुष्मान भारत (SECC 2011) सूची में नहीं हैं", "कोई आवेदन फॉर्म नहीं — पात्र परिवार पहले से चिन्हित; अपना नाम जांचें और ई-KYC करें"] },
    match: (a) => a.state === "Uttar Pradesh" && ["below1","1to3"].includes(a.income),
  },

  // ── PERSONS WITH DISABILITIES / LEPROSY-AFFECTED ─────────────────────────────

  {
    id: "up_divyang_vivah",
    icon: "💑", color: "#7C3AED", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Divyangjan Sashaktikaran Vibhag", hi: "उत्तर प्रदेश दिव्यांगजन सशक्तीकरण विभाग" },
    name:    { en: "Divyangjan Shadi-Vivah Protsahan Puraskar Yojana (UP)", hi: "दिव्यांगजन शादी-विवाह प्रोत्साहन पुरस्कार योजना (उत्तर प्रदेश)" },
    description: { en: "A one-time gift from the government when a person with a disability gets married.", hi: "दिव्यांग व्यक्ति के विवाह पर सरकार की ओर से एकमुश्त प्रोत्साहन राशि।" },
    benefit: { en: "One-time incentive on marriage: ₹15,000 if the husband has a disability, ₹20,000 if the wife has a disability, ₹35,000 if both have disabilities.", hi: "विवाह पर एकमुश्त प्रोत्साहन: पति दिव्यांग हो तो ₹15,000, पत्नी दिव्यांग हो तो ₹20,000, दोनों दिव्यांग हों तो ₹35,000।" },
    tag:     { en: "Disability / Marriage", hi: "दिव्यांग / विवाह" },
    annual: 15000,
    benefitKind: "oneTime",
    apply:   { en: "https://divyangjan.upsdc.gov.in", hi: "divyangjan.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Disability Certificate (40%+)", "UP Domicile Certificate", "Marriage Registration Certificate", "Age proof of husband and wife", "Aadhaar Card", "Joint photo", "Bank Account"],
               hi: ["दिव्यांगता प्रमाण पत्र (40%+)", "उ.प्र. निवास प्रमाण पत्र", "विवाह पंजीकरण प्रमाण पत्र", "पति और पत्नी की आयु का प्रमाण", "आधार कार्ड", "संयुक्त फोटो", "बैंक खाता"] },
    eligibilityText: { en: ["At least 40% disability; permanent resident of Uttar Pradesh (or living in UP for 5+ years)", "Bride 18–45 and groom 21–45 years at marriage; marriage must be registered", "Neither partner an income-tax payer or convicted in a criminal case"],
                       hi: ["कम से कम 40% दिव्यांगता; उत्तर प्रदेश के स्थायी निवासी (या 5+ वर्ष से निवास)", "विवाह के समय दुल्हन 18–45 और दूल्हा 21–45 वर्ष; विवाह पंजीकृत हो", "कोई भी आयकरदाता या आपराधिक मामले में दोषी न हो"] },
    match: (a) => a.state === "Uttar Pradesh" && ["18to35","35to60"].includes(a.age),
  },

  {
    id: "up_divyang_aids",
    icon: "🦽", color: "#6D28D9", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Divyangjan Sashaktikaran Vibhag", hi: "उत्तर प्रदेश दिव्यांगजन सशक्तीकरण विभाग" },
    name:    { en: "Divyangjan Assistive Devices & Artificial Limbs Grant (UP)", hi: "दिव्यांगजन कृत्रिम अंग एवं सहायक उपकरण अनुदान योजना (उत्तर प्रदेश)" },
    description: { en: "Free or subsidised tricycle, wheelchair, hearing aid, calipers and other aids for poor persons with disabilities.", hi: "गरीब दिव्यांगजनों को ट्राइसाइकिल, व्हीलचेयर, श्रवण यंत्र, कैलिपर जैसे उपकरण मुफ्त या अनुदान पर।" },
    benefit: { en: "Up to ₹8,000 per person to buy or repair aids — tricycle, wheelchair, CP chair, calipers, crutches, hearing aid, education kit — as recommended by a medical officer.", hi: "चिकित्सा अधिकारी की सलाह पर उपकरण खरीदने या ठीक कराने के लिए प्रति व्यक्ति ₹8,000 तक — ट्राइसाइकिल, व्हीलचेयर, CP चेयर, कैलिपर, बैसाखी, श्रवण यंत्र, शिक्षा किट।" },
    tag:     { en: "Disability / Aids", hi: "दिव्यांग / उपकरण" },
    annual: 8000,
    benefitKind: "oneTime",
    apply:   { en: "District Divyangjan Sashaktikaran Officer, or https://uphwd.gov.in", hi: "जिला दिव्यांगजन सशक्तीकरण अधिकारी, या uphwd.gov.in" }, applyType: "offline",
    docs:    { en: ["Disability Certificate", "Income Certificate", "Aadhaar Card", "Medical officer's prescription for the device", "Photo"],
               hi: ["दिव्यांगता प्रमाण पत्र", "आय प्रमाण पत्र", "आधार कार्ड", "उपकरण के लिए चिकित्सा अधिकारी का पर्चा", "फोटो"] },
    eligibilityText: { en: ["Persons with disabilities of any age living in Uttar Pradesh", "Family income within the poverty line (₹46,080 a year in villages, ₹56,460 in towns)", "Device recommended by a medical officer"],
                       hi: ["उत्तर प्रदेश में रहने वाले किसी भी आयु के दिव्यांगजन", "परिवार की आय गरीबी रेखा के भीतर (गांव में ₹46,080, शहर में ₹56,460 सालाना)", "उपकरण चिकित्सा अधिकारी द्वारा सुझाया गया हो"] },
    match: (a) => a.state === "Uttar Pradesh" && a.income === "below1",
  },

  {
    id: "up_kushth_pension",
    icon: "🤝", color: "#0E7490", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Divyangjan Sashaktikaran Vibhag", hi: "उत्तर प्रदेश दिव्यांगजन सशक्तीकरण विभाग" },
    name:    { en: "Kushthavastha Pension — Leprosy-affected Persons (UP)", hi: "कुष्ठावस्था पेंशन — कुष्ठ प्रभावित व्यक्ति (उत्तर प्रदेश)" },
    description: { en: "A monthly pension for people left with a disability by leprosy.", hi: "कुष्ठ रोग से दिव्यांगता होने पर हर महीने पेंशन।" },
    benefit: { en: "₹3,000 per month (raised from ₹2,500 in 2021), paid to the bank account. Any percentage of leprosy-caused disability, no age limit.", hi: "₹3,000 प्रति माह (2021 में ₹2,500 से बढ़ाया), बैंक खाते में। कुष्ठ से हुई किसी भी प्रतिशत की दिव्यांगता, कोई आयु सीमा नहीं।" },
    tag:     { en: "Health / Pension", hi: "स्वास्थ्य / पेंशन" },
    annual: 36000,
    benefitKind: "yearly", // monthly pension
    apply:   { en: "https://sspy-up.gov.in", hi: "sspy-up.gov.in / जन सुविधा केंद्र" }, applyType: "online",
    docs:    { en: ["CMO certificate of leprosy-caused disability", "Income Certificate", "Aadhaar Card", "Bank Account", "Photo"],
               hi: ["कुष्ठ से दिव्यांगता का CMO प्रमाण पत्र", "आय प्रमाण पत्र", "आधार कार्ड", "बैंक खाता", "फोटो"] },
    eligibilityText: { en: ["Residents of Uttar Pradesh with a disability caused by leprosy (CMO certified), any age", "Family income within the poverty line", "Not receiving the old-age, widow or any other pension"],
                       hi: ["कुष्ठ रोग से दिव्यांग (CMO प्रमाणित) उत्तर प्रदेश के निवासी, कोई आयु सीमा नहीं", "परिवार की आय गरीबी रेखा के भीतर", "वृद्धावस्था, विधवा या अन्य कोई पेंशन न मिल रही हो"] },
    match: (a) => a.state === "Uttar Pradesh" && a.income === "below1",
  },

  // ── BUSINESS / SELF-EMPLOYMENT ───────────────────────────────────────────────

  {
    id: "up_odop_margin",
    icon: "🏭", color: "#0369A1", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP MSME & Export Promotion Dept. (District Industries Centre)", hi: "उ.प्र. एमएसएमई एवं निर्यात प्रोत्साहन विभाग (जिला उद्योग केंद्र)" },
    name:    { en: "ODOP Financial Assistance (Margin Money) Scheme (UP)", hi: "एक जनपद एक उत्पाद (ODOP) वित्त पोषण सहायता (मार्जिन मनी) योजना (उत्तर प्रदेश)" },
    description: { en: "A grant towards your bank loan to start or grow a business making your district's One District One Product item.", hi: "अपने ज़िले के 'एक जनपद एक उत्पाद' से जुड़ा व्यवसाय शुरू करने या बढ़ाने के लिए बैंक लोन पर अनुदान।" },
    benefit: { en: "Margin-money grant on a bank loan: 25% of project cost up to ₹25 lakh (max ₹6.25 lakh); ₹6.25 lakh or 20% for ₹25–50 lakh; ₹10 lakh or 10% for ₹50–150 lakh; 10% (max ₹20 lakh) above ₹1.5 crore.", hi: "बैंक लोन पर मार्जिन मनी अनुदान: ₹25 लाख तक की परियोजना पर 25% (अधिकतम ₹6.25 लाख); ₹25–50 लाख पर ₹6.25 लाख या 20%; ₹50–150 लाख पर ₹10 लाख या 10%; ₹1.5 करोड़ से ऊपर 10% (अधिकतम ₹20 लाख)।" },
    tag:     { en: "Business / ODOP", hi: "व्यापार / ODOP" },
    annual: 625000,
    benefitKind: "other", // business grant tied to a bank loan
    apply:   { en: "https://diupmsme.upsdc.gov.in", hi: "diupmsme.upsdc.gov.in" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Residence Proof", "Project Report (DPR)", "Proof of ODOP-product activity", "Caste Certificate (if applicable)", "Bank details", "Photo"],
               hi: ["आधार कार्ड", "निवास प्रमाण", "परियोजना रिपोर्ट (DPR)", "ODOP उत्पाद से जुड़ी गतिविधि का प्रमाण", "जाति प्रमाण पत्र (यदि लागू)", "बैंक विवरण", "फोटो"] },
    eligibilityText: { en: ["Residents of Uttar Pradesh aged 18+, no education requirement", "Unit must make or deal in the ODOP product of the applicant's own district", "Not a defaulter of any bank or government institution"],
                       hi: ["18+ आयु के उत्तर प्रदेश के निवासी, कोई शैक्षिक योग्यता ज़रूरी नहीं", "इकाई आवेदक के अपने ज़िले के ODOP उत्पाद से जुड़ी हो", "किसी बैंक या सरकारी संस्था का डिफॉल्टर न हो"] },
    match: (a) => a.state === "Uttar Pradesh" && ["business","general"].includes(a.who) && a.age !== "below18",
  },

  {
    id: "up_gramodyog_rozgar",
    icon: "🧺", color: "#15803D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP Khadi & Village Industries Board", hi: "उ.प्र. खादी एवं ग्रामोद्योग बोर्ड" },
    name:    { en: "Mukhyamantri Gramodyog Rozgar Yojana (UP)", hi: "मुख्यमंत्री ग्रामोद्योग रोजगार योजना (उत्तर प्रदेश)" },
    description: { en: "Cheap bank loan for starting a small village industry — the government pays half or all of the interest.", hi: "गांव में छोटा उद्योग शुरू करने के लिए सस्ता बैंक लोन — ब्याज का आधा या पूरा हिस्सा सरकार देती है।" },
    benefit: { en: "Interest subsidy on a bank loan up to ₹10 lakh for a village-industry unit: 50% of the interest for General category; 100% for SC, ST, OBC, minority, women, divyang and ex-servicemen. No collateral up to ₹10 lakh.", hi: "ग्रामोद्योग इकाई के लिए ₹10 लाख तक के बैंक लोन पर ब्याज अनुदान: सामान्य वर्ग को ब्याज का 50%; SC, ST, OBC, अल्पसंख्यक, महिला, दिव्यांग और पूर्व सैनिकों को 100%। ₹10 लाख तक कोई गारंटी नहीं।" },
    tag:     { en: "Business / Village Industry", hi: "व्यापार / ग्रामोद्योग" },
    annual: 0,
    apply:   { en: "https://upkvib.gov.in", hi: "upkvib.gov.in / जिला ग्रामोद्योग अधिकारी" }, applyType: "online",
    docs:    { en: ["Aadhaar Card", "Residence Certificate", "Caste Certificate (if applicable)", "Educational Certificates", "Project Report", "Photo", "Bank details"],
               hi: ["आधार कार्ड", "निवास प्रमाण पत्र", "जाति प्रमाण पत्र (यदि लागू)", "शैक्षिक प्रमाण पत्र", "परियोजना रिपोर्ट", "फोटो", "बैंक विवरण"] },
    eligibilityText: { en: ["Residents of Uttar Pradesh setting up a unit in a rural area", "Adults (upper age limit as per the current notice — check upkvib.gov.in)", "Not a bank defaulter; ITI / polytechnic-trained applicants preferred"],
                       hi: ["ग्रामीण क्षेत्र में इकाई लगाने वाले उत्तर प्रदेश के निवासी", "वयस्क (अधिकतम आयु ताज़ा सूचना अनुसार — upkvib.gov.in देखें)", "बैंक डिफॉल्टर न हों; ITI / पॉलिटेक्निक प्रशिक्षित को वरीयता"] },
    match: (a) => a.state === "Uttar Pradesh" && a.area !== "urban" && ["business","general","women"].includes(a.who) && ["18to35","35to60"].includes(a.age),
  },

  {
    id: "up_vyapari_bima",
    icon: "🛡️", color: "#334155", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "UP State Tax (GST) Department", hi: "उत्तर प्रदेश राज्य कर (GST) विभाग" },
    name:    { en: "Mukhyamantri Vyapari Durghatna Bima Yojana (UP)", hi: "मुख्यमंत्री व्यापारी दुर्घटना बीमा योजना (उत्तर प्रदेश)" },
    description: { en: "Free accident cover for traders registered with the UP State Tax Department.", hi: "उत्तर प्रदेश राज्य कर विभाग में पंजीकृत व्यापारियों के लिए मुफ्त दुर्घटना बीमा।" },
    benefit: { en: "₹10 lakh to the family if a registered trader dies in an accident.", hi: "पंजीकृत व्यापारी की दुर्घटना में मृत्यु पर परिवार को ₹10 लाख।" },
    tag:     { en: "Business / Insurance", hi: "व्यापार / बीमा" },
    annual: 1000000,
    benefitKind: "other", // paid only after an accident
    apply:   { en: "District State Tax (Commercial Tax) office", hi: "जिला राज्य कर (वाणिज्य कर) कार्यालय" }, applyType: "offline",
    docs:    { en: ["GST registration (UP State Tax)", "Death Certificate", "Post-mortem report / FIR", "Nominee's Aadhaar Card", "Nominee's Bank Account"],
               hi: ["GST पंजीकरण (उ.प्र. राज्य कर)", "मृत्यु प्रमाण पत्र", "पोस्टमार्टम रिपोर्ट / FIR", "नामिती का आधार कार्ड", "नामिती का बैंक खाता"] },
    eligibilityText: { en: ["Traders registered with the Uttar Pradesh State Tax (GST) Department", "Claim filed by the family at the district State Tax office after an accidental death"],
                       hi: ["उत्तर प्रदेश राज्य कर (GST) विभाग में पंजीकृत व्यापारी", "दुर्घटना में मृत्यु के बाद परिवार जिला राज्य कर कार्यालय में दावा करे"] },
    match: (a) => a.state === "Uttar Pradesh" && a.who === "business",
  },

  // <auto-scheme id="up_mahila_samarthya"> added by Scheme Discovery agent on 2026-10-22 · source: https://currentaffairs.adda247.com/up-mahila-samarthya-yojana-2026-objective-benefits-eligibility-how-to-apply-and-required-documents/
  {
    id: "up_mahila_samarthya",
    icon: "👩", color: "#BE185D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "Women Welfare Department", hi: "महिला कल्याण विभाग" },
    name:    { en: "UP Mahila Samarthya Yojana", hi: "उप महिला समर्थ्या योजना" },
    benefit: { en: "Skill training, financial support, and market linkages for women SHGs", hi: "महिला स्वयं सहायता समूहों के लिए कौशल प्रशिक्षण, वित्तीय सहायता और बाजार लिंक" },
    tag:     { en: "Skill Training", hi: "कौशल प्रशिक्षण" },
    annual: 0,
    apply:   { en: "https://currentaffairs.adda247.com/up-mahila-samarthya-yojana-2026-objective-benefits-eligibility-how-to-apply-and-required-documents/", hi: "https://currentaffairs.adda247.com/up-mahila-samarthya-yojana-2026-objective-benefits-eligibility-how-to-apply-and-required-documents/" }, applyType: "online",
    docs:    { en: ["Aadhaar Card"],
               hi: ["आधार कार्ड"] },
    autoAdded: "2026-10-22", source: "https://currentaffairs.adda247.com/up-mahila-samarthya-yojana-2026-objective-benefits-eligibility-how-to-apply-and-required-documents/",
    match: (a) => a.state === "Uttar Pradesh" && a.who === "women" && ["sc","st"].includes(a.caste) && a.rationCard === "bpl" && (a.disability == null || a.disability !== "none"),
  },
  // </auto-scheme id="up_mahila_samarthya">

  // <auto-scheme id="up_divyangjan_sashaktikaran"> added by Scheme Discovery agent on 2026-12-16 · source: https://www.jagranjosh.com/general-knowledge/up-divyangjan-sashaktikaran-yojana-objective-benefits-eligibility-required-documents-how-to-apply-1820011458-1
  {
    id: "up_divyangjan_sashaktikaran",
    icon: "🦽", color: "#4F46E5", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "Department of Empowerment of Persons with Disabilities, Ministry of Social Justice and Emp", hi: "सामाजिक न्याय एवं सशक्तिकरण मंत्रालय, दिव्यांगजन सशक्तिकरण विभाग" },
    name:    { en: "UP Divyangjan Sashaktikaran Yojana 2026", hi: "उप दिव्यांगजन सशक्तिकरण योजना 2026" },
    benefit: { en: "₹1,000/month pension; free assistive devices; free UP Roadways travel; divyang student scholarship", hi: "₹1,000/माह पेंशन; मुफ्त सहायक उपकरण; मुफ्त यूपी रोडवे यात्रा; दिव्यांग छात्र छात्रवृत्ति" },
    tag:     { en: "Skill Development", hi: "कौशल विकास" },
    annual: 12000,
    apply:   { en: "https://www.jagranjosh.com/general-knowledge/up-divyangjan-sashaktikaran-yojana-objective-benefits-eligibility-required-documents-how-to-apply-1820011458-1", hi: "https://www.jagranjosh.com/general-knowledge/up-divyangjan-sashaktikaran-yojana-objective-benefits-eligibility-required-documents-how-to-apply-1820011458-1" }, applyType: "online",
    docs:    { en: ["Disability Certificate","Aadhaar Card","Bank Passbook","UP Domicile Certificate","Education Qualification Certificate","Passport-size photograph"],
               hi: ["दिव्यांगता प्रमाणपत्र","आधार कार्ड","बैंक पासबुक","उप निवास प्रमाणपत्र","शैक्षणिक योग्यता प्रमाणपत्र","पासपोर्ट आकार का फोटो"] },
    autoAdded: "2026-12-16", source: "https://www.jagranjosh.com/general-knowledge/up-divyangjan-sashaktikaran-yojana-objective-benefits-eligibility-required-documents-how-to-apply-1820011458-1",
    match: (a) => a.state === "Uttar Pradesh" && a.who === "general" && a.income === "below1" && ["18to35","35to60"].includes(a.age) && ["rural","urban"].includes(a.area) && (a.disability == null || a.disability !== "none"),
  },
  // </auto-scheme id="up_divyangjan_sashaktikaran">

  // <auto-scheme id="up_kamal"> added by Scheme Discovery agent on 2026-12-16 · source: https://www.thehindu.com/news/national/uttar-pradesh/yogi-adityanath-launches-cm-kamal-yojana-applications-open-december-15/article71814762.ece
  {
    id: "up_kamal",
    icon: "👩", color: "#BE185D", scope: "state", state: "Uttar Pradesh",
    ministry: { en: "Uttar Pradesh Government", hi: "उत्तर प्रदेश सरकार" },
    name:    { en: "CM Kamal Yojana", hi: "सीएम कमल योजना" },
    benefit: { en: "₹20,000 financial assistance to eligible women", hi: "योग्य महिलाओं को ₹20,000 आर्थिक सहायता" },
    tag:     { en: "Skill Development", hi: "कौशल विकास" },
    annual: 20000,
    apply:   { en: "https://www.thehindu.com/news/national/uttar-pradesh/yogi-adityanath-launches-cm-kamal-yojana-applications-open-december-15/article71814762.ece", hi: "https://www.thehindu.com/news/national/uttar-pradesh/yogi-adityanath-launches-cm-kamal-yojana-applications-open-december-15/article71814762.ece" }, applyType: "online",
    docs:    { en: ["Aadhaar Card"],
               hi: ["आधार कार्ड"] },
    lastDate: "2026-12-25",
    autoAdded: "2026-12-16", source: "https://www.thehindu.com/news/national/uttar-pradesh/yogi-adityanath-launches-cm-kamal-yojana-applications-open-december-15/article71814762.ece",
    match: (a) => a.state === "Uttar Pradesh" && a.who === "women",
  },
  // </auto-scheme id="up_kamal">

];
