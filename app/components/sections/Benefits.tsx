"use client";

import { motion } from "framer-motion";
import { cardStagger, fadeUp } from "@/app/lib/animations";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

const benefits = [
  {
    icon: "🍦",
    title: "New Flavor Alerts",
    description: "Be the first to taste our seasonal and limited-edition creations before anyone else.",
  },
  {
    icon: "🏷️",
    title: "Exclusive Deals",
    description: "Subscriber-only discounts, birthday treats, and surprise drops straight to your inbox.",
  },
  {
    icon: "📍",
    title: "Grand Opening Invites",
    description: "Get early access to new location launches with free samples and giveaways.",
  },
  {
    icon: "🎂",
    title: "Birthday Surprise",
    description: "A special gift waiting for you every year on your birthday. Because you deserve it.",
  },
];

export default function Benefits() {
  return (
    <section
      className="relative py-24 md:py-32 bg-gradient-to-b from-cream to-blush/20"
      aria-label="Newsletter benefits"
    >
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedReveal className="text-center mb-16">
          <span className="font-body text-caption uppercase tracking-[0.2em] text-purple/60 font-medium block mb-4">
            Why Join?
          </span>
          <h2 className="font-display text-section text-text-primary">
            The Sweet Perks
          </h2>
        </AnimatedReveal>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {benefits.map((b) => (
            <motion.div
              key={b.title}
              variants={fadeUp}
              className="glass p-8 flex gap-5 items-start hover:shadow-[var(--glass-shadow-hover)] transition-shadow duration-300"
            >
              <span className="text-3xl flex-shrink-0 mt-1" role="img" aria-hidden="true">
                {b.icon}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-text-primary mb-2">
                  {b.title}
                </h3>
                <p className="font-body text-caption text-text-muted leading-relaxed">
                  {b.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
