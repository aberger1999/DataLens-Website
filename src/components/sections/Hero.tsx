"use client";

import { motion } from "framer-motion";
import { Download, Heart, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 animate-float"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.22 264), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 animate-float"
          style={{
            background:
              "radial-gradient(circle, oklch(0.70 0.18 290), transparent 70%)",
            filter: "blur(60px)",
            animationDelay: "-3s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.60 0.20 240), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge
            variant="outline"
            className="border-primary/40 bg-primary/10 text-primary px-4 py-1.5 text-sm"
          >
            ✦ Free & Open Source
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none"
        >
          See your data
          <br />
          <span className="shimmer-text">crystal clear.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          DataLens transforms the way you explore and understand your data.
          Powerful analysis, beautiful visualizations, and a seamless
          workflow — completely free.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#download"
            className={cn(buttonVariants({ size: "lg" }), "gap-2 text-base px-8 h-12 glow-primary")}
          >
            <Download className="w-5 h-5" />
            Download Free
          </a>
          <a
            href="#donate"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 text-base px-8 h-12 border-primary/30 hover:border-primary/60 hover:bg-primary/10"
            )}
          >
            <Heart className="w-5 h-5 text-pink-400" />
            Support the Project
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-sm text-muted-foreground"
        >
          No account required. No paywall. No strings attached.
        </motion.p>

        {/* App screenshot placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-4xl mt-8"
        >
          <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl shadow-primary/10">
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-white/3">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="flex-1 mx-4 h-6 rounded bg-white/5 flex items-center px-3">
                <span className="text-xs text-muted-foreground/60">
                  DataLens — v1.0
                </span>
              </div>
            </div>

            {/* Placeholder screenshot area */}
            <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 via-background to-purple-900/10 flex flex-col items-center justify-center gap-4 p-12">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-primary text-2xl font-bold">DL</span>
              </div>
              <p className="text-muted-foreground text-sm">
                App screenshot coming soon
              </p>
              <div className="grid grid-cols-3 gap-3 w-full max-w-md opacity-30">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-16 rounded-lg bg-primary/20 border border-primary/10"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Glow under screenshot */}
          <div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-24 opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.65 0.22 264), transparent 70%)",
              filter: "blur(20px)",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
