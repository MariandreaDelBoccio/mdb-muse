import { useEffect, useMemo, useRef, useState } from "react";
import { COPY, type Copy } from "./copy";
import { GARMENTS, scores, weightClass, type Garment, type Lang } from "./data";
import { Stage, type StageHandle } from "./Stage";

type SortKey = "drape" | "weight" | "price";
type FilterKey = "all" | "light" | "mid" | "heavy" | "sheer";
type BagLine = { id: string; size: string };

const SIZES = ["XS", "S", "M", "L", "XL"];

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

const matches = (g: Garment, f: FilterKey) =>
  f === "all" ? true : f === "sheer" ? g.fabric.sheer : weightClass(g.fabric.gsm) === f;

const sorters: Record<SortKey, (a: Garment, b: Garment) => number> = {
  drape: (a, b) => b.fabric.drape - a.fabric.drape,
  weight: (a, b) => a.fabric.gsm - b.fabric.gsm,
  price: (a, b) => a.price - b.price,
};

function Meter({ label, value, ends }: { label: string; value: number; ends: string[] }) {
  return (
    <div className="meter">
      <div className="meter-head">
        <span>{label}</span>
      </div>
      <div className="meter-track" role="img" aria-label={`${label}: ${Math.round(value * 100)} / 100`}>
        <i style={{ left: `${value * 100}%` }} />
      </div>
      <div className="meter-ends">
        <span>{ends[0]}</span>
        <span>{ends[1]}</span>
      </div>
    </div>
  );
}

