import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export function NotFound() {
  const { t } = useI18n();
  return (
    <div className="not-found">
      <div>
        <p className="kicker">{t.notFound.kicker}</p>
        <h1>{t.notFound.title}</h1>
        <p style={{ color: "var(--muted)", maxWidth: 360, margin: "0 auto 1.5rem" }}>
          {t.notFound.text}
        </p>
        <Link className="btn" to="/shop">
          {t.notFound.cta}
        </Link>
      </div>
    </div>
  );
}
