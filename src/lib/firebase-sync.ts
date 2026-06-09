// lib/firebase-sync.ts
import { prisma } from "@/lib/prisma";
import { User as FirebaseUser } from "firebase/auth";

export async function syncFirebaseUserToPrisma(firebaseUser: FirebaseUser) {
  if (!firebaseUser) return null;

  try {
    const user = await prisma.user.upsert({
      where: {
        firebaseUid: firebaseUser.uid,
      },
      update: {
        email: firebaseUser.email || "",
        name: firebaseUser.displayName || null,
        image: firebaseUser.photoURL || null,
      },
      create: {
        firebaseUid: firebaseUser.uid,
        email: firebaseUser.email || "",
        name: firebaseUser.displayName || null,
        image: firebaseUser.photoURL || null,
      },
    });

    console.log("✅ User synced with Prisma:", user.email);
    return user;
  } catch (error) {
    console.error("❌ Failed to sync user to Prisma:", error);
    return null;
  }
}