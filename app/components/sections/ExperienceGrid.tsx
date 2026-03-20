"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/app/lib/animations";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

const images = [
  {
    src: "/images/products/dream-cloud.jpg",
    alt: "Dream Cloud — soft serve ice cream surrounded by a cloud of pink cotton candy, topped with Pocky sticks and rock candy",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/experience/store-san-diego.jpg",
    alt: "Interior of Nobibi San Diego boutique with modern decor and Nobibi signage",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/experience/mini-cloud.png",
    alt: "Mini Cloud ice cream — soft serve with cotton candy and dried strawberry topping",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/experience/store-chino-hills.jpg",
    alt: "Exterior of the original Nobibi Chino Hills location with customers enjoying desserts",
    className: "col-span-2 md:col-span-1 row-span-1 md:row-span-2",
  },
  {
    src: "/images/experience/store-claremont.jpg",
    alt: "Nobibi Claremont storefront — a welcoming dessert boutique in the Village",
    className: "col-span-2 md:col-span-1 row-span-1",
  },
];

export default function ExperienceGrid() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 bg-cream overflow-hidden"
      aria-label="The Nobibi Experience"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header — left-aligned for editorial feel */}
        <AnimatedReveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="font-body text-caption uppercase tracking-[0.2em] text-purple/60 font-medium block mb-4">
              The Experience
            </span>
            <h2 className="font-display text-section text-text-primary max-w-lg">
              More Than Just Dessert
            </h2>
          </div>
          <p className="font-body text-body text-text-muted max-w-sm">
            Every visit is a moment worth sharing. The colors, the craft, the community.
          </p>
        </AnimatedReveal>

        {/* Asymmetric grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5"
          style={{ gridAutoRows: "200px" }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={
                  i === 0
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, 25vw"
                }
                loading="lazy"
              />
              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Label on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-white text-sm font-medium drop-shadow-lg">{img.alt.split(" — ")[0]}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Founder quote — offset to break the grid */}
        <AnimatedReveal className="mt-16 md:mt-20 md:ml-[15%] max-w-2xl" delay={0.3}>
          <div className="glass p-8 md:p-12 relative">
            <svg
              className="absolute top-6 left-6 w-10 h-10 text-purple/10"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
            </svg>
            <blockquote className="font-display text-xl md:text-2xl text-text-primary leading-relaxed italic mb-6 pl-6 md:pl-10">
              Dessert would be pointless without people to share it with. Being sweet is our love language.
            </blockquote>
            <cite className="font-body text-caption text-text-muted not-italic font-medium tracking-wide pl-6 md:pl-10 block">
              &mdash; Shirley Shinn, Founder
            </cite>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
