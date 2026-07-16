import {
  User,
  Phone,
  Mail,
  MapPin,
  UserCheck,
  Calendar,
  Clock,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  EXAM_LABELS,
  EXAM_COLORS,
  BATCH_LABELS,
} from "@/lib/constants";

interface StudentInfoCardProps {
  lead: {
    name: string;
    phone: string;
    email: string | null;
    exam: string;
    preferredBatch: string;
    city: string | null;
    assignedCounselor: string | null;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  };
}

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return phone;
}

export function StudentInfoCard({ lead }: StudentInfoCardProps) {
  const fields = [
    {
      icon: User,
      label: "Full Name",
      value: lead.name,
    },
    {
      icon: Phone,
      label: "Phone",
      value: formatPhone(lead.phone),
      mono: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: lead.email || "Not provided",
      muted: !lead.email,
    },
    {
      icon: Calendar,
      label: "Exam",
      badge: (
        <Badge variant="outline" className={EXAM_COLORS[lead.exam]}>
          {EXAM_LABELS[lead.exam]}
        </Badge>
      ),
    },
    {
      icon: Calendar,
      label: "Preferred Batch",
      badge: <Badge variant="secondary">{BATCH_LABELS[lead.preferredBatch]}</Badge>,
    },
    {
      icon: MapPin,
      label: "City",
      value: lead.city || "Not specified",
      muted: !lead.city,
    },
    {
      icon: UserCheck,
      label: "Assigned Counselor",
      value: lead.assignedCounselor || "Unassigned",
      muted: !lead.assignedCounselor,
    },
    {
      icon: Clock,
      label: "Created",
      value: format(new Date(lead.createdAt), "dd MMM yyyy, hh:mm a"),
    },
    {
      icon: Clock,
      label: "Last Updated",
      value: formatDistanceToNow(new Date(lead.updatedAt), {
        addSuffix: true,
      }),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Student Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <field.icon className="h-3.5 w-3.5" />
                <span>{field.label}</span>
              </div>
              {field.badge ? (
                field.badge
              ) : (
                <p
                  className={`text-sm font-medium text-foreground ${field.mono ? "font-mono" : ""} ${field.muted ? "text-muted-foreground font-normal" : ""}`}
                >
                  {field.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
