import { Code2, Brain, Bot, Server, type LucideIcon } from 'lucide-react';

export const personal = {
  name: 'Niharika Javvaji',
  title: 'Software Engineer | Machine Learning, Deep Learning, Generative AI & Agentic AI',
  shortTitle: 'Software Engineer | ML, Deep Learning & Generative AI',
  location: 'Hyderabad, India',
  email: 'niharikajavvaji5@gmail.com',
  phone: '(+91) 8340863874',
  resumeUrl: './Niharika_Javvaji_Resume_Latest.pdf?v=5',
  socials: {
    linkedin: 'https://www.linkedin.com/in/niharika-javvaji-10b656193?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: 'https://github.com/niharikajavvaji',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

export const stats = [
  { value: '4', label: 'Years of Experience' },
  { value: '300–400', label: 'Statements Processed / Min' },
  { value: '14%', label: 'ROC-AUC Improvement' },
  { value: '17%', label: 'Gini Coefficient Increase' },
];

export interface ExperienceProject {
  title: string;
  points: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  client?: string;
  projects: ExperienceProject[];
}

export const experience: ExperienceItem[] = [
  {
    company: 'CAPGEMINI TECHNOLOGIES SERVICE Pvt. Ltd.',
    role: 'Software Engineer',
    location: 'Hyderabad, India',
    duration: 'Dec 2022 - Present',
    client: 'RBC',
    projects: [
      {
        title: 'Credit Risk Scoring',
        points: [
          'Designed credit risk scoring models using bank statement, credit bureau, and Days Past Due (DPD) data to accurately assess customer creditworthiness.',
          'Optimized a high-throughput scoring pipeline processing 300–400 bank statements per minute, reducing end-to-end runtime by 10%.',
          'Built and enhanced Savings Account (SA) and Current Account (CA) scoring models, improving ROC-AUC by up to 14% and Gini coefficient by up to 17% through feature engineering and model optimization.',
          'Developed a New-to-Credit (NTC) ML model using alternative financial and transaction data, achieving a ROC-AUC of 0.82 and Gini coefficient of 0.64, while supporting model validation, deployment, and monitoring and optimizing of production data pipelines.',
        ],
      },
      {
        title: 'LLM-Powered Analytics Platform - Natural Language to SQL',
        points: [
          'Engineered an end-to-end LLM-powered analytics platform leveraging RAG based NL-to-SQL architecture, enabling business users to query enterprise databases through natural language without writing SQL; integrated schema-aware retrieval using metadata, column descriptions, data types, semantic search, and primary/foreign-key relationships to identify relevant tables, generate multi-table JOIN queries, execute SQL, and deliver analytical DataFrames and visualizations across complex schemas with 80+ columns.',
          'Benchmarked and optimized the NL-to-SQL pipeline across 4 LLMs (LLaMA 3.1 8B, LLaMA 3.2 3B, GPT-3.5, and GPT-OSS 20B), systematically evaluating SQL generation accuracy, schema selection, JOIN correctness, prompt iterations, model regressions, SQL operation coverage, and edge cases to improve query reliability and strengthen production readiness.',
        ],
      },
      {
        title: 'Enterprise Employee Workflow Automation Agent',
        points: [
          'Built an internal employee productivity agent using LangGraph, Python, FastAPI, SQL, and RAG to automate HR/IT policy Q&A, leave balance lookups, timesheet submissions, and helpdesk ticketing.',
          'Implemented Human-in-the-Loop (HITL) approval workflows via LangGraph checkpoints to gate write actions behind explicit user confirmation, backed by parameterized SQL tools, recursion guardrails, and audit logging.',
          'Designed a two-tier caching strategy that serves static policy queries from a semantic cache while routing employee-specific database queries using JWT-authenticated employee IDs, deploying the containerized service via Docker and FastAPI with end-to-end execution tracing using Langsmith.',
        ],
      },
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
}

export const projects: Project[] = [
  {
    title: 'Hourly Traffic Volume Forecasting System | Uber Mentor-Led Internship',
    description:
      'Developed an hourly time-series traffic forecasting model during an Uber mentor-led internship program. Engineered temporal features and tuned XGBoost models using Scikit-learn to predict junction volume from historical traffic logs. Achieved a 15–20% reduction in forecasting error (RMSE/MAE) with potential integration into smart city platforms to optimize dynamic traffic signal timing and power real-time navigation rerouting.',
    technologies: [
      'Python',
      'Scikit-learn',
      'XGBoost',
      'Time-Series Forecasting',
      'Feature Engineering',
    ],
    features: [
      'Hourly time-series traffic volume forecasting',
      'Temporal feature engineering & XGBoost model tuning',
      '15–20% reduction in forecasting error (RMSE/MAE)',
      'Smart city integration for signal timing & navigation rerouting',
    ],
  },
  {
    title: 'BERT-Based Abstractive Text Summarization',
    description:
      'Developed an NLP application to generate concise summaries using a BERT-based transformer model. Implemented text preprocessing, tokenization, and model fine-tuning, evaluating performance with ROUGE metrics to produce coherent and context-aware summaries. This can automatically condense lengthy reports, articles, business documents into concise summaries.',
    technologies: [
      'Python',
      'BERT',
      'Transformers',
      'NLP',
      'ROUGE Metrics',
    ],
    features: [
      'Abstractive text summarization using BERT transformer model',
      'Text preprocessing & tokenization',
      'Model fine-tuning & ROUGE metric evaluation',
      'Automatic condensation of lengthy reports, articles & business documents',
    ],
  },
  {
    title: 'Dog Emotion Recognition using MobileNet and Transfer Learning',
    description:
      'Developed a canine emotion recognition system using CNN, MobileNet, and transfer learning to recognize emotions from facial images. Implemented image preprocessing, data augmentation, CNN fine-tuning, and performance evaluation to improve classification accuracy designed for integration with robotic and smart pet-care systems to enable real-time emotion monitoring and responsive pet interaction.',
    technologies: [
      'Python',
      'CNN',
      'MobileNet',
      'Transfer Learning',
      'Computer Vision',
    ],
    features: [
      'Canine emotion recognition from facial images',
      'Image preprocessing & data augmentation',
      'CNN fine-tuning & performance evaluation',
      'Real-time emotion monitoring for robotic & smart pet-care systems',
    ],
  },
];

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming & Data',
    icon: Code2,
    skills: [
      'Python',
      'Java',
      'C',
      'SQL (MySQL)',
      'NumPy',
      'Pandas',
      'Data Preprocessing',
      'Feature Engineering',
    ],
  },
  {
    title: 'Machine Learning & Deep Learning',
    icon: Brain,
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'NLP',
      'Computer Vision',
      'MLflow',
      'Model Validation',
      'Deployment',
      'Monitoring',
    ],
  },
  {
    title: 'Generative AI & LLMs',
    icon: Bot,
    skills: [
      'LangChain',
      'LangGraph',
      'Retrieval-Augmented Generation (RAG)',
      'Model Context Protocol (MCP)',
      'CrewAI',
      'AutoGen',
      'Hugging Face Transformers',
      'Ollama',
      'FAISS',
      'Prompt Engineering',
      'LLM Evaluation',
      'AI Agents',
      'Tool Calling',
      'Guardrails',
    ],
  },
  {
    title: 'Backend & Cloud',
    icon: Server,
    skills: [
      'FastAPI',
      'Flask',
      'Docker',
      'REST APIs',
      'AWS',
      'Git',
      'GitHub',
      'CI/CD',
      'Scalable Inference',
      'Logging & Monitoring',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology ( B. Tech, CSE)',
    institution: "St. Peter’s Engineering College",
    duration: '2018 - 2022',
  },
  {
    degree: 'Intermediate',
    institution: 'Sri Chaitanya Jr College',
    duration: '2016 - 2018',
  },
  {
    degree: 'Secondary School',
    institution: 'K.V.M Talent High School',
    duration: '2016',
  },
];

export interface Certification {
  title: string;
  issuer: string;
  platform: string;
  credentialUrl: string;
}

export const certifications: Certification[] = [
  {
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    platform: 'Coursera',
    credentialUrl: '#',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI',
    platform: 'Coursera',
    credentialUrl: '#',
  },
  {
    title: 'Professional Certificate Program in AI & Data Science',
    issuer: 'upGrad',
    platform: 'in association with PwC Academy',
    credentialUrl: '#',
  },
  {
    title: 'Uber Mentor-Led Internship Program',
    issuer: 'Uber',
    platform: 'Mentor-Led Internship',
    credentialUrl: '#',
  },
];

export const aboutParagraphs = [
  'Software Engineer with 4 years of experience designing and deploying scalable Machine Learning, Deep Learning, Generative AI, and Agentic AI solutions.',
  'Proficient in Python, SQL, Pandas, NumPy, and Scikit-learn, with hands-on experience building ML models, production-oriented data pipelines, RAG systems, and LLM-powered applications.',
  'Experienced in model deployment, monitoring, performance optimization, and AI solution development to address complex business problems and deliver measurable outcomes.',
];

export const contactHeading = 'Let\u2019s Build Something Intelligent Together';
export const contactDescription =
  'I am interested in opportunities involving Machine Learning, Generative AI, Agentic AI, data-driven applications, and scalable software development. Feel free to contact me to discuss a role, project, or collaboration.';



