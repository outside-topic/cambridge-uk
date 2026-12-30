// ============================================================================
// cambridgeacademy.uk — SITE CONTENT
// Edit text here and run `node build.js` to regenerate every page,
// or edit the generated HTML files in /dist directly.
// Links are written site-absolute ("/membership/apply/"); build.js converts
// them to relative links so the site also works when opened from disk.
// ============================================================================

const ORG = {
  name: "Cambridge Academy of Professionals",
  short: "CAP-UK",
  domain: "cambridgeacademy.uk",
  companyNo: "[Company No. 00000000]",          // TODO: insert Companies House number
  address: "[Registered office address], United Kingdom", // TODO
  email: "info@cambridgeacademy.uk",            // TODO: confirm
  accEmail: "accreditation@cambridgeacademy.uk",// TODO: confirm
  phone: "[+44 0000 000000]",                   // TODO
  hours: "Monday to Friday, 09:00–17:30 (UK time)",
};

// ---------------------------------------------------------------------------
// NAVIGATION (main menu → submenu). The first page of each menu is its overview.
// ---------------------------------------------------------------------------
const NAV = [
  { label: "About", feature: { icon: "bi-flag-fill", t: "UK-registered professional body", p: "Independent standards, accreditation and membership, run from the United Kingdom.", href: "/about/" },
    items: [["About CAP-UK", "/about/"], ["Mission, Vision and Values", "/about/mission-values/"], ["Governance and Impartiality", "/about/governance/"], ["Leadership and Councils", "/about/leadership/"], ["Global Presence and Partners", "/about/global-presence/"]] },
  { label: "CAP-BPC", feature: { img: "assets/img/cap-bpc-model.png", t: "The CAP-BPC Model", p: "5 domains · 10 competencies · 3 levels", href: "/cap-bpc/model/" },
    items: [["CAP-BPC Overview", "/cap-bpc/"], ["The Competency Model", "/cap-bpc/model/"], ["The 10 Competencies", "/cap-bpc/competencies/"], ["Proficiency Scale and Levels", "/cap-bpc/proficiency/"], ["Using the CAP-BPC", "/cap-bpc/using-the-framework/"], ["Download the Reference Guide", "/cap-bpc/download/"]] },
  { label: "Certification", feature: { seal: true, t: "ISO/IEC 17024-aligned", p: "Our certification of persons scheme, explained.", href: "/certification/iso-17024-scheme/" },
    items: [["CAP Professional Credential", "/certification/"], ["ISO/IEC 17024 Certification Scheme", "/certification/iso-17024-scheme/"], ["Associate Level (CAP-A)", "/certification/associate/"], ["Professional Level (CAP-P)", "/certification/professional/"], ["Senior Level (CAP-S)", "/certification/senior/"], ["Assessment and Award", "/certification/assessment/"], ["CPD and Renewal", "/certification/cpd-renewal/"], ["Find My Level", "/certification/find-my-level/"]] },
  { label: "Accreditation", feature: { icon: "bi-patch-check-fill", t: "92 institutes connected", p: "Accredit your institute and its courses against the CAP-BPC.", href: "/accreditation/" },
    items: [["Accreditation Overview", "/accreditation/"], ["Institutional Accreditation", "/accreditation/institutional/"], ["Course Accreditation", "/accreditation/course/"], ["Accreditation Process", "/accreditation/process/"], ["Standards and CAP-BPC Mapping", "/accreditation/standards/"], ["Fees and Apply", "/accreditation/apply/"], ["Directory of Accredited Institutes", "/accreditation/directory/"]] },
  { label: "Standards", feature: { icon: "bi-rulers", t: "Set the standard for your profession", p: "Frameworks, credential design and assessment for professional bodies.", href: "/professional-standards/" },
    items: [["Professional Standards Overview", "/professional-standards/"], ["Competency Frameworks and Bodies of Knowledge", "/professional-standards/frameworks/"], ["Credential and Certification Scheme Design", "/professional-standards/credential-design/"], ["Assessment and Examination Development", "/professional-standards/assessment/"], ["CAP-BPC Alignment Recognition", "/professional-standards/alignment/"], ["How We Work", "/professional-standards/how-we-work/"]] },
  { label: "Membership", feature: { icon: "bi-people-fill", t: "AMCAP · MCAP · FCAP", p: "Three categories, set by your experience.", href: "/membership/eligibility/" },
    items: [["Membership Overview and Benefits", "/membership/"], ["Associate Member (AMCAP)", "/membership/associate-member/"], ["Professional Member (MCAP)", "/membership/professional-member/"], ["Fellow Member (FCAP)", "/membership/fellow-member/"], ["Eligibility and Routes", "/membership/eligibility/"], ["How to Apply", "/membership/apply/"], ["Upgrading Your Membership", "/membership/upgrade/"], ["Code of Professional Conduct", "/membership/code-of-conduct/"]] },
  { label: "Resources", feature: { icon: "bi-journal-richtext", t: "CAP-BPC Reference Guide", p: "The complete 39-page guide to the standard.", href: "/cap-bpc/download/" },
    items: [["News and Insights", "/news/"], ["Publications and Downloads", "/resources/publications/"], ["Events and Webinars", "/events/"], ["FAQs", "/faqs/"]] },
];

// Reusable buttons
const B = {
  join: ["Join CAP", "/membership/apply/", "gold"],
  accredit: ["Apply for Accreditation", "/accreditation/apply/", "gold"],
  bpc: ["Explore the CAP-BPC", "/cap-bpc/", "light"],
  iso: ["Our ISO/IEC 17024 Scheme", "/certification/iso-17024-scheme/", "light"],
  eligibility: ["Check Your Eligibility", "/membership/eligibility/", "light"],
  contact: ["Talk to Our Team", "/contact/", "light"],
  level: ["Find My Level", "/certification/find-my-level/", "light"],
  guide: ["Download the Reference Guide", "/cap-bpc/download/", "light"],
  standards: ["Discuss Your Project", "/contact/", "gold"],
};

// ---------------------------------------------------------------------------
// PAGES
// ---------------------------------------------------------------------------
const P = [];

// ============================ ABOUT ============================
P.push({ path: "about/", menu: "About", title: "About Cambridge Academy of Professionals",
  meta: "Cambridge Academy of Professionals is a UK-registered professional body that sets standards, accredits education, certifies professionals and builds a global membership.",
  hero: { eyebrow: "About CAP-UK", title: "A UK Professional Body Built on One Standard", intro: "Cambridge Academy of Professionals (CAP-UK) is a UK-registered professional body. We set standards of professional competence, accredit the institutes and courses that develop professionals, certify individuals under an ISO/IEC 17024-aligned scheme, help other organisations build trustworthy credentials, and connect professionals through membership.", buttons: [B.bpc, B.join], art: "uk" },
  blocks: [
    { type: "cards", h: "What We Do", intro: "Everything we do rests on one published standard: the CAP Body of Professional Competency (CAP-BPC).", cols: 4, items: [
      { icon: "bi-hexagon-fill", color: "blue", t: "We set the standard", p: "The CAP-BPC defines 10 competencies in 5 domains that describe the complete professional, in any discipline and any country.", href: "/cap-bpc/" },
      { icon: "bi-patch-check-fill", color: "teal", t: "We accredit institutes and courses", p: "Training institutes, academies, colleges and universities gain independent recognition that they meet the CAP-BPC.", href: "/accreditation/" },
      { icon: "bi-award-fill", color: "violet", t: "We certify professionals", p: "The CAP Professional Credential is awarded under a certification scheme designed in line with ISO/IEC 17024.", href: "/certification/iso-17024-scheme/" },
      { icon: "bi-people-fill", color: "crimson", t: "We connect professionals", p: "Associate, Professional and Fellow Members form a community in 43 countries.", href: "/membership/" },
    ] },
    { type: "split", h: "Why CAP", p: ["Employers find it hard to compare qualifications across countries and providers. Learners find it hard to know which courses are worth their time. CAP answers both with one standard, three clear levels and public registers anyone can check in seconds."], bullets: ["Registered in the United Kingdom and governed independently", "Certification of persons designed in line with ISO/IEC 17024", "One competency standard for every discipline", "Fully online processes with fees set for different regions"], img: { src: "assets/img/uk-registered.svg", alt: "UK-registered professional body badge" } },
    { type: "stats", items: [["43", "Countries"], ["100,000+", "Professionals connected"], ["92", "Institutes connected"], ["10", "CAP-BPC competencies"]] },
    { type: "cta", t: "Start with the standard", p: "See the framework behind every accreditation, credential and membership.", buttons: [B.bpc, B.contact] },
  ] });

