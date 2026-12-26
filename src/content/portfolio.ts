/**
 * All portfolio content lives here. Every figure below comes from the CV
 * (Youssef_Hassan_CV.pdf). Edit this file to update the site.
 */

export const profile = {
  name: 'Youssef Hassan',
  title: 'Data Science & AI',
  intro: 'Data Science · Machine Learning · Artificial Intelligence',
  statement:
    'Building intelligent systems that transform complex data into meaningful insights, reliable predictions, and real-world solutions.',
  availability: 'Open to Internship Opportunities',
  email: 'yuossefhassan89@gmail.com',
  location: 'Alexandria, Egypt',
  linkedin: 'https://www.linkedin.com/in/youssef-hassan-97287a334',
  github: 'https://github.com/s-youssefelsaid',
  cv: '/Youssef_Hassan_CV.pdf',
  cvDownloadName: 'Youssef_Hassan_CV.pdf',
} as const;

export type NavItem = { id: string; label: string };

export const nav: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
];

export type Metric = {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
};

export const metrics: Metric[] = [
  {
    value: 10,
    decimals: 0,
    suffix: '+',
    label: 'Client projects',
    context: 'Machine learning work for freelance clients across classification, regression, NLP and computer vision.',
  },
  {
    value: 2,
    decimals: 0,
    suffix: '+',
    label: 'Years of freelance ML & NLP',
    context: 'Working independently with clients since September 2024.',
  },
  {
    value: 99.43,
    decimals: 2,
    suffix: '%',
    label: 'NSL-KDD test accuracy',
    context: 'Deep learning intrusion detection project, measured on 18,896 benchmark test samples.',
  },
  {
    value: 20000,
    decimals: 0,
    suffix: '+',
    label: 'Records in a sentiment pipeline',
    context: 'BERT and spaCy sentiment classification built for a client, reaching 91% test accuracy.',
  },
];

export const about = {
  lead:
    'I build machine learning systems for messy, real-world data, with most of my work in natural language and in finding the rare event hidden in normal traffic.',
  facts: [
    {
      label: 'Studying',
      text: 'Third-year Computational Science student, Data Science & Artificial Intelligence track, Zewail City University of Science and Technology.',
    },
    {
      label: 'Freelance',
      text: 'Data scientist since September 2024: taking client datasets from raw extraction through cleaning, feature engineering and modelling to documented, reproducible notebooks.',
    },
    {
      label: 'Security & anomaly detection',
      text: 'Gradient-boosted ensembles on CICIDS2017 traffic, a neural network on NSL-KDD, and an Isolation Forest pipeline on live Raspberry Pi sensor readings.',
    },
    {
      label: 'NLP',
      text: 'Sentiment classifiers built with BERT, spaCy and NLTK.',
    },
    {
      label: 'Looking for',
      text: 'An internship in Data Science, Machine Learning or AI Engineering, on-site or remote, working on production problems alongside experienced engineers.',
    },
  ],
  focus: [
    'Machine learning',
    'Natural language processing',
    'Network intrusion detection',
    'Anomaly detection',
    'Data preprocessing',
    'Predictive modelling',
  ],
};

export const education = {
  school: 'Zewail City University of Science and Technology',
  degree: 'Bachelor of Science in Computational Science',
  track: 'Data Science & Artificial Intelligence Track',
  dates: 'September 2024 — Expected 2028',
  location: 'Cairo, Egypt',
};

