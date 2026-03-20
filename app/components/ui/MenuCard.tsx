"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/app/lib/animations";
import Badge from "./Badge";

interface MenuCardProps {
  name: string;
  description: string;
  badge: string;
  image: string;
  index: number;
  horizontal?: boolean;
}

export default function MenuCard({
  name,
  description,
  badge,
  image,
  horizontal = false,
}: MenuCardProps) {
  if (horizontal) {
    return (
      <motion.article
        variants={fadeUp}
        className="card-tilt glass group relative flex flex-col sm:flex-row items-center overflow-hidden"
        style={{ borderRadius: "var(--glass-radius)" }}
      >
        <div className="absolute top-4 right-4 z-10">
          <Badge label={badge} />
        </div>

        <div className="relative w-full sm:w-56 h-48 flex-shrink-0 overflow-hidden bg-gradient-to-br from-blush/30 to-pink-soft/20">
          <Image
            src={image}
            alt={`${name} — Nobibi signature dessert`}
            fill
            className="card-image object-cover drop-shadow-lg"
            sizes="224px"
          />
        </div>

        <div className="p-6 flex flex-col gap-2">
          <h3 className="font-display text-product text-text-primary">{name}</h3>
          <p className="text-caption text-text-muted leading-relaxed">
            {description}
          </p>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={fadeUp}
      className="card-tilt glass group relative flex flex-col overflow-hidden"
      style={{ borderRadius: "var(--glass-radius)" }}
    >
      <div className="absolute top-4 right-4 z-10">
        <Badge label={badge} />
      </div>

      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-blush/30 to-pink-soft/20">
        <Image
          src={image}
          alt={`${name} — Nobibi signature dessert`}
          fill
          className="card-image object-cover drop-shadow-lg"
          sizes="(max-width: 768px) 85vw, 400px"
        />
      </div>

      <div className="p-5 flex flex-col gap-1.5">
        <h3 className="font-display text-product text-text-primary">{name}</h3>
        <p className="text-caption text-text-muted leading-relaxed">
          {description}
        </p>
      </div>
    </motion.article>
  );
}
