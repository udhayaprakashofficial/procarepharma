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
  title: "Our Products",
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
  let heading = "Our Products";
  let subtitle = `${products.length} formulations across therapy areas`;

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
    heading = "Featured Formulations";
    subtitle = "Spotlight products from our range";
  } else if (filter === "new") {
    products = getNewLaunches();
    heading = "New Launches";
    subtitle = "Latest additions to our range";
  } else if (filter === "trending") {
    products = getTrendingProducts();
    heading = "Popular Products";
    subtitle = "Frequently requested formulations";
  }

  return (
    <>
      <div className="mb-8">
        <p className="text-sm text-muted">
          <Link href="/" className="hover:text-brand-deep">
            Home
          </Link>{" "}
          / Products
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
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
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="font-semibold text-ink">No products found</p>
          <p className="mt-1 text-sm text-muted">
            Try another search or browse the full catalogue.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block text-sm font-semibold text-brand-deep"
          >
            View all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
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
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="module-lg px-10 py-12 sm:px-16 sm:py-16 mx-auto max-w-[1280px] bg-white">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-2xl bg-background" />
          }
        >
          <ProductsContent searchParams={searchParams} />
        </Suspense>
      </div>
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
      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? "procare-brand-gradient text-white shadow-sm"
          : "border border-border bg-background text-ink hover:border-brand hover:bg-brand-soft"
      }`}
    >
      {children}
    </Link>
  );
}
