import { NextRequest, NextResponse } from "next/server";
import {
  getAllProducts,
  getFeaturedProducts,
  getNewLaunches,
  getProductsByCategory,
  getTrendingProducts,
  searchProducts,
} from "@/lib/products";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q");
  const category = searchParams.get("category");
  const filter = searchParams.get("filter");

  let data = getAllProducts();

  if (q) data = searchProducts(q);
  else if (category) data = getProductsByCategory(category);
  else if (filter === "featured") data = getFeaturedProducts();
  else if (filter === "new") data = getNewLaunches();
  else if (filter === "trending") data = getTrendingProducts();

  return NextResponse.json({
    success: true,
    count: data.length,
    products: data,
  });
}
