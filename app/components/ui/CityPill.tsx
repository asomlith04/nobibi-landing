"use client";

import { motion } from "framer-motion";
import { pillItem } from "@/app/lib/animations";

interface CityPillProps {
  city: string;
  onClick: (city: string) => void;
  isActive?: boolean;
}

export default function CityPill({ city, onClick, isActive }: CityPillProps) {
  return (
    <motion.button
      variants={pillItem}
      onClick={() => onClick(city)}
      className={`px-5 py-2 rounded-full text-caption font-medium transition-all duration-300 cursor-pointer border ${
        isActive
          ? "bg-purple text-white border-purple shadow-[var(--shadow-card-hover)]"
          : "bg-white/60 text-text-primary border-purple/15 hover:bg-purple/5 hover:border-purple/30"
      }`}
    >
      {city}
    </motion.button>
  );
}
