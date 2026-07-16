"use client";

import { motion } from "framer-motion";
import { TIMELINE_STEPS } from "@/constants";
import { CheckCircle2, ArrowDown } from "lucide-react";

export default function Timeline() {
  return (
    <section className="bg-muted/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Your Admission Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our streamlined, automated process gets you started in minutes.
          </p>
        </motion.div>

        <div className="relative mt-16 mx-auto max-w-2xl">
          {TIMELINE_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-white shadow-lg shadow-primary/25">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  {i < TIMELINE_STEPS.length - 1 && (
                    <div className="flex flex-1 items-center justify-center py-2">
                      <ArrowDown className="h-5 w-5 text-primary/30" />
                    </div>
                  )}
                </div>
                <div className="pb-12">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Step {step.step}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
