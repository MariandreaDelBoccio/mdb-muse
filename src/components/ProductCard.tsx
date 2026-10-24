import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice, type Product } from "../data";
import { useI18n } from "../i18n";

export function ProductCard({ product }: { product: Product }) {
  const { lang } = useI18n();
  const [colorId, setColorId] = useState(product.colors[0].id);
  const active = product.colors.find((c) => c.id === colorId) ?? product.colors[0];

  return (
    <article className="card ghost">
      <Link to={`/product/${product.id}`} className="card-media">
        <img src={product.image} alt={product.name[lang]} />
        <div className="ghost-meta">
          <h3>{product.name[lang]}</h3>
          <span className="price">{formatPrice(product.price, lang)}</span>
        </div>
      </Link>
      <div className="card-meta sr-only">
        <h3>
          <Link to={`/product/${product.id}`}>{product.name[lang]}</Link>
        </h3>
        <span className="price">{formatPrice(product.price, lang)}</span>
      </div>
      <div className="swatches" role="list" aria-label={active.label[lang]}>
        {product.colors.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`swatch ${c.id === colorId ? "is-on" : ""}`}
            style={{ background: c.hex }}
            aria-label={c.label[lang]}
            onClick={() => setColorId(c.id)}
          />
        ))}
      </div>
    </article>
  );
}
