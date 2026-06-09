import { NextRequest, NextResponse } from "next/server";
import adminApp from "./lib/firebaseAdmin";
import { getAuth } from "firebase-admin/auth";

// Keep all your original public routes
const publicRoutes = [
  "/",
  "/about",
  "/events",
  "/community",
  "/faq",
  "/donations",
  "/contact",
  "/donate",
  "/blog",
  "/login",
  "/register",
  "/api/register",
  "/api/payments",
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Get Firebase token from cookies
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    // Verify Firebase token
    await getAuth(adminApp).verifyIdToken(token);
    return NextResponse.next();
  } catch (err) {
    console.error("Firebase auth error:", err);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// Ensure middleware runs on Node runtime for Firebase Admin
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth).*)"],
  runtime: "nodejs",
};