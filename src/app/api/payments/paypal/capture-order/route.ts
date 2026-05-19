import { NextResponse } from "next/server";

async function getPayPalAccessToken(): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch("https://api-m.sandbox.paypal.com/v1/oauth2/token", {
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
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();

    const res = await fetch(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const capture = await res.json();

    if (capture.status === "COMPLETED") {
      console.log("[PAYPAL_CAPTURE] Payment succeeded:", capture.id);
      // TODO: save donation to DB
      return NextResponse.json({ success: true, orderId: capture.id });
    }

    return NextResponse.json({ error: "Payment not completed", details: capture }, { status: 400 });
  } catch (error) {
    console.error("[PAYPAL_CAPTURE_ORDER]", error);
    return NextResponse.json({ error: "Failed to capture PayPal order" }, { status: 500 });
  }
}
