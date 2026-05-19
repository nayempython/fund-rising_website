import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { amount, campaignTitle, campaignSlug } = await request.json();

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true";
    const baseUrl = isLive
      ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
      : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const transactionId = `TXN-${Date.now()}`;

    const params = new URLSearchParams({
      store_id: process.env.SSLCOMMERZ_STORE_ID!,
      store_passwd: process.env.SSLCOMMERZ_STORE_PASS!,
      total_amount: String(amount),
      currency: "BDT",
      tran_id: transactionId,
      success_url: `${appUrl}/api/payments/sslcommerz/success`,
      fail_url: `${appUrl}/api/payments/sslcommerz/fail`,
      cancel_url: `${appUrl}/api/payments/sslcommerz/cancel`,
      ipn_url: `${appUrl}/api/payments/sslcommerz/ipn`,
      product_name: campaignTitle ?? "Fundorex Donation",
      product_category: "Donation",
      product_profile: "non-physical-goods",
      cus_name: "Donor",
      cus_email: "donor@fundorex.com",
      cus_add1: "N/A",
      cus_city: "Dhaka",
      cus_country: "Bangladesh",
      cus_phone: "01700000000",
      ship_name: "N/A",
      ship_add1: "N/A",
      ship_city: "Dhaka",
      ship_country: "Bangladesh",
      value_a: campaignSlug ?? "",
      value_b: String(amount),
    });

    const res = await fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const data = await res.json();

    if (data.status === "SUCCESS" && data.GatewayPageURL) {
      return NextResponse.json({ url: data.GatewayPageURL });
    }

    console.error("[SSLCOMMERZ_INIT] Failed:", data);
    return NextResponse.json({ error: "SSLCommerz init failed", details: data }, { status: 500 });
  } catch (error) {
    console.error("[SSLCOMMERZ_INIT]", error);
    return NextResponse.json({ error: "Failed to initiate SSLCommerz payment" }, { status: 500 });
  }
}
