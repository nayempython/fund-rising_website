// src/firebase/useCurrentUser.ts
"use client";

import { useState, useEffect, useCallback } from "react";
import { auth } from "./firebase.config";
import {
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
} from "firebase/auth";

// ─── Extended user shape your app needs ───────────────────────────────────────
export interface AppUser extends FirebaseUser {
  name: string | null;   // alias for displayName — always in sync
  role: "ADMIN" | "USER";
}

interface UseCurrentUserReturn {
  user: AppUser | null;
  loading: boolean;
  /** Call this to update displayName in Firebase Auth + your backend DB */
  updateUser: (payload: { name: string }) => Promise<void>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export default function useCurrentUser(): UseCurrentUserReturn {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Enrich a raw Firebase user with role + name alias
  const enrichUser = useCallback(
    async (firebaseUser: FirebaseUser): Promise<AppUser> => {
      let role: "ADMIN" | "USER" = "USER";

      try {
        // Firebase custom claims hold the role — force-refresh to get latest
        const tokenResult = await firebaseUser.getIdTokenResult(true);
        if (tokenResult.claims?.role === "ADMIN") {
          role = "ADMIN";
        }
      } catch {
        // If claims fetch fails just default to USER
      }

      // Attach convenience alias + role onto the Firebase user object
      return Object.assign(firebaseUser, {
        name: firebaseUser.displayName,
        role,
      }) as AppUser;
    },
    []
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const enriched = await enrichUser(firebaseUser);
        setUser(enriched);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [enrichUser]);

  // ─── updateUser ─────────────────────────────────────────────────────────────
  const updateUser = useCallback(
    async ({ name }: { name: string }) => {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("No authenticated user");

      // 1. Update Firebase Auth profile — this fixes Navbar showing stale name
      await updateProfile(currentUser, { displayName: name });

      // 2. Update your backend database
      const idToken = await currentUser.getIdToken();
      const res = await fetch("/api/user/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ name }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to update profile");
      }

      // 3. Refresh local state so UI updates immediately without page reload
      const enriched = await enrichUser(currentUser);
      setUser({ ...enriched, name, displayName: name } as AppUser);
    },
    [enrichUser]
  );

  return { user, loading, updateUser };
}