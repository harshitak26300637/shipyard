import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      style={{
        display: "block",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "1.25rem",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
        {product.category}
      </span>
      <h2 style={{ margin: "0.5rem 0", fontSize: "1.25rem" }}>
        {product.name}
      </h2>
      <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
        ${product.price}
      </p>
      <p style={{ fontSize: "0.9rem", color: "#475569", marginTop: "0.5rem" }}>
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>
    </Link>
  );
}