P.push({ path: "about/mission-values/", menu: "About", title: "Mission, Vision and Values",
  meta: "The mission, vision and values of Cambridge Academy of Professionals: integrity, rigour, accessibility, relevance and partnership.",
  hero: { eyebrow: "About CAP-UK", title: "Mission, Vision and Values", intro: "Why we exist, where we are going and the values that guide every decision we make." },
  blocks: [
    { type: "cards", cols: 2, items: [
      { icon: "bi-bullseye", color: "blue", t: "Our Mission", p: "To make professional competence visible, verifiable and comparable across borders, by setting clear standards, accrediting education against them and recognising the professionals who meet them." },
      { icon: "bi-binoculars-fill", color: "violet", t: "Our Vision", p: "A world in which every professional is recognised for what they can demonstrably do, wherever they trained and wherever they work." },
    ] },
    { type: "table", h: "Our Values", head: ["Value", "What it means in practice"], rows: [
      ["Integrity", "Impartial decisions, published criteria and no conflict between training and certifying"],
      ["Rigour", "Competence is judged on evidence, never on attendance alone"],
      ["Accessibility", "Fees and online processes designed to be affordable across regions"],
      ["Relevance", "A framework reviewed regularly to reflect digital, AI and sustainability realities"],
      ["Partnership", "Standards built together with institutes, employers, professional bodies and members"],
    ] },
    { type: "cta", t: "See our values at work", p: "Read how we keep every decision independent and fair.", buttons: [["Governance and Impartiality", "/about/governance/", "gold"]] },
  ] });

P.push({ path: "about/governance/", menu: "About", title: "Governance and Impartiality",
  meta: "How Cambridge Academy of Professionals keeps standard-setting, accreditation, certification and membership decisions independent, in line with ISO/IEC 17024 principles.",
  hero: { eyebrow: "About CAP-UK", title: "Governance and Impartiality", intro: "Trust in accreditation, certification and membership depends on the independence of the body behind them. CAP keeps standard-setting, accreditation, certification and membership decisions separate from training delivery, as ISO/IEC 17024 expects of a certification body.", art: "iso" },
  blocks: [
    { type: "table", h: "Governance Structure", head: ["Body", "Role"], rows: [
      ["Board of Governors", "Sets strategy and oversees finance, risk, legal compliance and liability"],
      ["Impartiality Committee", "Independently safeguards the impartiality of certification; reviews risks to impartiality at least once a year"],
      ["Standards Council", "Owns the CAP-BPC and oversees professional standards services"],
      ["Scheme Committee", "Develops and reviews each certification scheme with practitioners and employers"],
      ["Accreditation Committee", "Decides institutional and course accreditation"],
      ["Certification and Membership Committee", "Makes certification decisions and membership admissions, including Fellowship"],
      ["Appeals Panel", "Hears appeals independently of the original decision makers"],
    ] },
    { type: "bullets", h: "Our Impartiality Commitments", items: [
      ["Separation of training and certification. ", "People who train a candidate or advise an institute never take part in its assessment or decision."],
      ["Conflict-of-interest declarations. ", "Committee members, assessors and examiners declare conflicts before every decision."],
      ["Published criteria. ", "Eligibility, assessment and award rules are published and applied equally to every applicant."],
      ["No commercial pressure. ", "Certification decisions are never linked to fees, volumes or training purchases."],
      ["Confidentiality and security. ", "Candidate information and examination materials are protected throughout their life."],
      ["Fair complaints and appeals. ", "Every decision can be appealed under a published policy with set response times."],
    ] },
    { type: "cta", t: "Read our Impartiality Statement", p: "The full statement is part of our policy library.", buttons: [["Policies", "/policies/", "gold"], B.iso] },
  ] });

P.push({ path: "about/leadership/", menu: "About", title: "Leadership and Councils",
  meta: "The Honorary President, Board of Governors and councils that guide Cambridge Academy of Professionals.",
  hero: { eyebrow: "About CAP-UK", title: "Leadership and Councils", intro: "CAP is guided by experienced professionals, educators and employers from across the world, organised into independent councils and committees." },
  blocks: [
    { type: "people", h: "Our Leadership", note: "Replace these placeholder cards with photos, names, titles and 60–80 word biographies. Carry over the Honorary President's profile from the current site.", items: [["Honorary President", "Name and biography"], ["Chair, Board of Governors", "Name and biography"], ["Chair, Standards Council", "Name and biography"], ["Chair, Impartiality Committee", "Name and biography"]] },
    { type: "cards", h: "Our Councils and Committees", cols: 3, items: [
      { icon: "bi-diagram-3-fill", color: "blue", t: "Standards Council", p: "Owns the CAP-BPC and reviews it at least every three years." },
      { icon: "bi-shield-check", color: "teal", t: "Impartiality Committee", p: "Independent members who safeguard impartiality in certification." },
      { icon: "bi-people-fill", color: "violet", t: "Certification and Membership Committee", p: "Decides credentials, membership admissions and Fellowship." },
    ] },
    { type: "cta", t: "Serve the profession", p: "Fellows of CAP are eligible to join our councils and committees.", buttons: [["Become a Fellow", "/membership/fellow-member/", "gold"]] },
  ] });

P.push({ path: "about/global-presence/", menu: "About", title: "Global Presence and Partners",
  meta: "Cambridge Academy of Professionals works with accredited institutes, partners and members in 43 countries.",
  hero: { eyebrow: "About CAP-UK", title: "Recognised Across 43 Countries", intro: "From our base in the United Kingdom, CAP works with accredited institutes, partner organisations and members on every continent. Online processes let institutes and professionals engage with us wherever they are." },
  blocks: [
    { type: "stats", items: [["43", "Countries"], ["92", "Institutes connected"], ["100,000+", "Professionals connected"], ["1", "Global standard"]] },
    { type: "cards", h: "How We Work Internationally", cols: 3, items: [
      { icon: "bi-building-check", color: "teal", t: "Accredited institutes", p: "Deliver CAP-accredited courses locally and prepare learners for membership and certification." },
      { icon: "bi-globe2", color: "blue", t: "Regional partners", p: "Promote CAP standards in their region and support institutes through accreditation." },
      { icon: "bi-laptop", color: "violet", t: "Online by design", p: "Applications, reviews, assessments and membership are handled online, with fees set for each region." },
    ] },
    { type: "text", h: "Partner Network", p: ["Add a logo wall of partner organisations and an interactive map of countries with accredited institutes and members here."] },
    { type: "cta", t: "Bring CAP to your country", p: "Become an accredited institute or a regional partner.", buttons: [["Contact Us", "/contact/", "gold"]] },
  ] });

// ============================ CAP-BPC ============================
P.push({ path: "cap-bpc/", menu: "CAP-BPC", title: "The CAP Body of Professional Competency (CAP-BPC)",
  meta: "CAP-BPC: 10 competencies, 5 domains, 3 levels. The professional standard behind every CAP accreditation, credential and membership.",
  hero: { eyebrow: "CAP-BPC", title: "One Standard Behind Everything We Do", intro: "The CAP Body of Professional Competency defines what a competent professional knows, does and demonstrates, in any discipline, through 10 competencies grouped into 5 domains. It is the benchmark for every course we accredit, every credential we award, every member we admit and every standard we help others build.", buttons: [["See the Model", "/cap-bpc/model/", "gold"], B.guide], art: "model" },
  blocks: [
    { type: "stats", items: [["5", "Domains"], ["10", "Competencies"], ["5", "Proficiency levels"], ["3", "Credential levels"]] },
    { type: "honeycomb", h: "Explore the Five Domains", intro: "Select a hexagon to see its two competencies." },
    { type: "cards", h: "Why the CAP-BPC Is Different", cols: 4, items: [
      { icon: "bi-globe", color: "blue", t: "One standard for every profession", p: "Each discipline brings its own Body of Knowledge; the CAP-BPC develops the complete professional around it." },
      { icon: "bi-cpu-fill", color: "violet", t: "Built for today's workplace", p: "Data, digital and AI fluency, innovation and sustainability are core competencies." },
      { icon: "bi-shield-fill-check", color: "teal", t: "Ethics first", p: "Professional Ethos is the foundation; its two competencies are required at every level." },
      { icon: "bi-clipboard2-check-fill", color: "amber", t: "Assessable", p: "Behavioural indicators and typical evidence let assessors and employers judge consistently." },
    ] },
    { type: "table", h: "Who Uses the CAP-BPC", head: ["If you are…", "Use the CAP-BPC to…", "Go to"], rows: [
      ["An institute", "Design and map courses for accreditation", "<a href=\"/accreditation/\">Accreditation</a>"],
      ["A professional or certification body", "Build or benchmark your own credentials", "<a href=\"/professional-standards/\">Professional Standards</a>"],
      ["An employer", "Write role profiles, recruit and plan development", "<a href=\"/cap-bpc/download/\">Reference Guide</a>"],
      ["A professional", "Self-assess, plan CPD and choose your level", "<a href=\"/certification/find-my-level/\">Find My Level</a>"],
    ] },
    { type: "cta", t: "Get the complete CAP-BPC", p: "The 39-page Reference Guide covers every competency in full.", buttons: [B.guide] },
  ] });

