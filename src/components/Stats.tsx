"use client";

const STATS = [
  { value: "200", suffix: "+", label: "مشروع منجز بنجاح" },
  { value: "15", suffix: "+", label: "عاماً من الخبرة" },
  { value: "50", suffix: "+", label: "جهة وشريك استراتيجي" },
  { value: "04", suffix: "", label: "درجة التصنيف الرسمية" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-[var(--accent)] relative border-y-4 border-[var(--secondary)]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-x-reverse divide-white/20">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-black text-white mb-3">
                {stat.value}<span className="text-[var(--secondary)]">{stat.suffix}</span>
              </div>
              <div className="text-white/90 text-sm font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
