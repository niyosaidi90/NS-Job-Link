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
    "title": "ICT Officer",
    "company": "Rwanda Development Board (RDB)",
    "initials": "RD",
    "logo": "blue",
    "department": "Digital Transformation",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Intermediate",
    "posted": "Posted 20 Nov 2026",
    "salaryMin": 800000,
    "salaryMax": 1200000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20ICT%20Officer%20at%20RDB",
    "description": "Support the digital transformation agenda of Rwanda Development Board by managing ICT systems, networks, and enterprise software used across all RDB departments.",
    "responsibilities": [
      "Maintain and support ICT infrastructure including servers, networks, and workstations.",
      "Provide first- and second-level technical support to staff across departments.",
      "Assist with implementation of new software systems and digital tools.",
      "Ensure data security, backup procedures, and system documentation are up to date."
    ],
    "requirements": [
      "Bachelor's degree in Computer Science, IT, or related field.",
      "2+ years of experience in ICT support or systems administration.",
      "Knowledge of networking, Windows Server, and enterprise software.",
      "Strong communication skills in English and Kinyarwanda."
    ],
    "benefits": [
      "Government health insurance coverage",
      "Pension contributions (RSSB)",
      "Professional development training",
      "Transport allowance"
    ]
  },

  {
    "id": 2,
    "title": "Finance Officer",
    "company": "Imbuto Foundation",
    "initials": "IF",
    "logo": "green",
    "department": "Finance & Administration",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Intermediate",
    "posted": "Posted 19 Nov 2026",
    "salaryMin": 700000,
    "salaryMax": 1000000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20Finance%20Officer%20at%20Imbuto",
    "description": "Manage day-to-day financial operations including budgeting, accounting, and donor reporting for a leading Rwandan foundation focused on youth and women empowerment.",
    "responsibilities": [
      "Prepare monthly financial reports and donor accountability statements.",
      "Process payments, invoices, and petty cash management.",
      "Support annual audit preparation and work with external auditors.",
      "Monitor project budgets and flag variances to management."
    ],
    "requirements": [
      "Bachelor's degree in Accounting, Finance, or Business Administration.",
      "CPA or ACCA qualification (or in progress) is an advantage.",
      "Minimum 2 years of experience in finance or accounting.",
      "Proficiency in accounting software (QuickBooks, Sage, or similar)."
    ],
    "benefits": [
      "Medical insurance",
      "RSSB pension contributions",
      "Annual performance bonus",
      "Flexible working hours"
    ]
  },

  {
    "id": 3,
    "title": "Agricultural Extension Officer",
    "company": "Rwanda Agriculture & Animal Resources Development Board (RAB)",
    "initials": "RA",
    "logo": "green",
    "department": "Crop Production",
    "region": "Rwanda",
    "location": "Musanze, Northern Province, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 18 Nov 2026",
    "salaryMin": 500000,
    "salaryMax": 750000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20Agricultural%20Extension%20Officer%20RAB",
    "description": "Provide technical advisory services to smallholder farmers in the Northern Province, promoting modern farming techniques, improved seeds, and sustainable land management.",
    "responsibilities": [
      "Conduct farm visits and provide hands-on technical training to farmers.",
      "Promote adoption of improved crop varieties and farming inputs.",
      "Collect and report field data on crop production and farmer adoption rates.",
      "Coordinate with local authorities and cooperatives on agricultural programs."
    ],
    "requirements": [
      "Bachelor's degree in Agriculture, Agronomy, or related field.",
      "Ability to communicate fluently in Kinyarwanda.",
      "Willingness to work in rural field environments.",
      "Valid motorcycle driving licence is an advantage."
    ],
    "benefits": [
      "Government health insurance",
      "RSSB pension",
      "Field allowance and transport",
      "Housing support in assigned district"
    ]
  },

  {
    "id": 4,
    "title": "Sales Representative – Mobile Money",
    "company": "MTN Rwanda",
    "initials": "MT",
    "logo": "orange",
    "department": "Mobile Financial Services",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 17 Nov 2026",
    "salaryMin": 400000,
    "salaryMax": 600000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20MTN%20Rwanda%20Sales%20Representative",
    "description": "Drive Mobile Money merchant and agent acquisition across assigned Kigali sectors, promoting MTN MoMo products including payments, savings, and lending services.",
    "responsibilities": [
      "Recruit and onboard new MoMo agents and merchants in assigned territory.",
      "Provide product training and ongoing support to active agents.",
      "Meet monthly acquisition and transaction volume targets.",
      "Report daily sales activities and market feedback to the team leader."
    ],
    "requirements": [
      "A-Level certificate or Bachelor's degree in any field.",
      "Strong interpersonal and persuasion skills.",
      "Prior sales or customer service experience is an advantage.",
      "Good knowledge of Kigali sectors and local communities."
    ],
    "benefits": [
      "Base salary + commission on targets",
      "Airtime allowance",
      "Medical insurance",
      "Career growth opportunities within MTN"
    ]
  },

  {
    "id": 5,
    "title": "Project Coordinator – Youth Employment",
    "company": "GIZ Rwanda",
    "initials": "GZ",
    "logo": "blue",
    "department": "Employment & Skills",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Contract",
    "workplace": "Hybrid",
    "experience": "Intermediate",
    "posted": "Posted 16 Nov 2026",
    "salaryMin": 1200000,
    "salaryMax": 1800000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20GIZ%20Project%20Coordinator",
    "description": "Coordinate implementation of a GIZ-funded youth employment project in Rwanda, working with TVET institutions, private sector partners, and government agencies to connect young people with dignified work.",
    "responsibilities": [
      "Coordinate project activities across implementing partners and stakeholders.",
      "Prepare progress reports, work plans, and donor documentation.",
      "Facilitate workshops, training events, and stakeholder meetings.",
      "Monitor indicators and collect data for project evaluation."
    ],
    "requirements": [
      "Bachelor's degree in Social Sciences, Development Studies, or related field.",
      "3+ years of project coordination experience, preferably in development sector.",
      "Strong report writing and communication skills in English.",
      "Experience working with youth, TVET, or employment programmes is a plus."
    ],
    "benefits": [
      "Competitive GIZ salary scale",
      "Medical insurance for employee and family",
      "Annual leave of 21 working days",
      "Professional development support"
    ]
  },

  {
    "id": 6,
    "title": "Nurse – General Ward",
    "company": "King Faisal Hospital Rwanda",
    "initials": "KF",
    "logo": "pink",
    "department": "Clinical Services",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 15 Nov 2026",
    "salaryMin": 600000,
    "salaryMax": 900000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20Nurse%20King%20Faisal%20Hospital",
    "description": "Provide high-quality bedside nursing care to patients in the general ward, working as part of a multidisciplinary clinical team at Rwanda's leading referral hospital.",
    "responsibilities": [
      "Assess, plan, implement and evaluate nursing care for patients.",
      "Administer medications and monitor patient progress.",
      "Maintain accurate patient records and clinical documentation.",
      "Coordinate with doctors, physiotherapists, and other clinical staff."
    ],
    "requirements": [
      "Bachelor's or Advanced Diploma in Nursing from a recognised institution.",
      "Valid registration with the Rwanda Allied Health Professions Council (RPHC).",
      "Minimum 1 year of clinical nursing experience.",
      "Strong commitment to patient-centred care."
    ],
    "benefits": [
      "Competitive salary above public sector scale",
      "Medical insurance",
      "Continuing professional development",
      "Uniform and meal allowance"
    ]
  },

  {
    "id": 7,
    "title": "Secondary School Teacher – Mathematics",
    "company": "Green Hills Academy",
    "initials": "GH",
    "logo": "dark",
    "department": "Academic",
    "region": "Rwanda",
    "location": "Kigali, Rwanda",
    "type": "Full-time",
    "workplace": "On-site",
    "experience": "Entry level",
    "posted": "Posted 14 Nov 2026",
    "salaryMin": 500000,
    "salaryMax": 800000,
    "currency": "RWF",
    "salaryPeriod": "mo",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "mailto:hello@nsjoblink.com?subject=Application%20-%20Maths%20Teacher%20Green%20Hills",
    "description": "Teach Mathematics to secondary school students (S1–S6) at one of Kigali's leading private schools, following the Rwanda National Curriculum and Cambridge International framework.",
    "responsibilities": [
      "Plan and deliver engaging Mathematics lessons for S1–S6 classes.",
      "Prepare and mark assessments, assignments, and national exam practice papers.",
      "Track student progress and communicate with parents on academic performance.",
      "Participate in school activities, meetings, and professional development."
    ],
    "requirements": [
      "Bachelor's degree in Mathematics, Education, or Mathematics with Education.",
      "Teaching licence from Rwanda Education Board (REB) or willingness to obtain.",
      "Strong subject knowledge up to A-level and Cambridge IGCSE.",
      "Passionate about student success and inclusive teaching."
    ],
    "benefits": [
      "Competitive private school salary",
      "Medical insurance",
      "School fee discount for teachers' children",
      "Annual training and CPD opportunities"
    ]
  },

  // ── REMOTE / INTERNATIONAL JOBS ──────────────────────────────────────────

  {
    "id": 8,
    "title": "Remote Data Entry Specialist",
    "company": "Appen",
    "initials": "AP",
    "logo": "blue",
    "department": "AI Data Operations",
    "region": "Remote/International",
    "location": "Remote · Africa Eligible",
    "type": "Freelance",
    "workplace": "Remote",
    "experience": "Entry level",
    "posted": "Posted 21 Nov 2026",
    "salaryMin": 14,
    "salaryMax": 25,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://appen.com/",
    "description": "Complete flexible data entry, categorisation, and AI training tasks from anywhere in the world. Projects include text annotation, image labelling, and search evaluation.",
    "responsibilities": [
      "Complete assigned data tasks accurately within project guidelines.",
      "Label, categorise, and annotate text, images, or audio data.",
      "Meet daily or weekly task quotas as defined per project.",
      "Report issues with task guidelines to the project team."
    ],
    "requirements": [
      "Reliable internet connection and a personal computer.",
      "Good command of English (written).",
      "Attention to detail and ability to follow instructions precisely.",
      "No prior experience required — training provided."
    ],
    "benefits": [
      "Work from anywhere, any time",
      "Flexible hours — work as much or as little as you like",
      "Payment via PayPal or bank transfer",
      "Access to multiple concurrent projects"
    ]
  },

  {
    "id": 9,
    "title": "Virtual Assistant (Remote)",
    "company": "Time Etc",
    "initials": "TE",
    "logo": "green",
    "department": "Executive Support",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Part-time",
    "workplace": "Remote",
    "experience": "Entry level",
    "posted": "Posted 20 Nov 2026",
    "salaryMin": 18,
    "salaryMax": 30,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://web.timeetc.com/",
    "description": "Provide remote administrative support to busy executives and entrepreneurs — managing emails, calendars, travel booking, research tasks, and document preparation.",
    "responsibilities": [
      "Manage and organise client email inboxes and calendar appointments.",
      "Conduct research and compile briefing documents.",
      "Book travel, meetings, and handle scheduling conflicts.",
      "Prepare reports, presentations, and formatted documents."
    ],
    "requirements": [
      "Excellent written and spoken English.",
      "Strong organisational skills and attention to detail.",
      "Proficiency in Google Workspace (Gmail, Docs, Sheets, Calendar).",
      "Reliable internet connection and availability during agreed hours."
    ],
    "benefits": [
      "Fully remote — work from home",
      "Consistent client relationships (no one-off gigs)",
      "Weekly pay via direct bank transfer",
      "Flexible part-time schedule"
    ]
  },

  {
    "id": 10,
    "title": "AI Content Reviewer & Annotator",
    "company": "Scale AI",
    "initials": "SA",
    "logo": "purple",
    "department": "RLHF & Data Quality",
    "region": "Remote/International",
    "location": "Remote · Global",
    "type": "Freelance",
    "workplace": "Remote",
    "experience": "Entry level",
    "posted": "Posted 21 Nov 2026",
    "salaryMin": 20,
    "salaryMax": 45,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": true,
    "applyUrl": "https://scale.com/jobs",
    "description": "Review and rank AI-generated responses, write high-quality prompts, and provide structured feedback to improve large language models at one of the world's leading AI data companies.",
    "responsibilities": [
      "Evaluate and rank AI responses based on accuracy, helpfulness, and safety.",
      "Write creative and technical prompts for AI training datasets.",
      "Provide written rationales explaining your preference rankings.",
      "Follow detailed annotation guidelines with high consistency and quality."
    ],
    "requirements": [
      "Strong English writing ability (C1 or higher).",
      "Logical thinking and ability to evaluate nuanced text carefully.",
      "Background in STEM, writing, law, medicine, or coding is a strong advantage.",
      "Reliable computer and internet access."
    ],
    "benefits": [
      "High pay rates for specialised domains (coding, medicine, law)",
      "Flexible hours — log on whenever you want",
      "Payment via PayPal or Payoneer",
      "Work on cutting-edge AI systems"
    ]
  },

  {
    "id": 11,
    "title": "Freelance Graphic Designer",
    "company": "99designs by Vista",
    "initials": "9D",
    "logo": "pink",
    "department": "Creative Services",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Freelance",
    "workplace": "Remote",
    "experience": "Intermediate",
    "posted": "Posted 19 Nov 2026",
    "salaryMin": 25,
    "salaryMax": 85,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://99designs.com/designers",
    "description": "Join 99designs and compete for or win direct client projects in logo design, branding, web design, packaging, and illustration — working entirely on your own schedule.",
    "responsibilities": [
      "Submit design entries to client contests or accept direct project invitations.",
      "Communicate with clients to understand brand vision and requirements.",
      "Deliver final files in required formats (AI, PDF, PNG, etc.).",
      "Revise designs based on client feedback until satisfaction."
    ],
    "requirements": [
      "Strong portfolio demonstrating graphic design work.",
      "Proficiency in Adobe Illustrator, Photoshop, or Figma.",
      "Good English communication for client collaboration.",
      "Self-motivated with the ability to meet project deadlines."
    ],
    "benefits": [
      "Set your own rates and working hours",
      "Global client base across 90+ countries",
      "Secure payment via the 99designs platform",
      "Build a verifiable international portfolio"
    ]
  },

  {
    "id": 12,
    "title": "Online English Tutor",
    "company": "Preply",
    "initials": "PR",
    "logo": "orange",
    "department": "Education",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Freelance",
    "workplace": "Remote",
    "experience": "Entry level",
    "posted": "Posted 18 Nov 2026",
    "salaryMin": 15,
    "salaryMax": 40,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://preply.com/en/teach",
    "description": "Teach English online to students from around the world on the Preply platform — set your own availability, choose your rates, and build a stable base of recurring students.",
    "responsibilities": [
      "Conduct 1-on-1 or group English lessons via video call.",
      "Prepare personalised lesson plans based on student goals.",
      "Track student progress and provide constructive feedback.",
      "Respond to student messages and booking requests promptly."
    ],
    "requirements": [
      "Fluent English speaker (native or near-native).",
      "TEFL/TESOL certificate is a strong advantage but not required.",
      "Reliable internet and a quiet, professional environment for lessons.",
      "Patient, encouraging teaching style."
    ],
    "benefits": [
      "Set your own hourly rate",
      "Flexible schedule — teach when you want",
      "Payment via Payoneer, PayPal, or bank transfer",
      "Free tutor profile and student matching"
    ]
  },

  {
    "id": 13,
    "title": "Remote Customer Support Specialist",
    "company": "Shopify",
    "initials": "SF",
    "logo": "green",
    "department": "Merchant Success",
    "region": "Remote/International",
    "location": "Remote · Africa & Global Eligible",
    "type": "Full-time",
    "workplace": "Remote",
    "experience": "Entry level",
    "posted": "Posted 17 Nov 2026",
    "salaryMin": 40000,
    "salaryMax": 55000,
    "currency": "$",
    "salaryPeriod": "yr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://www.shopify.com/careers",
    "description": "Help Shopify merchants grow their businesses by providing expert support via chat, email, and voice — troubleshooting technical issues, answering billing questions, and guiding store setup.",
    "responsibilities": [
      "Respond to merchant inquiries via live chat and email in a timely manner.",
      "Troubleshoot Shopify store setup, payment, and app integration issues.",
      "Escalate complex technical issues to specialist teams with clear documentation.",
      "Maintain high customer satisfaction scores (CSAT) and first-contact resolution rates."
    ],
    "requirements": [
      "Excellent written and verbal English communication skills.",
      "Strong empathy and problem-solving ability.",
      "Basic understanding of e-commerce concepts is helpful.",
      "Reliable high-speed internet and a quiet home workspace."
    ],
    "benefits": [
      "Fully remote — work from home",
      "Competitive salary in USD",
      "Health and wellness benefits",
      "Paid time off and parental leave"
    ]
  },

  {
    "id": 14,
    "title": "Freelance Social Media Manager",
    "company": "Fiverr Pro",
    "initials": "FP",
    "logo": "dark",
    "department": "Digital Marketing",
    "region": "Remote/International",
    "location": "Remote · Worldwide",
    "type": "Freelance",
    "workplace": "Remote",
    "experience": "Intermediate",
    "posted": "Posted 16 Nov 2026",
    "salaryMin": 20,
    "salaryMax": 60,
    "currency": "$",
    "salaryPeriod": "hr",
    "visaSponsored": false,
    "featured": false,
    "applyUrl": "https://pro.fiverr.com/",
    "description": "Create and manage social media content, grow follower bases, and run paid ad campaigns for international clients across Instagram, TikTok, LinkedIn, and Facebook.",
    "responsibilities": [
      "Develop and schedule engaging content calendars for client social channels.",
      "Design graphics and write captions aligned with brand voice.",
      "Monitor analytics and produce monthly performance reports.",
      "Run and optimise paid social ad campaigns within client budgets."
    ],
    "requirements": [
      "Proven track record managing social media accounts with growth results.",
      "Proficiency in Canva, Adobe Express, or similar design tools.",
      "Knowledge of Meta Ads Manager, TikTok Ads, or LinkedIn Campaign Manager.",
      "Strong English writing and creative content skills."
    ],
    "benefits": [
      "Set your own project rates",
      "Work with international brands",
      "Secure payment through Fiverr escrow",
      "Build a global client portfolio"
    ]
  }

];