export type Role = {
  title: string;
  org: string;
  meta: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: 'Freelance Data Scientist',
    org: 'Self-Employed',
    meta: 'Remote',
    start: 'Sep 2024',
    end: 'Present',
    points: [
      'Developed machine learning models across 10+ client projects in classification, regression, NLP and computer vision, with Git version control.',
      'Extracted and preprocessed 8+ real-world datasets with Python and SQL, including cleaning, outlier removal and feature engineering.',
      'Improved model accuracy by 15–20% over baseline using Scikit-learn and XGBoost with cross-validation and hyperparameter tuning.',
      'Built a BERT and spaCy sentiment classification pipeline on 20,000+ records, reaching 91% test accuracy.',
      'Delivered documented, reproducible Jupyter notebooks for client reporting and handover.',
    ],
  },
  {
    title: 'AI Team Member',
    org: 'Zewail Tech Club',
    meta: 'Cairo, Egypt',
    start: 'Feb 2025',
    end: 'May 2025',
    points: [
      'Collaborated in a six-person team to build an NLP chatbot over a four-month project.',
      'Improved sentiment analysis F1-score by 12% over baseline with NLTK and spaCy models.',
      'Labelled 3,000+ text samples and co-authored two evaluation reports presented to faculty.',
    ],
  },
];

export const leadership: Role[] = [
  {
    title: 'Member, Outgoing Global Talent (oGT)',
    org: 'AIESEC',
    meta: 'Cairo, Egypt',
    start: 'Aug 2026',
    end: 'Present',
    points: [
      'Guide international candidates through the outgoing exchange process, from screening to placement.',
      'Coordinate placements with candidates and partner-entity stakeholders across countries.',
      'Screen applications, schedule interviews and maintain candidate records.',
    ],
  },
  {
    title: 'Active Member',
    org: 'Google Developer Student Club, Zewail Chapter',
    meta: 'Cairo, Egypt',
    start: 'Oct 2024',
    end: 'Present',
    points: [
      'Took part in hands-on Python, Git and Machine Learning workshops, and applied Git in coding challenges and peer sessions.',
    ],
  },
];

export type ProjectResult = { figure: string; label: string };

export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string[];
  tech: string[];
  results: ProjectResult[];
  highlights: string[];
  note?: string;
  github: string;
  visual: 'soc' | 'nids' | 'iot' | 'app';
  /** Optional image (e.g. the IoT poster) placed in /public/projects/. Replaces the diagram when set. */
  image?: { src: string; alt: string; width: number; height: number; caption?: string };
};

