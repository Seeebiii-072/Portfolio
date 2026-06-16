import {
  Brain,
  BriefcaseBusiness,
  Code2,
  Database,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Mic,
  Phone,
  Sparkles,
  Workflow
} from "lucide-react";

export const profile = {
  name: "Haseeb Ishtiaq",
  title: "AI Engineer",
  headline: "AI Engineer building intelligent systems for documents, speech, vision, and automation.",
  summary:
    "I design and build applied AI systems across computer vision, speech AI, OCR, NLP, embeddings, and intelligent automation. My work spans model experimentation, backend APIs, dashboards, Flutter apps, and production-minded AI workflows.",
  location: "Rawalpindi, Pakistan",
  email: "ishtiaqhaseeeb@gmail.com",
  phone: "+92-347-906-1725",
  linkedin: "https://www.linkedin.com/in/haseeb-ishtiaq-b90229355/",
  github: "https://github.com/Seeebiii-072",
  resume: "/resume/Haseeb_Ishtiaq_Resume.pdf",
  image: "/images/haseeb-professional.jpeg",
  portrait: "/images/haseeb-portrait.jpeg",
  stats: [
    { label: "Public repositories", value: "14" },
    { label: "AI degree", value: "BS" },
    { label: "Core systems", value: "CV + LLM" },
    { label: "Product stack", value: "API + App" }
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Seeebiii-072", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/haseeb-ishtiaq-b90229355/", icon: Linkedin },
    { label: "Email", href: "mailto:ishtiaqhaseeeb@gmail.com", icon: Mail }
  ]
};

export const focusAreas = [
  {
    title: "Document Intelligence",
    description: "Resume parsing, OCR extraction, PDF analysis, summarization, and text-to-audio workflows.",
    icon: FileText
  },
  {
    title: "Multimodal AI",
    description: "Embedding search across text, image, audio, video, and document inputs.",
    icon: Sparkles
  },
  {
    title: "Speech AI",
    description: "Urdu and English speech transcription with Whisper, Wav2Vec2, Flask, and Flutter.",
    icon: Mic
  },
  {
    title: "Computer Vision",
    description: "YOLO, OpenCV, RoboFlow, image classification, annotation, and visual understanding.",
    icon: Brain
  }
];

export const skills = [
  {
    category: "AI / Machine Learning",
    icon: Brain,
    items: ["Python", "PyTorch", "TensorFlow", "Keras", "Deep Learning", "Classification"]
  },
  {
    category: "LLM / NLP",
    icon: Sparkles,
    items: ["BART", "Sentence Transformers", "Hugging Face", "LLMs", "Embeddings", "Summarization"]
  },
  {
    category: "Computer Vision",
    icon: Workflow,
    items: ["YOLO", "OpenCV", "RoboFlow", "OCR", "Image Annotation", "Object Detection"]
  },
  {
    category: "Speech & Audio",
    icon: Mic,
    items: ["Whisper", "Wav2Vec2", "STT", "TTS", "gTTS", "Audio Processing"]
  },
  {
    category: "Backend",
    icon: Code2,
    items: ["FastAPI", "Flask", "REST APIs", "Streamlit", "CORS", "Model APIs"]
  },
  {
    category: "Data & Search",
    icon: Database,
    items: ["SQL Server", "MySQL", "ChromaDB", "Vector DBs", "Semantic Search", "Similarity Matching"]
  }
];

