import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { ProductCarousel } from "@/components/ProductCarousel";
import {
  getProductBySlug,
  getProductImageUrl,
  getRelatedProducts,
  hasProductPackshot,
} from "@/lib/products";
import { products } from "@/data/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.composition,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const imageSrc = getProductImageUrl(product);
  const packshot = hasProductPackshot(product);

  return (
    <div>
      <div className="px-4 py-10 sm:px-6">
        <div className="module-lg px-10 py-12 sm:px-16 sm:py-16 mx-auto max-w-[1280px] bg-white">
          <p className="text-sm text-muted">
            <Link href="/" className="hover:text-brand-deep">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/products" className="hover:text-brand-deep">
              Products
            </Link>{" "}
            / {product.name}
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div
              className={`relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[2rem] ${
                packshot ? "bg-[#f4f6f8] p-6 sm:p-10" : "bg-background"
              }`}
            >
              <Image
                src={imageSrc}
                alt={`${product.name} — Procare Pharma`}
                fill
                className={packshot ? "object-contain" : "object-cover"}
                sizes="(max-width: 1024px) 100vw, 560px"
                priority
              />
              {!packshot && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/70 to-transparent p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/90">
                    {product.form}
                  </p>
                  <p className="text-lg font-bold text-white">{product.name}</p>
                </div>
              )}
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {product.composition}
              </p>

              <dl className="mt-8 space-y-3 rounded-[1.5rem] bg-background p-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Dosage form</dt>
                  <dd className="font-semibold text-ink">{product.form}</dd>
                </div>
                {product.strength && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Strength</dt>
                    <dd className="font-semibold text-ink">{product.strength}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Therapeutic area</dt>
                  <dd className="font-semibold text-ink">
                    {product.therapeuticArea}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
                >
                  Enquire about this product
                </Link>
                <Link
                  href="/products"
                  className="rounded-full border border-border px-6 py-3 text-sm font-bold text-ink"
                >
                  Back to catalogue
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 max-w-xl rounded-[1.75rem] border border-border p-6">
            <ContactForm defaultProduct={product.name} />
          </div>
        </div>
      </div>

      <div className="px-4 pb-10 sm:px-6">
        <div className="module-lg mx-auto max-w-[1280px] bg-white">
          <ProductCarousel
            title="Related Products"
            subtitle="More from similar therapy areas"
            products={related}
          />
        </div>
      </div>
    </div>
  );
}
