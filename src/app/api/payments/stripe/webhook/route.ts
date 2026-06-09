import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
});

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("[STRIPE_WEBHOOK] Invalid signature:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.userId;
    const email = session.metadata?.email;
    const campaignSlug = session.metadata?.campaignSlug;
    const amount = Number(session.metadata?.amount || 0);

    if (!userId || !campaignSlug || !amount) {
      console.error("[STRIPE_WEBHOOK] Missing metadata:", session.metadata);
      return NextResponse.json({ received: true });
    }

    await prisma.user.upsert({
      where: { uid: userId },
      update: {
        email: email || "unknown@email.com",
      },
      create: {
        uid: userId,
        email: email || "unknown@email.com",
      },
    });

    await prisma.donation.create({
      data: {
        userId,
        amount,
        campaignSlug,
      },
    });

    await prisma.campaign.update({
      where: { slug: campaignSlug },
      data: {
        raised: {
          increment: amount,
        },
        donations: {
          increment: 1,
        },
      },
    });
  }

  return NextResponse.json({ received: true });
}