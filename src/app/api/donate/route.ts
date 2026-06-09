import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, email, amount, campaignSlug } = body;

    if (!userId || !amount || !campaignSlug) {
      return NextResponse.json(
        { success: false, message: "User ID, amount, and campaign slug are required" },
        { status: 400 }
      );
    }

    await prisma.user.upsert({
      where: { uid: userId },
      update: {
        email: email || "unknown@email.com",
      },
      create: {
        uid: userId,
        email: email || "unknown@email.com",
      },
    });

    const campaign = await prisma.campaign.findUnique({
      where: {
        slug: String(campaignSlug),
      },
    });

    if (!campaign) {
      return NextResponse.json(
        { success: false, message: "Campaign not found" },
        { status: 404 }
      );
    }

    const donation = await prisma.donation.create({
      data: {
        userId,
        amount: Number(amount),
        campaignSlug: campaign.slug,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Donation successful",
      donation,
    });
  } catch (error) {
    console.error("DONATION_ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Donation failed" },
      { status: 500 }
    );
  }
}