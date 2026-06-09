// src/app/api/campaigns/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest, isAdmin } from "@/lib/auth";

// GET all campaigns
export async function GET() {
  try {
    const campaigns = await prisma.campaign.findMany({
      include: {
        user: {
          select: { uid: true, email: true, name: true },
        },
      },
    });
    return NextResponse.json(campaigns);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 });
  }
}

// POST - Create new campaign (Admin only)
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
    const { slug, title, tag, tagColor, image, goal } = body;

    if (!slug || !title || !tag || !tagColor || !image || !goal) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const campaign = await prisma.campaign.create({
      data: {
        slug,
        title,
        tag,
        tagColor,
        image,
        goal,
        userId: userInfo.uid,
      },
      include: {
        user: {
          select: { uid: true, email: true, name: true },
        },
      },
    });

    return NextResponse.json(campaign, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 });
  }
}