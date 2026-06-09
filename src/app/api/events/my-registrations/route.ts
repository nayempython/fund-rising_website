import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "User ID is required" },
        { status: 400 }
      );
    }

    const registrations = await prisma.registration.findMany({
      where: { userId },
      include: {
        event: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      registrations,
    });
  } catch (error) {
    console.error("MY_REGISTRATIONS_ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch registered events" },
      { status: 500 }
    );
  }
}