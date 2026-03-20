const tickerItems = [
  "Handcrafted Daily",
  "Premium Ingredients",
  "20+ Locations",
  "Born in Chino Hills",
  "Asian-Inspired Innovation",
  "Instagram's Favorite Dessert",
];

export default function TrustTicker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <section
      className="relative w-full overflow-hidden py-5"
      style={{ background: "var(--gradient-purple-fade)" }}
      aria-label="Brand highlights"
    >
      {/* Screen reader text */}
      <p className="sr-only">
        {tickerItems.join(". ")}.
      </p>

      {/* Scrolling ticker */}
      <div className="ticker-container" aria-hidden="true">
        <div className="animate-ticker flex whitespace-nowrap">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center mx-6 text-cream/90 text-sm font-medium tracking-[0.15em] uppercase font-body"
            >
              {item}
              <span className="ml-12 text-gold/60 text-xs">&#9670;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
