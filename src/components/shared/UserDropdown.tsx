"use client";

import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase.config";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Props {
  user: any;
}

export default function UserDropdown({ user }: Props) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<"ADMIN" | "USER" | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    const fetchRole = async () => {
      try {
        const idToken = await user.getIdToken();
        const res = await fetch("/api/user/dashboard", {
          headers: { Authorization: `Bearer ${idToken}` },
        });
        if (res.ok) {
          const data = await res.json();
          setRole(data.user?.role ?? null);
        }
      } catch {
        // silently fail — role just won't show admin links
      }
    };
    fetchRole();
  }, [user]);

  const handleSignOut = async () => {
    await signOut(auth);
    // Clear the server-side auth cookie
    await fetch("/api/logout", { method: "POST" });
    setOpen(false);
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 focus:outline-none"
      >
        <img
          src={user.photoURL || "/default-avatar.jpg"}
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover border-2 border-[var(--color-primary)]"
        />
        <span className="hidden md:inline font-medium text-[var(--color-navy)] text-sm">
          {user.displayName || user.email}
        </span>
        {role === "ADMIN" && (
          <span className="hidden md:inline bg-[var(--color-primary)] text-white text-xs px-2 py-0.5 rounded-full font-semibold">
            Admin
          </span>
        )}
      </button>

      {open && (
        <>
          {/* Backdrop to close on outside click */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-52 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100">
            {/* User info header */}
            <div className="px-4 py-2 border-b border-gray-100 mb-1">
              <p className="text-xs text-[var(--color-muted)] truncate">{user.email}</p>
              {role && (
                <span
                  className={`text-xs font-bold uppercase ${
                    role === "ADMIN" ? "text-[var(--color-primary)]" : "text-gray-400"
                  }`}
                >
                  {role}
                </span>
              )}
            </div>

            <Link
              href="/dashboard"
              className="block px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-navy)] transition"
              onClick={() => setOpen(false)}
            >
              📊 Dashboard
            </Link>
            <Link
              href="/profile"
              className="block px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-navy)] transition"
              onClick={() => setOpen(false)}
            >
              👤 Profile
            </Link>

            {/* Admin-only links */}
            {role === "ADMIN" && (
              <>
                <div className="border-t border-gray-100 my-1" />
                <p className="px-4 py-1 text-xs text-[var(--color-muted)] font-semibold uppercase tracking-wide">
                  Admin
                </p>
                <Link
                  href="/admin/campaigns"
                  className="block px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-navy)] transition"
                  onClick={() => setOpen(false)}
                >
                  🎯 Manage Campaigns
                </Link>
                <Link
                  href="/admin/events"
                  className="block px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-navy)] transition"
                  onClick={() => setOpen(false)}
                >
                  📅 Manage Events
                </Link>
              </>
            )}

            <div className="border-t border-gray-100 my-1" />
            <button
              onClick={handleSignOut}
              className="w-full text-left px-4 py-2 hover:bg-red-50 text-sm text-red-500 transition font-medium"
            >
              🚪 Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}