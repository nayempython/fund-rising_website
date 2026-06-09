"use client";

import { navLinks } from "./NavLinks"; // or define inline if missing
import useCurrentUser from "@/firebase/useCurrentUser";
import UserDropdown from "@/components/shared/UserDropdown";
import Link from "next/link";

export default function Navbar() {
  const { user, loading } = useCurrentUser();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#1B2D46]">
              fund<span className="text-[#F56A01]">orex</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[#252C38] font-medium text-sm hover:text-[#F56A01]"
              >
                {link.label}
              </Link>
            ))}

            {/* User login / profile */}
            {loading ? null : user ? (
              <UserDropdown user={user} />
            ) : (
              <Link
                href="/login"
                className="bg-[#F56A01] text-white font-medium px-4 py-2 rounded hover:opacity-90 transition"
              >
                Log In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}