import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { eventId, userId, email } = body;

    if (!eventId || !userId) {
      return NextResponse.json(
        { success: false, message: "Event ID and User ID are required" },
        { status: 400 }
      );
    }

    await prisma.user.upsert({
      where: { uid: userId },
      update: { email: email || "unknown@email.com" },
      create: { uid: userId, email: email || "unknown@email.com" },
    });

    const existing = await prisma.registration.findFirst({
      where: { userId, eventId },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "Already registered for this event" },
        { status: 400 }
      );
    }

    const registration = await prisma.registration.create({
      data: { userId, eventId },
    });

    return NextResponse.json({
      success: true,
      message: "Registered successfully!",
      registration,
    });
  } catch (error) {
    console.error("EVENT_REGISTER_ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Failed to register for event" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const { userId, eventId } = body;

    if (!userId || !eventId) {
      return NextResponse.json(
        { success: false, message: "User ID and Event ID are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.registration.findFirst({
      where: { userId, eventId },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Registration not found" },
        { status: 404 }
      );
    }

    await prisma.registration.delete({
      where: { id: existing.id },
    });

    return NextResponse.json({
      success: true,
      message: "Registration cancelled successfully",
    });
  } catch (error) {
    console.error("EVENT_CANCEL_ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Failed to cancel registration" },
      { status: 500 }
    );
  }
}