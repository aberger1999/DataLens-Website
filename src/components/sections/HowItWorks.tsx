"use client";

import { motion } from "framer-motion";
import { FolderOpen, Wand2, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FolderOpen,
    title: "Load Your Data",
    description:
      "Import from CSV, Excel, JSON, databases, or live APIs. DataLens handles the heavy lifting so you can focus on insights.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Explore & Transform",
    description:
      "Filter, sort, group, and reshape your data with an intuitive no-code interface. Build custom pipelines in minutes.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Visualize & Share",
    description:
      "Generate stunning charts and reports. Export or share with your team in seconds.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            From raw data to
            <br />
            <span className="shimmer-text">clear insight</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center gap-5"
                >
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl glass border border-white/10 flex items-center justify-center glow-primary">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 text-xs font-bold text-primary bg-background border border-primary/30 rounded-full w-7 h-7 flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
