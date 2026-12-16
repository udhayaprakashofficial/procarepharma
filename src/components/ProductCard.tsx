import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getProductImageUrl, hasProductPackshot } from "@/lib/products";

const formColors: Record<string, string> = {
  Tablet: "bg-brand-soft text-brand-deep",
  Capsule: "bg-[#ede8f7] text-brand",
  "Softgel Capsule": "bg-[#fce8f3] text-brand-accent",
  Injection: "bg-[#f3e8ff] text-brand-deep",
};

type ProductCardProps = {
  product: Product;
  fullWidth?: boolean;
};

export function ProductCard({ product, fullWidth = false }: ProductCardProps) {
  const imageSrc = getProductImageUrl(product);
  const packshot = hasProductPackshot(product);

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-background transition hover:border-brand hover:shadow-md ${
        fullWidth
          ? "w-full"
          : "min-w-[200px] w-[200px] sm:min-w-[220px] sm:w-[220px] shrink-0"
      }`}
    >
      <div
        className={`relative h-44 overflow-hidden ${packshot ? "bg-[#f4f6f8] p-3" : "bg-white"}`}
      >
        <Image
          src={imageSrc}
          alt={`${product.name} — Procare Pharma pack`}
          fill
          className={`transition duration-500 group-hover:scale-[1.03] ${
            packshot ? "object-contain" : "object-cover group-hover:scale-105"
          }`}
          sizes="220px"
        />
        {product.newLaunch && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            New
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col bg-white p-4">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-bold leading-snug text-ink group-hover:text-brand-deep">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-muted">
          {product.composition}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              formColors[product.form] ?? "bg-gray-100 text-gray-600"
            }`}
          >
            {product.form}
          </span>
          {product.strength && (
            <span className="truncate text-[11px] font-medium text-ink">
              {product.strength}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
