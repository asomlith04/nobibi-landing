"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { fadeUp, pillStagger } from "@/app/lib/animations";
import AnimatedReveal from "@/app/components/ui/AnimatedReveal";
import CityPill from "@/app/components/ui/CityPill";
import locations from "@/app/lib/locations.json";

const cities = [...new Set(locations.map((l) => l.city))];

export default function LocationFinder() {
  const [query, setQuery] = useState("");
  const [activeCity, setActiveCity] = useState<string | null>(null);

  const filteredLocations = useMemo(() => {
    const search = activeCity || query;
    if (!search) return [];
    const lower = search.toLowerCase();
    return locations.filter(
      (l) =>
        l.city.toLowerCase().includes(lower) ||
        l.zip.includes(lower) ||
        l.address.toLowerCase().includes(lower)
    );
  }, [query, activeCity]);

  const handleCityClick = (city: string) => {
    setActiveCity(city === activeCity ? null : city);
    setQuery(city === activeCity ? "" : city);
  };

  const handleInputChange = (value: string) => {
    setQuery(value);
    setActiveCity(null);
  };

  return (
    <section
      id="locations"
      className="relative py-24 md:py-32 bg-gradient-to-b from-cream to-blush/30"
      aria-label="Find a location"
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Header */}
        <AnimatedReveal>
          <h2 className="font-display text-section text-text-primary mb-4">
            Find Your Nobibi
          </h2>
          <p className="font-body text-body text-text-muted mb-10">
            20+ locations across Southern California and growing
          </p>
        </AnimatedReveal>

        {/* Search input */}
        <AnimatedReveal delay={0.2}>
          <div className="relative max-w-md mx-auto mb-8">
            <input
              type="text"
              value={query}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Enter zip code or city..."
              className="w-full px-6 py-4 rounded-[var(--glass-radius)] bg-white/80 border border-purple/10 text-text-primary font-body text-body placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-purple/30 focus:border-purple/30 transition-all duration-300 animate-pulse-glow"
              style={{ boxShadow: "var(--shadow-input)" }}
              aria-label="Search by zip code or city name"
            />
            <button
              onClick={() => {}}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-[var(--glass-radius-sm)] bg-purple text-white text-sm font-medium hover:bg-plum transition-colors duration-200 cursor-pointer"
              aria-label="Search locations"
            >
              Search
            </button>
          </div>
        </AnimatedReveal>

        {/* City pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={pillStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {cities.map((city) => (
            <CityPill
              key={city}
              city={city}
              onClick={handleCityClick}
              isActive={activeCity === city}
            />
          ))}
        </motion.div>

        {/* Results */}
        {filteredLocations.length > 0 && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredLocations.map((loc) => (
              <div
                key={loc.id}
                className="glass p-6 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {loc.name}
                  </h3>
                  <p className="font-body text-caption text-text-muted mt-1">
                    {loc.address}
                  </p>
                  <p className="font-body text-caption text-text-muted">
                    {loc.hours}
                  </p>
                </div>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--glass-radius-sm)] bg-purple text-white text-sm font-medium hover:bg-plum transition-colors duration-200 whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Directions
                </a>
              </div>
            ))}
          </motion.div>
        )}

        {query && filteredLocations.length === 0 && (
          <p className="font-body text-body text-text-muted">
            No locations found. Try a different search.
          </p>
        )}
      </div>
    </section>
  );
}
