export const LEAD_STATUS_LABELS: Record<string, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  DEMO_BOOKED: "Demo Booked",
  FOLLOW_UP: "Follow Up",
  ADMISSION_DONE: "Admitted",
  LOST: "Lost",
};

export const LEAD_STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700 border-blue-200",
  CONTACTED: "bg-amber-50 text-amber-700 border-amber-200",
  DEMO_BOOKED: "bg-purple-50 text-purple-700 border-purple-200",
  FOLLOW_UP: "bg-orange-50 text-orange-700 border-orange-200",
  ADMISSION_DONE: "bg-green-50 text-green-700 border-green-200",
  LOST: "bg-red-50 text-red-700 border-red-200",
};

export const EXAM_LABELS: Record<string, string> = {
  SSC_CGL: "SSC CGL",
  SSC_CHSL: "SSC CHSL",
  BANKING: "Banking",
  RAILWAY: "Railway",
  STATE_PSC: "State PSC",
};

export const EXAM_COLORS: Record<string, string> = {
  SSC_CGL: "bg-blue-50 text-blue-700 border-blue-200",
  SSC_CHSL: "bg-sky-50 text-sky-700 border-sky-200",
  BANKING: "bg-emerald-50 text-emerald-700 border-emerald-200",
  RAILWAY: "bg-orange-50 text-orange-700 border-orange-200",
  STATE_PSC: "bg-violet-50 text-violet-700 border-violet-200",
};

export const BATCH_LABELS: Record<string, string> = {
  MORNING: "Morning",
  EVENING: "Evening",
  WEEKEND: "Weekend",
};

export const LEAD_STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "DEMO_BOOKED", label: "Demo Booked" },
  { value: "FOLLOW_UP", label: "Follow Up" },
  { value: "ADMISSION_DONE", label: "Admitted" },
  { value: "LOST", label: "Lost" },
] as const;

export const EXAM_OPTIONS = [
  { value: "ALL", label: "All Exams" },
  { value: "SSC_CGL", label: "SSC CGL" },
  { value: "SSC_CHSL", label: "SSC CHSL" },
  { value: "BANKING", label: "Banking" },
  { value: "RAILWAY", label: "Railway" },
  { value: "STATE_PSC", label: "State PSC" },
] as const;

export const SIDEBAR_NAV = [
  { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
  { label: "Admissions", href: "/admin/admissions", icon: "Users" },
] as const;
