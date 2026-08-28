export const site = {
  name: "WAYMIS",
  legalName: "WAYMIS Tost & Coffee",
  tagline: "Tost & Coffee",
  city: "Üsküdar / İstanbul",
  neighborhood: "Üsküdar",
  url: "https://talhacosar29.github.io/waymis",
  locale: "tr_TR",
  lang: "tr",
  instagram: "https://www.instagram.com/waymisturkiye/",
  instagramHandle: "@waymisturkiye",
  email: "",
  defaultTitle: "WAYMIS Tost & Coffee | Üsküdar",
  defaultDescription:
    "WAYMIS Tost & Coffee — Üsküdar’da kahvaltı, tost, gözleme, kahve ve güzel anlar.",
} as const;

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/menu", label: "Menü" },
  { href: "/galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const seo = {
  home: {
    title: "WAYMIS Tost & Coffee | Üsküdar",
    description:
      "WAYMIS Tost & Coffee — Üsküdar’da kahvaltı, tost, gözleme, kahve ve güzel anlar.",
  },
  about: {
    title: "Hakkımızda | WAYMIS Tost & Coffee",
    description:
      "WAYMIS nedir? Üsküdar’da kahvaltı, tost, gözleme ve kahve için durulan bir masa. İyi yemek, iyi kahve, iyi insanlar.",
  },
  menu: {
    title: "Menü | WAYMIS Tost & Coffee",
    description:
      "WAYMIS menüsü: kahvaltı, tostlar, gözlemeler, menemen, pancake, kahve ve çay. Üsküdar.",
  },
  gallery: {
    title: "Galeri | WAYMIS Tost & Coffee",
    description:
      "WAYMIS’ten kareler — kahvaltı, tost, gözleme, kahve ve Üsküdar’daki masamız.",
  },
  contact: {
    title: "İletişim | WAYMIS Tost & Coffee",
    description:
      "WAYMIS Tost & Coffee, Üsküdar. Adres, telefon, çalışma saatleri ve yol tarifi.",
  },
} as const;
