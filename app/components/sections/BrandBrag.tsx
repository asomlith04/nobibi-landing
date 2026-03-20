"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, heroStagger } from "@/app/lib/animations";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? (
        <CountUp target={target} />
      ) : (
        "0"
      )}
      {suffix}
    </span>
  );
}

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Use requestAnimationFrame for counting
  if (typeof window !== "undefined" && ref.current === null) {
    // Will be set on mount
  }

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <InnerCount target={target} />
    </motion.span>
  );
}

function InnerCount({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    const duration = 2000;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        ref.current = requestAnimationFrame(tick);
      }
    }

    ref.current = requestAnimationFrame(tick);
    return () => {
      if (ref.current) cancelAnimationFrame(ref.current);
    };
  }, [target]);

  return <>{count.toLocaleString()}</>;
}


const stats = [
  { value: 20, suffix: "+", label: "Locations" },
  { value: 150, suffix: "K+", label: "Instagram Followers" },
  { value: 500, suffix: "K+", label: "Desserts Served" },
  { value: 4.8, suffix: "★", label: "Average Rating" },
];

const pressNames = [
  "Eater San Diego",
  "What Now OC",
  "What Now LA",
  "Hoodline",
  "Fox 5 San Diego",
];

export default function BrandBrag() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "var(--gradient-purple-fade)" }}
      aria-label="Brand stats and press"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Stats row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 mb-20"
          variants={heroStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="text-center"
            >
              <span className="font-display font-bold text-cream block leading-none mb-2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                <AnimatedCounter target={typeof stat.value === "number" ? stat.value : 0} suffix={stat.suffix} />
              </span>
              <span className="font-body text-caption text-cream/50 uppercase tracking-[0.15em] font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Press mentions */}
        <AnimatedReveal className="text-center">
          <span className="font-body text-caption uppercase tracking-[0.2em] text-cream/40 font-medium block mb-8">
            As Featured In
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {pressNames.map((name) => (
              <span
                key={name}
                className="font-display text-sm md:text-base font-semibold text-cream/25 uppercase tracking-[0.1em] hover:text-cream/50 transition-colors duration-300"
              >
                {name}
              </span>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
