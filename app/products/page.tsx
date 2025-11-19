import Link from "next/link";

export default function productsPage() {
  return (
    <>
      <h1>Products</h1>
      <Link href="/products/1">Detail Produk</Link>
    </>
  );
}
