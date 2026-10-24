import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../cart";
import { formatPrice, getProduct } from "../data";
import { useI18n } from "../i18n";

export function Product() {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const { t, lang } = useI18n();
  const { add } = useCart();
  const [colorId, setColorId] = useState(product?.colors[0].id ?? "");
  const [size, setSize] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setColorId(product.colors[0].id);
    setSize("");
    setError("");
    setAdded(false);
  }, [product]);

  if (!product) {
    return (
      <div className="wrap empty">
        <p className="kicker">MUSE</p>
        <h2>{t.product.notFound}</h2>
        <Link className="btn" to="/shop">
          {t.product.back}
        </Link>
      </div>
    );
  }

  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const needsSize = product.sizes.length > 0;

  const onAdd = () => {
    if (needsSize && !size) {
      setError(t.product.selectSize);
      return;
    }
    setError("");
    add({
      productId: product.id,
      colorId: color.id,
      size: needsSize ? size : "OS",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="wrap pdp sticky-pdp">
      <div className="pdp-media">
        <img src={product.image} alt={product.name[lang]} />
      </div>
      <div className="pdp-info">
        <p className="kicker">{t.cats[product.category]}</p>
        <h1>{product.name[lang]}</h1>
        <div className="pdp-price">{formatPrice(product.price, lang)}</div>
        <p className="lead">{product.description[lang]}</p>

        <p className="option-label">
          {t.product.color} — {color.label[lang]}
        </p>
        <div className="swatches">
          {product.colors.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`swatch lg ${c.id === color.id ? "is-on" : ""}`}
              style={{ background: c.hex }}
              aria-label={c.label[lang]}
              onClick={() => setColorId(c.id)}
            />
          ))}
        </div>

        {needsSize ? (
          <>
            <p className="option-label">{t.product.size}</p>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`size ${size === s ? "is-on" : ""}`}
                  onClick={() => {
                    setSize(s);
                    setError("");
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="option-label">{t.product.oneSize}</p>
        )}

        {error && <p className="err">{error}</p>}

        <div style={{ marginTop: "1.6rem" }}>
          <button type="button" className="btn" onClick={onAdd}>
            {added ? t.product.added : t.product.add}
          </button>
        </div>
        <p className="fabric">{product.fabric[lang]}</p>
        <p className="fabric">{t.product.shipping}</p>
      </div>
    </div>
  );
}
