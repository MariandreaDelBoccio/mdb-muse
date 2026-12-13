import type { Phys } from "./cloth";

export type Lang = "es" | "en";
type T = Record<Lang, string>;

export type Weave = "crepe" | "plain" | "doubleface" | "knit" | "organza" | "satin";
export type Silhouette = "dress" | "shirt" | "coat" | "sweater" | "blouse" | "skirt";

export type Fabric = {
  id: string;
  name: T;
  composition: T;
  origin: T;
  care: T;
  gsm: number; // grams per square metre
  drape: number; // 0 structured … 1 fluid
  sheer: boolean;
  knit?: boolean;
  weave: Weave;
};

export type Garment = {
  id: string;
  name: T;
  note: T;
  price: number;
  color: string;
  fabric: Fabric;
  silhouette: Silhouette;
};

export const FABRICS: Record<string, Fabric> = {
  silk: {
    id: "silk",
    name: { es: "Crepé de seda", en: "Silk crepe de chine" },
    composition: { es: "100 % seda", en: "100% silk" },
    origin: { es: "Tejido en Como, Italia", en: "Woven in Como, Italy" },
    care: { es: "Lavado a mano en frío", en: "Cold hand wash" },
    gsm: 85,
    drape: 0.92,
    sheer: false,
    weave: "crepe",
  },
  linen: {
    id: "linen",
    name: { es: "Lino lavado", en: "Washed linen" },
    composition: { es: "100 % lino", en: "100% linen" },
    origin: { es: "Tejido en Flandes, Bélgica", en: "Woven in Flanders, Belgium" },
    care: { es: "Lavadora a 30 °C", en: "Machine wash 30 °C" },
    gsm: 165,
    drape: 0.42,
    sheer: false,
    weave: "plain",
  },
  wool: {
    id: "wool",
    name: { es: "Lana doble faz", en: "Double-face wool" },
    composition: { es: "90 % lana, 10 % cachemira", en: "90% wool, 10% cashmere" },
    origin: { es: "Tejido en Biella, Italia", en: "Woven in Biella, Italy" },
    care: { es: "Limpieza en seco", en: "Dry clean" },
    gsm: 540,
    drape: 0.16,
    sheer: false,
    weave: "doubleface",
  },
  merino: {
    id: "merino",
    name: { es: "Punto de merino", en: "Merino knit" },
    composition: { es: "100 % lana merino extrafina", en: "100% extra-fine merino" },
    origin: { es: "Tricotado en Oporto, Portugal", en: "Knitted in Porto, Portugal" },
    care: { es: "Lavado a mano, secar en plano", en: "Hand wash, dry flat" },
    gsm: 280,
    drape: 0.5,
    sheer: false,
    knit: true,
    weave: "knit",
  },
  organza: {
    id: "organza",
    name: { es: "Organza de seda", en: "Silk organza" },
    composition: { es: "100 % seda", en: "100% silk" },
    origin: { es: "Tejido en Lyon, Francia", en: "Woven in Lyon, France" },
    care: { es: "Limpieza en seco", en: "Dry clean" },
    gsm: 38,
    drape: 0.58,
    sheer: true,
    weave: "organza",
  },
  satin: {
    id: "satin",
    name: { es: "Satén de viscosa", en: "Viscose satin" },
    composition: { es: "100 % viscosa de origen certificado", en: "100% certified viscose" },
    origin: { es: "Tejido en Guimarães, Portugal", en: "Woven in Guimarães, Portugal" },
    care: { es: "Lavado a mano en frío", en: "Cold hand wash" },
    gsm: 120,
    drape: 0.86,
    sheer: false,
    weave: "satin",
  },
};

export const GARMENTS: Garment[] = [
  {
    id: "wrap",
    name: { es: "Vestido cruzado", en: "Wrap dress" },
    note: { es: "Cae pegado al cuerpo y se mueve un paso después que tú.", en: "Falls close to the body and moves a step after you." },
    price: 290,
    color: "#bb432d",
    fabric: FABRICS.silk,
    silhouette: "dress",
  },
  {
    id: "shirt",
    name: { es: "Camisa de lino", en: "Linen shirt" },
    note: { es: "Se arruga con intención y mantiene el aire entre tela y piel.", en: "Creases on purpose and keeps air between cloth and skin." },
    price: 140,
    color: "#abc0e1",
    fabric: FABRICS.linen,
    silhouette: "shirt",
  },
  {
    id: "coat",
    name: { es: "Abrigo largo", en: "Long coat" },
    note: { es: "Cae recto, pesa lo justo y no se inmuta con el viento.", en: "Falls straight, weighs just enough and ignores the wind." },
    price: 590,
    color: "#b88258",
    fabric: FABRICS.wool,
    silhouette: "coat",
  },
  {
    id: "sweater",
    name: { es: "Jersey de merino", en: "Merino sweater" },
    note: { es: "Cede y vuelve: el punto se estira con el gesto.", en: "Gives and returns: the knit stretches with every gesture." },
    price: 180,
    color: "#7f8a6c",
    fabric: FABRICS.merino,
    silhouette: "sweater",
  },
  {
    id: "blouse",
    name: { es: "Blusa de organza", en: "Organza blouse" },
    note: { es: "Casi no pesa: la luz y el aire la atraviesan.", en: "Almost weightless: light and air pass straight through." },
    price: 210,
    color: "#e3aab8",
    fabric: FABRICS.organza,
    silhouette: "blouse",
  },
  {
    id: "skirt",
    name: { es: "Falda al bies", en: "Bias-cut skirt" },
    note: { es: "Cortada en diagonal para que el satén caiga como agua.", en: "Cut on the diagonal so the satin falls like water." },
    price: 160,
    color: "#26283f",
    fabric: FABRICS.satin,
    silhouette: "skirt",
  },
];

/** Physical behaviour derived from the fabric's real properties. */
export function physicsOf(f: Fabric): Phys {
  return {
    wind: Math.pow(100 / f.gsm, 0.7),
    damping: 0.012 + 0.03 * Math.min(1, f.gsm / 540),
    bend: 1 - f.drape,
    stretch: f.knit ? 0.72 : 1,
    iterations: 14,
  };
}

/** 0–1 scores used for the meters and filters. */
export const scores = (f: Fabric) => ({
  weight: Math.min(1, f.gsm / 540),
  drape: f.drape,
  air: Math.min(1, Math.pow(100 / f.gsm, 0.7) / 2),
});

export type WeightClass = "light" | "mid" | "heavy";
export const weightClass = (gsm: number): WeightClass =>
  gsm < 120 ? "light" : gsm <= 300 ? "mid" : "heavy";
