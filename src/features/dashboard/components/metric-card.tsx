"use client";

import { motion } from "framer-motion";
import {
  Users,
  UserPlus,
  CalendarCheck,
  GraduationCap,
  Phone,
  XCircle,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const iconMap: Record<string, LucideIcon> = {
  Users,
  UserPlus,
  CalendarCheck,
  GraduationCap,
  Phone,
  XCircle,
};

interface MetricCardProps {
  title: string;
  value: number;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  iconName: string;
  index: number;
}

export function MetricCard({
  title,
  value,
  change,
  changeType,
  iconName,
  index,
}: MetricCardProps) {
  const Icon = iconMap[iconName] || Users;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="relative overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="rounded-full bg-primary/10 p-2">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{value}</div>
          <div className="mt-1 flex items-center text-xs">
            {changeType === "positive" && (
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
            )}
            {changeType === "negative" && (
              <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
            )}
            <span
              className={
                changeType === "positive"
                  ? "text-green-500"
                  : changeType === "negative"
                    ? "text-red-500"
                    : "text-muted-foreground"
              }
            >
              {change}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}