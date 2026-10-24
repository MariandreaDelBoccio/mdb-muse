import { Link, NavLink } from "react-router-dom";
import { useCart } from "../cart";
import { useI18n, type Lang } from "../i18n";

type Props = {
  menuOpen: boolean;
  onToggleMenu: () => void;
};

export function Header({ menuOpen, onToggleMenu }: Props) {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();

  return (
    <header className="header">
      <div className="header-inner">
        <button
          className="icon-btn menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t.nav.close : t.nav.menu}
          onClick={onToggleMenu}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          )}
        </button>

        <Link to="/" className="logo">
          {t.brand}
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          <NavLink to="/shop">{t.nav.shop}</NavLink>
          <NavLink to="/shop?new=1">{t.nav.new}</NavLink>
        </nav>

        <div className="header-actions">
          <div className="lang" role="group" aria-label="Language">
            {(["en", "es"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                className={lang === code ? "is-on" : ""}
                onClick={() => setLang(code)}
              >
                {t.lang[code]}
              </button>
            ))}
          </div>
          <Link to="/cart" className="icon-btn" aria-label={t.nav.cart}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 8h12l-1 12H7L6 8z"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                d="M9 8V7a3 3 0 016 0v1"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            {count > 0 && <span className="bag-count">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
