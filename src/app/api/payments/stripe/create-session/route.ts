// src/app/api/payments/stripe/create-session/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
});

export async function POST(request: Request) {
  try {
    const { amount, campaignTitle, campaignSlug, userId, email } =
      await request.json();

    if (!amount || amount < 1 || !campaignSlug || !userId) {
      return NextResponse.json(
        { error: "Amount, campaign slug, and user ID are required" },
        { status: 400 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      // Card only — removes Bank, Klarna, Link, and all other methods
      payment_method_types: ["card"],

      payment_method_options: {
        card: {
          request_three_d_secure: "automatic",
        },
      },

      mode: "payment",

      // Turn off Stripe's "save card for future" prompt
      customer_creation: "if_required",

      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: campaignTitle ?? "Fundorex Donation",
              description: "Thank you for your generous donation!",
            },
            unit_amount: Math.round(Number(amount) * 100),
          },
          quantity: 1,
        },
      ],

      success_url: `${appUrl}/donations/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/donations/failed`,

      metadata: {
        userId,
        email: email ?? "",
        campaignSlug,
        campaignTitle: campaignTitle ?? "",
        amount: String(amount),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_CREATE_SESSION]", error);
    return NextResponse.json(
      { error: "Failed to create payment session" },
      { status: 500 }
    );
  }
}