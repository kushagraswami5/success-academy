"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Landmark,
  Train,
  Building2,
  ArrowRight,
} from "lucide-react";
import { COURSES } from "@/constants";

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="h-6 w-6" />,
  BookOpen: <BookOpen className="h-6 w-6" />,
  Landmark: <Landmark className="h-6 w-6" />,
  Train: <Train className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
};

export default function Courses() {
  return (
    <section id="courses" className="bg-muted/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Programs
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Courses Designed for Success
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Structured programs tailored to help you crack India&apos;s most competitive
            government examinations.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary-200 hover:-translate-y-1"
            >
              <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-primary-50 to-accent/10 p-3 text-primary transition-colors group-hover:bg-gradient-primary group-hover:text-white">
                {iconMap[course.icon]}
              </div>
              <h3 className="text-xl font-bold text-foreground">{course.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {course.description}
              </p>
              <div className="mt-5 flex items-center gap-4 text-xs font-medium text-muted-foreground">
                <span className="rounded-lg bg-muted px-2.5 py-1">{course.duration}</span>
                <span className="rounded-lg bg-muted px-2.5 py-1">{course.mode}</span>
              </div>
              <button className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5">
                Learn More
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
