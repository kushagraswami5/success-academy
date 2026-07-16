import type { Lead, LeadStatus } from "@prisma/client";
import { createTimelineEvent } from "@/features/timeline/actions";

/**
 * Future extension points for lead processing.
 *
 * Currently creates timeline events. When ready, also integrate:
 * - n8n webhook trigger
 * - WhatsApp confirmation message
 * - AI qualification scoring
 * - Demo booking automation
 * - Follow-up engine
 *
 * Usage: call `onLeadCreated(lead)` after a new lead is saved.
 */
export async function onLeadCreated(lead: Lead): Promise<void> {
  await createTimelineEvent({
    leadId: lead.id,
    type: "LEAD_CREATED",
    description: `Lead created${lead.source ? ` via ${lead.source}` : ""}`,
    metadata: {
      name: lead.name,
      phone: lead.phone,
      exam: lead.exam,
      batch: lead.preferredBatch,
      city: lead.city,
      source: lead.source,
    },
  });

  // Future: trigger n8n webhook
  // Future: send WhatsApp confirmation
  // Future: AI qualification scoring
  // Future: trigger demo booking flow
  // Future: add to follow-up engine
}

/**
 * Called when a lead's status changes.
 * Creates a STATUS_CHANGED or ADMISSION_COMPLETED event as appropriate.
 */
export async function onLeadStatusChanged(
  lead: Lead,
  previousStatus: LeadStatus
): Promise<void> {
  if (lead.status === previousStatus) return;

  if (lead.status === "ADMISSION_DONE") {
    await createTimelineEvent({
      leadId: lead.id,
      type: "ADMISSION_COMPLETED",
      description: `Admission completed — ${lead.exam.replace(/_/g, " ").toLowerCase()} program`,
      metadata: {
        previousStatus,
        newStatus: lead.status,
        exam: lead.exam,
      },
    });
  } else {
    const prettyStatus = lead.status
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    await createTimelineEvent({
      leadId: lead.id,
      type: "STATUS_CHANGED",
      description: `Status changed to ${prettyStatus}`,
      metadata: {
        previousStatus,
        newStatus: lead.status,
      },
    });
  }

  // Future: trigger follow-up engine
  // Future: send WhatsApp notification
}

/**
 * Future extension point for when a lead is updated (non-status fields).
 */
export async function onLeadUpdated(lead: Lead): Promise<void> {
  void lead;
  // Future: trigger n8n webhook
  // Future: send WhatsApp notification
}
