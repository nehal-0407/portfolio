// All site copy lives here. Components only render this file.
// Everything below comes from Neyamul's CV or from figures in his own project pages.

export const person = {
  name: 'Neyamul Islam',
  eyebrow: 'AI researcher · Data analyst',
  intro:
    'I build explainable deep-learning models for medical images, and turn public data into dashboards you can check.',
  about:
    'I study how deep networks can be made checkable: hybrid CNNs and attention models for diagnostic images, trained across institutions with federated learning, with Grad-CAM, SHAP and LIME showing which pixels drove a prediction. Alongside the papers I build public-data analyses as interactive pages, each with a notebook behind it.',
  looking: 'research assistant and data analyst roles',
  chips: ['Research Assistant · LeCun Lab-BIB, AIRIL', 'KYAU CSE, graduated Dec 2026', 'Sirajganj, Bangladesh'],
}

export const links = {
  email: 'neyamul.nehal@gmail.com',
  whatsappNumber: '8801738062029',
  whatsappDisplay: '+880 1738-062029',
  github: 'https://github.com/neyamulnehal-code',
  linkedin: 'https://linkedin.com/in/neyamul-islam-45b577404',
  scholar: 'https://scholar.google.com/citations?hl=en&user=FMlWyLoAAAAJ',
  airil: 'https://www.airil.org/',
  cv: '/resume.pdf',
  cvDownloadName: 'Neyamul-Islam-CV.pdf',
  coursera: 'https://lnkd.in/gBv7t-8C',
}

export const experience = {
  role: 'Research Assistant',
  lab: 'LeCun Lab-BIB',
  org: 'Artificial Intelligence Research & Innovation Lab (AIRIL)',
}

export const education = {
  degree: 'B.Sc. in Computer Science and Engineering',
  institution: 'Khwaja Yunus Ali University',
  cgpa: '3.54 / 4',
  years: 'July 2022 to December 2026',
}

export const stats = [
  {
    "n": "8",
    "l": "conference papers"
  },
  {
    "n": "2",
    "l": "on IEEE Xplore"
  },
  {
    "n": "8",
    "l": "public-data projects"
  },
  {
    "n": "3.54",
    "l": "CGPA out of 4"
  }
]

export const threads = [
  {
    "no": "Thread 01",
    "title": "Explainable medical image classification",
    "text": "Hybrid and attention-based CNNs for diagnostic images, paired with gradient attribution so a prediction can be checked against the regions that drove it. Applied to ovarian cancer images, chest X-rays and bean leaf disease.",
    "methods": [
      "Hybrid CNN",
      "Attention",
      "Grad-CAM",
      "5-fold CV"
    ]
  },
  {
    "no": "Thread 02",
    "title": "Federated learning for medical imaging",
    "text": "Training diagnostic models across separate data holders without pooling images, with explainability kept in the loop. Breast cancer, melanoma, kidney CT and brain tumor MRI.",
    "methods": [
      "Federated learning",
      "EfficientNet-B0",
      "CNN-GRU-Attention",
      "SHAP",
      "LIME",
      "Grad-CAM++"
    ]
  },
  {
    "no": "Thread 03",
    "title": "Public-data analytics",
    "text": "Cleaning real datasets, testing a claim, and publishing the result as an interactive page with the notebook behind it. Finance, labour market, retail, telecom and HR.",
    "methods": [
      "pandas",
      "SQL",
      "Power BI",
      "JavaScript"
    ]
  }
]

