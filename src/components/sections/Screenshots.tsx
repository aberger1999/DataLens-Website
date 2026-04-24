"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const screenshots = [
  {
    label: "Dashboard",
    description: "At-a-glance overview of your most important metrics.",
  },
  {
    label: "Chart Builder",
    description: "Drag-and-drop chart creation with live preview.",
  },
  {
    label: "Data Table",
    description: "Powerful spreadsheet view with inline editing.",
  },
  {
    label: "Filter Panel",
    description: "Advanced filtering to pinpoint exactly what you need.",
  },
];

export function Screenshots() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + screenshots.length) % screenshots.length);
  const next = () => setActive((a) => (a + 1) % screenshots.length);

  return (
    <section id="screenshots" className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.65 0.22 264), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
            Screenshots
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            See DataLens in action
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A clean, powerful interface designed to get out of your way.
          </p>
        </motion.div>

        {/* Tab labels */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {screenshots.map((s, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Screenshot frame */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl shadow-primary/10">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-white/3">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="flex-1 mx-4 h-6 rounded bg-white/5 flex items-center px-3">
                <span className="text-xs text-muted-foreground/60">
                  DataLens — {screenshots[active].label}
                </span>
              </div>
            </div>

            {/* Placeholder */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="aspect-[16/9] bg-gradient-to-br from-primary/5 via-background to-purple-900/10 flex flex-col items-center justify-center gap-4 p-12"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-2">
                  <span className="text-primary text-2xl font-bold">DL</span>
                </div>
                <p className="text-foreground font-semibold text-lg">
                  {screenshots[active].label}
                </p>
                <p className="text-muted-foreground text-sm text-center max-w-xs">
                  {screenshots[active].description}
                </p>
                <p className="text-muted-foreground/40 text-xs mt-4">
                  Screenshot placeholder — real image coming soon
                </p>

                {/* Fake UI skeleton */}
                <div className="grid grid-cols-4 gap-3 w-full max-w-lg mt-4 opacity-20">
                  <div className="h-20 rounded-lg bg-primary/30 col-span-2" />
                  <div className="h-20 rounded-lg bg-primary/20" />
                  <div className="h-20 rounded-lg bg-primary/20" />
                  <div className="h-10 rounded bg-white/10 col-span-4" />
                  <div className="h-10 rounded bg-white/5 col-span-4" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass border border-white/10 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass border border-white/10 hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === i ? "w-8 bg-primary" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
