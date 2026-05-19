import authConfig from "@/auth.config";
import NextAuth from "next-auth";

const { auth } = NextAuth(authConfig);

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

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isPublic = publicRoutes.some((route) =>
    nextUrl.pathname.startsWith(route),
  );

  if (!session && !isPublic) {
    return Response.redirect(new URL("/login", nextUrl));
  }

  if (
    session &&
    (nextUrl.pathname === "/login" || nextUrl.pathname === "/register")
  ) {
    return Response.redirect(new URL("/", nextUrl));
  }
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth).*)"],
};
