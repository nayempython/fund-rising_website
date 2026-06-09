// src/app/api/payments/paypal/capture-order/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const PAYPAL_BASE =
  process.env.PAYPAL_IS_LIVE === "true"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

async function getPayPalAccessToken(): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  if (!data.access_token) throw new Error("Failed to get PayPal access token");
  return data.access_token;
}

export async function POST(request: Request) {
  try {
    const { orderId, userId, campaignSlug } = await request.json();

    if (!orderId || !userId || !campaignSlug) {
      return NextResponse.json(
        { error: "orderId, userId, and campaignSlug are required" },
        { status: 400 }
      );
    }

    const accessToken = await getPayPalAccessToken();

    const captureRes = await fetch(
      `${PAYPAL_BASE}/v2/checkout/orders/${orderId}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const captureData = await captureRes.json();

    if (captureRes.status !== 201) {
      return NextResponse.json(
        { error: "Failed to capture PayPal order", details: captureData },
        { status: 400 }
      );
    }

    // ✅ Save to DB: donations table
    const donation = await prisma.donation.create({
      data: {
        userId,
        campaign: { connect: { slug: campaignSlug } },
        amount: Number(
          captureData.purchase_units[0]?.payments?.captures[0]?.amount?.value
        ),
        currency: captureData.purchase_units[0]?.payments?.captures[0]?.amount
          ?.currency_code,
        paypalOrderId: orderId,
        status: captureData.status,
      },
    });

    return NextResponse.json({ success: true, donation, captureData });
  } catch (err: any) {
    console.error("PayPal capture error:", err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}