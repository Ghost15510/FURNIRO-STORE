import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-left">
        <span className="badge">New collection</span>

        <h1>
          Modern furniture <br /> for your home
        </h1>

        <p>
          Thoughtfully designed furniture that blends comfort,
          quality and timeless aesthetics.
        </p>

        <div className="hero-actions">
          <Link to="/products">
            <button>Shop now</button>
          </Link>
          <Link to="/about" className="link-secondary">
            Learn more →
          </Link>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Modern furniture"
        />
      </div>
    </section>
  );
}