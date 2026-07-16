"use client";

import { motion } from "framer-motion";

const logos = [
  "The Hindu",
  "Times of India",
  "NDTV",
  "India Today",
  "Hindustan Times",
  "Zee News",
];

export default function SocialProof() {
  return (
    <section className="border-y border-border bg-muted/30 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-muted-foreground"
        >
          Trusted by Thousands of Government Exam Aspirants
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo, i) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-lg font-bold tracking-wide text-muted-foreground/40 grayscale hover:grayscale-0 hover:text-muted-foreground/70 transition-all duration-300"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
