// src/app/api/events/register/cancel/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { registrationId } = body;

    if (!registrationId) {
      return NextResponse.json(
        { error: "Registration ID is required" },
        { status: 400 }
      );
    }

    // Check if registration exists and belongs to user
    const registration = await prisma.registration.findUnique({
      where: { id: registrationId },
    });

    if (!registration) {
      return NextResponse.json(
        { error: "Registration not found" },
        { status: 404 }
      );
    }

    if (registration.userId !== userInfo.uid) {
      return NextResponse.json(
        { error: "Forbidden - Can only cancel your own registrations" },
        { status: 403 }
      );
    }

    // Update registration status to CANCELED
    const updatedRegistration = await prisma.registration.update({
      where: { id: registrationId },
      data: {
        status: "CANCELED",
        canceledAt: new Date(),
      },
      include: {
        event: true,
      },
    });

    return NextResponse.json({
      message: "Event registration cancelled successfully",
      registration: updatedRegistration,
    });
  } catch (error) {
    console.error("CANCEL_REGISTRATION_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to cancel registration" },
      { status: 500 }
    );
  }
}