export const papers = [
  {
    "pos": "First author",
    "title": "OvFusionX-Net: An Explainable Deep Learning Model with Attention Mechanism for Early-Stage Ovarian Cancer Classification",
    "venue": "IEEE, 2026 · QPAIN 2026",
    "status": "IEEE Xplore",
    "status_kind": "published"
  },
  {
    "pos": "Second author",
    "title": "BeanXNet: A Deep Hybrid CNN Approach for Bean Leaf Disease Classification with Explainable AI",
    "venue": "IEEE, 2026",
    "status": "IEEE Xplore",
    "status_kind": "published"
  },
  {
    "pos": "Third author",
    "title": "ARAN: Attention-Residual Adaptive Network for Federated Melanoma Detection with Gradient-Based Explainability",
    "venue": "IEICES 2026, Kyushu University, Japan",
    "status": "Presented",
    "status_kind": "presented"
  },
  {
    "pos": "First author",
    "title": "HybridCNN: An Attention-Enhanced Explainable Deep Learning Approach for Multi-Class Lung Disease Classification from Chest X-Ray Images",
    "venue": "ECCT 2026, Dhaka International University",
    "status": "Presented",
    "status_kind": "presented"
  },
  {
    "pos": "Second author",
    "title": "A Federated EfficientNet-B0 Framework for Interpretable and Privacy-Preserving Medical Image Classification Across Distributed Institutions",
    "venue": "SPICSCON 2026, BAUET, Natore",
    "status": "Presented",
    "status_kind": "presented"
  },
  {
    "pos": "Fourth author",
    "title": "Breast Cancer Classification via Federated CNN-GRU-Attention Learning with Explainability",
    "venue": "IEICES 2026, Kyushu University, Japan",
    "status": "Presented",
    "status_kind": "presented"
  },
  {
    "pos": "Third author",
    "title": "Kidney-HybridXAI-Net: A Privacy-Preserving Hybrid CNN-Transformer Framework with Federated Learning and Explainable AI for CT-Based Kidney Disease Classification",
    "venue": "IET SCS 2026, University of Bahrain",
    "status": "Presented",
    "status_kind": "presented"
  },
  {
    "pos": "First author",
    "title": "FedPlane: Federated Brain Tumor MRI Classification Under Real Acquisition-Plane Heterogeneity",
    "venue": "IET SCS 2026, University of Bahrain",
    "status": "Presented",
    "status_kind": "presented"
  }
]

