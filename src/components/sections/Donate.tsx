"use client";

import { motion } from "framer-motion";
import { Heart, Coffee, Star, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tiers = [
  {
    icon: Coffee,
    label: "Buy me a coffee",
    amount: "$5",
    description: "Fuels a late-night coding session.",
    color: "from-amber-500/20 to-yellow-500/5",
    border: "hover:border-amber-500/40",
  },
  {
    icon: Star,
    label: "Supporter",
    amount: "$15",
    description: "Helps cover hosting and dev tools.",
    color: "from-primary/20 to-blue-500/5",
    border: "hover:border-primary/40",
    featured: true,
  },
  {
    icon: Rocket,
    label: "Champion",
    amount: "$50",
    description: "Directly funds new features.",
    color: "from-purple-500/20 to-violet-500/5",
    border: "hover:border-purple-500/40",
  },
];

export function Donate() {
  return (
    <section id="donate" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            <p className="text-pink-400 text-sm font-medium tracking-widest uppercase">
              Support DataLens
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            DataLens is free. <br />
            <span className="shimmer-text">Keep it that way.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            DataLens will always be free to use — no paywalls, no forced
            accounts. If it&apos;s helped you, a small donation goes a long way
            toward keeping development alive.
          </p>
        </motion.div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {tiers.map((tier, i) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className={`relative glass border rounded-2xl p-8 flex flex-col items-center gap-4 text-center transition-all duration-200 ${
                  tier.border
                } ${tier.featured ? "border-primary/40 shadow-lg shadow-primary/10" : "border-white/8"}`}
              >
                {tier.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3">
                    Most Popular
                  </Badge>
                )}

                <div
                  className={`p-4 rounded-2xl bg-gradient-to-br ${tier.color} border border-white/10`}
                >
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <div>
                  <p className="text-3xl font-bold">{tier.amount}</p>
                  <p className="font-semibold mt-1">{tier.label}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <Button
                  variant={tier.featured ? "default" : "outline"}
                  className={`w-full mt-2 gap-2 ${
                    !tier.featured ? "border-white/10 hover:bg-white/5" : "glow-primary"
                  }`}
                >
                  <Heart className="w-4 h-4" />
                  Donate {tier.amount}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Custom amount */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm mb-4">
            Or choose your own amount
          </p>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-primary/30 hover:border-primary/60 hover:bg-primary/10"
          >
            <Heart className="w-4 h-4 text-pink-400" />
            Custom Donation
          </Button>
          <p className="text-xs text-muted-foreground mt-6 max-w-md mx-auto">
            Donations are processed securely via [payment provider TBD].
            DataLens is an independent project, not a nonprofit — donations are
            not tax-deductible.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
