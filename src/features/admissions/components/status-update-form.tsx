"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS } from "@/lib/constants";
import { updateLeadStatus } from "../detail-actions";

type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "DEMO_BOOKED"
  | "FOLLOW_UP"
  | "ADMISSION_DONE"
  | "LOST";

const ALL_STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "DEMO_BOOKED",
  "FOLLOW_UP",
  "ADMISSION_DONE",
  "LOST",
];

const statusSchema = z.object({
  status: z.enum(ALL_STATUSES),
});

type StatusFormValues = z.infer<typeof statusSchema>;

interface StatusUpdateFormProps {
  leadId: string;
  currentStatus: string;
}

export function StatusUpdateForm({
  leadId,
  currentStatus,
}: StatusUpdateFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const availableStatuses = ALL_STATUSES.filter(
    (s) => s !== currentStatus
  );

  const form = useForm<StatusFormValues>({
    resolver: zodResolver(statusSchema),
    defaultValues: {
      status: availableStatuses[0],
    },
  });

  const showFeedback = (message: string) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleUpdateStatus = (status: LeadStatus) => {
    startTransition(async () => {
      try {
        await updateLeadStatus(leadId, status);
        showFeedback("Status updated");
        router.refresh();
      } catch {
        showFeedback("Failed to update");
      }
    });
  };

  const onSubmit = (data: StatusFormValues) => {
    handleUpdateStatus(data.status);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
        <Select
          value={form.watch("status")}
          onValueChange={(value) => form.setValue("status", value as LeadStatus)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {availableStatuses.map((status) => (
              <SelectItem key={status} value={status}>
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      LEAD_STATUS_COLORS[status]
                        .split(" ")
                        .find((c) => c.startsWith("bg-"))
                    )}
                  />
                  {LEAD_STATUS_LABELS[status]}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" size="sm" disabled={isPending}>
          {isPending ? "Updating..." : "Update Status"}
        </Button>
      </form>

      {currentStatus !== "ADMISSION_DONE" && (
        <Button
          size="sm"
          className="bg-green-600 text-white hover:bg-green-700"
          disabled={isPending}
          onClick={() => handleUpdateStatus("ADMISSION_DONE")}
        >
          <CheckCircle className="mr-1.5 h-3.5 w-3.5" />
          Mark as Admitted
        </Button>
      )}

      {currentStatus !== "LOST" && (
        <Button
          size="sm"
          variant="outline"
          className="text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          disabled={isPending}
          onClick={() => handleUpdateStatus("LOST")}
        >
          <XCircle className="mr-1.5 h-3.5 w-3.5" />
          Mark as Lost
        </Button>
      )}

      {feedback && (
        <span className="text-xs text-muted-foreground animate-in fade-in">
          {feedback}
        </span>
      )}
    </div>
  );
}
