import { Link } from "react-router-dom";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { accessoriesImage, heroImage, lookImage, products } from "../data";
import { useI18n } from "../i18n";
import { ProductCard } from "../components/ProductCard";

const LOOK_CAPTIONS = [
  { en: "Linen in afternoon light", es: "Lino a la luz de la tarde" },
  { en: "The wrap dress, mid-stride", es: "El wrap dress, a medio paso" },
  { en: "Quiet hardware", es: "Herrajes callados" },
  { en: "Cut for the body", es: "Cortado para el cuerpo" },
  { en: "Evening weight", es: "Peso de noche" },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOn(true);
      },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-block${on ? " is-in" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function Home() {
  const { t, lang } = useI18n();
  const arrivals = products.filter((p) => p.isNew).slice(0, 4);
  const looks = [heroImage, lookImage, accessoriesImage, products[2]?.image, products[4]?.image].filter(
    Boolean
  ) as string[];

  return (
    <>
      <section className="hero overlay">
        <img src={heroImage} alt="" />
        <div className="hero-copy">
          <p className="hero-brand-mark">MUSE</p>
          <h1>
            {t.hero.title.split(" ").map((word, i) => (
              <span key={`${word}-${i}`} className="hero-word" style={{ "--i": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </h1>
          <p className="hero-lead-fade">{t.hero.lead}</p>
          <Link className="btn btn-white" to="/shop?new=1">
            {t.hero.cta}
          </Link>
        </div>
      </section>

      <Reveal>
        <section className="trust">
          {t.trust.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </section>
      </Reveal>

      <section className="lookbook collage-lookbook" aria-label="Lookbook">
        {looks.map((src, i) => (
          <figure key={i} className={i % 3 === 1 ? "overlap" : undefined}>
            <img src={src} alt="" />
            <figcaption className="look-caption">
              <span>{LOOK_CAPTIONS[i]?.[lang] ?? LOOK_CAPTIONS[i]?.en}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head editorial-head">
              <div>
                <p className="kicker">{t.arrivals.kicker}</p>
                <h2 className="oversize-title">{t.arrivals.title}</h2>
              </div>
              <Link className="link-arrow" to="/shop?new=1">
                {t.arrivals.all}
              </Link>
            </div>
          </Reveal>
          <div className="product-grid">
            {arrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="split">
        <article className="split-look">
          <img src={lookImage} alt="" />
          <div className="split-copy">
            <p className="kicker" style={{ color: "var(--paper)" }}>
              {t.split.lookKicker}
            </p>
            <h2 className="oversize-title">{t.split.lookTitle}</h2>
            <p>{t.split.lookText}</p>
            <Link className="btn btn-sage" to="/product/wrap-dress">
              {t.split.lookCta}
            </Link>
          </div>
        </article>
        <article className="split-acc">
          <img src={accessoriesImage} alt="" />
          <div className="split-copy">
            <p className="kicker" style={{ color: "var(--paper)" }}>
              {t.split.accKicker}
            </p>
            <h2 className="oversize-title">{t.split.accTitle}</h2>
            <p>{t.split.accText}</p>
            <Link
              className="btn btn-ghost"
              to="/shop?cat=accessories"
              style={{ color: "var(--paper)", borderColor: "var(--paper)" }}
            >
              {t.split.accCta}
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
