const LOGOS_ROW1 = [
  "M-PESA Daraja", "Africa's Talking", "Safaricom", "AWS",
  "PostgreSQL", "Redis", "Django", "React",
];
const LOGOS_ROW2 = [
  "Kubernetes", "Terraform", "Docker", "Next.js",
  "TensorFlow", "FastAPI", "TypeScript", "Python",
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    /*
     * w-full  — binds the row to the viewport width so it never exceeds it.
     * overflow-hidden — secondary clip in case section boundary isn't enough.
     * The animated child is allowed to be wider than the parent; the parent
     * clips it. This is the standard marquee pattern.
     */
    <div className="w-full overflow-hidden">
      <div
        className={`flex w-max gap-6 sm:gap-8 md:gap-10 ${
          reverse ? "animate-marquee-right" : "animate-marquee-left"
        }`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-sans text-base sm:text-xl md:text-2xl font-bold text-bb-dark-surface"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <section className="w-full overflow-hidden py-8 sm:py-10 space-y-3 sm:space-y-4 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-label font-sans font-medium tracking-[3px] uppercase text-bb-forest mb-4 block">
          Trusted integrations &amp; stack
        </span>
      </div>

      <MarqueeRow items={LOGOS_ROW1} />
      <MarqueeRow items={LOGOS_ROW2} reverse />
    </section>
  );
}