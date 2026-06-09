import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import adminApp from "@/lib/firebaseAdmin";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    // Verify Firebase token
    const decodedToken = await getAuth(adminApp).verifyIdToken(token);

    // Fetch user with related campaigns and event registrations
    const dbUser = await prisma.user.findUnique({
      where: { uid: decodedToken.uid },
      include: {
        campaigns: true,
        registrations: { 
          include: { event: true },
          where: { status: "ACTIVE" }
        },
      },
    });

    return NextResponse.json(dbUser);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Invalid token or database error" },
      { status: 401 }
    );
  }
}

// PUT - Update user profile
export async function PUT(req: NextRequest) {
  try {
    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, email } = body;

    const updatedUser = await prisma.user.update({
      where: { uid: userInfo.uid },
      data: {
        ...(name && { name }),
        ...(email && { email }),
      },
      include: {
        campaigns: true,
        registrations: {
          include: { event: true },
          where: { status: "ACTIVE" }
        },
      },
    });

    return NextResponse.json(updatedUser);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to update user profile" },
      { status: 500 }
    );
  }
}