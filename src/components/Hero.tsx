"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle2,
  Calendar,
  ArrowRight,
  TrendingUp,
  Clock,
  Phone,
} from "lucide-react";

const features = ["Expert Faculty", "Daily Mock Tests", "Offline + Online Batches"];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-20 lg:pt-0">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center gap-12 py-16 lg:min-h-screen lg:flex-row lg:items-center lg:gap-16 lg:py-24">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm shadow-sm">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Admissions Open 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Crack Government Exams with India&apos;s{" "}
              <span className="text-gradient">Most Trusted</span>{" "}
              Coaching Institute
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground mx-auto lg:mx-0"
            >
              Join thousands of aspirants preparing for SSC, Banking, Railway, and
              State Government exams with expert faculty, structured study plans,
              and personalized mentorship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
            >
              {features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white/60 px-3.5 py-2 text-sm font-medium text-foreground backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {feature}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98]"
              >
                Book Free Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white/80 px-8 py-3.5 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-white hover:border-primary-200 hover:text-primary"
              >
                View Courses
              </Link>
            </motion.div>
          </div>

          {/* Right dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex-1 w-full max-w-lg lg:max-w-none"
          >
            <div className="relative rounded-2xl border border-border bg-white/90 p-1 shadow-2xl shadow-primary/10 backdrop-blur-xl">
              <div className="rounded-xl bg-muted/30 p-5 sm:p-6">
                {/* Dashboard header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Admissions Dashboard
                    </h3>
                    <p className="text-xs text-muted-foreground">Today&apos;s Overview</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    <span className="text-xs font-medium text-green-600">Live</span>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <DashboardCard
                    icon={<Phone className="h-4 w-4" />}
                    label="Today's Leads"
                    value="24"
                    trend="+12%"
                    color="blue"
                  />
                  <DashboardCard
                    icon={<Calendar className="h-4 w-4" />}
                    label="Demo Bookings"
                    value="8"
                    trend="+25%"
                    color="green"
                  />
                  <DashboardCard
                    icon={<TrendingUp className="h-4 w-4" />}
                    label="Admissions"
                    value="5"
                    trend="+40%"
                    color="purple"
                  />
                  <DashboardCard
                    icon={<Clock className="h-4 w-4" />}
                    label="Pending Follow-ups"
                    value="12"
                    trend="-8%"
                    color="orange"
                  />
                </div>

                {/* Mini chart area */}
                <div className="mt-5 rounded-lg border border-border bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">
                      Weekly Admissions
                    </span>
                    <span className="text-xs text-green-600 font-medium">+18% this week</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-24">
                    {[40, 65, 45, 80, 60, 90, 75].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full rounded-md bg-gradient-to-t from-primary to-accent-light transition-all hover:opacity-80"
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-[10px] text-muted-foreground">
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent leads */}
                <div className="mt-4 rounded-lg border border-border bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">Recent Leads</span>
                    <span className="text-xs text-primary font-medium">View All</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: "Amit Kumar", exam: "SSC CGL", status: "New" },
                      { name: "Sneha Patel", exam: "Banking", status: "Demo Booked" },
                      { name: "Vikram Singh", exam: "Railway", status: "Follow Up" },
                    ].map((lead) => (
                      <div
                        key={lead.name}
                        className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary">
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">{lead.name}</p>
                            <p className="text-[10px] text-muted-foreground">{lead.exam}</p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            lead.status === "New"
                              ? "bg-blue-100 text-blue-700"
                              : lead.status === "Demo Booked"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DashboardCard({
  icon,
  label,
  value,
  trend,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  const trendColor = trend.startsWith("+") ? "text-green-600" : "text-red-500";

  return (
    <div className="rounded-lg border border-border bg-white p-3">
      <div className={`mb-2 inline-flex rounded-md p-1.5 ${colorMap[color]}`}>{icon}</div>
      <p className="text-xl font-bold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className={`mt-1 text-[10px] font-semibold ${trendColor}`}>{trend}</p>
    </div>
  );
}
