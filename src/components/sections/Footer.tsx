"use client";

import { motion } from "framer-motion";
import { Code2, MessageCircle, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const links = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Screenshots", href: "#screenshots" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Download", href: "#download" },
  ],
  Community: [
    { label: "GitHub", href: "#" },
    { label: "Discord", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Legal: [
    { label: "License", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16"
        >
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-bold text-sm">DL</span>
              </div>
              <span className="font-semibold text-lg tracking-tight">
                DataLens
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A free, powerful data exploration and visualization tool. Built
              for analysts, developers, and curious minds.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="p-2 rounded-lg glass border border-white/8 hover:border-primary/30 hover:bg-primary/10 transition-all"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg glass border border-white/8 hover:border-primary/30 hover:bg-primary/10 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold mb-4">{category}</h4>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <Separator className="bg-border/50 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DataLens. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with{" "}
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" /> by
            the DataLens team.
          </p>
        </div>
      </div>
    </footer>
  );
}
