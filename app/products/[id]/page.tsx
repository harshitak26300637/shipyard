// app/products/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      <Link href="/" style={{ display: "inline-block", marginBottom: "1.5rem" }}>
        &larr; Back to Catalog
      </Link>

      <span style={{ display: "block", color: "#64748b" }}>
        {product.category}
      </span>
      <h1 style={{ fontSize: "2.25rem", margin: "0.5rem 0" }}>
        {product.name}
      </h1>
      <p style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "1rem 0" }}>
        ${product.price}
      </p>
      <p style={{ lineHeight: "1.6", marginBottom: "1.5rem" }}>
        {product.description}
      </p>
      <p>
        Status: <strong>{product.inStock ? "In Stock" : "Out of Stock"}</strong>
      </p>
    </main>
  );
}