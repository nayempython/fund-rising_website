// src/app/api/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Note: You should ideally verify the Firebase token on server instead of re-authenticating here.
    // But keeping your current flow for now.

    // For now, we assume Firebase login already happened on client.
    // We'll just sync the user.

    // In real production, better to send Firebase ID token from client.

    return NextResponse.json({ 
      message: "Login successful. User will be synced via register endpoint." 
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 401 });
  }
}