P.push({ path: "cap-bpc/model/", menu: "CAP-BPC", title: "The CAP-BPC Competency Model",
  meta: "The CAP-BPC honeycomb model: a foundation of Professional Ethos, three pillars of capability and a roof of Leadership and Value Creation.",
  hero: { eyebrow: "CAP-BPC", title: "The Competency Model", intro: "Five domains, ten competencies and one standard, applied at three credential levels." },
  blocks: [
    { type: "img", src: "assets/img/cap-bpc-model.png", alt: "The CAP-BPC Competency Model: five domain hexagons around the CAP-BPC, with two competencies each and three credential levels", caption: "The CAP-BPC Competency Model" },
    { type: "cards", h: "How the Domains Fit Together", intro: "The five domains form a structure in which each layer depends on the one below.", cols: 3, items: [
      { icon: "bi-bricks", color: "blue", t: "The foundation", p: "D1 Professional Ethos. Integrity and continuous learning support everything else. Without them, no other capability can be trusted." },
      { icon: "bi-columns-gap", color: "teal", t: "Three pillars", p: "D2 Technical Mastery, D3 Analytical and Digital Intelligence and D4 Relationship and Influence are the capabilities through which a professional delivers." },
      { icon: "bi-house-up-fill", color: "crimson", t: "The roof", p: "D5 Leadership and Value Creation rests on the pillars and becomes dominant at senior level." },
    ] },
    { type: "domains", h: "The Five Domains" },
    { type: "cta", t: "See all 10 competencies", p: "Definitions, key elements and targets for each level.", buttons: [["The 10 Competencies", "/cap-bpc/competencies/", "gold"]] },
  ] });

P.push({ path: "cap-bpc/competencies/", menu: "CAP-BPC", title: "The 10 CAP-BPC Competencies",
  meta: "From ethics to strategy: definitions of the 10 CAP-BPC competencies every complete professional needs, in any discipline.",
  hero: { eyebrow: "CAP-BPC", title: "The 10 Competencies", intro: "Two competencies sit in each domain. Open any competency to see its definition, key elements and the target level for Associate, Professional and Senior." },
  blocks: [ { type: "competencies" }, { type: "cta", t: "Want the full specification?", p: "Behavioural indicators, typical evidence and cross-industry examples for every competency are in the Reference Guide.", buttons: [B.guide] } ] });

P.push({ path: "cap-bpc/proficiency/", menu: "CAP-BPC", title: "Proficiency Scale and Credential Levels",
  meta: "Five proficiency levels and the CAP-BPC target profile for Associate, Professional and Senior professionals.",
  hero: { eyebrow: "CAP-BPC", title: "Proficiency Scale and Credential Levels", intro: "Every competency can be held at five levels of proficiency. Each credential level sets a target for every competency, so the same 10 competencies describe a professional from entry to senior leadership." },
  blocks: [
    { type: "scale" },
    { type: "matrix", h: "Target Proficiency by Credential Level", intro: "Filled dots show the minimum level required for each credential." },
    { type: "bullets", h: "Reading the Matrix", items: [
      ["Associate ", "asks for L3 in ethics, continuous learning and discipline knowledge, the entry conditions of a trustworthy professional."],
      ["Professional ", "moves every competency to at least L3 and raises ethics, discipline knowledge and applied practice to L4."],
      ["Senior ", "reaches L5 in ethics, discipline knowledge, applied practice, leadership and strategy."],
      ["The steepest climb ", "is in D5 Leadership and Value Creation (L1 to L3 to L5), which is why it forms the roof of the model."],
    ] },
    { type: "cta", t: "Where are you today?", p: "Rate yourself on the 10 competencies in two minutes.", buttons: [["Find My Level", "/certification/find-my-level/", "gold"]] },
  ] });

P.push({ path: "cap-bpc/using-the-framework/", menu: "CAP-BPC", title: "Using the CAP-BPC",
  meta: "How institutes, professional bodies, employers and professionals use the CAP-BPC.",
  hero: { eyebrow: "CAP-BPC", title: "Using the CAP-BPC", intro: "One framework, four kinds of user. Here is how each one puts the CAP-BPC to work." },
  blocks: [
    { type: "cards", cols: 2, items: [
      { icon: "bi-building", color: "teal", t: "Institutes", p: "Map each course to the 10 competencies, show where each is developed and assessed, and apply for course accreditation.", href: "/accreditation/standards/", cta: "Mapping guidance" },
      { icon: "bi-bank2", color: "blue", t: "Professional and certification bodies", p: "Use the CAP-BPC as the generic backbone of your competency framework and seek CAP-BPC Alignment Recognition.", href: "/professional-standards/", cta: "Standards services" },
      { icon: "bi-briefcase-fill", color: "amber", t: "Employers", p: "Set a target level for each competency in a role profile; use the indicators for interviews and the gaps for development plans.", href: "/cap-bpc/download/", cta: "Example role profile" },
      { icon: "bi-person-check-fill", color: "violet", t: "Professionals", p: "Self-assess against the indicators, plan CPD around your gaps, and choose your credential level and membership category.", href: "/certification/find-my-level/", cta: "Find My Level" },
    ] },
    { type: "steps", h: "Six Steps for Professionals", items: [
      { t: "Self-assess", p: "Rate yourself on each competency." }, { t: "Choose your level", p: "Compare with the targets for each credential." },
      { t: "Close the gaps", p: "Use CPD or a CAP-accredited course." }, { t: "Gather evidence", p: "Collect current examples for each competency." },
      { t: "Apply and be assessed", p: "Complete the assessment for your level." }, { t: "Maintain and progress", p: "Record CPD and move up a level." },
    ] },
  ] });

P.push({ path: "cap-bpc/download/", menu: "CAP-BPC", title: "Download the CAP-BPC Reference Guide",
  meta: "Download the complete CAP-BPC Reference Guide: model, proficiency scale, credential levels, all 10 competency specifications and templates.",
  hero: { eyebrow: "CAP-BPC", title: "Get the Complete CAP-BPC Reference Guide", intro: "The 39-page guide includes the model, the proficiency scale, the three credential levels, full specifications of all 10 competencies with behavioural indicators and cross-industry examples, the award rule, and templates for self-assessment, course mapping and role profiles.", art: "model" },
  blocks: [
    { type: "form", h: "Download Request", fields: [["Full name", "text"], ["Email", "email"], ["Organisation", "text"], ["Role", "text"], ["Country", "text"]], button: "Download the Guide (PDF)", note: "Connect this form to your email or CRM tool and attach the PDF." },
  ] });

// ============================ CERTIFICATION ============================
P.push({ path: "certification/", menu: "Certification", title: "The CAP Professional Credential",
  meta: "Certify your competence at Associate, Professional or Senior level under CAP's ISO/IEC 17024-aligned certification scheme.",
  hero: { eyebrow: "Certification", title: "The CAP Professional Credential", intro: "The CAP Professional Credential certifies, through independent assessment, that you meet the CAP-BPC at the level that matches your career stage. It is awarded under a certification scheme designed in line with ISO/IEC 17024 and is verifiable by anyone, anywhere, through the CAP public register.", buttons: [["Find My Level", "/certification/find-my-level/", "gold"], B.iso], art: "iso" },
  blocks: [
    { type: "levels" },
    { type: "table", h: "The Three Levels Compared", head: ["", "Associate (CAP-A)", "Professional (CAP-P)", "Senior (CAP-S)"], rows: [
      ["Core question", "Can you do professional work reliably and ethically?", "Can you practise independently and lead delivery?", "Can you lead, shape and be accountable for outcomes?"],
      ["Typical proficiency", "L2–L3", "L3–L4", "L4–L5"], ["Experience", "0–2 years", "3+ years", "8+ years incl. leadership"],
      ["Assessment", "Examination, applied assignment, ethics scenario", "Examination, work-based project or portfolio, interview", "Strategic capstone, impact portfolio, peer panel"],
      ["Annual CPD", "20 hours", "30 hours", "40 hours"],
    ] },
    { type: "note", t: "Credential or membership?", p: "Membership recognises your professional standing from your qualifications and experience. The credential certifies your competence through independent assessment. Many professionals hold both." },
    { type: "cards", h: "What You Receive", cols: 4, items: [
      { icon: "bi-file-earmark-text-fill", color: "blue", t: "Certificate", p: "With a unique credential number." },
      { icon: "bi-patch-check-fill", color: "teal", t: "Digital badge", p: "To share on LinkedIn and email signatures." },
      { icon: "bi-search", color: "violet", t: "Public register", p: "Employers verify you in seconds." },
      { icon: "bi-award-fill", color: "amber", t: "Designation", p: "Use CAP-A, CAP-P or CAP-S." },
    ] },
  ] });

