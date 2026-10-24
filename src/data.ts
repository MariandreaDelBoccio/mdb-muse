export type Lang = "en" | "es";

export type Category = "dresses" | "shirts" | "knits" | "trousers" | "accessories";

export type ColorOption = {
  id: string;
  hex: string;
  label: Record<Lang, string>;
};

export type Product = {
  id: string;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  fabric: Record<Lang, string>;
  category: Category;
  price: number;
  image: string;
  colors: ColorOption[];
  sizes: string[];
  isNew: boolean;
};

const crop = (id: string, extra = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80${extra}`;

const ivory: ColorOption = { id: "ivory", hex: "#F7F4EF", label: { en: "Ivory", es: "Marfil" } };
const ink: ColorOption = { id: "ink", hex: "#161616", label: { en: "Ink", es: "Tinta" } };
const sage: ColorOption = { id: "sage", hex: "#6E7A63", label: { en: "Sage", es: "Salvia" } };
const stone: ColorOption = { id: "stone", hex: "#E8E4DC", label: { en: "Stone", es: "Piedra" } };
const sand: ColorOption = { id: "sand", hex: "#C4A574", label: { en: "Sand", es: "Arena" } };
const wine: ColorOption = { id: "wine", hex: "#7A3B3B", label: { en: "Wine", es: "Vino" } };
const clay: ColorOption = { id: "clay", hex: "#C45C26", label: { en: "Clay", es: "Arcilla" } };

const clothingSizes = ["XS", "S", "M", "L", "XL"];
const sandalSizes = ["36", "37", "38", "39", "40", "41"];

export const products: Product[] = [
  {
    id: "wrap-dress",
    name: { en: "The Wrap Dress", es: "El vestido wrap" },
    description: {
      en: "A fluid wrap in washed silk. Ties at the waist, falls to the mid-calf. Made to be worn with nothing but a sandal.",
      es: "Un wrap fluido en seda lavada. Se ata a la cintura y cae a media pantorrilla. Pensado para llevarlo solo con una sandalia.",
    },
    fabric: { en: "Washed silk · Dry clean", es: "Seda lavada · Limpieza en seco" },
    category: "dresses",
    price: 268,
    image: crop("photo-1515886657613-9f3515b0c78f", "&crop=entropy"),
    colors: [sand, ink, sage],
    sizes: clothingSizes,
    isNew: true,
  },
  {
    id: "linen-shirt",
    name: { en: "The Linen Shirt", es: "La camisa de lino" },
    description: {
      en: "Oversized, garment-washed linen. A shirt that looks considered with trousers and undone with denim.",
      es: "Lino oversized lavado. Una camisa que se ve precisa con pantalón y suelta con denim.",
    },
    fabric: { en: "100% linen · Cool wash", es: "100% lino · Lavado en frío" },
    category: "shirts",
    price: 148,
    image: crop("photo-1483985988355-763728e1935b", "&crop=faces"),
    colors: [ivory, sage, ink],
    sizes: clothingSizes,
    isNew: true,
  },
  {
    id: "silk-midi",
    name: { en: "The Silk Midi", es: "El midi de seda" },
    description: {
      en: "Bias-cut midi with a quiet print. No hardware, no fuss — just drape.",
      es: "Midi al bies con un print discreto. Sin herrajes, sin ruido: solo caída.",
    },
    fabric: { en: "Silk twill · Dry clean", es: "Sarga de seda · Limpieza en seco" },
    category: "dresses",
    price: 312,
    image: crop("photo-1496747611176-843222e1e57c"),
    colors: [sage, wine, ivory],
    sizes: clothingSizes,
    isNew: true,
  },
  {
    id: "column-knit",
    name: { en: "The Column Knit", es: "El punto columna" },
    description: {
      en: "A long merino column. Slim through the body, enough ease at the sleeve. Evening or office, depending on the shoe.",
      es: "Una columna de merino. Ajustada al cuerpo, holgada en la manga. Noche u oficina, según el zapato.",
    },
    fabric: { en: "Merino wool · Hand wash", es: "Lana merino · Lavado a mano" },
    category: "knits",
    price: 228,
    image: crop("photo-1539109136881-3be0616acf24"),
    colors: [ink, sage, ivory],
    sizes: clothingSizes,
    isNew: false,
  },
  {
    id: "tailored-shirt",
    name: { en: "The Tailored Shirt", es: "La camisa sastre" },
    description: {
      en: "Crisp cotton with a slightly elongated hem. Meant to sit out of the waistband.",
      es: "Algodón nítido con bajo un poco más largo. Pensada para llevarse por fuera.",
    },
    fabric: { en: "Egyptian cotton · Cool wash", es: "Algodón egipcio · Lavado en frío" },
    category: "shirts",
    price: 168,
    image: crop("photo-1529139574466-a303027c1d8b"),
    colors: [ivory, ink, stone],
    sizes: clothingSizes,
    isNew: true,
  },
  {
    id: "bias-dress",
    name: { en: "The Bias Dress", es: "El vestido al bies" },
    description: {
      en: "A single seam, a single color. The kind of dress that photographs well and lives better.",
      es: "Una costura, un color. El tipo de vestido que se fotografía bien y se lleva mejor.",
    },
    fabric: { en: "Viscose crepe · Cool wash", es: "Crepé de viscosa · Lavado en frío" },
    category: "dresses",
    price: 248,
    image: crop("photo-1485968579580-b6d095142e6e"),
    colors: [clay, ink, wine],
    sizes: clothingSizes,
    isNew: false,
  },
  {
    id: "tailored-trouser",
    name: { en: "The Tailored Trouser", es: "El pantalón sastre" },
    description: {
      en: "Full-length wool blend with a soft crease. High rise, easy through the hip.",
      es: "Lana mezcla a largo completo, con raya suave. Tiro alto, holgado en la cadera.",
    },
    fabric: { en: "Wool blend · Dry clean", es: "Mezcla de lana · Limpieza en seco" },
    category: "trousers",
    price: 198,
    image: crop("photo-1594633312681-425c7b97ccd1"),
    colors: [sage, ink, stone],
    sizes: clothingSizes,
    isNew: true,
  },
  {
    id: "leather-sandal",
    name: { en: "The Leather Sandal", es: "La sandalia de piel" },
    description: {
      en: "A flat with a single strap. Vegetable-tanned leather that will take on the shape of the foot.",
      es: "Plana de una sola tira. Piel curtida vegetal que se adapta al pie.",
    },
    fabric: { en: "Vegetable-tanned leather", es: "Piel curtida vegetal" },
    category: "accessories",
    price: 178,
    image: crop("photo-1543163521-1bf539c55dd2"),
    colors: [sand, ink, stone],
    sizes: sandalSizes,
    isNew: false,
  },
  {
    id: "structured-tote",
    name: { en: "The Structured Tote", es: "El tote estructurado" },
    description: {
      en: "Grain leather, unlined, with a hidden magnet. Holds a laptop and a lookbook.",
      es: "Piel grain, sin forro, con imán oculto. Cabe un portátil y un lookbook.",
    },
    fabric: { en: "Grain leather · Wipe clean", es: "Piel grain · Limpieza en seco" },
    category: "accessories",
    price: 320,
    image: crop("photo-1590874103328-eac38a683ce7"),
    colors: [sand, ink, ivory],
    sizes: [],
    isNew: true,
  },
  {
    id: "ivory-knit",
    name: { en: "The Ivory Knit", es: "El punto marfil" },
    description: {
      en: "A fine-gauge crew. Light enough for a Spanish spring, substantial enough for an office.",
      es: "Un crew de punto fino. Ligero para una primavera española, suficiente para la oficina.",
    },
    fabric: { en: "Cashmere blend · Hand wash", es: "Mezcla de cachemira · Lavado a mano" },
    category: "knits",
    price: 210,
    image: crop("photo-1469334031218-e382a71b716b"),
    colors: [ivory, sage, ink],
    sizes: clothingSizes,
    isNew: false,
  },
];

export const allColors: ColorOption[] = [ivory, ink, sage, stone, sand, wine, clay];

export const categories: Category[] = [
  "dresses",
  "shirts",
  "knits",
  "trousers",
  "accessories",
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function formatPrice(n: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export const accessoriesImage = crop("photo-1543163521-1bf539c55dd2", "&crop=entropy");
export const heroImage = crop("photo-1539109136881-3be0616acf24");
export const lookImage = crop("photo-1515886657613-9f3515b0c78f");
