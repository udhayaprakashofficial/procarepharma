import Link from "next/link";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FeaturedProductsProps = {
  products: Product[];
};

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products.length) return null;

  return (
    <section className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg px-10 py-12 sm:px-16 sm:py-16 bg-white">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">
                Product Spotlight
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
                Featured Formulations
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-bold text-brand-deep hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} fullWidth />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