export const projects: Project[] = [
  {
    slug: 'soc-simulator',
    number: '01',
    title: 'AI-Powered Security Operations Center (SOC) Simulator',
    shortTitle: 'SOC Simulator',
    category: 'Machine Learning / Cybersecurity',
    summary:
      'A binary intrusion detection pipeline trained on roughly one million CICIDS2017 traffic records, with an ensemble of boosted models, threshold tuning and severity-based alerts.',
    overview:
      'The SOC Simulator models the first line of a security operations centre: it reads network flow records, decides whether each flow is benign or malicious, and turns the decisions into alerts ranked by severity, the way an analyst queue would receive them.',
    problem:
      'Attack traffic is a small minority of network flows, so a classifier can look accurate while missing the events that matter. The pipeline had to handle class imbalance, keep false alarms low enough to be usable, and produce output an analyst could triage.',
    approach: [
      'Prepared approximately 1 million CICIDS2017 network traffic records for binary classification (benign vs. attack).',
      'Rebalanced the training data with SMOTE to address the minority attack class.',
      'Trained LightGBM, XGBoost and CatBoost and combined them through ensemble learning.',
      'Added Isolation Forest as an unsupervised anomaly signal alongside the supervised models.',
      'Optimised decision thresholds instead of relying on the default 0.5 cut-off.',
      'Generated severity-based alerts from model output to simulate an analyst queue.',
    ],
    tech: ['Python', 'LightGBM', 'XGBoost', 'CatBoost', 'SMOTE', 'Isolation Forest'],
    results: [
      { figure: '~1M', label: 'CICIDS2017 traffic records' },
      { figure: '99.99%', label: 'Reported F1-score, LightGBM' },
      { figure: '149,988', label: 'Samples in the stratified test set' },
    ],
    highlights: ['Ensemble learning', 'Threshold optimisation', 'Severity-based alert generation'],
    note: 'The F1-score is reported on a stratified hold-out split of CICIDS2017. It is a benchmark result, not a measure of performance on live production traffic.',
    github: 'https://github.com/s-youssefelsaid/cyber-security-soc',
    visual: 'soc',
  },
  {
    slug: 'deep-learning-nids',
    number: '02',
    title: 'Deep Learning-Based Network Intrusion Detection System',
    shortTitle: 'Deep Learning NIDS',
    category: 'Deep Learning / Network Security',
    summary:
      'A neural network intrusion detector on the NSL-KDD benchmark, with categorical feature encoding, class weighting, early stopping and interactive evaluation dashboards.',
    overview:
      'This project trains a neural network to separate normal connections from intrusions in NSL-KDD, a standard benchmark for network intrusion detection, and presents the evaluation through interactive Plotly dashboards.',
    problem:
      'NSL-KDD mixes categorical protocol fields with numeric traffic statistics and is unevenly distributed between classes. A neural model needs consistent encoding, protection against overfitting and a clear view of where it makes mistakes.',
    approach: [
      'Encoded the categorical connection features for the network input.',
      'Applied class weighting so the minority class carried appropriate weight during training.',
      'Built and trained the network in TensorFlow and Keras, with early stopping to halt training before overfitting.',
      'Evaluated on the held-out NSL-KDD test set with accuracy and ROC-AUC.',
      'Built interactive Plotly dashboards for model evaluation.',
    ],
    tech: ['TensorFlow', 'Keras', 'Scikit-learn', 'Plotly'],
    results: [
      { figure: '99.43%', label: 'NSL-KDD test accuracy' },
      { figure: '99.94%', label: 'ROC-AUC' },
      { figure: '18,896', label: 'Test samples' },
    ],
    highlights: ['Feature encoding', 'Class weighting', 'Early stopping', 'Interactive evaluation dashboards'],
    note: 'Metrics are measured on the project’s NSL-KDD test split and describe benchmark performance only.',
    github: 'https://github.com/s-youssefelsaid/cryptographic-protection',
    visual: 'nids',
  },
  {
    slug: 'iot-anomaly-detection',
    number: '03',
    title: 'IoT Anomaly Detection System',
    shortTitle: 'IoT Anomaly Detection',
    category: 'Machine Learning / Internet of Things',
    summary:
      'A hybrid anomaly detection pipeline built around a Raspberry Pi 4, MQTT and Node-RED, scoring sensor readings with time-series features and Isolation Forest.',
    overview:
      'The system connects a physical sensing setup to a machine learning model. It brings together a Raspberry Pi 4, MQTT messaging and Node-RED with time-series features and an Isolation Forest, to flag abnormal readings in real time.',
    problem:
      'Sensor faults and abnormal conditions such as overheating are rare and rarely labelled, so the detector has to learn what normal looks like and react quickly when readings drift away from it.',
    approach: [
      'Collected approximately 5,400 sensor readings for training and analysis.',
      'Engineered time-series features from the raw sensor stream.',
      'Combined the engineered features with an Isolation Forest model in a hybrid detection pipeline.',
      'Connected the pipeline to a Raspberry Pi 4 with MQTT messaging and Node-RED flows.',
      'Tested detection in a real-time simulation that included six high-temperature events.',
    ],
    tech: ['Python', 'Isolation Forest', 'MQTT', 'Node-RED', 'Raspberry Pi 4'],
    results: [
      { figure: '~5,400', label: 'Sensor readings' },
      { figure: '88.9%', label: 'Simulation accuracy on 18 samples' },
      { figure: '6 of 6', label: 'High-temperature events detected in real time' },
    ],
    highlights: ['Time-series feature engineering', 'Hybrid anomaly detection pipeline'],
    note: 'The 88.9% figure comes from a real-time simulation of 18 samples. It is a small-sample result, not a general accuracy claim.',
    github: 'https://github.com/s-youssefelsaid/nab-anomaly-detection',
    visual: 'iot',
    // To show the project poster instead of the diagram, add the file to
    // public/projects/ and uncomment (set the real pixel size):
    // image: { src: '/projects/iot-poster.webp', alt: 'IoT Anomaly Detection System project poster', width: 1600, height: 2263 },
  },
  {
    slug: 'fittrack-pro',
    number: '04',
    title: 'FitTrack Pro: Smart Health & Fitness Tracker',
    shortTitle: 'FitTrack Pro',
    category: 'Software Engineering / Full-Stack Web',
    summary:
      'A Flask web app that brings workouts, nutrition and weight into one timeline, built on a layered architecture with 183 automated tests and a Docker build checked in CI.',
    overview:
      'Built with Ali Elwakeel for CSAI 203, Introduction to Software Engineering, at Zewail City. Members log routines, meals, water and weight, compare them over the same period, and open any day to see the meals and exercises behind the numbers. A Smart Coach suggests next steps and explains each one.',
    problem:
      'Workouts, meals and weight are usually tracked in separate places, which hides how they relate. The app also had to keep every member’s data isolated while still letting members share routines with each other.',
    approach: [
      'Flask application factory with separate development, testing and production configurations.',
      'Layered design: Blueprint controllers, a service layer for validation, sharing rules and analytics, and SQLAlchemy repositories with ownership checks and transactions.',
      'Jinja views with responsive CSS and locally bundled Chart.js for monthly trends.',
      'Smart Coach applies four rules to logged activity; every suggestion explains itself and can be dismissed for 14 days.',
      'Calorie-burn estimates use activity intensity, duration and the latest weight; reports flag workouts without enough data for an estimate.',
      'GitHub Actions runs the tests with an 80% coverage gate, builds the Docker image and verifies a demo login, and checks twelve pages at three widths in Chrome, Firefox and Edge.',
    ],
    tech: ['Python', 'Flask', 'SQLAlchemy', 'Jinja', 'Chart.js', 'pytest', 'Docker', 'GitHub Actions'],
    results: [
      { figure: '183', label: 'Automated tests passing' },
      { figure: '93%', label: 'Coverage, controllers and repositories' },
      { figure: '3', label: 'Browsers in the responsive checks' },
    ],
    highlights: ['Account isolation and routine sharing', 'Personal records and workout streaks', 'Hydration tracking', 'CSV export of workouts, meals, water and weight'],
    note: 'Test count and coverage were measured by running the suite on the main branch in December 2026. Coverage applies to controllers and repositories, the scope of the CI gate.',
    github: 'https://github.com/s-youssefelsaid/FitTrack-Pro--',
    visual: 'app',
    image: {
      src: '/projects/fittrack-dashboard.webp',
      alt: 'FitTrack Pro dashboard showing the daily summary, Smart Coach suggestions and goal progress for a demo account',
      width: 1707,
      height: 1062,
      caption: 'Dashboard of the running app with its seeded demo account',
    },
  },
];

