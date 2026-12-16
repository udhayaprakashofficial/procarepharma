import { formImages } from "@/data/company";
import { products, type Product } from "@/data/products";

export function getProductImageUrl(product: Product): string {
  if (product.image) return product.image;
  return formImages[product.form] ?? formImages.Tablet;
}

export function hasProductPackshot(product: Product): boolean {
  return Boolean(product.image);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.categories.includes(category));
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.composition.toLowerCase().includes(q) ||
      p.therapeuticArea.toLowerCase().includes(q) ||
      p.form.toLowerCase().includes(q),
  );
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewLaunches(): Product[] {
  return products.filter((p) => p.newLaunch);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.trending);
}

export function getRelatedProducts(product: Product, limit = 6): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.categories.some((c) => product.categories.includes(c)),
    )
    .slice(0, limit);
}