export const projects = [
  {
    "title": "Can an AI Be Trusted as a Data Analyst in Bangladesh?",
    "stack": "Python · Qwen · Phi · Kaggle",
    "big": "25/30",
    "bigLabel": "correct in Bangla after one fine-tuning round, up from 13/30",
    "aLabel": "Before tuning",
    "aW": "43%",
    "bLabel": "After tuning",
    "bW": "83%",
    "note": "30 questions on World Bank data, asked in English, Bangla and Banglish. Test and training questions share wording, so this shows transfer to new figures only.",
    "live": "https://neyamulnehal-code.github.io/ai-analyst-bangladesh/",
    "repo": "https://github.com/neyamulnehal-code/ai-analyst-bangladesh"
  },
  {
    "title": "Bangladesh Reserves Stress Test",
    "stack": "Python · World Bank API · JS",
    "big": "4.5 mo",
    "bigLabel": "of import cover in 2025, down from 8.8 months in 2020",
    "aLabel": "2020 cover",
    "aW": "100%",
    "bLabel": "2025 cover",
    "bW": "51%",
    "note": "A 32.24% export loss, the size of UNCTAD's LDC-graduation estimate, takes cover to 2.0 months. Sri Lanka hit 1.2 in 2022.",
    "live": "https://neyamulnehal-code.github.io/bangladesh-dollar-engine/",
    "repo": "https://github.com/neyamulnehal-code/bangladesh-dollar-engine"
  },
  {
    "title": "Bangladesh Job Market Skills",
    "stack": "Python · pandas · JS",
    "big": "5,549",
    "bigLabel": "BDJobs ads analysed",
    "aLabel": "English comms",
    "aW": "52%",
    "bLabel": "Data analysis",
    "bW": "4%",
    "note": "Data analysis appears in 3.5% of all ads but in 51.2% of the 41 data and analyst ads. 23.1% of ads that state a number accept one year of experience or less.",
    "live": "https://neyamulnehal-code.github.io/bd-job-market/",
    "repo": "https://github.com/neyamulnehal-code/bd-job-market"
  },
  {
    "title": "Garment Factory Productivity",
    "stack": "Python · scikit-learn · JS",
    "big": "73%",
    "bigLabel": "of 1,197 team-days met target",
    "aLabel": "Sewing",
    "aW": "83%",
    "bLabel": "Finishing",
    "bW": "60%",
    "note": "A gradient boosting model for the target gap did not beat a simple baseline (MAE 0.093 against 0.089), and the page says so.",
    "live": "https://neyamulnehal-code.github.io/garment-productivity/",
    "repo": "https://github.com/neyamulnehal-code/garment-productivity"
  },
  {
    "title": "Online Retail RFM and Cohorts",
    "stack": "Python · pandas · JS",
    "big": "68.9%",
    "bigLabel": "of revenue comes from Champions, 25.0% of customers",
    "aLabel": "Share of revenue",
    "aW": "69%",
    "bLabel": "Share of customers",
    "bW": "25%",
    "note": "About 20% of customers return in month 1 and 17% in month 12. The at-risk group averages 367 days since its last order.",
    "live": "https://neyamulnehal-code.github.io/online-retail-rfm/",
    "repo": "https://github.com/neyamulnehal-code/online-retail-rfm"
  },
  {
    "title": "Telco Customer Churn",
    "stack": "Python · SQL · scikit-learn · JS",
    "big": "42.7%",
    "bigLabel": "churn on month-to-month contracts, against 2.8% on two-year",
    "aLabel": "Month-to-month",
    "aW": "43%",
    "bLabel": "Two-year",
    "bW": "3%",
    "note": "Logistic regression, ROC-AUC 0.845; the 20% highest-risk customers hold 51% of churners. Public IBM sample, so a worked example.",
    "live": "https://neyamulnehal-code.github.io/telco-churn/",
    "repo": "https://github.com/neyamulnehal-code/telco-churn"
  },
  {
    "title": "DeshiCart BD Sales and Profitability",
    "stack": "JavaScript · Chart.js · Excel",
    "big": "74%",
    "bigLabel": "of revenue is Electronics, at a 7.5% margin",
    "aLabel": "Fashion margin",
    "aW": "33%",
    "bLabel": "Electronics margin",
    "bW": "8%",
    "note": "Margin falls from 18.1% with no discount to 1.5% at 11 to 20% discount. 1,250 cleaned order lines, 2025.",
    "live": "https://nehal-0407.github.io/DESHI-CART-BD/",
    "repo": "https://github.com/nehal-0407/DESHI-CART-BD"
  },
  {
    "title": "IBM HR Employee Attrition",
    "stack": "Python · Power BI",
    "big": "30.5%",
    "bigLabel": "attrition among overtime workers, against 10.4% for the rest",
    "aLabel": "Overtime",
    "aW": "31%",
    "bLabel": "No overtime",
    "bW": "10%",
    "note": "1,470 employees, 16.1% attrition overall. The lowest income quartile left at 29.3%, the highest at 10.3%. Sales representatives: 39.8%.",
    "live": "https://github.com/nehal-0407/IBM-HR-Analytics-Employee-Attrition-Performance",
    "repo": "https://github.com/nehal-0407/IBM-HR-Analytics-Employee-Attrition-Performance"
  }
]

export const design = [
  {
    "title": "Online Marketplace",
    "role": "UI/UX designer and documentation lead",
    "text": "Designed wireframes and interfaces for a full-stack marketplace and wrote the SRS and SDD."
  },
  {
    "title": "KYAU Tuition App",
    "role": "UI/UX designer",
    "text": "Designed the interface of an app that connects university students with retake courses."
  }
]