P.push({ path: "certification/iso-17024-scheme/", menu: "Certification", title: "Our ISO/IEC 17024-Aligned Certification Scheme",
  meta: "How Cambridge Academy of Professionals designs and operates certification of persons in line with ISO/IEC 17024: impartiality, valid assessment, independent decisions and recertification.",
  hero: { eyebrow: "Certification", title: "Certification Designed in Line with ISO/IEC 17024", intro: "ISO/IEC 17024 is the international standard for bodies that certify persons. It sets requirements for impartiality, competent personnel, fair and valid assessment, independent certification decisions, confidentiality, recertification and complaints. CAP designs and operates the CAP Professional Credential in line with these requirements.", buttons: [["Apply for a Credential", "/certification/find-my-level/", "gold"], ["Governance", "/about/governance/", "light"]], art: "iso" },
  blocks: [
    { type: "cards", h: "Six Pillars of Trustworthy Certification", intro: "What ISO/IEC 17024 alignment means for you as a candidate, an employer or a partner.", cols: 3, items: [
      { icon: "bi-shield-lock-fill", color: "blue", t: "Impartiality", p: "An independent Impartiality Committee safeguards every decision; training and certification are kept separate." },
      { icon: "bi-clipboard2-data-fill", color: "teal", t: "Valid, reliable assessment", p: "Examinations are built from published blueprints, reviewed by experts and analysed after every sitting." },
      { icon: "bi-person-badge-fill", color: "violet", t: "Independent decisions", p: "Certification is decided by people who did not train or assess the candidate." },
      { icon: "bi-lock-fill", color: "amber", t: "Confidentiality and security", p: "Candidate records and examination materials are protected throughout their life." },
      { icon: "bi-arrow-repeat", color: "crimson", t: "Surveillance and recertification", p: "Credentials are maintained through annual CPD and renewed every three years." },
      { icon: "bi-chat-square-text-fill", color: "blue", t: "Appeals and complaints", p: "Every decision can be appealed under a published, independent process." },
    ] },
    { type: "img", src: "assets/img/iso-scheme-cycle.svg", alt: "The CAP certification cycle: application, eligibility review, assessment, certification decision, certificate and register, CPD and surveillance, recertification", caption: "The CAP certification cycle, overseen by the Impartiality Committee" },
    { type: "table", h: "The Elements of Our Certification Scheme", intro: "ISO/IEC 17024 expects every certification scheme to define these elements. Here is how the CAP Professional Credential defines each one.", head: ["Scheme element", "How the CAP Professional Credential defines it"], rows: [
      ["Scope of certification", "Professional competence at Associate, Professional and Senior levels, in any discipline mapped to the CAP-BPC"],
      ["Job and task description", "The level profiles and typical roles for each credential level"],
      ["Required competence", "The 10 CAP-BPC competencies, with a target proficiency for each level"],
      ["Prerequisites", "Published eligibility routes for each level (education, accredited courses, experience)"],
      ["Code of conduct", "The CAP Code of Professional Conduct, signed by every candidate"],
      ["Assessment methods", "Examinations, applied assignments, portfolios, interviews and capstones, by level"],
      ["Criteria for certification", "The award rule: C1 and C2 at target, at least 8 of 10 at target, none more than one level below"],
      ["Surveillance", "Annual CPD (20, 30 or 40 hours) recorded against the CAP-BPC, with audits"],
      ["Recertification", "Renewal every three years with a CPD record and reflective statement"],
      ["Suspension and withdrawal", "Published grounds and procedure, with a right of appeal"],
    ] },
    { type: "table", h: "How CAP Meets ISO/IEC 17024 Requirements", head: ["Requirement area", "CAP practice"], rows: [
      ["General requirements", "UK-registered legal entity; clear responsibility for certification decisions; impartiality management; financial stability"],
      ["Structure", "Governance that separates certification from training; an Impartiality Committee and a Scheme Committee"],
      ["Resources", "Competent, trained assessors and examiners with signed confidentiality and conflict-of-interest agreements"],
      ["Records and information", "Secure candidate records; public register of certified persons; published scheme information"],
      ["Certification process", "Application, assessment, examination, decision, certificate, recertification, use of marks, appeals and complaints"],
      ["Management system", "Documented procedures, internal audits, management review and corrective action"],
    ] },
    { type: "note", t: "Alignment and accreditation", p: "ISO/IEC 17024 alignment describes how our schemes are designed and run. Formal accreditation of a certification body is granted by a national accreditation body; where a CAP scheme achieves it, this will be shown on that scheme's page." },
    { type: "cta", t: "Certification you can rely on", p: "Choose your level and start your application.", buttons: [["Find My Level", "/certification/find-my-level/", "gold"], ["Assessment and Award", "/certification/assessment/", "light"]] },
  ] });

const levelPage = (k) => {
  const L = {
    associate: { code: "CAP-A", name: "Associate", promise: "Proves you can do professional work reliably, accurately and ethically.", who: "Recent graduates, early-career practitioners and career changers. Typical roles: officer, analyst, executive, coordinator, junior practitioner.", elig: ["A CAP-accredited Associate-level course, OR", "A relevant diploma or degree plus 0–2 years' experience", "Signed declaration of the CAP Code of Professional Conduct"], assess: ["Knowledge examination (MCQ and scenarios) on the discipline Body of Knowledge", "Applied workplace assignment or case study", "Ethics scenario"], cpd: "20 CPD hours a year; renewal every 3 years", idx: 0 },
    professional: { code: "CAP-P", name: "Professional", promise: "Proves you practise independently, exercise sound judgement and lead assignments or teams.", who: "Experienced practitioners, team leaders, consultants and managers. Typical roles: manager, specialist, consultant, business partner, project lead.", elig: ["CAP-A plus 3 years' relevant experience, OR", "A CAP-accredited Professional-level course plus 3 years' experience, OR", "A degree plus 5 years' relevant experience (direct entry)"], assess: ["Advanced scenario-based examination", "Work-based project or portfolio", "Competency-based professional interview"], cpd: "30 CPD hours a year; renewal every 3 years", idx: 1 },
    senior: { code: "CAP-S", name: "Senior", promise: "Proves you lead at strategic level and are accountable for organisational outcomes.", who: "Heads of function, directors, principal consultants and recognised experts. Typical roles: head of function, director, chief officer, partner.", elig: ["CAP-P plus 5 years' experience including 3 at senior level, OR", "A CAP-accredited Senior-level course plus 8 years with leadership responsibility, OR", "10+ years with evidence of strategic leadership (portfolio route)"], assess: ["Strategic capstone: case analysis or real organisational project", "Leadership impact portfolio", "Peer panel review"], cpd: "40 CPD hours a year, including contribution to the profession; renewal every 3 years", idx: 2 },
  }[k];
  return { path: `certification/${k}/`, menu: "Certification", title: `${L.name} Level Credential (${L.code})`,
    meta: `The ${L.name} Level CAP Professional Credential (${L.code}): who it is for, eligibility, assessment and renewal.`,
    hero: { eyebrow: "Certification", title: `${L.name} Level (${L.code})`, intro: L.promise, buttons: [["Apply Now", "/certification/find-my-level/", "gold"], B.iso], level: L.idx },
    blocks: [
      { type: "split", h: "Who It Is For", p: [L.who], bullets: [], img: null },
      { type: "profile", h: "Your Proficiency Profile", level: L.idx },
      { type: "cards", cols: 2, items: [
        { icon: "bi-check2-circle", color: "teal", t: "Eligibility", list: L.elig },
        { icon: "bi-clipboard2-check-fill", color: "violet", t: "Assessment", list: L.assess },
      ] },
      { type: "note", t: "Maintaining your credential", p: L.cpd + ". Moving up a level assesses only the gap between the two proficiency profiles." },
      { type: "cta", t: `Ready for ${L.code}?`, p: "Check your level and start your application.", buttons: [["Find My Level", "/certification/find-my-level/", "gold"], ["Assessment and Award", "/certification/assessment/", "light"]] },
    ] };
};
P.push(levelPage("associate"), levelPage("professional"), levelPage("senior"));

P.push({ path: "certification/assessment/", menu: "Certification", title: "Assessment and Award",
  meta: "How CAP assesses candidates and decides certification: evidence principles, methods by level and the award rule.",
  hero: { eyebrow: "Certification", title: "Assessment and Award", intro: "Assessment is valid, reliable and fair, and certification decisions are made independently of training, as ISO/IEC 17024 requires." },
  blocks: [
    { type: "table", h: "Evidence Principles", head: ["Principle", "The question the assessor asks"], rows: [["Valid", "Does the evidence show this competency at this level?"], ["Authentic", "Is it verifiably the candidate's own work?"], ["Current", "Is it recent enough, normally within three years?"], ["Sufficient", "Does it show consistent performance, not a single instance?"], ["Reliable", "Would another trained assessor reach the same judgement?"]] },
    { type: "table", h: "Assessment Methods by Level", head: ["Method", "Associate", "Professional", "Senior"], rows: [
      ["Knowledge examination", "Required", "Required (advanced)", "Optional"], ["Applied assignment or case study", "Required", "Optional", "—"],
      ["Work-based project or portfolio", "—", "Required", "Required (impact portfolio)"], ["Strategic capstone", "—", "—", "Required"],
      ["Professional interview or panel", "—", "Required", "Required (peer panel)"], ["Ethics scenario", "Required", "Required", "Required"],
    ] },
    { type: "awardrule" },
    { type: "bullets", h: "Fairness", items: [["Independent decisions. ", "A CAP certification panel decides, never the training provider."], ["Reasonable adjustments. ", "Available on request with supporting evidence."], ["Appeals. ", "Follow the published Complaints and Appeals Policy."]] },
  ] });

P.push({ path: "certification/cpd-renewal/", menu: "Certification", title: "CPD and Renewal",
  meta: "Maintain your CAP Professional Credential through CPD and renew it every three years.",
  hero: { eyebrow: "Certification", title: "CPD and Renewal", intro: "Your credential stays current through continuing professional development and renewal every three years, the surveillance and recertification that ISO/IEC 17024 expects." },
  blocks: [
    { type: "stats", items: [["20", "CPD hours a year (Associate)"], ["30", "CPD hours a year (Professional)"], ["40", "CPD hours a year (Senior)"], ["3", "Years between renewals"]] },
    { type: "steps", h: "How Renewal Works", items: [{ t: "Record CPD", p: "Log activities in the Member Portal against the CAP-BPC." }, { t: "Reflect", p: "Write a short reflective statement mapped to the 10 competencies." }, { t: "Declare", p: "Renew your Code of Conduct declaration." }, { t: "Renew", p: "CAP reviews your record; a sample is audited every year." }] },
    { type: "bullets", h: "Good Practice", items: ["At least half of your CPD hours should target competencies at or below your level's target.", "Moving up a level assesses only the gap between the two proficiency profiles."] },
    { type: "cta", t: "Log your CPD", p: "Keep your record up to date throughout the year.", buttons: [["Member Login", "#", "gold"]] },
  ] });

