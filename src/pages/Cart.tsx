import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { lineKey, useCart } from "../cart";
import { formatPrice, getProduct } from "../data";
import { useI18n } from "../i18n";

export function Cart() {
  const { t, lang } = useI18n();
  const { lines, setQty, remove, subtotal, clear } = useCart();
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", city: "" });

  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  const onCheckout = (e: FormEvent) => {
    e.preventDefault();
    const ref = `MU-${Date.now().toString().slice(-6)}`;
    clear();
    setDone(ref);
  };

  if (done) {
    return (
      <div className="wrap confirm">
        <p className="kicker">{t.cart.confirmRef} {done}</p>
        <h1>{t.cart.confirmTitle}</h1>
        <p style={{ color: "var(--muted)" }}>{t.cart.confirmLead}</p>
        <Link className="btn" to="/shop">
          {t.cart.confirmCta}
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="wrap empty" style={{ minHeight: "50vh" }}>
        <p className="kicker">{t.nav.cart}</p>
        <h2>{t.cart.emptyTitle}</h2>
        <p>{t.cart.emptyText}</p>
        <Link className="btn" to="/shop">
          {t.cart.emptyCta}
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap cart-page">
      <p className="kicker">{t.brand}</p>
      <h1 className="page-title">{t.cart.title}</h1>
      <div className="cart-grid">
        <div>
          {lines.map((line) => {
            const product = getProduct(line.productId);
            if (!product) return null;
            const color = product.colors.find((c) => c.id === line.colorId);
            const key = lineKey(line);
            return (
              <article className="line" key={key}>
                <img src={product.image} alt="" />
                <div>
                  <h3>
                    <Link to={`/product/${product.id}`}>{product.name[lang]}</Link>
                  </h3>
                  <div className="meta">
                    {color?.label[lang]}
                    {line.size !== "OS" ? ` · ${t.cart.size} ${line.size}` : ""}
                  </div>
                  <div className="qty">
                    <span>{t.cart.qty}</span>
                    <button type="button" onClick={() => setQty(key, line.qty - 1)}>
                      −
                    </button>
                    <span>{line.qty}</span>
                    <button type="button" onClick={() => setQty(key, line.qty + 1)}>
                      +
                    </button>
                  </div>
                  <button type="button" className="remove" onClick={() => remove(key)}>
                    {t.cart.remove}
                  </button>
                </div>
                <div className="price">{formatPrice(product.price * line.qty, lang)}</div>
              </article>
            );
          })}
        </div>

        <aside className="summary">
          <h2>{t.cart.checkout}</h2>
          <div className="row">
            <span>{t.cart.subtotal}</span>
            <span>{formatPrice(subtotal, lang)}</span>
          </div>
          <div className="row">
            <span>{t.cart.shipping}</span>
            <span>{shipping === 0 ? t.cart.shippingFree : formatPrice(shipping, lang)}</span>
          </div>
          <p className="note">{t.cart.shippingNote}</p>
          <div className="row total">
            <span>{t.cart.total}</span>
            <span>{formatPrice(total, lang)}</span>
          </div>
          <form onSubmit={onCheckout}>
            <label className="field">
              {t.cart.name}
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="field">
              {t.cart.email}
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label className="field">
              {t.cart.city}
              <input
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </label>
            <p className="note">{t.cart.note}</p>
            <button className="btn" type="submit" style={{ width: "100%" }}>
              {t.cart.checkout}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
