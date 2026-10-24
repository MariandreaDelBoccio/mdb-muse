import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-word">{t.brand}</p>
          <p style={{ color: "var(--muted)", maxWidth: "16rem", margin: 0 }}>
            {t.tagline}
          </p>
        </div>
        <div>
          <h3>{t.footer.shop}</h3>
          <ul>
            <li>
              <Link to="/shop">{t.nav.shop}</Link>
            </li>
            <li>
              <Link to="/shop?new=1">{t.nav.new}</Link>
            </li>
            <li>
              <Link to="/shop?cat=dresses">{t.cats.dresses}</Link>
            </li>
            <li>
              <Link to="/shop?cat=accessories">{t.cats.accessories}</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>{t.footer.house}</h3>
          <ul>
            <li>{t.footer.story}</li>
            <li>{t.footer.shipping}</li>
            <li>{t.footer.size}</li>
          </ul>
        </div>
        <div>
          <h3>{t.footer.care}</h3>
          <ul>
            <li>{t.footer.contact}</li>
            <li>{t.footer.follow}</li>
            <li>{t.footer.location}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>
          © {year} {t.brand}. {t.footer.rights}
        </span>
        <span className="demo-credit">{t.footer.demo}</span>
      </div>
    </footer>
  );
}
