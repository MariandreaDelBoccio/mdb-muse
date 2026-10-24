import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "./data";

export type CartLine = {
  productId: string;
  colorId: string;
  size: string;
  qty: number;
};

type CartValue = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartValue | null>(null);
const KEY = "muse-cart";

export function lineKey(line: Pick<CartLine, "productId" | "colorId" | "size">) {
  return `${line.productId}__${line.colorId}__${line.size}`;
}

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l) =>
        l &&
        typeof l.productId === "string" &&
        typeof l.colorId === "string" &&
        typeof l.size === "string" &&
        typeof l.qty === "number",
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const add = useCallback((line: Omit<CartLine, "qty">, qty = 1) => {
    setLines((prev) => {
      const key = lineKey(line);
      const i = prev.findIndex((l) => lineKey(l) === key);
      if (i === -1) return [...prev, { ...line, qty }];
      return prev.map((l, idx) => (idx === i ? { ...l, qty: l.qty + qty } : l));
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => (lineKey(l) === key ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);

  const subtotal = useMemo(
    () =>
      lines.reduce((n, l) => {
        const p = getProduct(l.productId);
        return n + (p ? p.price * l.qty : 0);
      }, 0),
    [lines],
  );

  const value = useMemo(
    () => ({ lines, add, setQty, remove, clear, count, subtotal }),
    [lines, add, setQty, remove, clear, count, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
