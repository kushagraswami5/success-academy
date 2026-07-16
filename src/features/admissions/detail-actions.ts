"use server";

import { prisma } from "@/lib/prisma";
import { LeadStatus } from "@prisma/client";
import { onLeadStatusChanged } from "@/lib/lead-events";

export async function getAdmissionDetail(id: string) {
  const lead = await prisma.lead.findUnique({
    where: { id },
  });

  if (!lead) {
    throw new Error("Lead not found");
  }

  return lead;
}

export async function updateLeadStatus(leadId: string, status: LeadStatus) {
  const lead = await prisma.lead.findUnique({ where: { id: leadId } });

  if (!lead) {
    throw new Error("Lead not found");
  }

  const previousStatus = lead.status;

  const updated = await prisma.lead.update({
    where: { id: leadId },
    data: { status, updatedAt: new Date() },
  });

  await onLeadStatusChanged(updated, previousStatus);
}
