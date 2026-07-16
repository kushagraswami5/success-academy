import { formatDistanceToNow } from "date-fns";
import {
  UserPlus,
  ArrowRightLeft,
  GraduationCap,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTimelineEvents, type TimelineEvent, type TimelineEventType } from "../actions";

const EVENT_CONFIG: Record<
  TimelineEventType,
  { icon: typeof UserPlus; color: string; bgColor: string }
> = {
  LEAD_CREATED: {
    icon: UserPlus,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  STATUS_CHANGED: {
    icon: ArrowRightLeft,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
  },
  ADMISSION_COMPLETED: {
    icon: GraduationCap,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
};

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="mb-3 rounded-full bg-muted p-3">
        <Clock className="h-5 w-5 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-foreground">No activity yet</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Events will appear here as the admission journey progresses.
      </p>
    </div>
  );
}

function EventItem({
  event,
  isLast,
}: {
  event: TimelineEvent;
  isLast: boolean;
}) {
  const config = EVENT_CONFIG[event.type];
  const Icon = config.icon;

  return (
    <div className="relative flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "z-10 flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-white",
            config.bgColor
          )}
        >
          <Icon className={cn("h-4 w-4", config.color)} />
        </div>
        {!isLast && (
          <div className="w-px flex-1 border-l-2 border-dashed border-border" />
        )}
      </div>
      <div className={cn("pb-6", isLast && "pb-0")}>
        <p className="text-sm font-semibold text-foreground">
          {event.description}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(event.createdAt), {
            addSuffix: true,
          })}
        </p>
      </div>
    </div>
  );
}

export async function ActivityTimeline({ leadId }: { leadId: string }) {
  const events = await getTimelineEvents(leadId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Activity Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="relative">
            {events.map((event, index) => (
              <EventItem
                key={event.id}
                event={event}
                isLast={index === events.length - 1}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
