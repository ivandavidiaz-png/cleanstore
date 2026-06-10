import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_WC_URL;
  const key = process.env.NEXT_PUBLIC_WC_KEY;
  const secret = process.env.NEXT_PUBLIC_WC_SECRET;

  const res = await fetch(
    `${url}/wp-json/wc/v3/products?per_page=100&consumer_key=${key}&consumer_secret=${secret}`,
    { next: { revalidate: 60 } }
  );

  const data = await res.json();
  return NextResponse.json(data);
}