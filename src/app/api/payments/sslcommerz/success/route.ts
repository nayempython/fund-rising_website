import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const valId = formData.get("val_id") as string;
    const tranId = formData.get("tran_id") as string;
    const amount = formData.get("amount") as string;
    const status = formData.get("status") as string;

    if (status !== "VALID" && status !== "VALIDATED") {
      const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
      return NextResponse.redirect(`${appUrl}/donate/failed?provider=sslcommerz`);
    }

    // Validate with SSLCommerz
    const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true";
    const validationUrl = isLive
      ? "https://securepay.sslcommerz.com/validator/api/validationserverAPI.php"
      : "https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php";

    const validationRes = await fetch(
      `${validationUrl}?val_id=${valId}&store_id=${process.env.SSLCOMMERZ_STORE_ID}&store_passwd=${process.env.SSLCOMMERZ_STORE_PASS}&format=json`
    );
    const validation = await validationRes.json();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    if (validation.status === "VALID" || validation.status === "VALIDATED") {
      console.log("[SSLCOMMERZ_SUCCESS] Payment validated:", { valId, tranId, amount });
      // TODO: save donation to DB
      return NextResponse.redirect(
        `${appUrl}/donate/success?provider=sslcommerz&tran_id=${tranId}`
      );
    }

    return NextResponse.redirect(`${appUrl}/donate/failed?provider=sslcommerz`);
  } catch (error) {
    console.error("[SSLCOMMERZ_SUCCESS]", error);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    return NextResponse.redirect(`${appUrl}/donate/failed?provider=sslcommerz`);
  }
}