function Detail({
  g,
  c,
  lang,
  reduced,
  eur,
  onClose,
  onAdd,
}: {
  g: Garment;
  c: Copy;
  lang: Lang;
  reduced: boolean;
  eur: (n: number) => string;
  onClose: () => void;
  onAdd: (size: string) => void;
}) {
  const [size, setSize] = useState("M");
  const [compare, setCompare] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const stage = useRef<StageHandle>(null);
  const labels = useRef(new Map<string, HTMLElement>());
  const closeBtn = useRef<HTMLButtonElement>(null);
  const shown = useMemo(
    () => [g, ...GARMENTS.filter((x) => x.id === compare)],
    [g, compare],
  );
  const s = scores(g.fabric);

  useEffect(() => closeBtn.current?.focus(), []);

  return (
    <div className="drawer-wrap" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div className="scrim" onClick={onClose} />
      <section className="detail">
        <div className="detail-stage">
          <Stage
            ref={stage}
            key={shown.map((x) => x.id).join("+")}
            garments={shown}
            order={shown.map((x) => x.id)}
            dimmed={new Set()}
            reduced={reduced}
            large
            autoGust
            labels={labels}
            className="stage-canvas"
          />
          {shown.length > 1 && (
            <div className="labels">
              {shown.map((x) => (
                <span
                  key={x.id}
                  className="mini-label"
                  ref={(el) => {
                    if (el) labels.current.set(x.id, el);
                    else labels.current.delete(x.id);
                  }}
                >
                  {x.fabric.name[lang]}
                </span>
              ))}
            </div>
          )}
          <button className="gust-btn" onClick={() => stage.current?.gust()}>
            <span aria-hidden="true">≋</span> {c.gust}
          </button>
        </div>

        <div className="detail-info">
          <button ref={closeBtn} className="close" onClick={onClose} aria-label={c.close}>
            ×
          </button>
          <p className="eyebrow">{g.fabric.name[lang]}</p>
          <h2 id="detail-title">{g.name[lang]}</h2>
          <p className="price">{eur(g.price)}</p>
          <p className="note">{g.note[lang]}</p>

          <div className="meters">
            <Meter label={c.meters.weight} value={s.weight} ends={c.meterEnds.weight} />
            <Meter label={c.meters.drape} value={s.drape} ends={c.meterEnds.drape} />
            <Meter label={c.meters.air} value={s.air} ends={c.meterEnds.air} />
          </div>

          <dl className="spec">
            <div>
              <dt>{c.gsm}</dt>
              <dd>{g.fabric.gsm} g/m²</dd>
            </div>
            <div>
              <dt>{c.composition}</dt>
              <dd>{g.fabric.composition[lang]}</dd>
            </div>
            <div>
              <dt>{c.origin}</dt>
              <dd>{g.fabric.origin[lang]}</dd>
            </div>
            <div>
              <dt>{c.care}</dt>
              <dd>{g.fabric.care[lang]}</dd>
            </div>
          </dl>

          <fieldset className="compare">
            <legend>{c.compare}</legend>
            <div className="chips">
              <button aria-pressed={compare === null} onClick={() => setCompare(null)}>
                {c.compareNone}
              </button>
              {GARMENTS.filter((x) => x.id !== g.id).map((x) => (
                <button key={x.id} aria-pressed={compare === x.id} onClick={() => setCompare(x.id)}>
                  {x.fabric.name[lang]}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="sizes">
            <legend>{c.size}</legend>
            <div className="size-row">
              {SIZES.map((sz) => (
                <button key={sz} aria-pressed={size === sz} onClick={() => setSize(sz)}>
                  {sz}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            className="primary"
            onClick={() => {
              onAdd(size);
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1400);
            }}
          >
            {added ? `✓ ${c.added}` : `${c.add} · ${eur(g.price)}`}
          </button>
        </div>
      </section>
    </div>
  );
}

function Bag({
  lines,
  c,
  lang,
  eur,
  onClose,
  onRemove,
}: {
  lines: BagLine[];
  c: Copy;
  lang: Lang;
  eur: (n: number) => string;
  onClose: () => void;
  onRemove: (i: number) => void;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => closeBtn.current?.focus(), []);
  const total = lines.reduce((s, l) => s + GARMENTS.find((g) => g.id === l.id)!.price, 0);
  return (
    <div className="drawer-wrap" role="dialog" aria-modal="true" aria-labelledby="bag-title">
      <div className="scrim" onClick={onClose} />
      <section className="bag">
        <div className="bag-head">
          <h2 id="bag-title">{c.bagTitle}</h2>
          <button ref={closeBtn} className="close" onClick={onClose} aria-label={c.close}>
            ×
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="empty">{c.bagEmpty}</p>
        ) : (
          <>
            <ul>
              {lines.map((l, i) => {
                const g = GARMENTS.find((x) => x.id === l.id)!;
                return (
                  <li key={i}>
                    <span className="swatch" style={{ background: g.color }} aria-hidden="true" />
                    <div>
                      <strong>{g.name[lang]}</strong>
                      <span>
                        {g.fabric.name[lang]} · {l.size}
                      </span>
                    </div>
                    <span className="num">{eur(g.price)}</span>
                    <button className="link" onClick={() => onRemove(i)}>
                      {c.remove}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="bag-total">
              <span>{c.total}</span>
              <strong className="num">{eur(total)}</strong>
            </div>
            <button className="primary" disabled>
              {c.checkout}
            </button>
            <p className="fine">{c.checkoutNote}</p>
          </>
        )}
      </section>
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => (navigator.language?.startsWith("es") ? "es" : "en"));
  const [sort, setSort] = useState<SortKey>("drape");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [noGL, setNoGL] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const coarse = useMedia("(pointer: coarse)");
  const stage = useRef<StageHandle>(null);
  const labels = useRef(new Map<string, HTMLElement>());
  const c = COPY[lang];

  const eur = (n: number) =>
    new Intl.NumberFormat(c.locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

  const { order, dimmed } = useMemo(() => {
    const sorted = [...GARMENTS].sort(sorters[sort]);
    const yes = sorted.filter((g) => matches(g, filter));
    const no = sorted.filter((g) => !matches(g, filter));
    return { order: [...yes, ...no].map((g) => g.id), dimmed: new Set(no.map((g) => g.id)) };
  }, [sort, filter]);

  const modal = selected !== null || bagOpen;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setBagOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  const garment = GARMENTS.find((g) => g.id === selected);

  return (
    <>
      <header className="top" inert={modal}>
        <a className="wordmark" href="#top">
          MUSE
        </a>
        <nav aria-label="Main">
          <a href="#rail">{c.nav.pieces}</a>
          <a href="#fabrics">{c.nav.fabrics}</a>
        </nav>
        <div className="top-right">
          <div className="lang" role="group" aria-label="Language">
            {(["es", "en"] as Lang[]).map((l) => (
              <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="bag-btn" onClick={() => setBagOpen(true)}>
            {c.bag} <span className="num">({bag.length})</span>
          </button>
        </div>
      </header>

      <main id="top" inert={modal}>
        <section className="hero">
          <p className="eyebrow">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="lede">{coarse ? c.ledeTouch : c.lede}</p>
        </section>

        <section className="controls" aria-label={`${c.sort} · ${c.filter}`}>
          <div className="control">
            <span className="control-label">{c.sort}</span>
            <div className="chips">
              {(Object.keys(c.sorts) as SortKey[]).map((k) => (
                <button key={k} aria-pressed={sort === k} onClick={() => setSort(k)}>
                  {c.sorts[k]}
                </button>
              ))}
            </div>
          </div>
          <div className="control">
            <span className="control-label">{c.filter}</span>
            <div className="chips">
              {(Object.keys(c.filters) as FilterKey[]).map((k) => (
                <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                  {c.filters[k]}
                </button>
              ))}
            </div>
          </div>
          {!noGL && (
            <button className="gust-btn" onClick={() => stage.current?.gust()}>
              <span aria-hidden="true">≋</span> {c.gust}
            </button>
          )}
        </section>

        <section id="rail" className={`rail ${noGL ? "no-gl" : ""}`}>
          {noGL ? (
            <p className="fine">{c.noGL}</p>
          ) : (
            <Stage
              ref={stage}
              garments={GARMENTS}
              order={order}
              dimmed={dimmed}
              reduced={reduced}
              paused={modal}
              autoGust
              labels={labels}
              onSelect={setSelected}
              onHover={setHover}
              onFail={() => setNoGL(true)}
              className="stage-canvas"
            />
          )}
          <ul className="labels">
            {order.map((id) => {
              const g = GARMENTS.find((x) => x.id === id)!;
              return (
                <li
                  key={id}
                  ref={(el) => {
                    if (el) labels.current.set(id, el);
                    else labels.current.delete(id);
                  }}
                  className={`label ${dimmed.has(id) ? "dim" : ""} ${hover === id ? "hover" : ""}`}
                >
                  <button onClick={() => setSelected(id)} tabIndex={dimmed.has(id) ? -1 : 0}>
                    <strong>{g.name[lang]}</strong>
                    <span>
                      {g.fabric.name[lang]} · <span className="num">{g.fabric.gsm} g/m²</span>
                    </span>
                    <span className="num price-tag">{eur(g.price)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        {!noGL && <p className="rail-hint">{c.hint}</p>}

        <section id="fabrics" className="legend">
          <h2>{c.legendTitle}</h2>
          <ol>
            {c.legend.map(([t, d], i) => (
              <li key={t}>
                <span className="num idx">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="foot" inert={modal}>
        <span className="wordmark small">MUSE</span>
        <p>{c.footer}</p>
      </footer>

      {garment && (
        <Detail
          key={garment.id}
          g={garment}
          c={c}
          lang={lang}
          reduced={reduced}
          eur={eur}
          onClose={() => setSelected(null)}
          onAdd={(size) => setBag((b) => [...b, { id: garment.id, size }])}
        />
      )}
      {bagOpen && (
        <Bag
          lines={bag}
          c={c}
          lang={lang}
          eur={eur}
          onClose={() => setBagOpen(false)}
          onRemove={(i) => setBag((b) => b.filter((_, k) => k !== i))}
        />
      )}
    </>
  );
}
