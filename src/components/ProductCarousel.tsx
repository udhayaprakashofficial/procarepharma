import Link from "next/link";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
};

export function ProductCarousel({
  title,
  subtitle,
  products,
  viewAllHref = "/products",
}: ProductCarouselProps) {
  if (!products.length) return null;

  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        <Link
          href={viewAllHref}
          className="shrink-0 text-sm font-semibold text-brand-deep hover:underline"
        >
          View All
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
