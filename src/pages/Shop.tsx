import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import {
  allColors,
  categories,
  products,
  type Category,
} from "../data";
import { useI18n } from "../i18n";

export function Shop() {
  const { t, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") as Category | null;
  const color = params.get("color");
  const onlyNew = params.get("new") === "1";

  const list = useMemo(() => {
    return products.filter((p) => {
      if (onlyNew && !p.isNew) return false;
      if (cat && p.category !== cat) return false;
      if (color && !p.colors.some((c) => c.id === color)) return false;
      return true;
    });
  }, [cat, color, onlyNew]);

  const setFilter = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const reset = () => setParams({}, { replace: true });

  return (
    <div className="wrap shop-layout ghost-shop">
      <aside className="filters">
        <p className="kicker">{t.shop.kicker}</p>
        <h1 className="page-title">{onlyNew ? t.nav.new : t.shop.title}</h1>

        <div className="filter-group">
          <p>{t.shop.category}</p>
          <button
            type="button"
            className={!cat ? "is-on" : ""}
            onClick={() => setFilter("cat", null)}
          >
            {t.shop.all}
          </button>
          {categories.map((id) => (
            <button
              key={id}
              type="button"
              className={cat === id ? "is-on" : ""}
              onClick={() => setFilter("cat", id)}
            >
              {t.cats[id]}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <p>{t.shop.color}</p>
          <button
            type="button"
            className={!color ? "is-on" : ""}
            onClick={() => setFilter("color", null)}
          >
            {t.shop.all}
          </button>
          {allColors.map((c) => (
            <button
              key={c.id}
              type="button"
              className={color === c.id ? "is-on" : ""}
              onClick={() => setFilter("color", c.id)}
            >
              {c.label[lang]}
            </button>
          ))}
        </div>
      </aside>

      <div>
        <div className="shop-toolbar">
          <span>{t.shop.count(list.length)}</span>
          {(cat || color || onlyNew) && (
            <button type="button" className="remove" onClick={reset}>
              {t.shop.reset}
            </button>
          )}
        </div>
        {list.length === 0 ? (
          <div className="empty">
            <h2>{t.shop.empty}</h2>
            <button type="button" className="btn btn-ghost" onClick={reset}>
              {t.shop.reset}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
