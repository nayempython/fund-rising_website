// src/app/api/campaigns/[slug]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest, isAdmin } from "@/lib/auth";

// GET single campaign
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const campaign = await prisma.campaign.findUnique({
      where: { slug },
      include: {
        user: { select: { uid: true, email: true, name: true } },
      },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    return NextResponse.json(campaign);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch campaign" }, { status: 500 });
  }
}

// PUT - Update campaign (Admin or campaign creator)
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const campaign = await prisma.campaign.findUnique({
      where: { slug },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    const adminUser = await isAdmin(userInfo.uid);
    if (campaign.userId !== userInfo.uid && !adminUser) {
      return NextResponse.json(
        { error: "Forbidden - Only admin or campaign creator can update" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, tag, tagColor, image, goal, raised } = body;

    const updatedCampaign = await prisma.campaign.update({
      where: { slug },
      data: {
        ...(title && { title }),
        ...(tag && { tag }),
        ...(tagColor && { tagColor }),
        ...(image && { image }),
        ...(goal && { goal }),
        ...(raised !== undefined && { raised }),
      },
      include: {
        user: { select: { uid: true, email: true, name: true } },
      },
    });

    return NextResponse.json(updatedCampaign);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update campaign" }, { status: 500 });
  }
}

// DELETE - Delete campaign (Admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const adminUser = await isAdmin(userInfo.uid);
    if (!adminUser) {
      return NextResponse.json({ error: "Forbidden - Admins only" }, { status: 403 });
    }

    const campaign = await prisma.campaign.findUnique({
      where: { slug },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    // Delete related donations first to avoid FK constraint errors
    await prisma.donation.deleteMany({
      where: { campaignSlug: slug },
    });

    await prisma.campaign.delete({
      where: { slug },
    });

    return NextResponse.json({ message: "Campaign deleted successfully" });
  } catch (err) {
    console.error("[DELETE_CAMPAIGN]", err);
    return NextResponse.json({ error: "Failed to delete campaign" }, { status: 500 });
  }
}