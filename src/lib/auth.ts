import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import adminApp from "@/lib/firebaseAdmin";
import { prisma } from "@/lib/prisma";

/**
 * Extract user ID and email from Firebase token in request headers or cookies
 */
export async function getUserFromRequest(req: NextRequest): Promise<{ uid: string; email: string } | null> {
  try {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.substring(7)
      : req.cookies.get("token")?.value;

    if (!token) {
      return null;
    }

    const decodedToken = await getAuth(adminApp).verifyIdToken(token);
    return {
      uid: decodedToken.uid,
      email: decodedToken.email ?? "",
    };
  } catch (error) {
    console.error("Failed to verify token:", error);
    return null;
  }
}

/**
 * Get user with role from database
 */
export async function getUserWithRole(uid: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { uid },
      select: {
        uid: true,
        email: true,
        role: true,
        name: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
}

/**
 * Check if user is admin
 */
export async function isAdmin(uid: string): Promise<boolean> {
  const user = await getUserWithRole(uid);
  return user?.role === "ADMIN";
}

/**
 * Middleware to check if user has admin role
 */
// export async function requireAdmin(req: NextRequest) {
//   const userInfo = await getUserFromRequest(req);
  
//   if (!userInfo) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   const isAdminUser = await isAdmin(userInfo.uid);
  
//   if (!isAdminUser) {
//     return NextResponse.json({ error: "Forbidden - Admin access required" }, { status: 403 });
//   }

//   return null; // User is authorized
// }

/**
 * Middleware to check if user is authenticated
 */
export async function requireAuth(req: NextRequest) {
  const userInfo = await getUserFromRequest(req);
  
  if (!userInfo) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null; // User is authenticated
}

/**
 * Get user dashboard stats
 */
export async function getUserDashboardStats(uid: string) {
  try {
    const [registrations, donations] = await Promise.all([
      prisma.registration.findMany({
        where: { userId: uid, status: "ACTIVE" },
        include: { event: true },
      }),
      prisma.donation.findMany({
        where: { userId: uid },
      }),
    ]);

    return {
      totalEventsRegistered: registrations.length,
      totalDonationAmount: donations.reduce((sum, d) => sum + d.amount, 0),
      registeredEvents: registrations,
      donations,
    };
  } catch (error) {
    console.error("Failed to fetch user dashboard stats:", error);
    return null;
  }
}