P.push({ path: "certification/find-my-level/", menu: "Certification", title: "Find My Level",
  meta: "Rate yourself on the 10 CAP-BPC competencies and see which credential level and membership category suit you.",
  hero: { eyebrow: "Certification", title: "Find My Level", intro: "Rate yourself on each of the 10 CAP-BPC competencies. We will suggest the credential level that fits you today and show where to focus next." },
  blocks: [ { type: "finder" } ] });

// ============================ ACCREDITATION ============================
P.push({ path: "accreditation/", menu: "Accreditation", title: "Accreditation for Institutes and Their Courses",
  meta: "Accredit your institute or courses against the CAP-BPC. Standards, benefits, process and online application.",
  hero: { eyebrow: "Accreditation", title: "Accreditation for Institutes and Their Courses", intro: "CAP accreditation is independent recognition that an institute is well governed and resourced, and that its courses develop and assess the professional competence set out in the CAP-BPC.", buttons: [B.accredit, ["Accreditation Process", "/accreditation/process/", "light"]], art: "accredited" },
  blocks: [
    { type: "cards", h: "Two Types of Accreditation", intro: "An institute can seek either or both. Many start with one flagship course.", cols: 2, items: [
      { icon: "bi-building-fill-check", color: "teal", t: "Institutional Accreditation", p: "We evaluate governance, quality assurance, faculty, learner support, resources and assessment integrity. For training institutes, academies, colleges, universities and corporate academies.", href: "/accreditation/institutional/", cta: "Institutional Accreditation" },
      { icon: "bi-journal-check", color: "violet", t: "Course Accreditation", p: "We evaluate course design, CAP-BPC mapping, content currency, assessment and learner outcomes. For certificates, diplomas and professional courses in any discipline.", href: "/accreditation/course/", cta: "Course Accreditation" },
    ] },
    { type: "cards", h: "Why Accredit with CAP", cols: 4, items: [
      { icon: "bi-hexagon-fill", color: "blue", t: "One clear standard", p: "The CAP-BPC works for any discipline." },
      { icon: "bi-people-fill", color: "crimson", t: "A home for graduates", p: "Graduates of accredited courses can join CAP as members." },
      { icon: "bi-globe2", color: "teal", t: "International reach", p: "Recognition across our network in 43 countries." },
      { icon: "bi-laptop", color: "amber", t: "Fully online", p: "Fees designed for different regions." },
    ] },
    { type: "steps", h: "Accreditation in Three Steps", items: [{ t: "Map", p: "Map your course to the CAP-BPC." }, { t: "Review", p: "Independent documentary review and evaluation visit." }, { t: "Recognise", p: "Accreditation, the CAP mark and a directory listing." }] },
    { type: "cta", t: "Start your accreditation", p: "Tell us about your institute and courses; we reply within two working days.", buttons: [B.accredit] },
  ] });

P.push({ path: "accreditation/institutional/", menu: "Accreditation", title: "Institutional Accreditation",
  meta: "Independent recognition of your institute's governance, quality, faculty and assessment. Use the CAP Accredited Institute mark.",
  hero: { eyebrow: "Accreditation", title: "Institutional Accreditation", intro: "Institutional accreditation recognises the institute as a whole: how it is run, how it teaches and how it protects the quality of its awards.", buttons: [B.accredit], art: "accredited" },
  blocks: [
    { type: "steps", h: "The Seven Standards We Evaluate", items: [{ t: "Governance, legal status and ethics" }, { t: "Quality assurance and continuous improvement" }, { t: "Faculty qualifications and development" }, { t: "Learner recruitment, support and welfare" }, { t: "Learning resources, facilities and digital platforms" }, { t: "Assessment integrity and record-keeping" }, { t: "Outcomes, feedback and impact" }] },
    { type: "bullets", h: "Benefits", items: ["Use of the CAP Accredited Institute mark on certificates, websites and marketing", "Listing in the public Directory of Accredited Institutes", "Faster review of every course you later submit for accreditation", "Access to the CAP-BPC toolkit, mapping templates and faculty development webinars", "Invitations to CAP events and partner networks"] },
    { type: "marks" },
  ] });

P.push({ path: "accreditation/course/", menu: "Accreditation", title: "Course Accreditation",
  meta: "Accredit your course at Associate, Professional or Senior level and give graduates a route to CAP membership and certification.",
  hero: { eyebrow: "Accreditation", title: "Course Accreditation", intro: "Course accreditation recognises a specific course: that it develops and assesses the CAP-BPC competencies at the level it claims.", buttons: [B.accredit] },
  blocks: [
    { type: "bullets", h: "What We Look For", items: ["All 10 CAP-BPC competencies addressed, with C1–C4 (Professional Ethos and Technical Mastery) developed and assessed at the target level", "At least 8 of the 10 competencies assessed at or above target", "A documented, current Body of Knowledge for the discipline, mapped to C3", "Valid, reliable assessment with marking criteria and moderation", "Faculty with proficiency at least one level above the level taught"] },
    { type: "table", h: "Course Levels", head: ["Level", "Matches", "Indicative learning hours"], rows: [["Associate", "CAP-BPC Associate profile", "60–120"], ["Professional", "CAP-BPC Professional profile", "120–200"], ["Senior", "CAP-BPC Senior profile", "150–250 incl. capstone"]] },
    { type: "cards", h: "Benefits for Your Learners", cols: 3, items: [
      { icon: "bi-award-fill", color: "amber", t: "A recognised certificate", p: "Carrying the CAP Accredited Course mark." },
      { icon: "bi-people-fill", color: "crimson", t: "CAP membership", p: "Eligibility to join as Associate, Professional or Fellow Member, by experience." },
      { icon: "bi-signpost-2-fill", color: "blue", t: "A route to certification", p: "A clear path to the CAP Professional Credential." },
    ] },
  ] });

P.push({ path: "accreditation/process/", menu: "Accreditation", title: "Accreditation Process",
  meta: "From enquiry to listing: the eight steps of CAP accreditation, what to submit and how long it takes.",
  hero: { eyebrow: "Accreditation", title: "The Accreditation Process", intro: "Eight clear steps from first enquiry to listing, typically 8–12 weeks from a complete application to decision." },
  blocks: [
    { type: "steps", items: [
      { t: "Enquiry", p: "A short online form; we confirm the right route and fee." }, { t: "Application", p: "Submit the application form, fee and core documents." },
      { t: "Self-evaluation and mapping", p: "Complete the self-evaluation report and the CAP-BPC mapping template." }, { t: "Documentary review", p: "CAP reviewers assess your submission and raise clarifications." },
      { t: "Evaluation visit", p: "On-site or online meetings with leaders, faculty and learners; a sample of assessed work." }, { t: "Decision", p: "Full accreditation, conditional accreditation with an action plan, or not accredited." },
      { t: "Certificate and listing", p: "Accreditation certificate, use of the mark and directory entry." }, { t: "Monitoring", p: "An annual return and full re-accreditation every three years." },
    ] },
    { type: "cta", t: "Ready to begin?", p: "Start with a short enquiry.", buttons: [B.accredit] },
  ] });

P.push({ path: "accreditation/standards/", menu: "Accreditation", title: "Standards and CAP-BPC Mapping",
  meta: "Accreditation Handbook, CAP-BPC Reference Guide and mapping templates for institutes preparing for CAP accreditation.",
  hero: { eyebrow: "Accreditation", title: "Standards and CAP-BPC Mapping", intro: "Everything you need to prepare your submission." },
  blocks: [
    { type: "downloads", items: [["Accreditation Handbook", "Standards, evidence and process for institutes"], ["CAP-BPC Reference Guide", "The full competency standard"], ["Self-Evaluation Template", "Your report against the seven institutional standards"], ["Course Mapping Template", "Where each competency is developed and assessed"]] },
    { type: "table", h: "Mapping in Brief", intro: "For each of the 10 competencies, show:", head: ["Column", "What to enter"], rows: [["Where developed", "The module or session that develops the competency"], ["How assessed", "The assessment instrument and level"], ["Evidence reference", "Where reviewers can find the evidence in your submission"]] },
  ] });

P.push({ path: "accreditation/apply/", menu: "Accreditation", title: "Accreditation Fees and Application",
  meta: "Request an accreditation quote and apply online for institutional or course accreditation with CAP.",
  hero: { eyebrow: "Accreditation", title: "Fees and Apply", intro: "Fees depend on accreditation type, number of courses and region. Request a quote and we will reply within two working days." },
  blocks: [
    { type: "form", h: "Accreditation Enquiry", fields: [["Institute name", "text"], ["Country", "text"], ["Contact name", "text"], ["Email", "email"], ["Accreditation type", "select", ["Institutional", "Course", "Both"]], ["Number of courses", "number"], ["Delivery mode", "select", ["Online", "In person", "Blended"]], ["Tell us about your institute", "textarea"]], button: "Request a Quote", note: "The full online application (organisation details, legal registration, courses, learner numbers, document uploads, declaration and payment) opens after your enquiry." },
  ] });

