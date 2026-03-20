"use client";

import { motion } from "framer-motion";
import { cardStagger, fadeUp } from "@/app/lib/animations";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

const testimonials = [
  {
    quote: "The Dream Cloud literally made me gasp. Cotton candy, ice cream, rock candy — it's like eating a work of art. I drove 45 minutes and would do it again tomorrow.",
    name: "Jessica L.",
    location: "Irvine, CA",
    stars: 5,
  },
  {
    quote: "Nobibi is the only dessert spot my friends and I agree on. The Ninja cone is insane, and the vibes inside are so cute. Every visit is content.",
    name: "David K.",
    location: "Brea, CA",
    stars: 5,
  },
  {
    quote: "I signed up for the newsletter for the 15% off and now I actually look forward to their emails. Found out about the gold flake cone before anyone in my group chat.",
    name: "Mia T.",
    location: "San Diego, CA",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative py-24 md:py-32 bg-cream"
      aria-label="Customer testimonials"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedReveal className="text-center mb-16">
          <span className="font-body text-caption uppercase tracking-[0.2em] text-purple/60 font-medium block mb-4">
            Real Talk
          </span>
          <h2 className="font-display text-section text-text-primary">
            What People Are Saying
          </h2>
        </AnimatedReveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="glass p-8 flex flex-col justify-between"
            >
              {/* Stars */}
              <div className="mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-gold text-lg" aria-hidden="true">★</span>
                ))}
                <span className="sr-only">{t.stars} out of 5 stars</span>
              </div>

              <blockquote className="font-body text-body text-text-primary leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="border-t border-purple/10 pt-4">
                <p className="font-display text-sm font-semibold text-text-primary">
                  {t.name}
                </p>
                <p className="font-body text-caption text-text-muted">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
