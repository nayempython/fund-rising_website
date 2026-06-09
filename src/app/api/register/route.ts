import { NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import adminApp from "@/lib/firebaseAdmin";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { uid, name, idToken } = body;
    let { email } = body;

    if (!idToken) {
      return NextResponse.json(
        { success: false, message: "idToken is required" },
        { status: 400 }
      );
    }

    // Verify the token first
    const decodedToken = await getAuth(adminApp).verifyIdToken(idToken);

    // Use token values as source of truth if body values are missing
    const verifiedUid = decodedToken.uid;
    const verifiedEmail = email || decodedToken.email || "";

    // If uid was provided, make sure it matches the token
    if (uid && uid !== verifiedUid) {
      return NextResponse.json(
        { success: false, message: "Token UID does not match provided UID" },
        { status: 401 }
      );
    }

    // Upsert user — IMPORTANT: preserve existing role, never overwrite it
    const existingUser = await prisma.user.findUnique({
      where: { uid: verifiedUid },
      select: { role: true },
    });

    const syncedUser = await prisma.user.upsert({
      where: { uid: verifiedUid },
      update: {
        email: verifiedEmail,
        ...(name && { name }),
        // role is intentionally NOT updated — preserve whatever is in DB
      },
      create: {
        uid: verifiedUid,
        email: verifiedEmail,
        name: name || null,
        role: existingUser?.role ?? "USER", // preserve if somehow exists, else default USER
      },
    });

    const response = NextResponse.json({ success: true, user: syncedUser });

    // Set the Firebase ID token as an httpOnly cookie for server-side auth
    response.cookies.set("token", idToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("USER_SYNC_ERROR:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to sync user",
        error: (error as any)?.message || "Server error",
      },
      { status: 500 }
    );
  }
}