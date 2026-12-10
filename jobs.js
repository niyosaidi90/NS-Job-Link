// NS Job Link — Job listings data
// ─────────────────────────────────────────────────────────────────────────────
// REGION VALUES: "Rwanda" | "Remote/International"
// To add a job: copy a block, paste before the closing ]; and update all fields.
// To remove: delete the entire { ... } block including the trailing comma.
// To edit:   find by title or id and change the values directly.
// ─────────────────────────────────────────────────────────────────────────────

const JOBS_DATA = [

  // ── RWANDA JOBS ──────────────────────────────────────────────────────────

  {
    "id": 1,
    "title": "RISE Learning Facilitator (637 Places)",
    "company": "Ministry of Education / UNICEF / Mastercard Foundation",
    "initials": "RS",
    "logo": "green",
    "department": "Education & Youth",
    "region": "Rwanda",
    "location": "All 30 Districts, Rwanda",
    "type": "Internship",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 1 Dec 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://rise.dotrust.org",
    "description": "The RISE (Resilience In Secondary Education) programme is recruiting 637 Learning Facilitators across all 30 districts of Rwanda to support out-of-school youth in their home sectors. Facilitators receive a monthly stipend, blended learning training, and a certificate on completion. Deadline: 14 December 2026.",
    "responsibilities": [
      "Support out-of-school youth in assigned home sector through blended learning.",
      "Facilitate learning sessions and mentor young people in the community.",
      "Track learner progress and report to programme coordinators.",
      "Participate in training and coaching sessions provided by the programme."
    ],
    "requirements": [
      "Bachelor's degree (A0) in Education or related field; A1 in Education with teaching experience considered.",
      "Aged 21–35 and living in the sector you are applying for.",
      "Fluent in Kinyarwanda and English with good digital skills.",
      "Have CV, degree certificate, and ID ready (PDF or photo, max 5 MB each). Young women, youth with disabilities and refugees are strongly encouraged to apply."
    ],
    "benefits": [
      "Monthly stipend provided",
      "Certificate on completion",
      "Training and coaching in blended learning",
      "Opportunity to mentor youth in your own community"
    ]
  },

  {
    "id": 2,
    "title": "ICT Teacher (A0)",
    "company": "Rwanda TVET Board (RTB)",
    "initials": "RT",
    "logo": "blue",
    "department": "Technical & Vocational Education",
    "region": "Rwanda",
    "location": "Rwanda (Assigned TVET School)",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 30 Nov 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://erecruitment.rw",
    "description": "Deliver quality ICT training in a TVET school under Rwanda TVET Board. Prepare pedagogical documents, facilitate practical learning, conduct assessments, and maintain equipment to international standards. Level 6.II — Deadline: 8 December 2026.",
    "responsibilities": [
      "Prepare pedagogical documents and deliver training as per module outcomes.",
      "Conduct formative and summative assessments and provide timely feedback to students.",
      "Maintain tools, equipment, and consumables required for practical training sessions.",
      "Collaborate with industry partners to keep training relevant to labour market needs and develop student portfolios."
    ],
    "requirements": [
      "Bachelor's of Technology in Information Technology.",
      "0 years of relevant experience required — fresh graduates are welcome.",
      "Knowledge of TVET system and practical teaching methodology.",
      "Verbal and written communication skills in English. Psychometric Test + Written exam required."
    ],
    "benefits": [
      "Government salary scale (Level 6.II)",
      "RSSB pension and health insurance",
      "Statutory public service benefits",
      "Professional development through Rwanda TVET Board"
    ]
  },

  {
    "id": 3,
    "title": "IT Technician",
    "company": "Rwanda TVET Board (RTB)",
    "initials": "RT",
    "logo": "dark",
    "department": "Technical Support",
    "region": "Rwanda",
    "location": "Rwanda (Assigned TVET School)",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 30 Nov 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://erecruitment.rw",
    "description": "Support and maintain the school's computer systems, networks, and digital learning infrastructure to ensure uninterrupted ICT services for students and staff at a Rwanda TVET school. Level 8.II — Deadline: 8 December 2026.",
    "responsibilities": [
      "Support and maintain computer systems, networks, printers, and devices.",
      "Manage user accounts, system security, and data protection.",
      "Support teaching and learning through ICT tools and e-learning systems.",
      "Maintain ICT inventory, documentation, and provide training and guidance to staff."
    ],
    "requirements": [
      "Advanced Diploma in Software Engineering, Computer Science, BIT, Computer Application, or ICT.",
      "0 years of relevant experience required — fresh graduates welcome.",
      "Knowledge of ICT equipment specifications and e-learning tools.",
      "High integrity, confidentiality, and teamwork skills. Psychometric Test + Written exam required."
    ],
    "benefits": [
      "Government salary scale (Level 8.II)",
      "RSSB pension and health insurance",
      "Statutory public service benefits",
      "Supportive school ICT environment"
    ]
  },

  {
    "id": 4,
    "title": "Communication and Mass Education Specialist",
    "company": "National Child Development Agency (NCD)",
    "initials": "NC",
    "logo": "orange",
    "department": "Communications",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Contract",
    "workplace": "On-site",
    "experience": "Intermediate",
    "posted": "Posted 3 Dec 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://erecruitment.rw",
    "description": "Lead communications and mass education initiatives for the National Child Development Agency, managing web and social media presence, press relations, and community awareness on Early Childhood Development (ECD). Level 3.II — Deadline: 11 December 2026.",
    "responsibilities": [
      "Update NCD website and social media accounts (Twitter, Facebook, Flickr).",
      "Develop and implement the NCD Communication Strategy.",
      "Ensure media coverage of NCD activities including TV, photo, and web content.",
      "Prepare quarterly and annual communications and activity reports."
    ],
    "requirements": [
      "Bachelor's in Communication, Journalism, or Media with 3 years experience; or Master's with 1 year experience.",
      "Fluency in Kinyarwanda, English, and/or French; Swahili is an advantage.",
      "Strong communication, problem-solving, and decision-making skills.",
      "Psychometric Test + Written + Oral exam required. Reports to Director General."
    ],
    "benefits": [
      "Contract employment with NCD (Level 3.II)",
      "RSSB-eligible benefits",
      "Government health coverage",
      "Career growth in national child development sector"
    ]
  },

  {
    "id": 5,
    "title": "Director of Administration and Financial Unit",
    "company": "Special Guarantee Fund (SGF)",
    "initials": "SG",
    "logo": "purple",
    "department": "Finance & Administration",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Contract",
    "workplace": "On-site",
    "experience": "Experienced",
    "posted": "Posted 3 Dec 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://erecruitment.rw",
    "description": "Lead and supervise the Administration and Financial Unit of the Special Guarantee Fund, overseeing financial management, budget preparation, audit, personnel policies, and regulatory compliance. Level 3.II — Deadline: 11 December 2026.",
    "responsibilities": [
      "Coordinate and supervise unit activities and ensure financial and personnel policies are implemented.",
      "Prepare quarterly, semester, and annual financial reports and investment plans.",
      "Manage budget preparation, accounts reconciliation, and outstanding debt recovery.",
      "Supervise audit of insurance premiums and evaluate staff under supervision."
    ],
    "requirements": [
      "Bachelor's in Accounting, Finance, or Management with Finance specialization (3 years experience); or ACCA/CPA qualification.",
      "Knowledge of Rwanda Public Financial Law and SMART IFMIS system.",
      "Leadership, planning, organizational, and budgeting skills.",
      "Fluent in Kinyarwanda, English, and/or French. Psychometric Test + Written + Oral exam required."
    ],
    "benefits": [
      "Senior contract position (Level 3.II)",
      "Competitive government remuneration",
      "RSSB pension and health insurance",
      "Strategic leadership role in national financial institution"
    ]
  },

  // ── REMOTE / INTERNATIONAL JOBS ──────────────────────────────────────────

  {
    "id": 6,
    "title": "Marketing Director",
    "company": "micro1",
    "initials": "M1",
    "logo": "blue",
    "department": "Marketing Strategy",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Experienced",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 0,
    "salaryMax": 0,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://micro1.ai/",
    "description": "Contribute your strategic marketing expertise to an AI training project. Develop realistic marketing scenarios and evaluate AI-generated outputs related to marketing strategy, brand positioning, campaign planning, budget allocation, and business growth.",
    "responsibilities": [
      "Develop realistic marketing tasks and scenarios based on professional experience.",
      "Create and evaluate comprehensive marketing strategies aligned with revenue objectives.",
      "Assess brand positioning, go-to-market strategies, and multichannel campaigns.",
      "Provide structured feedback on AI-generated outputs focusing on strategic accuracy and commercial relevance."
    ],
    "requirements": [
      "Professional experience in marketing leadership, strategy, brand management, or commercial marketing.",
      "Experience leading marketing teams, initiatives, or cross-functional projects.",
      "Strong understanding of marketing performance metrics and commercial objectives.",
      "Strong analytical, communication, and written skills."
    ],
    "benefits": [
      "Fully remote — work on your own schedule",
      "Competitive contractor compensation",
      "Engage with cutting-edge AI development",
      "Part-time and flexible hours"
    ]
  },

  {
    "id": 7,
    "title": "Rubrics Expert – Generalist",
    "company": "Mercor",
    "initials": "MC",
    "logo": "purple",
    "department": "AI Evaluation",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Experienced",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 85,
    "salaryMax": 110,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://mercor.com/",
    "description": "Build evaluation tasks testing how well AI models handle everyday professional work — finding and reconciling information scattered across chats, emails, meeting notes, and files, and turning it into a finished deliverable a colleague would actually use. Must be available 25+ hours per week.",
    "responsibilities": [
      "Write realistic professional task requests inside simulated company environments.",
      "Build golden answers and artifacts (slide decks, memos, spreadsheet models) for each task.",
      "Map where every supporting fact lives in the simulated environment.",
      "Author grading rubrics that a model's output is scored against, with criteria a correct answer cannot miss."
    ],
    "requirements": [
      "Bachelor's degree or higher.",
      "Background in consulting, professional services, finance, or comparable generalist role.",
      "Fluent English and real working fluency building slide decks, memos, and spreadsheet models.",
      "Available 25+ hours per week and able to start immediately. Payments weekly via Stripe or Wise."
    ],
    "benefits": [
      "$85–$110 per hour",
      "Weekly payments via Stripe or Wise",
      "Fully remote — work on your own schedule",
      "Contribute to frontier AI model development"
    ]
  },

  {
    "id": 8,
    "title": "Rubrics Expert – Technology & Software",
    "company": "Mercor",
    "initials": "MC",
    "logo": "dark",
    "department": "AI Evaluation – Tech Track",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Experienced",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 80,
    "salaryMax": 120,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://mercor.com/",
    "description": "Build evaluation tasks covering the technology and software track: engineering and release management work such as service levels, release risk and defect severity. Write realistic scenarios and author weighted rubrics that frontier AI models are graded against. Must be available 25+ hours per week.",
    "responsibilities": [
      "Write scenarios and requests as a real technical colleague would send them.",
      "Carry out the work yourself to produce the finished deliverable.",
      "Document the reasoning path you took to reach your answer.",
      "Author a weighted rubric including criteria a correct deliverable cannot get wrong."
    ],
    "requirements": [
      "Bachelor's degree or higher with professional experience in technology strategy, product management, program management, or engineering.",
      "Fluent English.",
      "Available 25+ hours per week and able to start immediately.",
      "Tasks must be hard enough that frontier AI models still fail them. Payments weekly via Stripe or Wise."
    ],
    "benefits": [
      "$80–$120 per hour",
      "Weekly payments via Stripe or Wise",
      "Fully remote — work on your own schedule",
      "Collaborate with leading AI researchers"
    ]
  },

  {
    "id": 9,
    "title": "Marketing Analytics Lead",
    "company": "micro1",
    "initials": "M1",
    "logo": "green",
    "department": "Marketing Analytics",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Intermediate",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 20,
    "salaryMax": 50,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://micro1.ai/",
    "description": "Support an AI training project by developing realistic marketing analytics tasks and evaluating how AI systems interpret performance data, measure campaign effectiveness, and translate insights into actionable business recommendations.",
    "responsibilities": [
      "Develop realistic marketing analytics and performance measurement tasks.",
      "Analyse and evaluate marketing data across channels, campaigns, and content.",
      "Identify inconsistencies and gaps across marketing data sources.",
      "Evaluate AI-generated reports and insights for analytical accuracy and commercial relevance."
    ],
    "requirements": [
      "Professional experience in marketing analytics, performance measurement, digital marketing, or content marketing.",
      "Hands-on experience analysing marketing performance and translating data into recommendations.",
      "Understanding of marketing KPIs, attribution, or campaign effectiveness.",
      "Experience with GA4, Google Search Console, or similar tools preferred."
    ],
    "benefits": [
      "$20–$50 per hour",
      "Fully remote and flexible hours",
      "Part-time contractor engagement",
      "AI training project with leading data lab"
    ]
  },

  {
    "id": 10,
    "title": "Growth Marketing Manager",
    "company": "micro1",
    "initials": "M1",
    "logo": "orange",
    "department": "Growth & Lifecycle Marketing",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Intermediate",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 20,
    "salaryMax": 40,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://micro1.ai/",
    "description": "Contribute your growth marketing expertise to an AI training project. Develop realistic growth marketing tasks and evaluate AI-generated strategies related to customer acquisition, conversion, lifecycle marketing, and retention.",
    "responsibilities": [
      "Develop realistic growth marketing tasks and scenarios based on professional workflows.",
      "Create and evaluate customer acquisition, activation, conversion, and retention strategies.",
      "Assess customer journeys, onboarding sequences, and automated marketing campaigns.",
      "Provide structured feedback on AI-generated marketing strategies and commercial reasoning."
    ],
    "requirements": [
      "Professional experience in growth marketing, lifecycle marketing, CRM, or email marketing.",
      "Hands-on experience developing or optimising marketing campaigns.",
      "Understanding of marketing funnels, conversion metrics, or customer retention.",
      "Experience with Braze, Iterable, Marketo, or Klaviyo preferred."
    ],
    "benefits": [
      "$20–$40 per hour",
      "Fully remote and flexible hours",
      "Part-time contractor engagement",
      "Contribute to AI model training"
    ]
  },

  {
    "id": 11,
    "title": "Social and Community Lead",
    "company": "micro1",
    "initials": "M1",
    "logo": "pink",
    "department": "Social Media & Community",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Contract",
    "workplace": "Remote",
    "experience": "Intermediate",
    "posted": "Posted 4 Dec 2026",
    "salaryMin": 20,
    "salaryMax": 35,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://micro1.ai/",
    "description": "Apply your social media, community management, and influencer marketing expertise to an AI training project. Develop realistic marketing scenarios and evaluate how AI systems approach brand communication, audience engagement, and creator partnerships.",
    "responsibilities": [
      "Develop realistic tasks and scenarios related to social media management and creator partnerships.",
      "Create and evaluate branded social media content and audience communication strategies.",
      "Assess community management workflows, response priorities, and escalation decisions.",
      "Review AI-generated outputs for brand alignment, communication quality, and commercial reasoning."
    ],
    "requirements": [
      "Professional experience in social media management, community management, or influencer marketing.",
      "Hands-on experience managing branded social channels or creator relationships.",
      "Strong communication and written skills.",
      "Ability to evaluate marketing decisions and explain reasoning clearly."
    ],
    "benefits": [
      "$20–$35 per hour",
      "Fully remote and flexible hours",
      "Part-time contractor engagement",
      "AI model training project"
    ]
  }

];
