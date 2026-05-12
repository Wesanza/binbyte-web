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
    <div className="marquee-group flex overflow-hidden z-10 max-w-7xl mx-auto">
      <div
        className={`flex shrink-0 gap-10 ${reverse ? "animate-marquee-right" : "animate-marquee-left"}`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-mono text-2xl font-bold text-bb-dark-surface"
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
    <section
      className="overflow-hidden py-10 space-y-4  bg-background"

    >
      <div className="max-w-7xl mx-auto">

        <span className="text-label font-mono font-medium tracking-[3px] uppercase text-bb-forest mb-4 block">
                Trusted integrations & stack
        </span>
      </div>


      <MarqueeRow items={LOGOS_ROW1} />
      <MarqueeRow items={LOGOS_ROW2} reverse />
    </section>
  );
}