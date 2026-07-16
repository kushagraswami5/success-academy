import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AdmissionTimelineProps {
  lead: {
    status: string;
    exam: string;
    source: string | null;
    createdAt: Date;
  };
}

interface TimelineEntry {
  title: string;
  description: string;
  timestamp: Date;
  color: string;
}

const STATUS_ORDER: Record<string, number> = {
  NEW: 0,
  CONTACTED: 1,
  DEMO_BOOKED: 2,
  FOLLOW_UP: 3,
  ADMISSION_DONE: 4,
  LOST: 5,
};

function buildTimeline(
  lead: AdmissionTimelineProps["lead"]
): TimelineEntry[] {
  const entries: TimelineEntry[] = [];
  const order = STATUS_ORDER[lead.status] ?? 0;

  entries.push({
    title: "Lead Created",
    description: `Inquiry received${lead.source ? ` via ${lead.source}` : ""}`,
    timestamp: new Date(lead.createdAt),
    color: "bg-blue-500",
  });

  if (order >= 1 && lead.status !== "LOST") {
    entries.push({
      title: "First Contact",
      description: "First contact attempted",
      timestamp: new Date(lead.createdAt),
      color: "bg-amber-500",
    });
  }

  if (order >= 2 && lead.status !== "LOST") {
    entries.push({
      title: "Demo Scheduled",
      description: "Demo class scheduled",
      timestamp: new Date(lead.createdAt),
      color: "bg-purple-500",
    });
  }

  if (order >= 3 && lead.status !== "LOST") {
    entries.push({
      title: "Follow-up Started",
      description: "Follow-up initiated",
      timestamp: new Date(lead.createdAt),
      color: "bg-orange-500",
    });
  }

  if (lead.status === "ADMISSION_DONE") {
    entries.push({
      title: "Admission Confirmed",
      description: `Student admitted to ${lead.exam.replace(/_/g, " ").toLowerCase()} program`,
      timestamp: new Date(lead.createdAt),
      color: "bg-green-500",
    });
  }

  if (lead.status === "LOST") {
    entries.push({
      title: "Lead Lost",
      description: "Lead marked as lost",
      timestamp: new Date(lead.createdAt),
      color: "bg-red-500",
    });
  }

  return entries;
}

export function AdmissionTimeline({ lead }: AdmissionTimelineProps) {
  const entries = buildTimeline(lead);
  const isNew = lead.status === "NEW";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Admission Journey</CardTitle>
      </CardHeader>
      <CardContent>
        {isNew ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-3 rounded-full bg-blue-100 p-3">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
            </div>
            <p className="text-sm font-medium text-foreground">
              Journey just started
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              This student was added on{" "}
              {format(new Date(lead.createdAt), "dd MMM yyyy")}.
            </p>
          </div>
        ) : (
          <div className="relative">
            {entries.map((entry, index) => {
              const isLast = index === entries.length - 1;

              return (
                <div key={entry.title} className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "z-10 h-2.5 w-2.5 rounded-full ring-4 ring-white",
                        entry.color
                      )}
                    />
                    {!isLast && (
                      <div className="w-px flex-1 border-l-2 border-dashed border-border" />
                    )}
                  </div>
                  <div className={cn("pb-8", isLast && "pb-0")}>
                    <p className="text-sm font-semibold text-foreground">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {entry.description}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground/70">
                      {format(new Date(entry.timestamp), "dd MMM yyyy, hh:mm a")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
