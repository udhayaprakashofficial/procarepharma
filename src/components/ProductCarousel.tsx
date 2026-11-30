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
    <section className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#30363c] sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-[#6e787e]">{subtitle}</p>
          )}
        </div>
        <Link
          href={viewAllHref}
          className="shrink-0 text-sm font-semibold text-[#10847e] hover:underline"
        >
          View All
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
