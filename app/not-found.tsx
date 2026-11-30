// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        404 - Product Not Found
      </h1>
      <p style={{ color: "#64748b", marginBottom: "2rem" }}>
        We could not find the item you were looking for in the ShipYard catalog.
      </p>
      <Link href="/">Return to Product Catalog</Link>
    </main>
  );
}