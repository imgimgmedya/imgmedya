export const SITE = {
  name: "IMG Medya",
  domain: "imgmedya.com",
  tagline: "Marka hikayenizi sinematik bir dille anlatıyoruz",
  description:
    "Reklam çekimi, tanıtım filmi, organizasyon çekimi ve röportaj prodüksiyonları. AI destekli modern içerik üretimi ile markanızı bir adım öne taşıyoruz.",
  email: "info@imgmedya.com",
  phone: "+90 555 555 55 55",
  whatsapp: "905555555555",
  address: "İstanbul, Türkiye",
  social: {
    instagram: "https://instagram.com/imgmedya",
    youtube: "https://youtube.com/@imgmedya",
    linkedin: "https://linkedin.com/company/imgmedya",
    behance: "https://behance.net/imgmedya",
  },
} as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  highlights: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "marka-stratejisi",
    title: "Marka Stratejisi & Konsept Geliştirme",
    short:
      "Önce stratejiyi inşa ediyoruz, sonra kamera açılıyor.",
    description:
      "Marka konumlanması, hedef kitle haritası ve yaratıcı konsept. Kamera açılmadan önce kurulan, kampanya boyunca tutarlılığı ayakta tutan stratejik temel. Sinematik anlatım ancak güçlü bir mimari üzerinde anlam kazanır — biz o mimariyi kuruyoruz.",
    highlights: [
      "Marka analizi ve rakip taraması",
      "Hedef kitle, ton ve değer önermesi",
      "Yaratıcı konsept ve kampanya çatısı",
      "Mesaj mimarisi ve key visual yönü",
      "Kanal stratejisi: TV · dijital · sosyal",
    ],
  },
  {
    slug: "reklam-cekimi",
    title: "Reklam Çekimi",
    short: "Markanızı satışa dönüştüren sinematik reklam filmleri.",
    description:
      "TV, dijital ve sosyal medya için stratejiyle başlayan, sinematografi ile büyüyen ve post-prodüksiyonda tamamlanan uçtan uca reklam yapımı. AI destekli prodüksiyon ile daha az çekim, daha çok varyasyon.",
    highlights: [
      "Konsept ve senaryo geliştirme",
      "Yönetmen, oyuncu ve lokasyon yönetimi",
      "4K / 6K sinema kameraları",
      "Renk düzenleme, ses tasarımı ve mix",
      "Sosyal medya kesimleri (9:16, 1:1, 16:9)",
    ],
  },
  {
    slug: "tanitim-filmi",
    title: "Tanıtım Filmi",
    short: "Şirketinizi anlatan kurumsal kimlik filmleri.",
    description:
      "Şirketinizi, ekibinizi ve değerlerinizi etkileyici bir görsel dille anlatan kurumsal tanıtım filmleri. Yatırımcı sunumlarından fuar standlarına kadar her noktada kullanabileceğiniz modüler içerik.",
    highlights: [
      "Marka pozisyonlama analizi",
      "Drone & gimbal çekimleri",
      "Röportaj entegrasyonu",
      "Motion graphics ve infografik",
      "Çok dilli versiyonlama",
    ],
  },
  {
    slug: "organizasyon-cekimi",
    title: "Organizasyon Çekimi",
    short: "Fuar, lansman ve etkinliklerinizin profesyonel arşivi.",
    description:
      "Fuar, kongre, lansman ve özel etkinlikler için canlı yayın altyapısı, çoklu kamera çekimi ve aynı gün içerik teslimi. Etkinliğinizi sosyal medyada anlık olarak yaşatın.",
    highlights: [
      "Çoklu kamera kurulumu",
      "Canlı yayın (YouTube, LinkedIn, Instagram)",
      "Aynı gün edit & teslim",
      "Drone ve hyperlapse çekimler",
      "Stand içi LED içerik üretimi",
    ],
  },
  {
    slug: "roportaj",
    title: "Röportaj",
    short: "İz bırakan röportaj prodüksiyonları.",
    description:
      "Yöneticiler, sanatçılar ve uzmanlarla yapılan kurgusal röportajlar; podcast formatından sinematik belgesel diline kadar farklı tonlarda. Profesyonel ses, ışık ve sahne tasarımı.",
    highlights: [
      "Soru hazırlığı ve yönlendirme",
      "Çok kameralı sinematik kurgu",
      "Stüdyo veya lokasyon",
      "Profesyonel ses kayıt",
      "Altyazı ve dublaj",
    ],
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/portfoy", label: "Portföy" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const WEDDING = {
  name: "IMG Wedding",
  tagline: "Hayatınızın en özel gününü, sinema diliyle anlatıyoruz",
  description:
    "Düğün gününüzün her duygusunu zarif bir kurgu ve sıcak bir tonla ölümsüzleştiriyoruz. Belgeselden sinemaya uzanan modern düğün hikayeleri.",
  links: [
    { href: "/wedding", label: "Anasayfa" },
    { href: "/wedding/portfoy", label: "Portföy" },
    { href: "/wedding/paketler", label: "Paketler" },
    { href: "/wedding/iletisim", label: "İletişim" },
  ],
} as const;
