export default function Marquee() {
  const words = [
    "Strength",
    "Discipline",
    "Community",
    "Transformation",
    "Performance",
    "Recovery",
    "Nutrition",
    "Mindset",
  ];
  const strip = [...words, ...words, ...words];
  return (
    <section
      aria-hidden="true"
      className="relative py-8 sm:py-10 border-y border-white/5 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="flex whitespace-nowrap animate-marquee will-change-transform">
        {strip.map((w, i) => (
          <span
            key={i}
            className="display uppercase text-4xl sm:text-6xl font-semibold px-8 flex items-center gap-8 text-white/[0.08]"
          >
            {w}
            <span className="text-[#CCFF00]/60 text-2xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
