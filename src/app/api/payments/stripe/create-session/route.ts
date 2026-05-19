import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia",
});

export async function POST(request: Request) {
  try {
    const { amount, campaignTitle, campaignSlug } = await request.json();

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: campaignTitle ?? "Fundorex Donation",
              description: "Thank you for your generous donation!",
            },
            unit_amount: Math.round(amount * 100), // cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${appUrl}/donate/success?session_id={CHECKOUT_SESSION_ID}&provider=stripe&campaign=${encodeURIComponent(campaignSlug ?? "")}`,
      cancel_url: `${appUrl}/donate/failed?provider=stripe`,
      metadata: {
        campaignSlug: campaignSlug ?? "",
        campaignTitle: campaignTitle ?? "",
        amount: String(amount),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_CREATE_SESSION]", error);
    return NextResponse.json({ error: "Failed to create payment session" }, { status: 500 });
  }
}
