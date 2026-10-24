import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useI18n } from "../i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useI18n();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  return (
    <>
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} />
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          <Link to="/shop">{t.nav.shop}</Link>
          <Link to="/shop?new=1">{t.nav.new}</Link>
          <Link to="/cart">{t.nav.cart}</Link>
        </nav>
      )}
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
