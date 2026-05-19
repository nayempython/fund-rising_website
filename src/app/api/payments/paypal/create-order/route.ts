import { NextResponse } from "next/server";

async function getPayPalAccessToken(): Promise<string> {
  const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true"; // reuse for env check
  const baseUrl = isLive
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

  const credentials = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  return data.access_token as string;
}

export async function POST(request: Request) {
  try {
    const { amount, campaignTitle } = await request.json();

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();
    const baseUrl = "https://api-m.sandbox.paypal.com";

    const res = await fetch(`${baseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            description: campaignTitle ?? "Fundorex Donation",
            amount: {
              currency_code: "USD",
              value: Number(amount).toFixed(2),
            },
          },
        ],
      }),
    });

    const order = await res.json();
    return NextResponse.json({ id: order.id });
  } catch (error) {
    console.error("[PAYPAL_CREATE_ORDER]", error);
    return NextResponse.json({ error: "Failed to create PayPal order" }, { status: 500 });
  }
}
