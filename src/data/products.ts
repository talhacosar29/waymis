export type ProductCategory =
  | "kahvalti"
  | "tostlar"
  | "gozlemeler"
  | "yumurtalar"
  | "tatlilar"
  | "kahveler"
  | "cay";

export type Product = {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  image: string;
  featured?: boolean;
  size?: "large" | "medium" | "small";
};

export const categories: { id: ProductCategory; label: string }[] = [
  { id: "kahvalti", label: "Kahvaltı" },
  { id: "tostlar", label: "Tostlar" },
  { id: "gozlemeler", label: "Gözlemeler" },
  { id: "yumurtalar", label: "Yumurtalar" },
  { id: "tatlilar", label: "Tatlılar" },
  { id: "kahveler", label: "Kahveler" },
  { id: "cay", label: "Çay & Sıcak İçecekler" },
];

export const products: Product[] = [
  {
    id: "kahvalti-tabagi",
    name: "Kahvaltı Tabağı",
    description: "Günün ilk masası. Taze, doyurucu, acele edilmeden.",
    category: "kahvalti",
    image: "kahvalti",
    featured: true,
    size: "large",
  },
  {
    id: "karisik-tost",
    name: "Karışık Tost",
    description: "Malzemesi bol, ızgara izli. Masadaki klasik.",
    category: "tostlar",
    image: "tost",
    featured: true,
    size: "large",
  },
  {
    id: "kasarli-tost",
    name: "Kaşarlı Tost",
    description: "Sade, sıcak, doğru yapılmış bir tost.",
    category: "tostlar",
    image: "sandwich",
  },
  {
    id: "gozleme",
    name: "Gözleme",
    description: "İnce hamur, dolu iç. Tekrar gelinen lezzet.",
    category: "gozlemeler",
    image: "gozleme",
    featured: true,
    size: "medium",
  },
  {
    id: "kiymali-gozleme",
    name: "Kıymalı Gözleme",
    description: "Sıcak saçta, kıymalı içiyle.",
    category: "gozlemeler",
    image: "gozleme",
  },
  {
    id: "patatesli-gozleme",
    name: "Patatesli Gözleme",
    description: "Sade ve doyurucu bir klasik.",
    category: "gozlemeler",
    image: "bread",
  },
  {
    id: "menemen",
    name: "Menemen",
    description: "Domates, biber, yumurta. Sahanda, kıvamında.",
    category: "yumurtalar",
    image: "menemen",
    featured: true,
    size: "medium",
  },
  {
    id: "kavurmali-menemen",
    name: "Kavurmalı Menemen",
    description: "Menemenin daha tok hali.",
    category: "yumurtalar",
    image: "menemen",
  },
  {
    id: "omlet",
    name: "Omlet",
    description: "Sade ya da malzemeli, taze pişmiş.",
    category: "yumurtalar",
    image: "eggs",
  },
  {
    id: "patatesli-yumurta",
    name: "Patatesli Yumurta",
    description: "Sabahın tok ve sakin hali.",
    category: "yumurtalar",
    image: "eggs",
  },
  {
    id: "pancake",
    name: "Pancake",
    description: "Yumuşak, sıcak, kahveyle iyi giden bir tabak.",
    category: "tatlilar",
    image: "pancake",
    featured: true,
    size: "medium",
  },
  {
    id: "turk-kahvesi",
    name: "Türk Kahvesi",
    description: "Kahvaltının ardından, usulünce.",
    category: "kahveler",
    image: "coffeeClose",
  },
  {
    id: "kahve",
    name: "Kahve",
    description: "Günün her saati için sıcak bir fincan.",
    category: "kahveler",
    image: "coffee",
    featured: true,
    size: "small",
  },
  {
    id: "cay",
    name: "Çay",
    description: "İnce belli bardakta, sohbetin yanında.",
    category: "cay",
    image: "tea",
  },
];

export const featuredProducts = products.filter((item) => item.featured);

export function productsByCategory(id: ProductCategory) {
  return products.filter((item) => item.category === id);
}
