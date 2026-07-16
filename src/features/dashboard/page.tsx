import { startOfDay, startOfMonth, endOfDay } from "date-fns";
import { prisma } from "@/lib/prisma";
import { MetricCard } from "./components/metric-card";
import { RecentInquiries } from "./components/recent-inquiries";
import { FollowUpQueue } from "./components/follow-up-queue";

async function getDashboardData() {
  const now = new Date();
  const todayStart = startOfDay(now);
  const todayEnd = endOfDay(now);
  const monthStart = startOfMonth(now);

  try {
    const [
      todayInquiries,
      newLeads,
      demoBookings,
      admissionsThisMonth,
      pendingFollowUps,
      lostLeads,
      recentLeads,
      followUpLeads,
    ] = await Promise.all([
      prisma.lead.count({
        where: {
          createdAt: {
            gte: todayStart,
            lte: todayEnd,
          },
        },
      }),
      prisma.lead.count({
        where: { status: "NEW" },
      }),
      prisma.lead.count({
        where: { status: "DEMO_BOOKED" },
      }),
      prisma.lead.count({
        where: {
          status: "ADMISSION_DONE",
          updatedAt: {
            gte: monthStart,
          },
        },
      }),
      prisma.lead.count({
        where: { status: "FOLLOW_UP" },
      }),
      prisma.lead.count({
        where: { status: "LOST" },
      }),
      prisma.lead.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          exam: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.lead.findMany({
        where: { status: "FOLLOW_UP" },
        take: 5,
        orderBy: { updatedAt: "desc" },
        select: {
          id: true,
          name: true,
          exam: true,
          updatedAt: true,
        },
      }),
    ]);

    return {
      todayInquiries,
      newLeads,
      demoBookings,
      admissionsThisMonth,
      pendingFollowUps,
      lostLeads,
      recentLeads,
      followUpLeads,
    };
  } catch (error) {
    console.error("Dashboard query error:", error);
    return {
      todayInquiries: 0,
      newLeads: 0,
      demoBookings: 0,
      admissionsThisMonth: 0,
      pendingFollowUps: 0,
      lostLeads: 0,
      recentLeads: [],
      followUpLeads: [],
    };
  }
}

export async function DashboardPage() {
  const data = await getDashboardData();

  const metrics = [
    {
      title: "Today's Inquiries",
      value: data.todayInquiries,
      change: "New leads today",
      changeType: "neutral" as const,
      iconName: "UserPlus",
    },
    {
      title: "New Leads",
      value: data.newLeads,
      change: "Awaiting first contact",
      changeType: "neutral" as const,
      iconName: "Users",
    },
    {
      title: "Demo Bookings",
      value: data.demoBookings,
      change: "Scheduled demos",
      changeType: "neutral" as const,
      iconName: "CalendarCheck",
    },
    {
      title: "Admissions This Month",
      value: data.admissionsThisMonth,
      change: "Completed this month",
      changeType: "positive" as const,
      iconName: "GraduationCap",
    },
    {
      title: "Pending Follow-ups",
      value: data.pendingFollowUps,
      change: "Need attention",
      changeType: (data.pendingFollowUps > 0 ? "negative" : "neutral") as "negative" | "neutral",
      iconName: "Phone",
    },
    {
      title: "Lost Leads",
      value: data.lostLeads,
      change: "Not converted",
      changeType: "negative" as const,
      iconName: "XCircle",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your admissions pipeline
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            changeType={metric.changeType}
            iconName={metric.iconName}
            index={index}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentInquiries leads={data.recentLeads} />
        </div>
        <div>
          <FollowUpQueue leads={data.followUpLeads} />
        </div>
      </div>
    </div>
  );
}