P.push({ path: "accreditation/directory/", menu: "Accreditation", title: "Directory of Accredited Institutes and Courses",
  meta: "Search CAP-accredited institutes and courses by country, discipline, level and delivery mode.",
  hero: { eyebrow: "Accreditation", title: "Directory of Accredited Institutes and Courses", intro: "Search CAP-accredited institutes and courses worldwide." },
  blocks: [ { type: "directory" } ] });

// ============================ PROFESSIONAL STANDARDS ============================
P.push({ path: "professional-standards/", menu: "Standards", title: "Professional Standards Services",
  meta: "CAP helps professional and certification bodies build credentials: competency frameworks, credential design and assessment, benchmarked to the CAP-BPC.",
  hero: { eyebrow: "Professional Standards", title: "Building Credentials People Can Trust", intro: "A credential is only as strong as the standard behind it. CAP helps professional bodies, certification bodies, industry associations, employers and training providers define the competence their credentials stand for, design credential levels and eligibility, and build fair, defensible assessments, benchmarked against the CAP-BPC and designed in line with ISO/IEC 17024.", buttons: [B.standards], art: "standards" },
  blocks: [
    { type: "table", h: "Who We Work With", head: ["Organisation", "Typical need"], rows: [["Professional bodies and associations", "Launch or modernise a professional designation for members"], ["Certification bodies", "Build a competence-based certification scheme or strengthen an existing one"], ["Employers and corporate academies", "Create internal credentials and career ladders tied to role profiles"], ["Training providers", "Turn a successful course into a recognised professional credential"], ["Government and sector agencies", "Set national or sector competency standards for a workforce"]] },
    { type: "cards", h: "Our Services", cols: 4, items: [
      { icon: "bi-diagram-3-fill", color: "blue", t: "Competency Frameworks and Bodies of Knowledge", p: "Define what practitioners must know and do, validated by practitioners.", href: "/professional-standards/frameworks/" },
      { icon: "bi-layers-fill", color: "teal", t: "Credential and Scheme Design", p: "Levels, eligibility, assessment rules, post-nominals and renewal.", href: "/professional-standards/credential-design/" },
      { icon: "bi-ui-checks-grid", color: "violet", t: "Assessment and Examination Development", p: "Blueprints, item banks, pass marks and rubrics.", href: "/professional-standards/assessment/" },
      { icon: "bi-patch-check-fill", color: "amber", t: "CAP-BPC Alignment Recognition", p: "Independent confirmation that your credential meets the CAP-BPC.", href: "/professional-standards/alignment/" },
    ] },
    { type: "cta", t: "Let's build your standard", p: "Tell us about your profession and your goals.", buttons: [B.standards] },
  ] });

P.push({ path: "professional-standards/frameworks/", menu: "Standards", title: "Competency Frameworks and Bodies of Knowledge",
  meta: "Practice analysis, competency framework design, Body of Knowledge development and validation for professional credentials.",
  hero: { eyebrow: "Professional Standards", title: "Competency Frameworks and Bodies of Knowledge", intro: "We build the foundation of your credential: a clear statement of what competent practice looks like in your profession." },
  blocks: [
    { type: "cards", h: "What We Do", cols: 2, items: [
      { icon: "bi-search", color: "blue", t: "Practice analysis", p: "Workshops, interviews and surveys with practitioners to find the tasks, knowledge and behaviours that matter most." },
      { icon: "bi-diagram-3-fill", color: "teal", t: "Framework design", p: "Domains, competencies, proficiency levels and behavioural indicators, using the CAP-BPC as the backbone and your discipline as the specialist layer." },
      { icon: "bi-book-half", color: "violet", t: "Body of Knowledge", p: "The topics, standards and references the profession must master, organised for teaching and assessment." },
      { icon: "bi-check2-all", color: "amber", t: "Validation", p: "Expert panel review and a practitioner survey to confirm relevance and importance." },
    ] },
    { type: "note", t: "You receive", p: "A published competency framework, a Body of Knowledge, a validation report and a one-page model." },
  ] });

P.push({ path: "professional-standards/credential-design/", menu: "Standards", title: "Credential and Certification Scheme Design",
  meta: "Design credential levels, eligibility, assessment and renewal, with scheme documentation following ISO/IEC 17024 principles.",
  hero: { eyebrow: "Professional Standards", title: "Credential and Certification Scheme Design", intro: "We design how your credential works, from entry to renewal, with scheme documentation that follows the principles of ISO/IEC 17024.", art: "iso" },
  blocks: [
    { type: "cards", h: "What We Do", cols: 3, items: [
      { icon: "bi-layers-fill", color: "blue", t: "Credential architecture", p: "Number of levels, titles, designations and post-nominals." },
      { icon: "bi-person-check-fill", color: "teal", t: "Eligibility rules", p: "Education, experience, training and ethics requirements for each level." },
      { icon: "bi-clipboard2-check-fill", color: "violet", t: "Assessment strategy", p: "Methods for each level and the award rule." },
      { icon: "bi-arrow-repeat", color: "amber", t: "Maintenance", p: "CPD requirements, renewal cycle, suspension and appeals." },
      { icon: "bi-file-earmark-text-fill", color: "crimson", t: "Scheme documentation", p: "Scheme document, candidate handbook, policies and governance, following ISO/IEC 17024 principles." },
      { icon: "bi-shield-check", color: "blue", t: "Impartiality set-up", p: "Committee structures and conflict-of-interest controls." },
    ] },
    { type: "note", t: "You receive", p: "A credential framework, a certification scheme document, a candidate handbook and a policy set." },
  ] });

P.push({ path: "professional-standards/assessment/", menu: "Standards", title: "Assessment and Examination Development",
  meta: "Exam blueprints, validated item banks, pass-mark setting and rubrics that measure professional competence fairly.",
  hero: { eyebrow: "Professional Standards", title: "Assessment and Examination Development", intro: "We build assessments that measure competence fairly and stand up to scrutiny." },
  blocks: [
    { type: "steps", h: "What We Do", items: [{ t: "Blueprints", p: "Weight each domain and competency." }, { t: "Item writing and review", p: "Scenario-based MCQs, case studies and practical tasks by trained subject experts." }, { t: "Pass-mark setting", p: "Recognised standard-setting methods such as the modified Angoff method." }, { t: "Rubrics", p: "Portfolio and interview rubrics tied to behavioural indicators." }, { t: "Analysis", p: "Item difficulty, discrimination and reliability after each sitting." }] },
    { type: "note", t: "You receive", p: "An assessment blueprint, a validated item bank, marking rubrics, a pass-mark report and an assessor guide." },
  ] });

P.push({ path: "professional-standards/alignment/", menu: "Standards", title: "CAP-BPC Alignment Recognition",
  meta: "Have your professional credential independently reviewed against the CAP-BPC and use the CAP-BPC Aligned mark.",
  hero: { eyebrow: "Professional Standards", title: "CAP-BPC Alignment Recognition", intro: "If your organisation already awards a professional credential, CAP can review it independently against the CAP-BPC. Credentials that meet the standard receive CAP-BPC Alignment Recognition for three years.", buttons: [B.standards], art: "aligned" },
  blocks: [
    { type: "steps", h: "How It Works", items: [{ t: "Submit", p: "Your credential framework, eligibility rules, assessments and governance documents." }, { t: "Map", p: "CAP maps your credential to the 10 competencies at the level it claims." }, { t: "Review", p: "A panel checks the evidence and reports any gaps." }, { t: "Recognise", p: "Credentials that meet the standard are recognised for three years." }] },
    { type: "cards", h: "Benefits", cols: 3, items: [
      { icon: "bi-patch-check-fill", color: "amber", t: "The CAP-BPC Aligned mark", p: "On the credential and its marketing." },
      { icon: "bi-list-check", color: "blue", t: "Public listing", p: "On the CAP website." },
      { icon: "bi-people-fill", color: "crimson", t: "Membership route", p: "Holders qualify for CAP membership under the credential route." },
    ] },
  ] });

P.push({ path: "professional-standards/how-we-work/", menu: "Standards", title: "How We Work",
  meta: "Six stages of every CAP professional standards engagement: discover, define, design, validate, launch, sustain.",
  hero: { eyebrow: "Professional Standards", title: "How We Work", intro: "Every engagement follows six stages, scaled to your project." },
  blocks: [
    { type: "steps", items: [{ t: "Discover", p: "Understand your profession, market and goals; agree the scope." }, { t: "Define", p: "Analyse practice; draft the competency framework and Body of Knowledge." }, { t: "Design", p: "Design credential levels, eligibility and assessments." }, { t: "Validate", p: "Test with experts and practitioners; set pass marks." }, { t: "Launch", p: "Publish documents, train assessors and run the first cohort." }, { t: "Sustain", p: "Review results, refresh content and renew standards regularly." }] },
    { type: "bullets", h: "Typical Engagements (illustrations)", items: ["A national HR association launching a three-level designation", "A certification body moving from course-based to competence-based certification", "A bank creating an internal credential for branch managers"] },
    { type: "form", h: "Discuss Your Project", fields: [["Organisation", "text"], ["Profession or sector", "text"], ["Current credential, if any", "text"], ["Your goals", "textarea"], ["Timeline", "select", ["Within 3 months", "3–6 months", "6–12 months", "Not decided"]], ["Email", "email"]], button: "Send Enquiry" },
  ] });

