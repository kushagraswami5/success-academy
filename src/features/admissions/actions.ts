"use server";

import { prisma } from "@/lib/prisma";
import { LeadStatus, Exam } from "@prisma/client";

interface GetAdmissionsFilters {
  search?: string;
  status?: string;
  exam?: string;
  page?: number;
  pageSize?: number;
}

interface AdmissionRecord {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  exam: Exam;
  city: string | null;
  source: string | null;
  status: LeadStatus;
  assignedCounselor: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export async function getAdmissions(filters: GetAdmissionsFilters = {}) {
  const { search, status, exam, page = 1, pageSize = 10 } = filters;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: Record<string, any> = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status && status !== "ALL") {
    where.status = status as LeadStatus;
  }

  if (exam && exam !== "ALL") {
    where.exam = exam as Exam;
  }

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.lead.count({ where }),
  ]);

  return {
    leads: leads.map((lead): AdmissionRecord => ({
      id: lead.id,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      exam: lead.exam,
      city: lead.city,
      source: lead.source,
      status: lead.status,
      assignedCounselor: lead.assignedCounselor,
      createdAt: lead.createdAt,
      updatedAt: lead.updatedAt,
    })),
    total,
    page,
    pageSize,
  };
}

export async function updateLeadStatus(
  leadId: string,
  status: LeadStatus
) {
  await prisma.lead.update({
    where: { id: leadId },
    data: { status },
  });
}
