import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { amount, currency, userId, campaignSlug } = await request.json();

    if (!amount || !userId || !campaignSlug) {
      return NextResponse.json(
        { success: false, error: "amount, userId, campaignSlug required" },
        { status: 400 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const storeId = process.env.SSLCZ_STORE_ID!;
    const storePass = process.env.SSLCZ_STORE_PASSWORD!;
    const isLive = process.env.SSLCZ_IS_LIVE === "true";

    const sslczUrl = isLive
      ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
      : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

    // Create payment payload
    const payload = {
      store_id: storeId,
      store_passwd: storePass,
      total_amount: amount,
      currency: currency || "BDT",
      tran_id: `${campaignSlug}-${Date.now()}`, // unique transaction ID
      success_url: `${appUrl}/donate/success?provider=sslcommerz`,
      fail_url: `${appUrl}/donate/failed?provider=sslcommerz`,
      cancel_url: `${appUrl}/donate/failed?provider=sslcommerz&reason=cancelled`,
      // optional: customer info
      cus_name: "Customer",
      cus_email: "customer@example.com",
      cus_phone: "0123456789",
    };

    const res = await fetch(sslczUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!data?.GatewayPageURL) {
      return NextResponse.json(
        { success: false, error: "Failed to initiate payment", data },
        { status: 500 }
      );
    }

    // Redirect user to SSLCommerz payment page
    return NextResponse.redirect(data.GatewayPageURL);
  } catch (err: any) {
    console.error("SSLCommerz error:", err);
    return NextResponse.json({ success: false, error: err.message || "Server error" }, { status: 500 });
  }
}