export type SkillGroup = { name: string; items: string[] };

export const skills: SkillGroup[] = [
  { name: 'Programming & Data', items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Data Visualization'] },
  {
    name: 'Machine Learning',
    items: [
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'CatBoost',
      'Random Forest',
      'Decision Trees',
      'Feature Engineering',
      'Cross-Validation',
      'Hyperparameter Tuning',
      'Predictive Modeling',
    ],
  },
  {
    name: 'Deep Learning & NLP',
    items: ['TensorFlow', 'Keras', 'BERT', 'Hugging Face Transformers', 'spaCy', 'NLTK', 'TF-IDF'],
  },
  { name: 'Tools & MLOps', items: ['Git', 'MLflow', 'Jupyter'] },
];

export const languages = ['Arabic (Native)', 'English (B2, Upper-Intermediate)'];

export type Certification = { name: string; issuer: string; date: string };

export const certifications: Certification[] = [
  { name: 'Machine Learning Specialization', issuer: 'Stanford / Coursera', date: 'Apr 2025' },
  { name: 'Introduction to AI', issuer: 'Cisco', date: 'May 2025' },
  { name: 'Introduction to Data Science', issuer: 'Cisco', date: 'Mar 2025' },
  { name: 'Python for Data Science', issuer: 'Microsoft / edX', date: 'Jan 2025' },
];
