export interface TopicSeed {
  slug: string;
  name: string;
  kind: "lomba" | "beasiswa" | "both";
  description: string;
}

export const topicSeed: TopicSeed[] = [
  { slug: "matematika", name: "Matematika", kind: "lomba", description: "Olimpiade dan kompetisi matematika dari tingkat sekolah sampai internasional." },
  { slug: "fisika", name: "Fisika", kind: "lomba", description: "Kompetisi fisika, olimpiade sains, dan tantangan problem solving." },
  { slug: "kimia", name: "Kimia", kind: "lomba", description: "Olimpiade kimia dan lomba laboratorium untuk pelajar dan mahasiswa." },
  { slug: "biologi", name: "Biologi", kind: "lomba", description: "Olimpiade biologi, riset hayati, dan kompetisi sains kehidupan." },
  { slug: "informatika", name: "Informatika & Coding", kind: "lomba", description: "Competitive programming, hackathon, dan lomba pengembangan perangkat lunak." },
  { slug: "sains-data", name: "Sains Data & AI", kind: "lomba", description: "Kompetisi data science, machine learning, dan kecerdasan artifisial." },
  { slug: "robotika", name: "Robotika", kind: "lomba", description: "Kontes robot, otomasi, dan kompetisi rekayasa." },
  { slug: "olimpiade-sains", name: "Olimpiade Sains", kind: "lomba", description: "Olimpiade sains multi-bidang tingkat nasional dan internasional." },
  { slug: "karya-tulis", name: "Karya Tulis & Riset", kind: "lomba", description: "Lomba karya tulis ilmiah, esai akademik, dan presentasi riset." },
  { slug: "esai", name: "Esai & Opini", kind: "lomba", description: "Kompetisi esai, opini, dan tulisan argumentatif." },
  { slug: "debat", name: "Debat", kind: "lomba", description: "Kompetisi debat parlementer dan debat bahasa Inggris." },
  { slug: "mun", name: "Model United Nations", kind: "lomba", description: "Simulasi sidang PBB dan diplomasi internasional." },
  { slug: "desain", name: "Desain & Kreatif", kind: "lomba", description: "Lomba desain grafis, UI/UX, ilustrasi, dan karya visual." },
  { slug: "seni", name: "Seni & Budaya", kind: "lomba", description: "Festival seni, lomba tari, teater, dan pelestarian budaya." },
  { slug: "musik", name: "Musik & Vokal", kind: "lomba", description: "Kompetisi musik, vokal, dan pertunjukan." },
  { slug: "film", name: "Film & Video", kind: "lomba", description: "Festival film pendek, lomba video, dan produksi media." },
  { slug: "fotografi", name: "Fotografi", kind: "lomba", description: "Lomba fotografi dan kompetisi visual." },
  { slug: "kewirausahaan", name: "Kewirausahaan", kind: "both", description: "Kompetisi ide bisnis, business plan, dan startup." },
  { slug: "hackathon", name: "Hackathon", kind: "lomba", description: "Hackathon dan sprint inovasi teknologi." },
  { slug: "olahraga", name: "Olahraga", kind: "lomba", description: "Kompetisi olahraga pelajar dan mahasiswa." },
  { slug: "bahasa", name: "Bahasa & Literasi", kind: "lomba", description: "Lomba bahasa, pidato, dan literasi." },
  { slug: "beasiswa-dalam-negeri", name: "Beasiswa Dalam Negeri", kind: "beasiswa", description: "Beasiswa dari pemerintah, perusahaan, dan kampus Indonesia." },
  { slug: "beasiswa-luar-negeri", name: "Beasiswa Luar Negeri", kind: "beasiswa", description: "Beasiswa kuliah di luar negeri untuk pelajar dan mahasiswa Indonesia." },
  { slug: "riset", name: "Riset & Akademik", kind: "both", description: "Peluang riset, publikasi, dan pengembangan akademik." },
];
