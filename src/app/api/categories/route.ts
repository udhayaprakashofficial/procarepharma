import { NextResponse } from "next/server";
import { categories } from "@/data/company";
import { getAllProducts } from "@/lib/products";

export async function GET() {
  const products = getAllProducts();
  const withCounts = categories.map((cat) => ({
    ...cat,
    count: products.filter((p) => p.categories.includes(cat.id)).length,
  }));

  return NextResponse.json({
    success: true,
    categories: withCounts,
  });
}
