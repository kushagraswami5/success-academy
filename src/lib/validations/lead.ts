import { z } from "zod";

export const leadCaptureSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .trim(),
  mobile: z
    .string()
    .min(10, "Please enter a valid 10-digit mobile number")
    .max(15, "Please enter a valid mobile number")
    .regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  exam: z.enum(["SSC CGL", "SSC CHSL", "Banking", "Railway", "State PSC"], {
    message: "Please select an exam",
  }),
  batch: z.enum(["Morning", "Evening", "Weekend"], {
    message: "Please select a batch",
  }),
  city: z
    .string()
    .min(2, "Please enter your city")
    .max(100, "City name must be under 100 characters")
    .trim(),
  questions: z.string().optional(),
});

export type LeadCaptureInput = z.infer<typeof leadCaptureSchema>;

export type LeadCaptureFieldErrors = Partial<Record<keyof LeadCaptureInput, string[]>>;

export interface LeadCaptureResult {
  success: boolean;
  error?: string;
  fieldErrors?: LeadCaptureFieldErrors;
}
