import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { categories } from "@/data/company";
import {
  getAllProducts,
  getFeaturedProducts,
  getNewLaunches,
  getProductsByCategory,
  getTrendingProducts,
  searchProducts,
} from "@/lib/products";

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    filter?: string;
  }>;
};

export const metadata = {
  title: "All Medicines",
  description:
    "Browse Procare Pharma tablets, capsules, softgels and injectables.",
};

async function ProductsContent({
  searchParams,
}: {
  searchParams: ProductsPageProps["searchParams"];
}) {
  const params = await searchParams;
  const { q, category, filter } = params;

  let products = getAllProducts();
  let heading = "All Medicines";
  let subtitle = `${products.length} products in our catalogue`;

  if (q) {
    products = searchProducts(q);
    heading = `Search: “${q}”`;
    subtitle = `${products.length} result${products.length === 1 ? "" : "s"}`;
  } else if (category) {
    products = getProductsByCategory(category);
    const cat = categories.find((c) => c.id === category);
    heading = cat?.name ?? "Category";
    subtitle = cat?.description ?? `${products.length} products`;
  } else if (filter === "featured") {
    products = getFeaturedProducts();
    heading = "In The Spotlight";
    subtitle = "Featured formulations";
  } else if (filter === "new") {
    products = getNewLaunches();
    heading = "New Launches";
    subtitle = "Latest additions to our range";
  } else if (filter === "trending") {
    products = getTrendingProducts();
    heading = "Trending Products";
    subtitle = "Popular across our network";
  }

  return (
    <>
      <div className="mb-6">
        <p className="text-sm text-[#6e787e]">
          <Link href="/" className="hover:text-[#10847e]">
            Home
          </Link>{" "}
          / Medicines
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#30363c] sm:text-3xl">
          {heading}
        </h1>
        <p className="mt-1 text-sm text-[#6e787e]">{subtitle}</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterChip href="/products" active={!q && !category && !filter}>
          All
        </FilterChip>
        {categories.map((cat) => (
          <FilterChip
            key={cat.id}
            href={`/products?category=${cat.id}`}
            active={category === cat.id}
          >
            {cat.name}
          </FilterChip>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#dfe3e6] bg-[#f5f8fa] p-10 text-center">
          <p className="font-semibold text-[#30363c]">No products found</p>
          <p className="mt-1 text-sm text-[#6e787e]">
            Try another search or browse all medicines.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block text-sm font-semibold text-[#10847e]"
          >
            View all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} fullWidth />
          ))}
        </div>
      )}
    </>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-xl bg-[#f5f8fa]" />
        }
      >
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        active
          ? "bg-[#10847e] text-white"
          : "border border-[#dfe3e6] bg-white text-[#30363c] hover:border-[#10847e]"
      }`}
    >
      {children}
    </Link>
  );
}
