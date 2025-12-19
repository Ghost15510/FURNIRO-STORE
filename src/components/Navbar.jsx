// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { cart } = useCart();
  const { t } = useTranslation();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="nav">
      <h2>Furniro</h2>

      <div className="nav-links">
        <NavLink to="/">{t("home") || "Home"}</NavLink>
        <NavLink to="/products">{t("products")}</NavLink>
        <NavLink to="/about">{t("about")}</NavLink>
        <NavLink to="/cart">
          {t("cart")} ({totalItems})
        </NavLink>
      </div>

      <div className="nav-actions">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
}