export const projects = [
  {
    title: "AI Resume Autofill System",
    category: "LLM Automation",
    description:
      "Universal resume parser and web form autofill system with FastAPI, AI profile generation, and intelligent field mapping for Google Forms, JotForm, and career pages.",
    stack: ["FastAPI", "Python", "JavaScript", "OpenRouter", "PyMuPDF", "REST API"],
    href: "https://github.com/Seeebiii-072/AI-Resume-Parsing-Mapping-and-Filled-Forms-Field-using-AI",
    featured: true
  },
  {
    title: "Multi-Modal AI Embedding System",
    category: "Multimodal Search",
    description:
      "AI-powered retrieval system for text, image, audio, video, and documents using CLIP, YOLO, BLIP, Whisper, FastAPI, and ChromaDB.",
    stack: ["CLIP", "YOLO", "BLIP", "Whisper", "ChromaDB", "FastAPI"],
    href: "https://github.com/Seeebiii-072/Multi-Modal-AI-Embedding-System-Development",
    featured: true
  },
  {
    title: "Urdu & English Speech Transcription",
    category: "Speech AI",
    description:
      "Cross-platform Flutter app with Flask backend for real-time Urdu and English speech-to-text transcription using Wav2Vec2 AI models.",
    stack: ["Flutter", "Dart", "Flask", "PyTorch", "Transformers", "Wav2Vec2"],
    href: "https://github.com/Seeebiii-072/Speech-To-Text-English-Urdu-Both",
    featured: true
  },
  {
    title: "PDF to CSV OCR Extraction",
    category: "Document AI",
    description:
      "Layout-aware OCR pipeline that reconstructs rows from scanned PDFs and exports structured employee records to CSV.",
    stack: ["Python", "pytesseract", "OpenCV", "pdf2image", "NumPy"],
    href: "https://github.com/Seeebiii-072/PDF_to_CSV",
    featured: false
  },
  {
    title: "Records Management AI Dashboard",
    category: "Local LLM Dashboard",
    description:
      "Streamlit dashboard that analyzes uploaded PDFs with Ollama/Llama 3, extracts departments and tools, visualizes insights, and exports data.",
    stack: ["Streamlit", "Ollama", "Llama 3", "Python", "PDF Analysis"],
    href: "https://github.com/Seeebiii-072/records-management-dashboard",
    featured: false
  },
  {
    title: "Rule-Based Examination Trend System",
    category: "Predictive Analytics",
    description:
      "Final year AI expert system that predicts student exam performance with logistic regression and dynamic SQL Server rules.",
    stack: ["Python", "SQL Server", "Logistic Regression", "Rule Engine"],
    href: "https://github.com/Seeebiii-072/RULE-BASED-SYSTEM",
    featured: false
  }
];

export const githubRepos = [
  "AI-Resume-Parsing-Mapping-and-Filled-Forms-Field-using-AI",
  "newextract",
  "ai-autofill-extension",
  "PDF_to_CSV",
  "records-management-dashboard",
  "haseeb-portfolio",
  "Multi-Modal-AI-Embedding-System-Development",
  "flower-classifier",
  "Pdf_to_explanation-Text_To_Speech-",
  "STT-Multiple-speaker",
  "Speech-To-Text-English-Urdu-Both",
  "Sentiment_Analyzer",
  "InternIntelligence_Hyperparameter_Tuning",
  "RULE-BASED-SYSTEM"
];

export const experiences = [
  {
    company: "SPS-NSTP, NUST",
    role: "Junior AI Engineer Intern",
    period: "April 2026 - Present",
    location: "Islamabad, Pakistan",
    points: [
      "Contributing to AI research and development in a national science and technology park setting.",
      "Implementing deep learning solutions with Python and transformer-based models.",
      "Working on autonomous workflows and real-time speech translation projects."
    ],
    stack: ["Python", "Transformers", "Deep Learning", "AI Workflows"],
    current: true
  },
  {
    company: "Code Celix-NASTP",
    role: "Junior AI Engineer Intern",
    period: "September 2025 - December 2025",
    location: "Rawalpindi, Pakistan",
    points: [
      "Designed an AI-powered Urdu and English speech-to-text system using transformer models.",
      "Built multi-format document processing for PDF, DOCX, PPTX, summaries, explanations, and audio output.",
      "Applied BART, Sentence Transformers, and gTTS to intelligent document understanding."
    ],
    stack: ["Whisper", "BART", "Sentence Transformers", "gTTS", "Flask"],
    current: false
  }
];

export const education = [
  {
    title: "Bachelor of Science in Artificial Intelligence",
    institution: "BIIT - PMAS Arid Agriculture University, Rawalpindi",
    period: "September 2021 - July 2025",
    detail: "CGPA: 3.27 / 4.0",
    icon: GraduationCap
  },
  {
    title: "ICS - Intermediate in Computer Science",
    institution: "Islamabad Model School for Boys, Sihala",
    period: "2018 - 2020",
    detail: "Federal Board | 73%",
    icon: GraduationCap
  }
];

export const certifications = [
  {
    title: "Chatbot Development: Chatbot Creation with ChatGPT",
    provider: "Simplilearn SkillUP",
    date: "Issued April 28, 2026",
    code: "Certificate Code: 10162177"
  },
  {
    title: "Crash Course in Python",
    provider: "Coursera / Google",
    date: "Listed on resume",
    code: "Credential details available on request"
  }
];

export const contactCards = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replaceAll("-", "")}`, icon: Phone },
  { label: "Location", value: profile.location, href: "#contact", icon: MapPin },
  { label: "GitHub", value: "Seeebiii-072", href: profile.github, icon: Github },
  { label: "LinkedIn", value: "haseeb-ishtiaq", href: profile.linkedin, icon: Linkedin },
  { label: "Role", value: "AI Engineer", href: "#experience", icon: BriefcaseBusiness }
];
