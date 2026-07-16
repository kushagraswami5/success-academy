export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const COURSES = [
  {
    title: "SSC CGL",
    description:
      "Comprehensive preparation for Staff Selection Commission Combined Graduate Level examination covering Quantitative Aptitude, English, Reasoning, and General Awareness.",
    icon: "GraduationCap",
    duration: "6 Months",
    mode: "Offline + Online",
  },
  {
    title: "SSC CHSL",
    description:
      "Targeted coaching for Combined Higher Secondary Level exam with focus on Tier-I and Tier-II preparation strategies.",
    icon: "BookOpen",
    duration: "5 Months",
    mode: "Offline + Online",
  },
  {
    title: "Banking",
    description:
      "Complete preparation for IBPS PO, Clerk, SBI PO, and other banking examinations with expert-guided mock tests.",
    icon: "Landmark",
    duration: "6 Months",
    mode: "Offline + Online",
  },
  {
    title: "Railway",
    description:
      "Specialized coaching for RRB NTPC, Group D, and other railway recruitment exams with updated syllabus coverage.",
    icon: "Train",
    duration: "4 Months",
    mode: "Offline + Online",
  },
  {
    title: "State PSC",
    description:
      "Expert preparation for various State Public Service Commission examinations with state-specific study material.",
    icon: "Building2",
    duration: "8 Months",
    mode: "Offline + Online",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Expert Faculty",
    description: "Learn from educators with 10+ years of experience in government exam coaching.",
    icon: "Users",
  },
  {
    title: "Small Batch Size",
    description: "Personalized attention with batches limited to 40 students per batch.",
    icon: "UserCheck",
  },
  {
    title: "Weekly Mock Tests",
    description: "Regular test series modeled on actual exam patterns with detailed analytics.",
    icon: "ClipboardCheck",
  },
  {
    title: "Doubt Sessions",
    description: "Dedicated one-on-one doubt clearing sessions every week.",
    icon: "HelpCircle",
  },
  {
    title: "Updated Study Material",
    description: "Comprehensive study material revised every year aligned with latest syllabus.",
    icon: "FileText",
  },
  {
    title: "Interview Guidance",
    description: "Personal interview preparation with mock interviews by panel experts.",
    icon: "MessageSquare",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    exam: "SSC CGL 2025",
    review:
      "Success Academy transformed my preparation completely. The structured study plan and personal mentorship helped me crack SSC CGL in my first attempt. The faculty is incredibly supportive.",
    initials: "PS",
  },
  {
    name: "Rahul Verma",
    exam: "IBPS PO 2025",
    review:
      "I joined Success Academy after failing twice on my own. The mock tests here are exactly like the real exam. The doubt sessions were a game changer. Selected as PO at Canara Bank!",
    initials: "RV",
  },
  {
    name: "Anjali Singh",
    exam: "RRB NTPC 2025",
    review:
      "The railway exam preparation here is top-notch. The study material is comprehensive and the faculty knows exactly what questions to focus on. Highly recommended!",
    initials: "AS",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is the course fee?",
    answer:
      "Our course fees vary depending on the program. SSC CGL and CHSL courses start at ₹15,000, Banking courses at ₹18,000, and Railway courses at ₹12,000. We also offer installment options and scholarships for meritorious students.",
  },
  {
    question: "Do you provide online classes?",
    answer:
      "Yes, we offer both offline and online batches. Our online classes are conducted via a dedicated learning platform with live interactive sessions, recorded lectures, and digital study materials.",
  },
  {
    question: "Can I attend a demo class?",
    answer:
      "Absolutely! We offer a free demo class for all prospective students. You can book a demo through our website or by contacting us directly. This gives you a complete experience of our teaching methodology.",
  },
  {
    question: "Is study material included?",
    answer:
      "Yes, comprehensive study material is included in the course fee. This covers subject-wise notes, practice sets, previous year question banks, and monthly current affairs magazines.",
  },
  {
    question: "What are batch timings?",
    answer:
      "We offer flexible batch timings to suit different schedules. Morning batches run from 7:00 AM to 10:00 AM, evening batches from 6:00 PM to 9:00 PM, and weekend batches from 9:00 AM to 2:00 PM.",
  },
] as const;

export const STATS = [
  { value: 5000, suffix: "+", label: "Students Trained" },
  { value: 95, suffix: "%", label: "Student Satisfaction" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 250, suffix: "+", label: "Selections" },
] as const;

export const TIMELINE_STEPS = [
  {
    step: 1,
    title: "Submit Demo Request",
    description: "Fill out our quick form with your details and preferred schedule.",
  },
  {
    step: 2,
    title: "Receive Instant WhatsApp Confirmation",
    description: "Our automated system confirms your demo within seconds via WhatsApp.",
  },
  {
    step: 3,
    title: "Attend Free Demo Class",
    description: "Experience our teaching methodology with a live demo session.",
  },
  {
    step: 4,
    title: "Enroll & Start Learning",
    description: "Choose your course and begin your journey to success.",
  },
] as const;

export const LEAD_FORM_EXAM_OPTIONS = [
  "SSC CGL",
  "SSC CHSL",
  "Banking",
  "Railway",
  "State PSC",
] as const;

export const LEAD_FORM_BATCH_OPTIONS = [
  "Morning",
  "Evening",
  "Weekend",
] as const;