// ============================ MEMBERSHIP ============================
P.push({ path: "membership/", menu: "Membership", title: "CAP Professional Membership",
  meta: "Join CAP as an Associate, Professional or Fellow Member. Open to graduates of CAP-accredited courses and holders of recognised professional credentials.",
  hero: { eyebrow: "Membership", title: "Join a Global Professional Community", intro: "CAP membership recognises your professional standing and connects you with professionals in 43 countries who share one standard of competence. If you have completed a CAP-accredited course, or hold a professional credential from a recognised certification body, you can join. Your experience decides your category.", buttons: [B.join, B.eligibility], art: "tiers" },
  blocks: [
    { type: "cards", h: "Two Ways In", cols: 2, items: [
      { icon: "bi-mortarboard-fill", color: "teal", t: "You completed a CAP-accredited course", p: "Graduates of any course accredited by CAP, at any level, can join." },
      { icon: "bi-award-fill", color: "violet", t: "You hold a recognised professional credential", p: "Holders of a current credential from any recognised certification body can join, whatever their discipline." },
    ] },
    { type: "tiers", h: "Three Membership Categories" },
    { type: "table", h: "Member Benefits", head: ["Benefit", "Associate", "Professional", "Fellow"], rows: [
      ["Post-nominal letters", "AMCAP", "MCAP", "FCAP"], ["Digital membership certificate and badge", "✓", "✓", "✓"], ["Listing in the public member register", "✓", "✓", "✓"],
      ["CPD webinars, resource library and Member Portal", "✓", "✓", "✓"], ["Discounts on CAP credentials, events and publications", "✓", "✓", "✓"],
      ["Mentoring programme", "Mentee", "Mentee or mentor", "Mentor"], ["Invitations to act as reviewer or assessor", "—", "✓", "✓"],
      ["Voting rights at general meetings", "—", "✓", "✓"], ["Eligibility for CAP councils and committees", "—", "—", "✓"], ["Fellows' Circle events and speaking opportunities", "—", "—", "✓"],
    ] },
    { type: "cta", t: "Find your category in one minute", p: "Answer three questions to see which category you qualify for.", buttons: [["Check Your Eligibility", "/membership/eligibility/", "gold"], B.join] },
  ] });

const memberPage = (k) => {
  const M = {
    "associate-member": { name: "Associate Member", pn: "AMCAP", idx: 0, intro: "Associate Membership is for professionals at the start of their career who have shown their commitment through a CAP-accredited course or a recognised professional credential.", exp: "Less than 3 years of relevant professional experience (no minimum)", extra: [], evidence: "Course completion certificate or credential certificate, CV, photo ID.", next: "Upgrade to Professional Member once you reach 3 years' relevant experience." },
    "professional-member": { name: "Professional Member", pn: "MCAP", idx: 1, intro: "Professional Membership is for established professionals who practise independently and take responsibility for their work.", exp: "3 years or more, and less than 10 years, of relevant professional experience", extra: ["Experience confirmed by an employer letter or reference"], evidence: "Course or credential certificate, CV, employer letter or reference, photo ID.", next: "Apply for Fellowship once you have 10 years' experience, including 5 in senior roles, and a record of contribution to your profession." },
    "fellow-member": { name: "Fellow Member", pn: "FCAP", idx: 2, intro: "Fellowship is CAP's highest membership category. It recognises senior professionals who lead, shape their organisations and give back to their profession.", exp: "10 years or more of relevant professional experience, of which at least 5 in senior, leadership or expert roles", extra: ["Evidence of significant contribution in at least two of: leading a function or organisation; published work or conference speaking; teaching, mentoring or examining; service to a professional body or standards work; a notable innovation adopted by others", "Two referees, at least one a Fellow of CAP or a senior professional of comparable standing", "Review by the Certification and Membership Committee, which may invite you to a short interview"], evidence: "Course or credential certificate, detailed CV, a 500-word contribution statement, two references, photo ID.", next: "Fellows are eligible to serve on CAP councils and committees and to mentor members." },
  }[k];
  return { path: `membership/${k}/`, menu: "Membership", title: `${M.name} (${M.pn})`,
    meta: `${M.name} (${M.pn}) of Cambridge Academy of Professionals: eligibility, evidence, benefits and how to join.`,
    hero: { eyebrow: "Membership", title: `${M.name} · ${M.pn}`, intro: M.intro, buttons: [B.join, B.eligibility], tier: M.idx },
    blocks: [
      { type: "cards", h: "Eligibility", intro: "You must meet all of the following.", cols: 1, items: [
        { icon: "bi-1-circle-fill", color: "teal", t: "A qualifying route", p: "Completed a CAP-accredited course, OR holds a current professional credential from a recognised certification body." },
        { icon: "bi-2-circle-fill", color: "blue", t: "Relevant experience", p: M.exp + "." },
        ...M.extra.map((e, i) => ({ icon: `bi-${i + 3}-circle-fill`, color: "violet", t: "Additional requirement", p: e + "." })),
        { icon: `bi-${M.extra.length + 3}-circle-fill`, color: "amber", t: "Professional conduct", p: "A signed declaration to follow the CAP Code of Professional Conduct." },
      ] },
      { type: "note", t: "Evidence to upload", p: M.evidence },
      { type: "note", t: "Your next step", p: M.next, tone: "gold" },
      { type: "cta", t: `Become ${M.name === "Associate Member" ? "an" : "a"} ${M.name}`, p: "Apply online in about 15 minutes.", buttons: [B.join] },
    ] };
};
P.push(memberPage("associate-member"), memberPage("professional-member"), memberPage("fellow-member"));

P.push({ path: "membership/eligibility/", menu: "Membership", title: "Membership Eligibility and Routes",
  meta: "Two routes in, three categories by experience. Check which CAP membership category you qualify for.",
  hero: { eyebrow: "Membership", title: "Eligibility and Routes", intro: "Eligibility works in two steps. First you show that you qualify through one of two routes. Then your verified experience sets your category." },
  blocks: [
    { type: "checker" },
    { type: "table", h: "Step 1: Meet One Qualifying Route", head: ["Route", "Who qualifies", "Evidence"], rows: [["A. CAP-accredited course", "Anyone who has completed a course accredited by CAP, at any level", "Completion certificate from the accredited institute"], ["B. Recognised professional credential", "Anyone holding a current professional credential from a recognised certification body, in any discipline", "Credential certificate and verification link or number"]] },
    { type: "note", t: "What counts as a recognised certification body?", p: "A body whose certification of persons is accredited by a national accreditation body or a recognised international accreditation organisation (for example, against ISO/IEC 17024); a chartered, statutory or long-established professional body; a body whose credential holds CAP-BPC Alignment Recognition; or another body accepted by CAP's Certification and Membership Committee after review. CAP Professional Credential holders qualify automatically." },
    { type: "table", h: "Step 2: Your Experience Sets Your Category", head: ["Relevant professional experience", "Category", "Extra requirement"], rows: [["Less than 3 years", "Associate Member (AMCAP)", "None"], ["3 years to less than 10 years", "Professional Member (MCAP)", "Experience confirmed by employer letter or reference"], ["10 years or more, incl. 5 in senior roles", "Fellow Member (FCAP)", "Contribution in two areas, two referees, committee review"]] },
    { type: "bullets", h: "How We Count Experience", items: ["Relevant means professional-level work in the discipline of your course or credential, or a closely related field.", "Full-time equivalent: part-time work counts pro rata.", "A relevant master's or doctoral degree may count as up to one year of experience.", "Experience is verified from your CV and an employer letter or reference."] },
    { type: "table", h: "Examples", head: ["Applicant", "Route", "Experience", "Category"], rows: [["Completed a CAP-accredited HR course", "A", "2 years as HR officer", "Associate Member"], ["Holds a project management credential from an accredited certification body", "B", "6 years leading projects", "Professional Member"], ["Holds an accounting credential; finance director; mentors and serves on her association's council", "B", "15 years, 7 as director", "Fellow Member"]] },
  ] });

P.push({ path: "membership/apply/", menu: "Membership", title: "How to Apply for Membership",
  meta: "Apply online for CAP membership: check eligibility, upload evidence, pay and receive your certificate.",
  hero: { eyebrow: "Membership", title: "How to Apply", intro: "Apply online in about 15 minutes. Most applications are confirmed within 10 working days." },
  blocks: [
    { type: "steps", items: [{ t: "Check eligibility", p: "Use the online checker." }, { t: "Create your account", p: "Open your Member Portal account." }, { t: "Complete the application", p: "Choose your qualifying route." }, { t: "Upload evidence", p: "See the checklist below." }, { t: "Pay", p: "Pay the first year's membership fee." }, { t: "Verification", p: "We confirm your category, normally within 10 working days; Fellowship follows the next committee meeting." }, { t: "Welcome", p: "Receive your welcome pack, digital certificate and badge." }] },
    { type: "bullets", h: "Document Checklist", items: ["Photo ID", "Course completion certificate or credential certificate", "CV", "Employer letter or reference (Professional and Fellow)", "Contribution statement and two references (Fellow)", "Signed Code of Conduct declaration"] },
    { type: "note", t: "Fees", p: "An annual fee per category, with regional bands. [Insert fee schedule once confirmed.]" },
    { type: "cta", t: "Start your application", p: "Create your Member Portal account to begin.", buttons: [["Start Application", "#", "gold"], B.eligibility] },
  ] });

