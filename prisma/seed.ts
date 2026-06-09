import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

import serviceAccount from "../serviceAccountKey.json";

const firebaseAdminApp =
  getApps().length === 0
    ? initializeApp({
        credential: cert(serviceAccount as any),
      })
    : getApps()[0];

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

// ─── Firebase user definitions ──────────────────────────────────────────────
// These are the credentials you'll actually use to log in.
// Passwords are only set during seeding; they won't be re-set on re-seed if
// the Firebase user already exists.
const FIREBASE_USERS = [
  { uid: "admin-user-1",     email: "admin@fundrising.com",        password: "Admin@1234",   name: "Admin User",        role: "ADMIN" as const },
  { uid: "firebase-user-1",  email: "ahmed.khan@email.com",        password: "User@1234",    name: "Ahmed Khan",        role: "USER" as const },
  { uid: "firebase-user-2",  email: "fatima.rahman@email.com",     password: "User@1234",    name: "Fatima Rahman",     role: "USER" as const },
  { uid: "firebase-user-3",  email: "rakib.hasan@email.com",       password: "User@1234",    name: "Rakib Hasan",       role: "USER" as const },
  { uid: "firebase-user-4",  email: "nadia.islam@email.com",       password: "User@1234",    name: "Nadia Islam",       role: "USER" as const },
  { uid: "firebase-user-5",  email: "samiul.karim@email.com",      password: "User@1234",    name: "Samiul Karim",      role: "USER" as const },
  { uid: "firebase-user-6",  email: "priya.das@email.com",         password: "User@1234",    name: "Priya Das",         role: "USER" as const },
  { uid: "firebase-user-7",  email: "imran.hossain@email.com",     password: "User@1234",    name: "Imran Hossain",     role: "USER" as const },
  { uid: "firebase-user-8",  email: "shabnam.akter@email.com",     password: "User@1234",    name: "Shabnam Akter",     role: "USER" as const },
  { uid: "firebase-user-9",  email: "rafi.ahmed@email.com",        password: "User@1234",    name: "Rafi Ahmed",        role: "USER" as const },
  { uid: "firebase-user-10", email: "meherun.nisa@email.com",      password: "User@1234",    name: "Meherun Nisa",      role: "USER" as const },
  { uid: "firebase-user-11", email: "tanvir.khan@email.com",       password: "User@1234",    name: "Tanvir Khan",       role: "USER" as const },
  { uid: "firebase-user-12", email: "sultana.parveen@email.com",   password: "User@1234",    name: "Sultana Parveen",   role: "USER" as const },
  { uid: "firebase-user-13", email: "arif.billah@email.com",       password: "User@1234",    name: "Arif Billah",       role: "USER" as const },
  { uid: "firebase-user-14", email: "lamia.chowdhury@email.com",   password: "User@1234",    name: "Lamia Chowdhury",   role: "USER" as const },
  { uid: "firebase-user-15", email: "fahim.muntasir@email.com",    password: "User@1234",    name: "Fahim Muntasir",    role: "USER" as const },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Creates a Firebase Auth user with the given uid, email, and password.
 * If the user already exists (same uid OR same email), it skips creation
 * but still returns the uid so DB seeding can proceed.
 */
async function ensureFirebaseUser(
  uid: string,
  email: string,
  password: string,
  displayName: string
): Promise<string> {
  const fbAuth = getAuth(firebaseAdminApp);

  // 1. Try by UID first
  try {
    const existing = await fbAuth.getUser(uid);
    console.log(`  ⏭  Firebase user already exists (uid): ${existing.email}`);
    return existing.uid;
  } catch {
    // uid not found — fall through
  }

  // 2. Try by email
  try {
    const existing = await fbAuth.getUserByEmail(email);
    console.log(`  ⏭  Firebase user already exists (email): ${existing.email}`);
    return existing.uid;
  } catch {
    // email not found — create fresh
  }

  // 3. Create with the exact uid we want
  const created = await fbAuth.createUser({
    uid,
    email,
    password,
    displayName,
    emailVerified: true,
  });
  console.log(`  ✅  Created Firebase user: ${created.email}`);
  return created.uid;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Starting database seeding...\n");

  // ── Step 1: Create Firebase Auth users ────────────────────────────────────
  console.log("🔑 Creating Firebase Auth users...");
  for (const u of FIREBASE_USERS) {
    await ensureFirebaseUser(u.uid, u.email, u.password, u.name);
  }
  console.log("✅ Firebase Auth users ready\n");

  // ── Step 2: Seed Prisma DB ─────────────────────────────────────────────────
  console.log("💾 Seeding database...");

  await prisma.registration.deleteMany();
  await (prisma as any).donation?.deleteMany?.();
  await prisma.campaign.deleteMany();
  await prisma.event.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.createMany({
    data: FIREBASE_USERS.map(({ uid, email, name, role }) => ({
      uid,
      email,
      name,
      role,
    })),
    skipDuplicates: true,
  });

  const users = await prisma.user.findMany({ select: { uid: true, role: true } });
  const seedUserUids = FIREBASE_USERS.map((user) => user.uid);
  console.log(`✅ Seeded ${users.length} users (1 admin + ${users.length - 1} regular)\n`);

  // ── Step 3: Campaigns ──────────────────────────────────────────────────────
  await prisma.campaign.createMany({
    data: [
      { slug: "send-girl-school",    title: "Send a Girl to School",              tag: "Education",      tagColor: "#2C8AEF", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop", raised: 12400, goal: 25000, donations: 87,  userId: seedUserUids[0] },
      { slug: "plant-trees-bd",      title: "Plant 10,000 Trees in Bangladesh",   tag: "Environment",    tagColor: "#59A14F", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop", raised: 8750,  goal: 15000, donations: 64,  userId: seedUserUids[1] },
      { slug: "flood-relief-2026",   title: "Emergency Flood Relief",             tag: "Disaster",       tagColor: "#E63946", image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?q=80&w=1200&auto=format&fit=crop", raised: 45200, goal: 60000, donations: 231, userId: seedUserUids[2] },
      { slug: "medical-help-baby",   title: "Save Baby Ayesha's Life",            tag: "Health",         tagColor: "#F4A261", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop", raised: 18900, goal: 30000, donations: 142, userId: seedUserUids[3] },
      { slug: "clean-water-project", title: "Clean Water for Villages",           tag: "Infrastructure", tagColor: "#457B9D", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", raised: 6700,  goal: 12000, donations: 53,  userId: seedUserUids[4] },
      { slug: "orphanage-support",   title: "Support 50 Orphans",                 tag: "Charity",        tagColor: "#8D99AE", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop", raised: 9800,  goal: 15000, donations: 78,  userId: seedUserUids[5] },
      { slug: "women-empowerment",   title: "Women Skill Development Program",    tag: "Education",      tagColor: "#2C8AEF", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop", raised: 14200, goal: 25000, donations: 91,  userId: seedUserUids[6] },
      { slug: "animal-shelter",      title: "Rescue Street Animals",              tag: "Animals",        tagColor: "#6D5976", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop", raised: 4300,  goal: 8000,  donations: 45,  userId: seedUserUids[7] },
      { slug: "tech-education",      title: "Free Coding for Underprivileged Youth", tag: "Education",   tagColor: "#2C8AEF", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", raised: 11200, goal: 20000, donations: 67,  userId: seedUserUids[8] },
      { slug: "cancer-treatment",    title: "Cancer Patient Treatment Support",   tag: "Health",         tagColor: "#E63946", image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop", raised: 27500, goal: 40000, donations: 156, userId: seedUserUids[9] },
      { slug: "tree-plantation-drive", title: "Mass Tree Plantation Drive",       tag: "Environment",    tagColor: "#59A14F", image: "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?q=80&w=1200&auto=format&fit=crop", raised: 5600,  goal: 10000, donations: 48,  userId: seedUserUids[10] },
      { slug: "library-for-village", title: "Village Library Project",            tag: "Education",      tagColor: "#2C8AEF", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop", raised: 7200,  goal: 12000, donations: 39,  userId: seedUserUids[11] },
      { slug: "youth-sports-academy", title: "Youth Sports Academy",             tag: "Sports",         tagColor: "#F4A261", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop", raised: 8900,  goal: 15000, donations: 62,  userId: seedUserUids[12] },
      { slug: "old-age-home",        title: "Old Age Home Renovation",            tag: "Charity",        tagColor: "#8D99AE", image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop", raised: 15400, goal: 25000, donations: 98,  userId: seedUserUids[13] },
      { slug: "disaster-response",   title: "Disaster Rapid Response Fund",       tag: "Disaster",       tagColor: "#E63946", image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?q=80&w=1200&auto=format&fit=crop", raised: 32100, goal: 50000, donations: 187, userId: seedUserUids[14] },
    ],
    skipDuplicates: true,
  });

  const campaigns = await prisma.campaign.findMany();
  console.log(`✅ Seeded ${campaigns.length} campaigns\n`);

  // ── Step 4: Events ─────────────────────────────────────────────────────────
  const adminUid = users.find((u) => u.role === "ADMIN")?.uid ?? "admin-user-1";

  await prisma.event.createMany({
    data: [
      { title: "Charity Run 2026",             description: "Annual charity run to raise funds for education",      image: "https://picsum.photos/id/1015/800/600", date: new Date("2026-06-15"), time: "09:00 AM", location: "Dhaka International Stadium",  tag: "Charity",     tagColor: "#8D99AE", createdBy: adminUid },
      { title: "School Supplies Drive",         description: "Collecting stationery for underprivileged children",  image: "https://picsum.photos/id/201/800/600",  date: new Date("2026-05-30"), time: "10:00 AM", location: "Community Center, Gulshan",   tag: "Education",   tagColor: "#2C8AEF", createdBy: adminUid },
      { title: "Blood Donation Camp",           description: "Mega blood donation drive for thalassemia patients",  image: "https://picsum.photos/id/133/800/600",  date: new Date("2026-06-05"), time: "08:00 AM", location: "BSMMU Hospital",               tag: "Health",      tagColor: "#E63946", createdBy: adminUid },
      { title: "Tree Plantation Day",           description: "Massive tree planting campaign across Bangladesh",    image: "https://picsum.photos/id/1016/800/600", date: new Date("2026-07-12"), time: "09:30 AM", location: "Savar Area",                  tag: "Environment", tagColor: "#59A14F", createdBy: adminUid },
      { title: "Women Empowerment Seminar",     description: "Skill development and leadership workshop",           image: "https://picsum.photos/id/64/800/600",   date: new Date("2026-06-20"), time: "11:00 AM", location: "BRAC Center",                  tag: "Women",       tagColor: "#F4A261", createdBy: adminUid },
      { title: "Flood Relief Concert",          description: "Fundraising musical night",                           image: "https://picsum.photos/id/180/800/600",  date: new Date("2026-08-01"), time: "07:00 PM", location: "Bangabandhu Stadium",          tag: "Disaster",    tagColor: "#E63946", createdBy: adminUid },
      { title: "Free Health Awareness Camp",    description: "Free medical checkup and awareness",                  image: "https://picsum.photos/id/201/800/600",  date: new Date("2026-06-10"), time: "09:00 AM", location: "Multiple Locations",           tag: "Health",      tagColor: "#E63946", createdBy: adminUid },
      { title: "Orphanage Visit & Distribution",description: "Food, clothes and gifts distribution",               image: "https://picsum.photos/id/237/800/600",  date: new Date("2026-05-28"), time: "10:00 AM", location: "Mirpur Orphanage",             tag: "Charity",     tagColor: "#8D99AE", createdBy: adminUid },
      { title: "Coding for Good Hackathon",     description: "Tech solutions for social impact",                   image: "https://picsum.photos/id/133/800/600",  date: new Date("2026-07-05"), time: "02:00 PM", location: "AIUB Campus",                  tag: "Technology",  tagColor: "#2C8AEF", createdBy: adminUid },
      { title: "Clean Dhaka Campaign",          description: "City-wide cleanliness drive",                        image: "https://picsum.photos/id/1018/800/600", date: new Date("2026-06-25"), time: "10:00 AM", location: "Ramna Park",                   tag: "Environment", tagColor: "#59A14F", createdBy: adminUid },
      { title: "Cancer Awareness Walkathon",    description: "Walk for cancer patients support",                   image: "https://picsum.photos/id/201/800/600",  date: new Date("2026-07-18"), time: "11:00 AM", location: "Hatirjheel",                   tag: "Health",      tagColor: "#E63946", createdBy: adminUid },
      { title: "Youth Leadership Summit",       description: "Leadership training for young minds",                image: "https://picsum.photos/id/64/800/600",   date: new Date("2026-08-10"), time: "11:00 AM", location: "Radisson Blu",                 tag: "Education",   tagColor: "#2C8AEF", createdBy: adminUid },
      { title: "Animal Adoption Day",           description: "Adopt and support street animals",                   image: "https://picsum.photos/id/237/800/600",  date: new Date("2026-06-15"), time: "10:00 AM", location: "Dhanmondi Lake Park",          tag: "Animals",     tagColor: "#A663CC", createdBy: adminUid },
    ],
    skipDuplicates: true,
  });

  const events = await prisma.event.findMany();
  console.log(`✅ Seeded ${events.length} events\n`);

  // ── Step 5: Registrations ──────────────────────────────────────────────────
  const registrations = [];
  for (let i = 0; i < 30; i++) {
    registrations.push({
      userId: seedUserUids[Math.floor(Math.random() * seedUserUids.length)],
      eventId: events[Math.floor(Math.random() * events.length)].id,
    });
  }
  await prisma.registration.createMany({ data: registrations, skipDuplicates: true });

  console.log("🎉 Seeding completed successfully!\n");
  console.log("─────────────────────────────────────────────");
  console.log("🔑 Admin login:  admin@fundrising.com  /  Admin@1234");
  console.log("👤 User login:   ahmed.khan@email.com  /  User@1234");
  console.log("─────────────────────────────────────────────");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });