import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { t } = useTranslation();

  return (
    <div className="card">
      <img src={product.image} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>
        {t("add")}
      </button>
    </div>
  );
}
