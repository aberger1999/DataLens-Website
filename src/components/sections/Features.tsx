"use client";

import { motion, type Variants } from "framer-motion";
import {
  BarChart3,
  Zap,
  Filter,
  Table2,
  Layers,
  Search,
  SlidersHorizontal,
  FileDown,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Rich Visualizations",
    description:
      "Charts, graphs, heatmaps, and more — rendered live as you explore your data.",
    size: "lg",
    gradient: "from-primary/20 to-purple-600/10",
  },
  {
    icon: Zap,
    title: "Blazing Fast",
    description: "Handles large datasets without breaking a sweat.",
    size: "sm",
    gradient: "from-yellow-500/15 to-orange-500/5",
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description: "Drill into exactly the data you need with intuitive filters.",
    size: "sm",
    gradient: "from-blue-500/15 to-cyan-500/5",
  },
  {
    icon: Table2,
    title: "Table & Grid View",
    description:
      "Spreadsheet-style editing and viewing with powerful sorting and inline editing.",
    size: "lg",
    gradient: "from-emerald-500/15 to-teal-500/5",
  },
  {
    icon: Search,
    title: "Instant Search",
    description: "Find any record across millions of rows in milliseconds.",
    size: "sm",
    gradient: "from-pink-500/15 to-rose-500/5",
  },
  {
    icon: Layers,
    title: "Multi-Source",
    description: "Connect CSVs, databases, APIs, and more.",
    size: "sm",
    gradient: "from-violet-500/15 to-purple-500/5",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Pipelines",
    description:
      "Build reusable data transformation pipelines with a visual editor.",
    size: "lg",
    gradient: "from-primary/15 to-blue-500/5",
  },
  {
    icon: FileDown,
    title: "Export Anywhere",
    description: "Export to CSV, Excel, JSON, PDF, and more.",
    size: "sm",
    gradient: "from-amber-500/15 to-yellow-500/5",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Everything you need to
            <br />
            <span className="shimmer-text">understand your data</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            DataLens brings professional-grade data tools to everyone, without
            the enterprise price tag.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`glass rounded-2xl p-6 border border-white/8 cursor-default group
                  ${feature.size === "lg" && i % 3 === 0 ? "lg:col-span-2" : ""}
                `}
              >
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 border border-white/10 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