P.push({ path: "membership/upgrade/", menu: "Membership", title: "Upgrading Your Membership",
  meta: "Move from Associate to Professional Member, or from Professional Member to Fellow, as your experience grows.",
  hero: { eyebrow: "Membership", title: "Upgrading Your Membership", intro: "As your experience grows, so does your membership.", tier: 1 },
  blocks: [
    { type: "cards", cols: 2, items: [
      { icon: "bi-arrow-up-right-circle-fill", color: "blue", t: "Associate to Professional", p: "Apply once you reach 3 years' relevant experience, with an updated CV and an employer letter. No new route evidence is needed." },
      { icon: "bi-stars", color: "amber", t: "Professional to Fellow", p: "Apply once you meet the Fellowship requirements, with your contribution statement and two references." },
    ] },
    { type: "note", t: "When upgrades take effect", p: "From the date of approval; the fee difference is charged pro rata." },
  ] });

P.push({ path: "membership/code-of-conduct/", menu: "Membership", title: "Code of Professional Conduct",
  meta: "The CAP Code of Professional Conduct and the obligations of members and credential holders.",
  hero: { eyebrow: "Membership", title: "Code of Professional Conduct", intro: "Every member and credential holder agrees to uphold the CAP Code of Professional Conduct." },
  blocks: [
    { type: "bullets", h: "Member Obligations", items: ["Act with integrity, competence and respect, and in the public interest.", "Keep your knowledge current: recommended CPD of 15 hours a year (Associate), 20 (Professional) and 25 (Fellow), recorded in the Member Portal.", "Renew your membership every year and keep your details up to date.", "Use post-nominal letters only while in good standing.", "Breaches are handled under the Disciplinary Procedure, with a right of appeal."] },
    { type: "downloads", items: [["CAP Code of Professional Conduct", "PDF"]] },
  ] });

// ============================ RESOURCES & UTILITY ============================
P.push({ path: "news/", menu: "Resources", title: "News and Insights",
  meta: "News and insights on professional standards, accreditation, certification and careers from Cambridge Academy of Professionals.",
  hero: { eyebrow: "Resources", title: "News and Insights", intro: "Updates on professional standards, accreditation and careers from CAP and our network." },
  blocks: [ { type: "news", items: [["Standards and CAP-BPC", "Introducing the CAP-BPC: 10 Competencies for the Complete Professional"], ["Certification", "What ISO/IEC 17024 Alignment Means for Your Credential"], ["Accreditation", "Five Questions Every Institute Should Ask Before Accreditation"], ["Membership", "Associate, Professional or Fellow: Which Membership Is Right for You?"], ["Professional Standards", "What Makes a Professional Credential Trustworthy?"], ["Careers and Skills", "Data, Digital and AI Fluency: A Core Competency for Every Profession"]] } ] });

P.push({ path: "resources/publications/", menu: "Resources", title: "Publications and Downloads",
  meta: "Download the CAP-BPC Reference Guide, Accreditation Handbook, Membership Guide and Code of Professional Conduct.",
  hero: { eyebrow: "Resources", title: "Publications and Downloads", intro: "Standards, handbooks and guides for professionals, institutes and partners." },
  blocks: [ { type: "downloads", items: [["CAP-BPC Reference Guide", "Everyone"], ["ISO/IEC 17024 Certification Scheme Summary", "Candidates and employers"], ["Accreditation Handbook", "Institutes"], ["Course Mapping Template", "Institutes"], ["Professional Standards Services Brochure", "Professional and certification bodies"], ["Membership Guide", "Professionals"], ["Code of Professional Conduct", "Members and credential holders"]] } ] });

P.push({ path: "events/", menu: "Resources", title: "Events and Webinars",
  meta: "Upcoming CAP webinars, conferences and member events.",
  hero: { eyebrow: "Resources", title: "Events and Webinars", intro: "Learn, connect and contribute to your profession." },
  blocks: [ { type: "cards", cols: 3, items: [
    { icon: "bi-camera-video-fill", color: "blue", t: "CAP-BPC in Practice", p: "Monthly webinar on applying a competency in real work. Online." },
    { icon: "bi-mortarboard-fill", color: "teal", t: "Accreditation Clinic", p: "Quarterly session for institutes preparing their submission. Online." },
    { icon: "bi-stars", color: "amber", t: "Fellows' Circle", p: "Annual gathering of CAP Fellows. Venue to be announced." },
  ] }, { type: "text", h: "Upcoming Dates", p: ["Add event dates, registration links and filters (online, in person, region) here."] } ] });

P.push({ path: "faqs/", menu: "Resources", title: "Frequently Asked Questions",
  meta: "Answers on the CAP-BPC, ISO/IEC 17024 alignment, accreditation, membership categories, credentials and verification.",
  hero: { eyebrow: "Resources", title: "Frequently Asked Questions", intro: "Quick answers about the CAP-BPC, certification, accreditation and membership." },
  blocks: [ { type: "faq", items: [
    ["Is Cambridge Academy of Professionals registered in the UK?", "Yes. CAP is a UK-registered professional body. Our company details are shown in the footer of every page."],
    ["What does ISO/IEC 17024-aligned mean?", "ISO/IEC 17024 is the international standard for bodies that certify persons. Our certification scheme is designed and operated in line with its requirements for impartiality, valid assessment, independent decisions, confidentiality, recertification and appeals."],
    ["What is the CAP-BPC?", "CAP's Body of Professional Competency: 10 competencies in 5 domains that every accredited course, credential and member is measured against."],
    ["Can my institute accredit just one course?", "Yes. Course accreditation and institutional accreditation are separate; you can start with one course."],
    ["Who can become a CAP member?", "Anyone who has completed a CAP-accredited course, or holds a current professional credential from a recognised certification body."],
    ["How is my membership category decided?", "By your relevant professional experience: under 3 years Associate, 3 to under 10 years Professional, 10+ years with senior roles and contribution Fellow."],
    ["Do I need a CAP credential to join?", "No. Membership and the CAP Professional Credential are separate; many professionals hold both."],
    ["Can CAP help us create our own credential?", "Yes. Our Professional Standards services cover competency frameworks, credential design and assessment development."],
    ["How do employers check a member or credential holder?", "Through the free Verify page."],
    ["Is everything online?", "Yes. Applications, reviews, assessments and membership are all handled online."],
  ] } ] });

P.push({ path: "verify/", menu: null, title: "Verify a Member, Credential or Accredited Institute",
  meta: "Free online check of CAP members, credential holders and accredited institutes.",
  hero: { eyebrow: "Verify", title: "Verify a CAP Member, Credential or Accredited Institute", intro: "Employers, institutes and the public can confirm status in seconds, free of charge." },
  blocks: [ { type: "verify" } ] });

P.push({ path: "contact/", menu: null, title: "Contact Cambridge Academy of Professionals",
  meta: "Questions about accreditation, standards services, certification or membership? Contact CAP-UK; we reply within two working days.",
  hero: { eyebrow: "Contact", title: "Talk to Cambridge Academy of Professionals", intro: "We reply within two working days." },
  blocks: [ { type: "contact" } ] });

P.push({ path: "policies/", menu: null, title: "Policies",
  meta: "Policies of Cambridge Academy of Professionals: privacy, terms, impartiality, complaints and appeals, and use of marks.",
  hero: { eyebrow: "Policies", title: "Policies and Legal Information", intro: "Our policies explain how we protect your data, keep our decisions impartial and handle complaints and appeals." },
  blocks: [ { type: "table", head: ["Policy", "Covers"], rows: [
    ["Privacy Policy", "Data collected for applications, membership, assessments and the public registers; UK GDPR rights"], ["Cookie Policy", "Cookie categories and consent"], ["Terms of Use", "Website use, intellectual property in the CAP-BPC, governing law (England and Wales)"],
    ["Certification Scheme Rules", "Application, assessment, award, surveillance, recertification, suspension and withdrawal"], ["Impartiality and Conflict of Interest Statement", "How CAP keeps training, accreditation, certification and membership decisions separate"],
    ["Complaints and Appeals Policy", "How to complain or appeal, stages, independence and response times"], ["Confidentiality and Examination Security", "Protection of candidate information and examination materials"],
    ["Membership Terms and Disciplinary Procedure", "Admission, categories, renewal, conduct and discipline"], ["Use of Logo, Marks and Post-nominals", "Correct use of AMCAP, MCAP, FCAP, credential designations and CAP marks"],
    ["Equality, Diversity and Reasonable Adjustments", "Fair access and support"], ["Accessibility Statement", "WCAG 2.2 AA target and alternative formats"],
  ] }, { type: "note", t: "Note for the CAP team", p: "Have each policy reviewed by a UK solicitor and link its PDF from this table before launch." } ] });

module.exports = { ORG, NAV, PAGES: P };
