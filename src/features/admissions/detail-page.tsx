import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LEAD_STATUS_LABELS,
  LEAD_STATUS_COLORS,
  EXAM_LABELS,
  EXAM_COLORS,
} from "@/lib/constants";
import { getAdmissionDetail } from "./detail-actions";
import { StudentInfoCard } from "./components/student-info-card";
import { ActivityTimeline } from "@/features/timeline/components/activity-timeline";
import { StatusUpdateForm } from "./components/status-update-form";

export async function AdmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let lead;
  try {
    lead = await getAdmissionDetail(id);
  } catch {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-6">
        <h2 className="text-xl font-semibold text-foreground">
          Lead not found
        </h2>
        <p className="text-muted-foreground">
          The lead you&apos;re looking for doesn&apos;t exist or has been
          removed.
        </p>
        <Button asChild variant="outline">
          <Link href="/admin/admissions">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Admissions
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/admin/admissions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {lead.name}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Badge className={LEAD_STATUS_COLORS[lead.status]}>
              {LEAD_STATUS_LABELS[lead.status]}
            </Badge>
            <Badge variant="outline" className={EXAM_COLORS[lead.exam]}>
              {EXAM_LABELS[lead.exam]}
            </Badge>
            {lead.city && (
              <span className="text-sm text-muted-foreground">
                {lead.city}
              </span>
            )}
          </div>
        </div>
      </div>

      <StatusUpdateForm leadId={lead.id} currentStatus={lead.status} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <StudentInfoCard lead={lead} />
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Lead Source</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {lead.source || "Not specified"}
              </p>
            </CardContent>
          </Card>
        </div>
        <div>
          <ActivityTimeline leadId={lead.id} />
        </div>
      </div>
    </div>
  );
}