export const courses = [
  {
    "title": "Deep Learning for Healthcare Specialization",
    "by": "Coursera"
  },
  {
    "title": "Data Science Fundamentals with Python and SQL",
    "by": "Coursera"
  },
  {
    "title": "Data Science and Machine Learning Zero to Mastery",
    "by": "Skill Jobs BD"
  },
  {
    "title": "Feature Engineering and Intro to AI Ethics",
    "by": "Kaggle"
  },
  {
    "title": "Excel Unlocked, two-day Microsoft Excel training",
    "by": "PUST Data Science Club"
  }
]

export const awards = [
  "Best Performer, Workshop on Next-Gen Healthcare AI: Privacy-Preserving Smart Systems",
  "Champion, Intra Department Quiz Contest",
  "Participant, National Hackathon"
]

export const activities = [
  {
    org: 'KYAU Computer Club',
    roles: ['Media and Publicity Secretary', 'Organizing Secretary'],
    period: 'November 2024 to December 2025',
  },
]

export const personal = [
  ['Name', 'Neyamul Islam (Nehal)'],
  ['Based in', 'Enayetpur, Sirajganj, Bangladesh'],
  ['Languages', 'English, Bangla, Hindi'],
  ['Email', 'neyamul.nehal@gmail.com'],
  ['Phone', '+880 1738-062029'],
]

const school = 'Khwaja Yunus Ali Laboratory School and College · Rajshahi Board'
export const schooling = [
  { title: 'Higher Secondary Certificate, Science', detail: `${school} · 2019 to 2021 · GPA 4.82` },
  { title: 'Secondary School Certificate, Science', detail: `${school} · 2017 to 2019 · GPA 4.50` },
]

export const interests = [
  'Machine learning', 'Deep learning', 'AI in medical imaging', 'Federated learning', 'Computer vision', 'Data analysis',
]

export const conferences = [
  'QPAIN 2026, CUET',
  'ECCT 2026, Dhaka International University',
  'ICFS:ITGI (2nd), BUET',
  'Power, Electronics, Communications, Computing and Intelligent Infrastructure 2026, PUST',
]

export const techStack = [
  { name: 'Programming languages', items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL'] },
  { name: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'CNN', 'Vision Transformers', 'Computer Vision', 'Image Processing', 'Federated Learning'] },
  { name: 'Explainable AI', items: ['Grad-CAM', 'Grad-CAM++', 'SHAP', 'LIME'] },
  { name: 'Data and visualisation', items: ['pandas', 'NumPy', 'MySQL', 'Matplotlib', 'Power BI', 'Excel', 'Chart.js'] },
  { name: 'Web, app and testing', items: ['Svelte', 'Supabase', 'PostgreSQL', 'Capacitor', 'Playwright', 'Vitest'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Kaggle'] },
]

export const software = [
  {
    title: 'Class Routine and Room Allocation System',
    stack: 'Svelte · Supabase · Capacitor',
    text: 'An installable website and Android app where department admins build the weekly routine and the system assigns a free room. Separate access for students, teachers, department admins and a super admin.',
    big: '43/43',
    bigLabel: 'unit tests passed, with 140 automated database checks and no mismatch',
    note: 'On synthetic data with 24 sections, the new optimiser cut the weighted timetable penalty from 554 to a median of 233.5 (lower is better).',
    url: 'https://kyau-class-routine.vercel.app',
    link: 'Live app →',
  },
  {
    title: 'SQA of ExamFlow, an online exam system',
    stack: 'Next.js · PostgreSQL · Playwright · Vitest',
    text: "Audited another developer's thesis project at the owner's request and merged the fixes through five pull requests.",
    big: '9',
    bigLabel: 'Playwright end-to-end tests added alongside the fixes',
    note: 'Fixed sign-in limits and email confirmation, answers lost on submit, conflicting saves from two tabs and publishing race conditions. Added admin approval for new teachers and batch joins.',
    url: 'https://github.com/maksiambyteemedia-byte/online-quiz/pulls?q=is%3Apr+is%3Amerged',
    link: 'Merged pull requests →',
  },
]
