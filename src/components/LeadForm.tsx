"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, AlertCircle, X } from "lucide-react";
import { submitLeadCapture, type LeadCaptureResult } from "@/app/actions/lead";

import { LEAD_FORM_EXAM_OPTIONS, LEAD_FORM_BATCH_OPTIONS } from "@/constants";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors || errors.length === 0) return null;
  return (
    <p className="mt-1 text-xs text-red-500">{errors[0]}</p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        <>
          <Send className="h-4 w-4" />
          Book Free Demo
        </>
      )}
    </button>
  );
}

export default function LeadForm() {
  const [state, formAction] = useActionState<LeadCaptureResult | null, FormData>(
    submitLeadCapture,
    null
  );

  const fieldErrors = state?.fieldErrors;

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Get Started
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Book Your <span className="text-gradient">FREE</span> Demo Class
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Fill the form and our counselor will contact you instantly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 rounded-2xl border border-border bg-white p-6 shadow-xl shadow-primary/5 sm:p-8"
          >
            {/* Global Error Toast */}
            <AnimatePresence>
              {state && !state.success && state.error && !fieldErrors && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="mb-5 overflow-hidden"
                >
                  <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                    <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-red-800">
                        {state.error}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      className="flex-shrink-0 rounded-lg p-1 text-red-400 transition-colors hover:text-red-600"
                      aria-label="Dismiss"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form action={formAction} className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="fullName"
                  id="fullName"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <FieldError errors={fieldErrors?.fullName} />
              </div>

              {/* Mobile */}
              <div>
                <label
                  htmlFor="mobile"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  name="mobile"
                  id="mobile"
                  type="tel"
                  required
                  placeholder="Enter your 10-digit mobile number"
                  pattern="[6-9]\d{9}"
                  maxLength={10}
                  className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <FieldError errors={fieldErrors?.mobile} />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Email{" "}
                  <span className="text-muted-foreground text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  name="email"
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <FieldError errors={fieldErrors?.email} />
              </div>

              {/* Exam and Batch row */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exam"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Exam Interested In <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="exam"
                    id="exam"
                    required
                    className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                  >
                    <option value="">Select exam</option>
                    {LEAD_FORM_EXAM_OPTIONS.map((exam) => (
                      <option key={exam} value={exam}>
                        {exam}
                      </option>
                    ))}
                  </select>
                  <FieldError errors={fieldErrors?.exam} />
                </div>
                <div>
                  <label
                    htmlFor="batch"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Preferred Batch <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="batch"
                    id="batch"
                    required
                    className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                  >
                    <option value="">Select batch</option>
                    {LEAD_FORM_BATCH_OPTIONS.map((batch) => (
                      <option key={batch} value={batch}>
                        {batch}
                      </option>
                    ))}
                  </select>
                  <FieldError errors={fieldErrors?.batch} />
                </div>
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor="city"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  name="city"
                  id="city"
                  type="text"
                  required
                  placeholder="Enter your city"
                  className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <FieldError errors={fieldErrors?.city} />
              </div>

              {/* Additional Questions */}
              <div>
                <label
                  htmlFor="questions"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Additional Questions{" "}
                  <span className="text-muted-foreground text-xs">
                    (optional)
                  </span>
                </label>
                <textarea
                  name="questions"
                  id="questions"
                  rows={3}
                  placeholder="Any questions or specific requirements?"
                  className="w-full resize-none rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
                <FieldError errors={fieldErrors?.questions} />
              </div>

              {/* Submit */}
              <SubmitButton />

              <p className="text-center text-xs text-muted-foreground">
                We&apos;ll instantly confirm your demo on WhatsApp.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
