import { Education, Experience, Project, Certification, Leadership } from "./types";

export const EDUCATION_DATA: Education[] = [
  {
    year: "2024 – 2028",
    degree: "B.Tech, Production and Industrial Engineering",
    institution: "Delhi Technological University (DTU, formerly DCE)",
    score: "CGPA: 8.2",
  },
  {
    year: "2023",
    degree: "Class XII (CBSE-AISSCE)",
    institution: "Paramount International School, Dwarka, New Delhi",
    score: "83.6% (Physics: 88%)",
  },
  {
    year: "2021",
    degree: "Class X (CBSE-AISSE)",
    institution: "Paramount International School, Dwarka, New Delhi",
    score: "94.83% (Maths: 94%, Science: 98%)",
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Founder & Lead Developer",
    company: "Aletheon AI, Pharmaceutical Intelligence Platform",
    duration: "Feb 2026 – Jun 2026",
    bullets: [
      "Founded and independently built an end-to-end pharmaceutical intelligence platform that automates the collection, cleaning, and structuring of fragmented industry data (regulatory filings, clinical trials, patents, and market reports) into decision-ready insights.",
      "Architected a multi-agent LLM system with Retrieval-Augmented Generation (RAG) pipelines, designing specialized agent roles for retrieval, synthesis, and cross-verification to ground outputs and reduce hallucinations.",
      "Built the retrieval layer using vector embeddings and semantic search over a structured knowledge base, paired with prompt-orchestration logic to route queries across agents.",
      "Owned the product end-to-end as a solo founder: scoped architecture, prioritized features against user need, and made trade-offs between speed, scalability, and reliability.",
      "Benchmarked platform output against established research tools (e.g., Elicit) across multiple drug-intelligence reports, iterating on retrieval and synthesis logic based on comparative analysis.",
      "Pitched the platform to investors and advanced through multiple evaluation rounds in startup accelerator processes, including three rounds at DTU and one round at IIT Delhi.",
      "Received product validation from a clinical researcher at Cipla Ltd. on the platform's domain-relevant insight quality.",
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "IMC Prosperity 4",
    category: "Quantitative Finance",
    year: "2026",
    tagline: "Global Algorithmic Trading Competition",
    bullets: [
      "Ranked in the top 13% of 18,800 teams worldwide (Rank 2,400) in a multi-round competition simulating real market conditions.",
      "Evaluated on profit-and-loss (PnL) performance against global peers, including teams from leading universities and quantitative firms.",
      "Designed and iterated trading strategies across rounds, structuring decisions under uncertainty by combining quantitative analysis with hypothesis-driven judgment.",
      "Conducted structured analysis of price, volume, and order-book data to surface actionable trading patterns.",
    ],
    tech: ["Python", "NumPy", "Pandas", "Scikit-Learn", "Backtesting"],
  },
  {
    title: "Vehicle Loan Default Prediction",
    category: "Credit Risk Analytics",
    year: "2025",
    tagline: "Predictive Risk Model on Lending Data",
    bullets: [
      "Built a predictive risk model on real-world lending data that identified high-risk borrowers with 80% accuracy.",
      "Engineered business-meaningful features from raw borrower attributes (credit history depth, borrower lifecycle stage) and applied advanced feature engineering techniques.",
      "Evaluated model performance using confusion matrix, recall, and ROC curve / AUC metrics to prioritize catching high-risk borrowers over reducing false alarms.",
    ],
    tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Risk Analytics"],
  },
  {
    title: "Consistency-Aware Text Classification Model",
    category: "Artificial Intelligence",
    year: "2025",
    tagline: "Lightweight, Reliable Text Classification",
    bullets: [
      "Designed a lightweight text classification system optimized for reliability rather than peak accuracy, motivated by real-world trustworthy decision systems.",
      "Built the full training and evaluation pipeline independently, without reliance on external AI platforms, demonstrating first-principles engineering.",
    ],
    tech: ["Python", "PyTorch", "NLP", "Text Processing"],
  },
  {
    title: "AWS Site-to-Site VPN",
    category: "Cloud Engineering",
    year: "Personal Project",
    tagline: "IPsec on strongSwan Redundancy Architecture",
    bullets: [
      "Built and documented a site-to-site VPN architecture using AWS Virtual Private Gateway and Customer Gateway with dual IPsec tunnels.",
      "Configured strongSwan on Ubuntu for route-based VPN using IKEv1, AES-128, and SHA1, including VTI interfaces and sysctl tuning.",
      "Implemented Dead Peer Detection (DPD) and automated tunnel healthcheck/failover via custom heartbeat scripts.",
    ],
    tech: ["AWS", "strongSwan", "IPsec", "Ubuntu", "Networking"],
  },
  {
    title: "Data Lakehouse with Medallion Architecture",
    category: "Data Engineering",
    year: "Personal Project",
    tagline: "Bronze-Silver-Gold Cloud Data Warehouse",
    bullets: [
      "Designed and built a cloud data warehouse following the Medallion architecture (Bronze-Silver-Gold) popularized by Databricks.",
      "Used AWS Glue for ETL orchestration and schema cataloging, with Amazon S3 as the underlying lake storage layer.",
      "Built the pipeline to handle incremental data loads and schema evolution, making practical data-engineering trade-offs.",
    ],
    tech: ["AWS Glue", "Amazon S3", "Medallion Architecture", "ETL Pipelines"],
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "oracle-vector",
    title: "Oracle Certified Professional",
    issuer: "Oracle University",
    date: "October 27, 2025",
    idNumber: "322184091DB23AIOCP",
    color: "from-amber-700 to-amber-950 border-amber-600/30 text-amber-300",
    skills: ["Oracle AI Vector Search", "Database Semantic Search", "Vector Embeddings", "Relational AI Integration"],
  },
  {
    id: "oracle-ai-foundations",
    title: "Oracle Certified Foundations Associate",
    issuer: "Oracle University",
    date: "October 17, 2025",
    idNumber: "322184091OCI25AICFA",
    color: "from-blue-700 to-blue-950 border-blue-600/30 text-blue-300",
    skills: ["OCI AI Foundations", "Cloud Machine Learning", "Generative AI", "Infrastructure Basics"],
  },
  {
    id: "cfi-fmva",
    title: "Financial Modeling & Valuation Analyst (FMVA®)",
    issuer: "Corporate Finance Institute (CFI)",
    date: "December 22, 2025",
    idNumber: "169933841",
    color: "from-red-800 to-red-950 border-red-700/30 text-red-200",
    skills: ["Financial Modeling", "Valuation Analysis", "Excel Modeling", "Scenario Analysis", "Corporate Finance"],
  },
  {
    id: "isc2-cybersecurity",
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "November 1, 2025",
    idNumber: "3060904",
    color: "from-emerald-700 to-emerald-950 border-emerald-600/30 text-emerald-300",
    skills: ["Access Control", "Security Operations", "Network Security", "Incident Response", "Application Security"],
  },
];

export const LEADERSHIP_DATA: Leadership[] = [
  {
    role: "Head, Research and Content",
    organization: "ASSETS, Finance and Investment Society of DTU",
    bullets: [
      "Led research and content strategy for a flagship campus society of over 200 members, defining publication standards and mentoring junior analysts on financial research output.",
      "Co-organized a university-level stock trading competition with a 25-member team, managing event design, participant communications, and judging frameworks across multiple rounds.",
      "Built a structured research pipeline that improved content consistency and turnaround time for weekly market commentary and sector deep-dives.",
    ],
  },
  {
    role: "Technical Coordinator",
    organization: "AWS Cloud Club, DTU",
    bullets: [
      "Coordinated hands-on cloud computing sessions for peer learners, translating technical material into accessible workshops under tight delivery timelines.",
      "Recognized with a formal Letter of Recommendation for sustained contribution to the chapter's learning programs and member engagement.",
    ],
  },
];

export const PUBLICATION_DATA = {
  title: "Thermal and Fluid Analysis of a Low-Bypass Turbofan Engine",
  authors: "Mishra, S., Bansal, A., and Vats, A.",
  year: "2026",
  publisher: "engrXiv Preprint",
  date: "2026-05-08",
  doi: "10.31224/7015",
  url: "https://doi.org/10.31224/7015",
  bullets: [
    "Co-authored a technical analysis of jet engine performance, applying engineering first-principles to evaluate efficiency and component design.",
    "Illustrated the ability to scope a complex technical problem and communicate findings in a structured, written academic format.",
  ],
};

export const SKILLS_DATA = {
  analytical: [
    "Statistical Hypothesis Testing",
    "Probability & Statistics",
    "Regression & Time-Series",
    "Financial Modeling & Valuation",
    "Scenario & Sensitivity Analysis",
    "Structured Problem Solving"
  ],
  technical: [
    "Python (NumPy, Pandas, SciPy, Scikit-learn)",
    "PyTorch / TensorFlow",
    "SQL (PostgreSQL / Relational)",
    "R",
    "MATLAB",
    "AWS & Oracle Cloud Infrastructure (OCI)",
    "RAG / Vector Databases (Oracle Vector Search)"
  ],
  business: [
    "Research Synthesis",
    "Written & Verbal Communication",
    "Stakeholder Coordination",
    "Presentation Design",
    "Team Leadership"
  ]
};
