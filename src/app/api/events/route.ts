// src/app/api/events/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest, isAdmin } from "@/lib/auth";

// GET all events
export async function GET() {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: "asc" },
    });
    return NextResponse.json(events);
  } catch (error) {
    console.error("EVENTS_GET_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch events", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

// POST - Create new event (Admin only)
export async function POST(req: NextRequest) {
  try {
    // ✅ Single auth call — no double token verification
    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminUser = await isAdmin(userInfo.uid);
    if (!adminUser) {
      return NextResponse.json({ error: "Forbidden - Admins only" }, { status: 403 });
    }

    const body = await req.json();
    const { title, description, image, location, date, time, tag, tagColor } = body;

    if (!title || !description || !image || !location || !date || !time || !tag || !tagColor) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        image,
        location,
        date: new Date(date),
        time,
        tag,
        tagColor,
        createdBy: userInfo.uid,
      },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    console.error("EVENTS_POST_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to create event", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}