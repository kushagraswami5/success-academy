import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EXAM_LABELS, EXAM_COLORS } from "@/lib/constants";

interface Lead {
  id: string;
  name: string;
  exam: string;
  updatedAt: Date;
}

interface FollowUpQueueProps {
  leads: Lead[];
}

export function FollowUpQueue({ leads }: FollowUpQueueProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Needs Follow-up</CardTitle>
        <CardDescription>Students waiting for contact</CardDescription>
      </CardHeader>
      <CardContent>
        {leads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="rounded-full bg-green-50 p-3 mb-3">
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
            <p className="text-sm font-medium text-foreground">All caught up!</p>
            <p className="text-xs text-muted-foreground">
              No pending follow-ups
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            {leads.map((lead) => (
              <Link
                key={lead.id}
                href={`/admin/admissions/${lead.id}`}
                className="flex items-center justify-between border-b border-border py-3 last:border-0 hover:bg-muted/50 transition-colors -mx-6 px-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white">
                    {lead.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {lead.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(lead.updatedAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={EXAM_COLORS[lead.exam]}
                >
                  {EXAM_LABELS[lead.exam]}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}