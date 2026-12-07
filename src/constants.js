export const STORAGE_KEYS = {
  products: "th_products_v2",
  orders: "th_orders",
  auth: "th_auth",
};

export const NAV_LINKS = [
  ["/", "Bosh sahifa"],
  ["/catalog", "Katalog"],
  ["/deals", "Chegirmalar"],
  ["/new", "Yangi"],
  ["/contact", "Aloqa"],
];
export const PAGE_TITLES = {
  all: "Katalog",
  deals: "Chegirmalar",
  new: "Yangi kelganlar",
};
export const SORT_OPTIONS = [
  ["", "Odatiy tartib"],
  ["asc", "Arzonroq"],
  ["desc", "Qimmatroq"],
];
export const BADGE_OPTIONS = [
  ["", "Belgisiz"],
  ["NEW", "NEW"],
  ["SALE", "SALE"],
];

export const ADMIN_ACCOUNT = {
  id: 1,
  name: "Admin",
  email: "admin@techhaven.uz",
  password: "admin123",
  role: "admin",
};

export const ORDER_FLOW = {
  Yangi: "Yo'lda",
  "Yo'lda": "Yetkazildi",
  Yetkazildi: "Yangi",
};
export const STATUS_TONE = {
  Yangi: "text-brand bg-brand/15",
  "Yo'lda": "text-sky-400 bg-sky-400/15",
  Yetkazildi: "text-emerald-400 bg-emerald-400/15",
};

export const LOW_STOCK = 10;
export const OFFER_SECONDS = (2 * 24 + 14) * 3600 + 36 * 60 + 48;
export const WEEK_DAYS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
export const WEEK_SALES = [40, 65, 50, 85, 70, 95, 60];

export const TESTIMONIALS = [
  [
    "Alex M.",
    "Sifat a'lo, yetkazish juda tez. Kompyuter qismlarini faqat shu yerdan olaman.",
  ],
  [
    "Jessica R.",
    "Mahsulotlar original, qo'llab-quvvatlash ajoyib. Tavsiya qilaman.",
  ],
  [
    "David L.",
    "Narxlar hamyonbop, tanlov keng. Gaming PC yig'ishda ham yordam berishdi.",
  ],
];
