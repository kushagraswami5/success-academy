import Link from "next/link";
import { CheckCircle2, ArrowLeft, GraduationCap } from "lucide-react";

interface ThankYouPageProps {
  searchParams: Promise<{ name?: string }>;
}

const NEXT_STEPS = [
  "Our counselor will call you within 2 hours",
  "You will receive a WhatsApp confirmation",
  "Free demo class at your preferred time",
  "No obligations - attend and decide",
];

export default async function ThankYouPage({
  searchParams,
}: ThankYouPageProps) {
  const params = await searchParams;
  const studentName = params.name
    ? decodeURIComponent(params.name)
    : "Student";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-hero px-4">
      <div className="w-full max-w-lg text-center">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-lg shadow-primary/25">
              <GraduationCap className="h-6 w-6" />
            </div>
          </Link>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 shadow-lg shadow-green-100">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Demo Request Received
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">
          Thank you,{" "}
          <span className="font-semibold text-foreground">{studentName}</span>.
          Our admissions counselor will contact you shortly.
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          You will also receive a WhatsApp confirmation soon.
        </p>

        <div className="my-8 h-px bg-border" />

        <div className="rounded-2xl border border-border bg-white p-6 text-left shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            What happens next?
          </h2>
          <ul className="mt-4 space-y-3">
            {NEXT_STEPS.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[10px] font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.01] active:scale-[0.99]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
