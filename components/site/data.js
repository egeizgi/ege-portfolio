// All site content lives here; the page reads from this file.
// Only real information provided by Ege. Do not add guessed or placeholder content.

export const PROFILE = {
  name: "Ege İzgi",
  initials: "Eİ",
  tagline: "Computer engineering student working on AI, computer vision and data.",
  school: "Başkent University",
  department: "Computer Engineering",
  year: "3rd year",
  location: "Ankara, Türkiye",
  email: "egeizgi10@gmail.com",
  github: "https://github.com/egeizgi",
  githubHandle: "egeizgi",
};

// Timeline: newest first.
export const TIMELINE = [
  {
    when: "now",
    logo: "/logos/baskent.png",
    title: "Başkent University",
    text: "I'm a 3rd-year Computer Engineering undergraduate at Başkent University. I build deep learning, machine learning and computer vision projects in Python.",
  },
  {
    when: "2026",
    logo: "/logos/havelsan.png",
    title: "HAVELSAN",
    text: "I was an Artificial Intelligence / Computer Vision intern at HAVELSAN (July – August 2026, Ankara). I worked on off-road image and video segmentation, and built and evaluated SAM and SegFormer model pipelines on different datasets.",
    stack: "Python · PyTorch · OpenCV · Hugging Face Transformers",
  },
  {
    when: "2025 – 2026",
    logo: "/logos/sisoft.png",
    title: "Sisoft Healthcare Information Systems",
    text: "I was an AI/ML intern at Sisoft Healthcare Information Systems (November 2025 – June 2026, Ankara). I performed data analysis and exploration processes, conducted experiments on RAG systems, and worked on semantic search algorithms using FAISS and ChromaDB.",
    stack: "Python · NLP · RAG · FAISS · ChromaDB",
  },
];

export const BIO =
  "Ege İzgi is a Computer Engineering student at Başkent University. Ege has interned at HAVELSAN, working on off-road image and video segmentation, and at Sisoft, working on RAG systems and semantic search. Ege's main interests are artificial intelligence, machine learning and data science.";

export const SKILLS = [
  { group: "Languages", items: ["C", "Python", "JavaScript"] },
  { group: "Deep learning & computer vision", items: ["PyTorch", "Hugging Face Transformers", "OpenCV", "SAM", "SegFormer"] },
  { group: "NLP & semantic search", items: ["RAG", "FAISS", "ChromaDB"] },
  { group: "Tools", items: ["Git", "GitHub"] },
];

// Certificates: newest first. Never put the PDFs on the site (they contain a national ID number).
export const CERTIFICATES = [
  {
    title: "Artificial Intelligence Based Machine Learning and Basic Algorithms Training",
    issuer: "Ege University Continuing Education Centre (EGESEM)",
    date: "November 2026",
    details: "16 hours · exam grade 90",
    topics:
      "Clustering approaches (hierarchical, partitional, density-based), Naive Bayes, k-nearest neighbours, support vector machines, logistic regression, decision trees, principal component analysis and performance metrics; hands-on work with WEKA, ACCORD.NET and Python.",
  },
];

export const INTERESTS = ["artificial intelligence", "machine learning", "data science"];
export const HOBBIES = ["basketball", "muay thai"];
