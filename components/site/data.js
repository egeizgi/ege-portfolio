// Sitenin tüm içeriği tek yerde. Sayfa buradan okur.
// Not: Sadece gerçek, Ege'nin verdiği bilgiler. Tahmin/yer tutucu içerik eklemeyin.

export const PROFILE = {
  name: "Ege İzgi",
  initials: "Eİ",
  tagline: "Bilgisayar mühendisliği öğrencisiyim; yapay zeka, görüntü işleme ve veriyle uğraşıyorum.",
  school: "Başkent Üniversitesi",
  department: "Bilgisayar Mühendisliği",
  year: "3. sınıf",
  location: "Ankara, Türkiye",
  email: "egeizgi10@gmail.com",
  github: "https://github.com/egeizgi",
  githubHandle: "egeizgi",
};

// Zaman çizelgesi: en yeni en üstte.
export const TIMELINE = [
  {
    when: "şimdi",
    mark: "B",
    title: "Başkent Üniversitesi",
    text: "Başkent Üniversitesi'nde Bilgisayar Mühendisliği lisans öğrencisiyim (3. sınıf). C ile düşük seviye araçlar, Python ile veri ve makine öğrenmesi projeleri geliştiriyorum.",
  },
  {
    when: "2026",
    mark: "H",
    title: "HAVELSAN",
    text: "HAVELSAN'da Yapay Zeka / Görüntü İşleme stajyeri olarak çalıştım (Temmuz – Ağustos 2026, Ankara). Off-road resim ve video segmentasyonu yaptım; farklı veri setleri üzerinde SAM ve SegFormer model pipeline'ları kurup değerlendirdim.",
    stack: "Python · PyTorch · OpenCV · Hugging Face Transformers",
  },
  {
    when: "2025 – 2026",
    mark: "S",
    title: "Sisoft Healthcare Information Systems",
    text: "Sisoft Healthcare Information Systems'te AI/ML stajyeri olarak çalıştım (Kasım 2025 – Haziran 2026, Ankara). Veri analizi ve keşifsel veri analizi süreçlerini yürüttüm, RAG sistemleri üzerine deneyler yaptım ve FAISS ile ChromaDB kullanarak semantik arama algoritmaları üzerinde çalıştım.",
    stack: "Python · NLP · RAG · FAISS · ChromaDB",
  },
];

export const BIO =
  "Ege İzgi, Başkent Üniversitesi'nde Bilgisayar Mühendisliği öğrencisidir. HAVELSAN'da off-road görüntü ve video segmentasyonu, Sisoft'ta ise RAG sistemleri ve semantik arama üzerine staj yapmıştır. İlgi alanları yapay zeka, makine öğrenmesi ve veri bilimidir.";

export const SKILLS = [
  { group: "Diller", items: ["C", "Python", "JavaScript"] },
  { group: "Derin öğrenme & görüntü işleme", items: ["PyTorch", "Hugging Face Transformers", "OpenCV", "SAM", "SegFormer"] },
  { group: "NLP & semantik arama", items: ["RAG", "FAISS", "ChromaDB"] },
  { group: "Araçlar", items: ["Git", "GitHub"] },
];

// Sertifikalar: en yeni en üstte. PDF'leri siteye koymayın (TC kimlik no içeriyorlar).
export const CERTIFICATES = [
  {
    title: "Yapay Zeka Temelli Makine Öğrenmesi ve Temel Algoritmalar Eğitimi",
    issuer: "Ege Üniversitesi Sürekli Eğitim Merkezi (EGESEM)",
    date: "Kasım 2026",
    details: "16 saat · sınav notu 90",
    topics:
      "Kümeleme yaklaşımları (hiyerarşik, bölümleyici, yoğunluk tabanlı), Naive Bayes, k-en yakın komşu, destek vektör makineleri, lojistik regresyon, karar ağaçları, temel bileşenler analizi ve performans ölçütleri; WEKA, ACCORD.NET ve Python ile uygulama.",
  },
];

export const INTERESTS =["yapay zeka", "makine öğrenmesi", "veri bilimi"];
export const HOBBIES = ["basketbol", "muay thai"];
