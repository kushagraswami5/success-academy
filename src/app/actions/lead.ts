"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  leadCaptureSchema,
  type LeadCaptureInput,
  type LeadCaptureResult,
  type LeadCaptureFieldErrors,
} from "@/lib/validations/lead";
import { onLeadCreated, onLeadUpdated } from "@/lib/lead-events";

const EXAM_MAP: Record<string, "SSC_CGL" | "SSC_CHSL" | "BANKING" | "RAILWAY" | "STATE_PSC"> = {
  "SSC CGL": "SSC_CGL",
  "SSC CHSL": "SSC_CHSL",
  Banking: "BANKING",
  Railway: "RAILWAY",
  "State PSC": "STATE_PSC",
};

const BATCH_MAP: Record<string, "MORNING" | "EVENING" | "WEEKEND"> = {
  Morning: "MORNING",
  Evening: "EVENING",
  Weekend: "WEEKEND",
};

function getFieldErrors(
  parsed: ReturnType<typeof leadCaptureSchema.safeParse>
): LeadCaptureFieldErrors {
  if (parsed.success) return {};
  const fieldErrors: LeadCaptureFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof LeadCaptureInput;
    if (!fieldErrors[field]) fieldErrors[field] = [];
    fieldErrors[field]!.push(issue.message);
  }
  return fieldErrors;
}

export async function submitLeadCapture(
  _prevState: LeadCaptureResult | null,
  formData: FormData
): Promise<LeadCaptureResult> {
  const raw = {
    fullName: formData.get("fullName") as string,
    mobile: formData.get("mobile") as string,
    email: formData.get("email") as string,
    exam: formData.get("exam") as string,
    batch: formData.get("batch") as string,
    city: formData.get("city") as string,
    questions: formData.get("questions") as string,
  };

  const parsed = leadCaptureSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the errors below.",
      fieldErrors: getFieldErrors(parsed),
    };
  }

  const data: LeadCaptureInput = parsed.data;
  const phone = data.mobile;

  try {
    const existingLead = await prisma.lead.findUnique({ where: { phone } });

    if (existingLead) {
      const updated = await prisma.lead.update({
        where: { phone },
        data: {
          name: data.fullName,
          email: data.email || null,
          exam: EXAM_MAP[data.exam],
          preferredBatch: BATCH_MAP[data.batch],
          city: data.city,
          message: data.questions || null,
          source: "LANDING_PAGE",
        },
      });
      await onLeadUpdated(updated);
    } else {
      const created = await prisma.lead.create({
        data: {
          name: data.fullName,
          phone,
          email: data.email || null,
          exam: EXAM_MAP[data.exam],
          preferredBatch: BATCH_MAP[data.batch],
          city: data.city,
          message: data.questions || null,
          source: "LANDING_PAGE",
          status: "NEW",
        },
      });
      await onLeadCreated(created);
    }
  } catch (error) {
    console.error("===== LEAD SUBMISSION ERROR =====");
    console.error(error);

    throw error;
  }

  const name = encodeURIComponent(data.fullName);
  redirect(`/thank-you?name=${name}`);
}
