"use client";

import { motion } from "framer-motion";
import { cardStagger, fadeUp } from "@/app/lib/animations";
import MenuCard from "@/app/components/ui/MenuCard";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

const products = [
  {
    name: "Dream Cloud",
    description: "Soft serve floating on cotton candy with Pocky and rock candy",
    badge: "Fan Favorite",
    image: "/images/products/dream-cloud.jpg",
  },
  {
    name: "Ninja",
    description: "Activated charcoal & black sesame cone",
    badge: "Bold & Dark",
    image: "/images/products/ninja.png",
  },
  {
    name: "D'Or",
    description: "24K gold flake soft serve",
    badge: "Luxury",
    image: "/images/products/dor.png",
  },
  {
    name: "S'more",
    description: "Popcorn + toasted marshmallow cone",
    badge: "Crowd Pleaser",
    image: "/images/products/smore.png",
  },
  {
    name: "Fruity Parfait",
    description: "Ice cream, crystal boba, strawberries, cornflakes",
    badge: "Seasonal",
    image: "/images/products/fruity-parfait.png",
  },
  {
    name: "Brown Sugar Boba Milk",
    description: "Roasted boba in fresh milk with brown sugar swirl",
    badge: "Best Seller",
    image: "/images/products/brown-sugar-boba.png",
  },
];

export default function MenuShowcase() {
  return (
    <section
      id="menu"
      className="relative py-24 md:py-32 bg-gradient-to-b from-cream via-blush/20 to-cream"
      aria-label="Signature menu"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <AnimatedReveal className="text-center mb-16">
          <span className="font-body text-caption uppercase tracking-[0.2em] text-purple/60 font-medium block mb-4">
            Our Signatures
          </span>
          <h2 className="font-display text-section text-text-primary">
            Crafted to Be Craved
          </h2>
        </AnimatedReveal>

        {/* Bento grid — asymmetric layout */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6"
          style={{ gridAutoRows: "minmax(0, 1fr)" }}
          variants={cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Hero card — large, left column */}
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-5 lg:row-span-2">
            <div className="h-full [&>article]:h-full">
              <MenuCard {...products[0]} index={0} />
            </div>
          </motion.div>

          {/* Right column cards */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <MenuCard {...products[1]} index={1} />
          </motion.div>
          <motion.div variants={fadeUp} className="lg:col-span-4">
            <MenuCard {...products[2]} index={2} />
          </motion.div>
          <motion.div variants={fadeUp} className="lg:col-span-4">
            <MenuCard {...products[3]} index={3} />
          </motion.div>
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <MenuCard {...products[4]} index={4} />
          </motion.div>

          {/* Bottom wide card — horizontal layout */}
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-12">
            <MenuCard {...products[5]} index={5} horizontal />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
