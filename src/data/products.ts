import productCreatine from "@/assets/product-creatine.jpg";
import productAshwagandha from "@/assets/product-ashwagandha.jpg";
import productSpirulina from "@/assets/product-spirulina.jpg";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number; // EUR
  image: string;
  role: "Morgen" | "Mittag" | "Abend";
  benefits: string[];
  description: string;
  details: { label: string; value: string }[];
  protocol: string;
};

export const products: Product[] = [
  {
    slug: "kreatin-gummies",
    name: "Kreatin Gummies",
    tagline: "Tägliche Kraft. Klare Fokussierung.",
    price: 44,
    image: productCreatine,
    role: "Morgen",
    benefits: [
      "5 g Kreatin Monohydrat pro Portion",
      "Mehr Kraft & Volumen im Training",
      "Klare mentale Fokussierung",
    ],
    description:
      "Kreatin Monohydrat — die am besten erforschte Substanz im Sport. Als Gummies neu gedacht: präzise dosiert, ohne Pulver, ohne Wasser, ohne Ausreden.",
    details: [
      { label: "Wirkstoff", value: "Kreatin Monohydrat (Creapure®)" },
      { label: "Dosierung", value: "5 g pro Tagesportion" },
      { label: "Inhalt", value: "60 Gummies — 30 Tage" },
      { label: "Form", value: "Vegane Gummies" },
    ],
    protocol: "2 Gummies morgens, mit oder ohne Mahlzeit.",
  },
  {
    slug: "spirulina",
    name: "Spirulina",
    tagline: "Reines Grün. Voller Nährstoffe.",
    price: 36,
    image: productSpirulina,
    role: "Mittag",
    benefits: [
      "65 % pflanzliches Protein",
      "Eisen, B12 & Antioxidantien",
      "Stabile Energie ohne Crash",
    ],
    description:
      "Hawaiianische Spirulina in höchster Reinheit. Ein dichter Mikronährstoff-Kompass für den Mittag — wenn der Tag kippen will.",
    details: [
      { label: "Wirkstoff", value: "Spirulina platensis (Hawaii)" },
      { label: "Dosierung", value: "3 g pro Tagesportion" },
      { label: "Inhalt", value: "180 Tabletten — 30 Tage" },
      { label: "Form", value: "Gepresste Tabletten" },
    ],
    protocol: "6 Tabletten zum Mittagessen.",
  },
  {
    slug: "ashwagandha",
    name: "Ashwagandha",
    tagline: "Stress runter. Ruhe rauf.",
    price: 38,
    image: productAshwagandha,
    role: "Abend",
    benefits: [
      "600 mg KSM-66® pro Kapsel",
      "Reduziert Cortisol nachweislich",
      "Tieferer, erholsamer Schlaf",
    ],
    description:
      "KSM-66® Ashwagandha — der klinisch am besten untersuchte Vollspektrum-Extrakt. Für den Übergang vom Tag in echte Regeneration.",
    details: [
      { label: "Wirkstoff", value: "KSM-66® Ashwagandha-Extrakt" },
      { label: "Dosierung", value: "600 mg pro Tagesportion" },
      { label: "Inhalt", value: "60 Kapseln — 30 Tage" },
      { label: "Form", value: "Pflanzliche Kapseln" },
    ],
    protocol: "1 Kapsel abends, 30 Min. vor dem Schlafen.",
  },
];

export const BUNDLE_PRICE = 88;
export const BUNDLE_REGULAR = products.reduce((s, p) => s + p.price, 0);
export const BUNDLE_SAVINGS = BUNDLE_REGULAR - BUNDLE_PRICE;

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const formatPrice = (n: number) =>
  `${n.toLocaleString("de-DE", { minimumFractionDigits: n % 1 === 0 ? 0 : 2 })} €`;