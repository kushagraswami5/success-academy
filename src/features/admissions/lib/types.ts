export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "DEMO_BOOKED"
  | "FOLLOW_UP"
  | "ADMISSION_DONE"
  | "LOST";

export type Exam =
  | "SSC_CGL"
  | "SSC_CHSL"
  | "BANKING"
  | "RAILWAY"
  | "STATE_PSC";

export interface AdmissionRow {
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
