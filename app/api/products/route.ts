import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_WC_URL;
  const key = process.env.NEXT_PUBLIC_WC_KEY;
  const secret = process.env.NEXT_PUBLIC_WC_SECRET;

  let allProducts: any[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(
      `${url}/wp-json/wc/v3/products?per_page=100&page=${page}&consumer_key=${key}&consumer_secret=${secret}`,
      { next: { revalidate: 60 } }
    );
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      hasMore = false;
    } else {
      allProducts = [...allProducts, ...data];
      if (data.length < 100) hasMore = false;
      page++;
    }
  }

  return NextResponse.json(allProducts);
}