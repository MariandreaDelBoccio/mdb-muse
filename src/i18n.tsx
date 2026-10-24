import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "es";

const en = {
  brand: "MUSE",
  tagline: "Quiet pieces. Long seasons.",
  nav: {
    shop: "Shop",
    new: "New arrivals",
    cart: "Bag",
    menu: "Menu",
    close: "Close",
  },
  lang: { en: "EN", es: "ES" },
  hero: {
    kicker: "Spring / Summer",
    title: "The drop is here.",
    lead: "A boutique of timeless pieces — cut for the body, photographed without noise.",
    cta: "Shop new arrivals",
    cta2: "Shop dresses",
  },
  trust: [
    { title: "Complimentary shipping", text: "On orders over €150, Europe-wide." },
    { title: "Easy returns", text: "14 days. Unworn, with tags." },
    { title: "MUSE Circle", text: "Quiet rewards on every season." },
    { title: "Atelier care", text: "Repairs and alterations on request." },
  ],
  arrivals: {
    kicker: "This week",
    title: "New arrivals",
    all: "Shop all",
  },
  split: {
    lookKicker: "The look",
    lookTitle: "A dress, a sandal, done.",
    lookText:
      "The wrap dress in sand, worn as it was cut — loose at the shoulder, tied at the waist.",
    lookCta: "Shop the look",
    accKicker: "Finishing",
    accTitle: "Accessories",
    accText: "Leather that will last a decade. Nothing extra.",
    accCta: "Shop accessories",
  },
  shop: {
    kicker: "The edit",
    title: "Shop",
    filters: "Filter",
    all: "All",
    category: "Category",
    color: "Color",
    empty: "Nothing matches these filters.",
    reset: "Clear filters",
    count: (n: number) => (n === 1 ? "1 piece" : `${n} pieces`),
  },
  cats: {
    dresses: "Dresses",
    shirts: "Shirts",
    knits: "Knits",
    trousers: "Trousers",
    accessories: "Accessories",
  },
  product: {
    add: "Add to bag",
    added: "Added",
    size: "Size",
    color: "Color",
    selectSize: "Select a size",
    oneSize: "One size",
    notFound: "This piece is no longer in the edit.",
    back: "Back to shop",
    shipping: "Ships in 2–4 days. Complimentary over €150.",
  },
  cart: {
    title: "Your bag",
    emptyTitle: "The bag is empty.",
    emptyText: "New arrivals are on the floor.",
    emptyCta: "Continue shopping",
    qty: "Qty",
    remove: "Remove",
    subtotal: "Subtotal",
    shipping: "Shipping",
    shippingFree: "Complimentary",
    shippingNote: "Complimentary on orders over €150.",
    total: "Total",
    checkout: "Place order",
    name: "Full name",
    email: "Email",
    city: "City",
    note: "This is a demo — no payment will be taken.",
    confirmTitle: "Order confirmed.",
    confirmLead: "A note is on its way. Nothing was charged.",
    confirmRef: "Reference",
    confirmCta: "Back to the shop",
    size: "Size",
  },
  notFound: {
    kicker: "404",
    title: "This page has left the season.",
    text: "The look you wanted isn’t here. Start again from the shop.",
    cta: "Go to shop",
  },
  footer: {
    shop: "Shop",
    house: "The house",
    care: "Care",
    story: "Our story",
    shipping: "Shipping & returns",
    size: "Size guide",
    contact: "Contact",
    follow: "Follow",
    rights: "All rights reserved.",
    demo: "A demo by m.d.b.",
    location: "Barcelona",
  },
};

