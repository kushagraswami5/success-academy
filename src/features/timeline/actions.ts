"use server";

import { prisma } from "@/lib/prisma";
import type { TimelineEvent, TimelineEventType } from "@prisma/client";

export type { TimelineEvent, TimelineEventType };

export async function getTimelineEvents(
  leadId: string
): Promise<TimelineEvent[]> {
  return prisma.timelineEvent.findMany({
    where: { leadId },
    orderBy: { createdAt: "desc" },
  });
}

export async function createTimelineEvent(data: {
  leadId: string;
  type: TimelineEventType;
  description: string;
  metadata?: Record<string, unknown>;
}): Promise<TimelineEvent> {
  return prisma.timelineEvent.create({
    data: {
      leadId: data.leadId,
      type: data.type,
      description: data.description,
      metadata: data.metadata ?? undefined,
    },
  });
}
