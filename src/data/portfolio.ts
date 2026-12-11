export type ProjectCategory = "MLOps & AI" | "Quantum & FPGA" | "Coursework";

export interface EducationEntry {
  id: string;
  degree: string;
  shortLabel: string;
  institute: string;
  score: string;
  years: string;
  summary: string;
  courseworkGroup?: "MS(R)" | "M.Sc" | "B.Sc";
  tier: "higher" | "school";
}

export interface ResearchEntry {
  id: string;
  badge: string;
  title: string;
  role: string;
  period: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  date: string;
  category: Exclude<ProjectCategory, "Coursework"> | "Coursework";
  filterCategories: ProjectCategory[];
  badge: string;
  image?: string;
  svgKind?: "cifar" | "emoji" | "vqa" | "tunneling";
  imageAlt: string;
  bullets: string[];
  tags: string[];
  repoUrl: string;
  isCoursework: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CourseworkGroup {
  id: string;
  degree: "MS(R)" | "M.Sc" | "B.Sc";
  institute: string;
  courses: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: "Teaching" | "Leadership";
  details?: string[];
}

export const PROFILE = {
  name: "Souvik Sarkar",
  monogram: "SS",
  tagline: "Photonics & Quantum Computing Researcher | ML/MLOps Enthusiast",
  heroIntro:
    "MS(R) researcher at IIT Kanpur stabilizing optical cavities with FPGA PID control for high-fidelity ion-trap quantum gates, paired with end-to-end ML, MLOps, and AI agent systems.",
  aboutParagraphs: [
    "My work sits at the intersection of experimental quantum photonics and production-oriented machine learning. At the Indian Institute of Technology Kanpur, I investigate FPGA-based laser intensity stabilization and spectroscopy frequency locking to raise quantum gate fidelity in ion-trap architectures.",
    "Building on an M.Sc in Physics from Jamia Millia Islamia Central University and a B.Sc in Physics from the University of Calcutta, I pair mathematical modeling and quantum simulation (Qiskit, QuTiP, PennyLane, Strawberry Fields) with reproducible ML pipelines using ZenML, MLflow, DVC, FinBERT, and LLM agents.",
  ],
  emails: [
    { label: "Institute Email", value: "souviksa23@iitk.ac.in" },
    { label: "Personal Email", value: "souvikiitk@gmail.com" },
  ],
  githubHandle: "souvikiitk",
  githubUrl: "https://github.com/souvikiitk",
  linkedinHandle: "souvik-sarkar1",
  linkedinUrl: "https://www.linkedin.com/in/souvik-sarkar1",
} as const;

export const EDUCATION: EducationEntry[] = [
  {
    id: "msr-iitk",
    degree: "MS(R) Photonics Science & Engineering",
    shortLabel: "MS(R) Photonics · IIT Kanpur",
    institute: "Indian Institute of Technology Kanpur",
    score: "8.77 CGPA",
    years: "2023–Present",
    summary:
      "Graduate research focused on enhancing ion-trap quantum gate fidelity via FPGA/Arduino laser intensity stabilization and spectroscopy-based frequency locking.",
    courseworkGroup: "MS(R)",
    tier: "higher",
  },
  {
    id: "msc-jmi",
    degree: "M.Sc Physics",
    shortLabel: "M.Sc Physics · Jamia Millia Islamia",
    institute: "Jamia Millia Islamia Central University",
    score: "8.45 CGPA",
    years: "2020–2022",
    summary:
      "Master's specialization in advanced quantum mechanics, laser physics, quantum optics, computational physics in Python, and skyrmion spin dynamics.",
    courseworkGroup: "M.Sc",
    tier: "higher",
  },
  {
    id: "bsc-cu",
    degree: "B.Sc Physics",
    shortLabel: "B.Sc Physics · University of Calcutta",
    institute: "University of Calcutta",
    score: "65.25%",
    years: "2016–2020",
    summary:
      "Undergraduate foundation spanning mathematical physics, quantum and classical mechanics, optics, electronics, electromagnetism, and numerical analysis in C.",
    courseworkGroup: "B.Sc",
    tier: "higher",
  },
  {
    id: "wbchse-12",
    degree: "12th (Higher Secondary)",
    shortLabel: "12th · WBCHSE",
    institute: "West Bengal Council of Higher Secondary Education",
    score: "75.6%",
    years: "2013–2015",
    summary: "Higher secondary schooling under the West Bengal Council of Higher Secondary Education.",
    tier: "school",
  },
  {
    id: "wbbse-10",
    degree: "10th (Secondary)",
    shortLabel: "10th · WBBSE",
    institute: "West Bengal Board of Secondary Education",
    score: "65.57%",
    years: "2013",
    summary: "Secondary schooling under the West Bengal Board of Secondary Education.",
    tier: "school",
  },
];

export const INTERNSHIP = {
  company: "Qulabs Software India Pvt Ltd",
  role: "Quantum Computing Intern",
  location: "Remote",
  period: "Feb 2022 – Aug 2022",
  bullets: [
    "Worked on Classical Mid Circuit measurements using QASM in IBM Quantum Backend.",
    "Worked on Gaussian Boson Sampling with Xanadu Borealis.",
    "Built a Continuous Variable Quantum Computing simulator to optimize photonic systems.",
  ],
  tags: ["QASM", "IBM Quantum", "Xanadu Borealis", "Gaussian Boson Sampling", "CV Quantum"],
};

export const FEATURED_RESEARCH: ResearchEntry[] = [
  {
    id: "ion-trap-fpga",
    badge: "MS(R) Thesis",
    title: "Enhancing Quantum Gate Fidelity with FPGA for Ion Trap Quantum Computing",
    role: "Graduate Researcher · IIT Kanpur",
    period: "Dec 2023–Present",
    image: "/images/research-fpga-cavity.jpg",
    imageAlt:
      "Studio hardware render of a Fabry-Perot optical frequency-locking cavity coupled to an FPGA controller module",
    bullets: [
      "Stabilizing laser intensity to achieve high-fidelity quantum gate operations in ion trap systems.",
      "Implementing PID controllers on FPGA and Arduino for precise laser intensity regulation.",
      "Developing spectroscopy-based frequency locking techniques to enhance laser bandwidth stability.",
    ],
    tags: ["Ion Trap", "FPGA", "Arduino", "PID Control", "Laser Spectroscopy"],
  },
  {
    id: "skyrmion-dynamics",
    badge: "M.Sc Project",
    title: "Dynamics of Skyrmion",
    role: "Master's Researcher · Jamia Millia Islamia",
    period: "Jul 2021–Jun 2022",
    image: "/images/research-skyrmion.jpg",
    imageAlt:
      "Minimalist 3D visualization of a magnetic skyrmion spin texture and radial spin vectors",
    bullets: [
      "Performed mathematical modeling and simulations using magnetic Hamiltonians and the LLG Equation.",
      "Analyzed skyrmion radius changes and observed the skyrmion Hall effect through dynamic simulations.",
    ],
    tags: ["LLG Equation", "Magnetic Hamiltonians", "Skyrmion Hall Effect", "Python"],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: "nyc-taxi-mlops",
    title: "MLOps for New York City Taxi Fare Prediction",
    date: "Jan 2025",
    category: "MLOps & AI",
    filterCategories: ["MLOps & AI"],
    badge: "MLOps Pipeline",
    image: "/images/project-taxi-mlops.jpg",
    imageAlt:
      "Minimalist 3D dark geospatial transit trajectories over Manhattan in PlayStation blue",
    bullets: [
      "Built an end-to-end ML pipeline using ZenML with modular steps for data loading, feature engineering, model training, and evaluation.",
      "Integrated MLflow experiment tracking to log metrics, parameters, and artifacts for model comparison.",
      "Deployed an interactive Streamlit app with a Folium map, enabling real-time fare predictions.",
    ],
    tags: ["ZenML", "MLflow", "Streamlit", "Folium", "Python"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: false,
  },
  {
    id: "reddit-sentiment-mlops",
    title: "MLOps for Sentiment Analysis Based on Reddit Comments",
    date: "Jun 2025",
    category: "MLOps & AI",
    filterCategories: ["MLOps & AI"],
    badge: "NLP & DVC",
    image: "/images/project-reddit-sentiment.jpg",
    imageAlt:
      "Abstract dark glass data pipeline layers with glowing blue sentiment streams",
    bullets: [
      "Designed and implemented an end-to-end sentiment analysis pipeline using a Reddit comments dataset.",
      "Used NLTK for data preprocessing and automated data versioning and pipeline management with DVC.",
      "Built and deployed a Flask API for real-time sentiment inference.",
    ],
    tags: ["NLTK", "DVC", "Flask", "Scikit-learn", "MLOps"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: false,
  },
  {
    id: "finance-ai-agent",
    title: "Finance AI Agent",
    date: "Jul 2025",
    category: "MLOps & AI",
    filterCategories: ["MLOps & AI"],
    badge: "MCP AI Agent",
    image: "/images/project-finance-agent.jpg",
    imageAlt:
      "Dark obsidian reasoning graph with glowing blue crystalline nodes and orbital rings",
    bullets: [
      "Developed a finance-focused AI agent integrating Groq API for LLM reasoning, with DuckDuckGo and yFinance for real-time data retrieval.",
      "Implemented memory and context retention for multi-turn interactions.",
      "Deployed via MCP server for modular agent-client communication.",
    ],
    tags: ["Groq API", "MCP Server", "DuckDuckGo", "yFinance", "Agents"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: false,
  },
  {
    id: "stock-sentiment-finbert",
    title: "Predicting Stock Price Fluctuations from Market Sentiment",
    date: "Aug 2025",
    category: "MLOps & AI",
    filterCategories: ["MLOps & AI"],
    badge: "FinBERT · Opik",
    image: "/images/project-finbert-stock.jpg",
    imageAlt:
      "Sculpted dark surface with luminous blue predictive market regression waveforms",
    bullets: [
      "Fine-tuned FinBERT for regression on financial news data to predict market price fluctuations and improved performance over baseline models.",
      "Implemented experiment tracking with Comet Opik for hyperparameter tuning and performance analysis.",
      "Developed and deployed a Streamlit app integrated with a live News API for real-time predictions.",
    ],
    tags: ["FinBERT", "Comet Opik", "Streamlit", "News API", "PyTorch"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: false,
  },
  {
    id: "fpga-awg",
    title: "Arbitrary Wave Generator Based on FPGA",
    date: "Jun–Jul 2024",
    category: "Quantum & FPGA",
    filterCategories: ["Quantum & FPGA"],
    badge: "FPGA · Verilog",
    image: "/images/project-fpga-awg.jpg",
    imageAlt:
      "Matte-black FPGA development module alongside an oscilloscope displaying blue sine, square, and triangle waves",
    bullets: [
      "Implemented a Numerically Controlled Oscillator (NCO) on FPGA for high-precision waveform generation.",
      "Utilized a lookup table (LUT) approach for efficient sine, square, and triangular wave synthesis.",
    ],
    tags: ["FPGA", "Verilog", "NCO", "LUT", "Digital Hardware"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: false,
  },
  {
    id: "cifar10-cs771",
    title: "CIFAR-10 Classification — CS771",
    date: "Nov 2024",
    category: "Coursework",
    filterCategories: ["Coursework", "MLOps & AI"],
    badge: "CS771 · Coursework",
    svgKind: "cifar",
    imageAlt: "Geometric prototype cluster representation for lifelong CIFAR-10 learning",
    bullets: [
      "Implemented a Lifelong-with-Prototypes (LwP) classifier using EfficientNet-B3 for feature extraction and a PyTorch precomputation pipeline.",
      "Designed incremental learning strategies to reduce catastrophic forgetting, achieving ~85% average accuracy across two training/update sets.",
    ],
    tags: ["PyTorch", "EfficientNet-B3", "Continual Learning", "CS771"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: true,
  },
  {
    id: "emoji-text-cs771",
    title: "Emoji, Text-Sequence, Deep-Features Classification — CS771",
    date: "Oct 2024",
    category: "Coursework",
    filterCategories: ["Coursework", "MLOps & AI"],
    badge: "CS771 · 98.97%",
    svgKind: "emoji",
    imageAlt: "Multi-modal sequence and feature fusion schematic",
    bullets: [
      "Built ML/DL models using PyTorch, TensorFlow, and scikit-learn experimenting with emoji2vec, one-hot encodings, LSTM, GRU, and Logistic Regression.",
      "Achieved 96.52% (emoticons), 98.36% (deep features), 88.75% (text sequence), and 98.97% combined accuracy via feature merging.",
    ],
    tags: ["PyTorch", "TensorFlow", "LSTM / GRU", "emoji2vec", "CS771"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: true,
  },
  {
    id: "vqa-phy676",
    title: "Variational Quantum Algorithms — PHY676",
    date: "Mar–Apr 2024",
    category: "Coursework",
    filterCategories: ["Coursework", "Quantum & FPGA"],
    badge: "PHY676 · Quantum",
    svgKind: "vqa",
    imageAlt: "Parameterized variational quantum circuit and Ising lattice topology",
    bullets: [
      "Worked on QAOA, VQE, Quantum Annealing, and QUBO formulations for combinatorial optimization.",
      "Solved Ising chain problems with Qiskit and Qutip, and implemented quantum annealing on D-Wave's quantum solver.",
    ],
    tags: ["Qiskit", "Qutip", "QAOA / VQE", "D-Wave QUBO", "PHY676"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: true,
  },
  {
    id: "quantum-tunneling-ee683",
    title: "Simulation of Quantum Tunneling Phenomena — EE683",
    date: "Oct 2023",
    category: "Coursework",
    filterCategories: ["Coursework", "Quantum & FPGA"],
    badge: "EE683 · Photonics",
    svgKind: "tunneling",
    imageAlt: "Time-evolving quantum wave packet transmission across potential barriers",
    bullets: [
      "Used the Finite Difference Direct Matrix Method to solve the spatial part and calculated time evolution of the wave packet.",
      "Simulated single barrier, double barrier, and moving barrier quantum tunneling scenarios.",
    ],
    tags: ["Finite Difference", "Wave Packet", "Quantum Mechanics", "EE683"],
    repoUrl: "https://github.com/souvikiitk",
    isCoursework: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Systems, simulation & hardware description",
    items: ["Python", "C", "C++", "Verilog", "SystemVerilog"],
  },
  {
    id: "frameworks-ml",
    title: "ML, Data & Analytics",
    subtitle: "Modeling, deep learning & BI tooling",
    items: ["Scikit-learn", "PyTorch", "TensorFlow", "SQL", "Tableau", "Power BI"],
  },
  {
    id: "quantum",
    title: "Quantum Computing",
    subtitle: "Gate-based & continuous-variable stacks",
    items: ["Qiskit", "Qutip", "PennyLane", "Strawberry Fields"],
  },
  {
    id: "mlops-hardware",
    title: "MLOps, Agents & Hardware",
    subtitle: "From reproducible pipelines to FPGA control",
    items: ["ZenML", "MLflow", "DVC", "Flask", "Streamlit", "Comet Opik", "Groq API", "MCP", "FPGA", "Arduino"],
  },
];

export const RELEVANT_COURSEWORK: CourseworkGroup[] = [
  {
    id: "cw-msr",
    degree: "MS(R)",
    institute: "Indian Institute of Technology Kanpur",
    courses: [
      "Intro to Photonics",
      "Quantum and Wave Phenomena",
      "Quantum Technology",
      "Photonics Lab Techniques",
      "Intro to Machine Learning",
    ],
  },
  {
    id: "cw-msc",
    degree: "M.Sc",
    institute: "Jamia Millia Islamia Central University",
    courses: [
      "Advanced Quantum Mechanics",
      "Electronics",
      "Electrodynamics",
      "Nuclear Physics",
      "Laser & Photonics",
      "Computational Physics in Python",
      "Quantum Optics",
    ],
  },
  {
    id: "cw-bsc",
    degree: "B.Sc",
    institute: "University of Calcutta",
    courses: [
      "Mathematical Physics",
      "Quantum Mechanics",
      "Classical Mechanics",
      "Nuclear Physics",
      "Atomic Physics",
      "Optics",
      "Electronics",
      "Electromagnetism",
      "Numerical Analysis in C",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: "ibm-fall-2022",
    title: "IBM Quantum Fall Challenge 2022",
    tier: "Intermediate Badge",
    detail: "Completed quantum computing circuit & algorithm challenges on IBM Quantum.",
  },
  {
    id: "qiskit-gss-2022",
    title: "Qiskit Global Summer School 2022",
    tier: "Advanced Badge",
    detail: "Completed intensive curriculum and lab assessments in quantum simulation.",
  },
];

export const ONLINE_COURSES = [
  "Econometrics A-Z: Theories, Models, Functions, and Data",
  "Master Statistics & Machine Learning: Intuition, Math, Code",
];

export const TEACHING_AND_LEADERSHIP: ExperienceEntry[] = [
  {
    id: "ta-pse605",
    role: "Teaching Assistant — Photonics Lab Techniques (PSE605)",
    organization: "IIT Kanpur",
    period: "Jan–Apr 2024",
    category: "Teaching",
    details: ["Diode Laser Experiment", "Michelson Interferometer Experiment"],
  },
  {
    id: "senator-iitk",
    role: "Senator, Student Senate",
    organization: "IIT Kanpur",
    period: "Apr 2025–Present",
    category: "Leadership",
  },
  {
    id: "inst-sec-acc",
    role: "Institute Secretary, Academic and Career Council",
    organization: "IIT Kanpur",
    period: "Apr 2025–Present",
    category: "Leadership",
  },
  {
    id: "mess-sec-h11",
    role: "Mess Secretary (Menu and Operations)",
    organization: "Hall of Residence 11, IIT Kanpur",
    period: "Feb 2025–Present",
    category: "Leadership",
  },
  {
    id: "dpgc-rep",
    role: "DPGC Student Representative",
    organization: "IIT Kanpur",
    period: "Oct 2024–Oct 2025",
    category: "Leadership",
  },
  {
    id: "manager-acc",
    role: "Manager, Academic and Career Council",
    organization: "IIT Kanpur",
    period: "Sep 2024–Apr 2025",
    category: "Leadership",
  },
  {
    id: "udghosh-2024",
    role: "Organiser of Hospitality, UDGHOSH 2024",
    organization: "IIT Kanpur",
    period: "Oct 2024",
    category: "Leadership",
  },
];
