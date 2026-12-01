// All site content lives here; the page reads from this file.
// Only real information provided by Ege. Do not add guessed or placeholder content.

export const PROFILE = {
  name: "Ege İzgi",
  tagline: "Computer engineering student working on AI, computer vision and data.",
  location: "Ankara, Türkiye",
  email: "egeizgi10@gmail.com",
  github: "https://github.com/egeizgi",
  githubHandle: "egeizgi",
};

export const BIO =
  "I'm a 3rd-year Computer Engineering student at Başkent University. I've interned at HAVELSAN, working on off-road image and video segmentation, and at Sisoft, working on RAG systems and semantic search. I build low-level tools in C and data and machine learning projects in Python.";

// Newest first.
export const EXPERIENCE = [
  {
    when: "Jul – Aug 2026",
    role: "Artificial Intelligence / Image Processing Intern",
    org: "HAVELSAN",
    location: "Ankara",
    text: "Worked on off-road image and video segmentation. Built and evaluated SAM and SegFormer model pipelines on different datasets.",
    stack: ["Python", "PyTorch", "OpenCV", "Hugging Face Transformers"],
  },
  {
    when: "Nov 2025 – Jun 2026",
    role: "AI/ML Intern",
    org: "Sisoft Healthcare Information Systems",
    location: "Ankara",
    text: "Performed data analysis and exploration processes, conducted experiments on RAG systems, and worked on semantic search algorithms using FAISS and ChromaDB.",
    stack: ["Python", "NLP", "RAG", "FAISS", "ChromaDB"],
  },
];

export const EDUCATION = [
  {
    when: "Present",
    role: "B.Sc. in Computer Engineering",
    org: "Başkent University",
    location: "Ankara",
    text: "3rd year.",
  },
];

export const SKILLS = [
  { group: "Languages", items: ["C", "Python", "JavaScript"] },
  { group: "Deep learning & vision", items: ["PyTorch", "Hugging Face Transformers", "OpenCV", "SAM", "SegFormer"] },
  { group: "NLP & search", items: ["RAG", "FAISS", "ChromaDB"] },
  { group: "Tools", items: ["Git", "GitHub"] },
];

// Certificates: newest first. Never put the PDFs on the site (they contain a national ID number).
export const CERTIFICATES = [
  {
    when: "Nov 2026",
    title: "Artificial Intelligence Based Machine Learning and Basic Algorithms Training",
    issuer: "Ege University Continuing Education Centre (EGESEM)",
    details: "16 hours · exam grade 90",
    topics:
      "Clustering approaches (hierarchical, partitional, density-based), Naive Bayes, k-nearest neighbours, support vector machines, logistic regression, decision trees, principal component analysis and performance metrics; hands-on work with WEKA, ACCORD.NET and Python.",
  },
];

export const INTERESTS = ["artificial intelligence", "machine learning", "data science"];
export const HOBBIES = ["basketball", "muay thai"];
