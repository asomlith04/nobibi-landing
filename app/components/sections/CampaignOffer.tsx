"use client";

import { motion } from "framer-motion";
import { heroStagger, fadeUp, scaleUp } from "@/app/lib/animations";

export default function CampaignOffer() {
  return (
    <section
      id="offer"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "var(--gradient-purple-fade)" }}
      aria-label="Newsletter offer"
    >
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/[0.03]" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-white/[0.04]" />

      <motion.div
        className="relative max-w-4xl mx-auto px-6 text-center"
        variants={heroStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span
          variants={fadeUp}
          className="inline-block font-body text-caption uppercase tracking-[0.25em] text-gold/80 font-medium mb-6"
        >
          Exclusive Offer
        </motion.span>

        <motion.div variants={scaleUp} className="mb-8">
          <span
            className="font-display font-bold text-cream block leading-none"
            style={{ fontSize: "clamp(4rem, 12vw, 10rem)" }}
          >
            15% OFF
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-display text-2xl md:text-4xl text-cream/90 font-bold mb-4 leading-tight"
        >
          Your First Visit
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="font-body text-body text-cream/60 max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Sign up for the Nobibi newsletter and get 15% off your next order.
          Be the first to know about new flavors, limited drops, and secret menu items.
        </motion.p>

        <motion.a
          variants={fadeUp}
          href="#signup"
          className="inline-flex items-center px-10 py-4 rounded-[var(--glass-radius-sm)] bg-gold text-charcoal font-display font-semibold text-lg hover:bg-champagne hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_8px_30px_rgba(212,168,83,0.3)]"
        >
          Claim Your 15% Off
        </motion.a>
      </motion.div>
    </section>
  );
}
