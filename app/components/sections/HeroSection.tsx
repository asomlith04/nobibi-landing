"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence, MotionConfig } from "framer-motion";
import { heroStagger, fadeUp, scaleUp, slideUp } from "@/app/lib/animations";
import Button from "@/app/components/ui/Button";

const products = [
  { name: "Dream Cloud", image: "/images/products/dream-cloud.jpg" },
  { name: "Ninja Charcoal", image: "/images/products/ninja.png" },
  { name: "D'Or Gold Flake", image: "/images/products/dor.png" },
  { name: "S'more Cone", image: "/images/products/smore.png" },
  { name: "Fruity Parfait", image: "/images/products/fruity-parfait.png" },
  { name: "Brown Sugar Boba", image: "/images/products/brown-sugar-boba.png" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const productY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Background gradient layer */}
        <motion.div
          className="absolute inset-0 animate-gradient"
          style={{
            background: "var(--gradient-hero)",
            backgroundSize: "200% 200%",
            y: bgY,
          }}
        />

        {/* Oversized background typography */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{ y: textY, zIndex: 1 }}
        >
          <h2
            className="font-display font-bold text-purple/[0.06] leading-none tracking-tighter text-center"
            style={{ fontSize: "clamp(5rem, 18vw, 20rem)" }}
            aria-hidden="true"
          >
            DREAM.
            <br />
            CRAFT.
            <br />
            INDULGE.
          </h2>
        </motion.div>

        {/* Product + Content */}
        <motion.div
          className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-12"
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          style={{ y: productY }}
        >
          {/* Logo mark */}
          <motion.div variants={fadeUp} className="mb-6">
            <span className="font-display text-lg tracking-[0.3em] uppercase text-purple/60 font-semibold">
              Nobibi
            </span>
          </motion.div>

          {/* Floating product — synced with name rotation */}
          <motion.div
            variants={scaleUp}
            className="animate-float mb-8"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-blush via-pink-soft to-champagne shadow-[0_20px_60px_rgba(123,45,142,0.15)] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute inset-0 flex items-center justify-center p-4"
                >
                  <Image
                    src={products[current].image}
                    alt={`${products[current].name} — Nobibi signature dessert`}
                    width={320}
                    height={320}
                    priority={current === 0}
                    className="object-contain drop-shadow-2xl max-w-[85%] max-h-[85%]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Dynamic headline — synced with image */}
          <motion.div variants={fadeUp} className="mb-4 h-16 sm:h-20 flex items-center">
            <h1 className="font-display text-hero text-text-primary">
              <span className="sr-only">Featured product: </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="block"
                >
                  {products[current].name}
                </motion.span>
              </AnimatePresence>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="font-body text-body text-text-muted max-w-md mb-10"
          >
            Asian-inspired artisan desserts, handcrafted daily in Southern California.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={slideUp}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button href="#offer" variant="primary" className="w-full sm:w-auto">
              Get 15% Off
            </Button>
            <Button href="#locations" variant="ghost" className="w-full sm:w-auto">
              Find a Location
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none z-20" />
      </section>
    </MotionConfig>
  );
}