const es: typeof en = {
  brand: "MUSE",
  tagline: "Piezas quietas. Temporadas largas.",
  nav: {
    shop: "Tienda",
    new: "Novedades",
    cart: "Bolso",
    menu: "Menú",
    close: "Cerrar",
  },
  lang: { en: "EN", es: "ES" },
  hero: {
    kicker: "Primavera / Verano",
    title: "The drop is here.",
    lead: "Una boutique de piezas atemporales — cortadas para el cuerpo, fotografiadas sin ruido.",
    cta: "Ver novedades",
    cta2: "Ver vestidos",
  },
  trust: [
    { title: "Envío sin cargo", text: "En pedidos de más de 150 €, en Europa." },
    { title: "Devoluciones fáciles", text: "14 días. Sin uso, con etiquetas." },
    { title: "Círculo MUSE", text: "Recompensas discretas cada temporada." },
    { title: "Cuidado de atelier", text: "Arreglos y ajustes bajo pedido." },
  ],
  arrivals: {
    kicker: "Esta semana",
    title: "Novedades",
    all: "Ver todo",
  },
  split: {
    lookKicker: "El look",
    lookTitle: "Un vestido, una sandalia. Listo.",
    lookText:
      "El vestido wrap en arena, como se cortó: suelto en el hombro, atado a la cintura.",
    lookCta: "Comprar el look",
    accKicker: "El detalle",
    accTitle: "Accesorios",
    accText: "Piel para una década. Nada de más.",
    accCta: "Ver accesorios",
  },
  shop: {
    kicker: "La selección",
    title: "Tienda",
    filters: "Filtrar",
    all: "Todo",
    category: "Categoría",
    color: "Color",
    empty: "Nada coincide con estos filtros.",
    reset: "Quitar filtros",
    count: (n: number) => (n === 1 ? "1 pieza" : `${n} piezas`),
  },
  cats: {
    dresses: "Vestidos",
    shirts: "Camisas",
    knits: "Punto",
    trousers: "Pantalones",
    accessories: "Accesorios",
  },
  product: {
    add: "Añadir al bolso",
    added: "Añadido",
    size: "Talla",
    color: "Color",
    selectSize: "Elige una talla",
    oneSize: "Talla única",
    notFound: "Esta pieza ya no está en la selección.",
    back: "Volver a la tienda",
    shipping: "Envío en 2–4 días. Sin cargo a partir de 150 €.",
  },
  cart: {
    title: "Tu bolso",
    emptyTitle: "El bolso está vacío.",
    emptyText: "Las novedades están en planta.",
    emptyCta: "Seguir comprando",
    qty: "Ud.",
    remove: "Quitar",
    subtotal: "Subtotal",
    shipping: "Envío",
    shippingFree: "Sin cargo",
    shippingNote: "Sin cargo en pedidos de más de 150 €.",
    total: "Total",
    checkout: "Hacer pedido",
    name: "Nombre completo",
    email: "Correo",
    city: "Ciudad",
    note: "Esto es una demo — no se cobrará nada.",
    confirmTitle: "Pedido confirmado.",
    confirmLead: "Te llega un aviso. No se ha cobrado nada.",
    confirmRef: "Referencia",
    confirmCta: "Volver a la tienda",
    size: "Talla",
  },
  notFound: {
    kicker: "404",
    title: "Esta página ya no está en temporada.",
    text: "El look que buscabas no está. Empieza otra vez en la tienda.",
    cta: "Ir a la tienda",
  },
  footer: {
    shop: "Tienda",
    house: "La casa",
    care: "Cuidado",
    story: "Nuestra historia",
    shipping: "Envíos y devoluciones",
    size: "Guía de tallas",
    contact: "Contacto",
    follow: "Seguir",
    rights: "Todos los derechos reservados.",
    demo: "A demo by m.d.b.",
    location: "Barcelona",
  },
};

const dicts = { en, es };

type I18nValue = {
  lang: Lang;
  t: typeof en;
  setLang: (lang: Lang) => void;
};

const I18nContext = createContext<I18nValue | null>(null);

function readLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("muse-lang");
  if (saved === "en" || saved === "es") return saved;
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);

  const setLang = (next: Lang) => {
    window.localStorage.setItem("muse-lang", next);
    setLangState(next);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, t: dicts[lang], setLang }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
