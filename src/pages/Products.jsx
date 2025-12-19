import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

export default function Products() {
  const [filters, setFilters] = useState({
    text: "",
    category: "all",
    price: 30000
  });

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(filters.text.toLowerCase()) &&
    (filters.category === "all" || p.category === filters.category) &&
    p.price <= filters.price
  );

  return (
    <>
      <Filters filters={filters} setFilters={setFilters} />
      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
