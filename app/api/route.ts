import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const { items } = await request.json();

  const line_items = items.map((item: any) => ({
    price_data: {
      currency: "eur",
      product_data: {
        name: item.name,
        images: item.imgUrl ? [item.imgUrl] : [],
      },
      unit_amount: Math.round(parseFloat(item.price.replace("€", "").replace(",", ".")) * 100),
    },
    quantity: item.qty,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items,
    mode: "payment",
    success_url: `https://cleanstore.vercel.app/success`,
    cancel_url: `https://cleanstore.vercel.app`,
  });

  return NextResponse.json({ url: session.url });
}