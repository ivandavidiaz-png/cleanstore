import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "1";

  const url = process.env.NEXT_PUBLIC_WC_URL;
  const key = process.env.NEXT_PUBLIC_WC_KEY;
  const secret = process.env.NEXT_PUBLIC_WC_SECRET;

  const res = await fetch(
    `${url}/wp-json/wc/v3/products?per_page=100&page=${page}&consumer_key=${key}&consumer_secret=${secret}`,
    { next: { revalidate: 60 } }
  );

  const data = await res.json();
  const total = res.headers.get("X-WP-Total") || "0";
  const totalPages = res.headers.get("X-WP-TotalPages") || "1";

  return NextResponse.json({ products: data, total, totalPages });
}