import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const names = [
  "Amit Kumar", "Priya Sharma", "Rahul Verma", "Sneha Patel", "Vikram Singh",
  "Anjali Singh", "Deepak Gupta", "Neha Reddy", "Sanjay Mishra", "Pooja Nair",
  "Arjun Das", "Kavita Joshi", "Ravi Shankar", "Meena Kumari", "Suresh Yadav",
  "Preeti Agarwal", "Manish Tiwari", "Shweta Pandey", "Aditya Rai", "Nisha Choudhary",
  "Rohan Malhotra", "Swati Bhatt", "Varun Sinha", "Divya Kapoor", "Nikhil Bansal",
];

const exams = ["SSC_CGL", "SSC_CHSL", "BANKING", "RAILWAY", "STATE_PSC"] as const;
const batches = ["MORNING", "EVENING", "WEEKEND"] as const;
const cities = [
  "Delhi", "Mumbai", "Kolkata", "Chennai", "Bangalore",
  "Hyderabad", "Pune", "Jaipur", "Lucknow", "Chandigarh",
  "Bhopal", "Patna", "Ranchi", "Nagpur", "Indore",
];
const sources = ["Facebook Ads", "Google Ads", "WhatsApp", "Walk-in", "Referral", "Website", "Instagram"];
const counselors = ["Rahul Sir", "Priya Ma\'am", "Admin", undefined];
const messages = [
  "Interested in SSC CGL batch",
  "Asked about fees",
  "Want to know about study material",
  "Inquiry about weekend batch",
  "Need demo class details",
  "Asked about faculty",
  "Interested in banking course",
  "Want to join railway batch",
  "Inquiry about PSC preparation",
  "Asked about batch timing",
  undefined,
  undefined,
];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPhone(): string {
  const prefixes = [6, 7, 8, 9];
  const prefix = pick(prefixes);
  let number = String(prefix);
  for (let i = 0; i < 9; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number;
}

function randomDate(daysBack: number): Date {
  const now = new Date();
  const offset = Math.floor(Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return new Date(now.getTime() - offset);
}

// Weighted statuses: more NEW, fewer LOST
const statusWeights = [
  "NEW", "NEW", "NEW", "NEW",
  "CONTACTED", "CONTACTED", "CONTACTED",
  "DEMO_BOOKED", "DEMO_BOOKED",
  "FOLLOW_UP", "FOLLOW_UP",
  "ADMISSION_DONE",
  "LOST",
];

async function main() {
  console.log("Seeding leads...");

  for (let i = 0; i < 25; i++) {
    const name = names[i];
    const createdAt = randomDate(30);

    await prisma.lead.create({
      data: {
        name,
        phone: randomPhone(),
        email: Math.random() > 0.3
          ? `${name.toLowerCase().replace(/ /g, ".")}@gmail.com`
          : null,
        exam: pick(exams),
        preferredBatch: pick(batches),
        city: pick(cities),
        source: pick(sources),
        assignedCounselor: pick(counselors),
        status: pick(statusWeights) as "NEW" | "CONTACTED" | "DEMO_BOOKED" | "FOLLOW_UP" | "ADMISSION_DONE" | "LOST",
        message: pick(messages),
        createdAt,
        updatedAt: createdAt,
      },
    });

    console.log(`Created lead: ${name}`);
  }

  console.log("Seeding complete. 25 leads created.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
