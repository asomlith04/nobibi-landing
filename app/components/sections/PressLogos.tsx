import AnimatedReveal from "@/app/components/ui/AnimatedReveal";

const pressQuotes = [
  {
    quote: "Nobibi focuses on artisanal, visually appealing treats.",
    source: "What Now",
  },
  {
    quote: "A dessert chain known for its visually stunning and Instagram-friendly treats.",
    source: "Hoodline",
  },
];

const pressNames = [
  "Eater San Diego",
  "What Now OC",
  "What Now LA",
  "What Now SD",
  "Hoodline",
];

export default function PressLogos() {
  return (
    <section
      className="relative py-20 md:py-28 bg-cream"
      aria-label="Press mentions"
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Press logos */}
        <AnimatedReveal className="mb-12">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {pressNames.map((name) => (
              <span
                key={name}
                className="font-display text-sm md:text-base font-semibold text-text-muted/40 uppercase tracking-[0.1em] hover:text-purple/60 transition-colors duration-300"
              >
                {name}
              </span>
            ))}
          </div>
        </AnimatedReveal>

        {/* Pull quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {pressQuotes.map((item, i) => (
            <AnimatedReveal key={i} delay={i * 0.15}>
              <div className="glass p-8 text-center">
                <blockquote className="font-body text-body text-text-primary italic mb-4 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <cite className="font-body text-caption text-purple/60 not-italic font-medium uppercase tracking-wide">
                  &mdash; {item.source}
                </cite>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
