"use client";

import { motion } from "framer-motion";
import { Download, Monitor, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const platforms = [
  {
    icon: Monitor,
    label: "macOS",
    sub: "macOS 12+",
    disabled: false,
  },
  {
    icon: Monitor,
    label: "Windows",
    sub: "Windows 10/11",
    disabled: false,
  },
  {
    icon: Terminal,
    label: "Linux",
    sub: ".deb / .AppImage",
    disabled: false,
  },
];

export function DownloadSection() {
  return (
    <section
      id="download"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.65 0.22 264), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
            Download
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Get DataLens — it&apos;s{" "}
            <span className="shimmer-text">completely free</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            No sign-up. No license key. Just download and run.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
        >
          {platforms.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="glass border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group"
              >
                <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-200" />
                <div className="text-center">
                  <p className="font-semibold">{p.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {p.sub}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-primary mt-1">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="gap-2 text-base px-10 h-12 glow-primary"
          >
            <Download className="w-5 h-5" />
            Download Latest Release
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            v1.0.0 &nbsp;·&nbsp; Released [date TBD] &nbsp;·&nbsp;{" "}
            <a href="#" className="underline hover:text-foreground transition-colors">
              Changelog
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
