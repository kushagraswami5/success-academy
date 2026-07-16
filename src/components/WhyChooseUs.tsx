"use client";

import { motion } from "framer-motion";
import {
  Users,
  UserCheck,
  ClipboardCheck,
  HelpCircle,
  FileText,
  MessageSquare,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/constants";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="h-6 w-6" />,
  UserCheck: <UserCheck className="h-6 w-6" />,
  ClipboardCheck: <ClipboardCheck className="h-6 w-6" />,
  HelpCircle: <HelpCircle className="h-6 w-6" />,
  FileText: <FileText className="h-6 w-6" />,
  MessageSquare: <MessageSquare className="h-6 w-6" />,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Why Success Academy
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Sets Us Apart
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A proven ecosystem designed to maximize your chances of selection.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl border border-border bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary-200"
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary-50 p-3 text-primary transition-colors group-hover:bg-gradient-primary group-hover:text-white">
                {iconMap[item.icon]}
              </div>
              <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
