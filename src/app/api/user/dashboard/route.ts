// src/app/api/user/dashboard/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const userInfo = await getUserFromRequest(req);
    if (!userInfo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user info
    const user = await prisma.user.findUnique({
      where: { uid: userInfo.uid },
      select: {
        uid: true,
        email: true,
        name: true,
        role: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Get active event registrations
    const registrations = await prisma.registration.findMany({
      where: { 
        userId: userInfo.uid,
        status: "ACTIVE"
      },
      include: {
        event: true,
      },
    });

    // Get donations
    const donations = await prisma.donation.findMany({
      where: { userId: userInfo.uid },
    });

    // Get created campaigns (if admin)
    const campaigns = await prisma.campaign.findMany({
      where: { userId: userInfo.uid },
    });

    const dashboardStats = {
      user,
      stats: {
        totalEventsRegistered: registrations.length,
        totalDonationAmount: donations.reduce((sum, d) => sum + d.amount, 0),
        totalDonations: donations.length,
        totalCampaignsCreated: campaigns.length,
      },
      registeredEvents: registrations.map(r => ({
        registrationId: r.id,
        eventId: r.event.id,
        eventTitle: r.event.title,
        eventDate: r.event.date,
        eventLocation: r.event.location,
        registeredAt: r.createdAt,
        status: r.status,
      })),
      donations: donations.map(d => ({
        amount: d.amount,
        campaignSlug: d.campaignSlug,
        donatedAt: d.createdAt,
      })),
      createdCampaigns: campaigns.map(c => ({
        slug: c.slug,
        title: c.title,
        raised: c.raised,
        goal: c.goal,
        createdAt: c.createdAt,
      })),
    };

    return NextResponse.json(dashboardStats);
  } catch (error) {
    console.error("DASHBOARD_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
}
