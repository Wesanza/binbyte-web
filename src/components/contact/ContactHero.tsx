export default function ContactHero() {
  return (
    <section
      className="section-px section-pt relative overflow-hidden pb-4 bg-background"
    >

      <div className="relative z-10 mx-auto max-w-7xl">
        <span className="label-eyebrow mb-5 block" style={{ color: "var(--bb-forest)", opacity: 0.7 }}>
          Contact
        </span>

        <div className="max-w-3xl">
          <h1
            className="font-display font-bold text-bb-dark-bg leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            Tell Us What{" "}
            <span className="text-bb-forest">You&apos;re Building</span>.
          </h1>
          <p className="mt-5 max-w-xl text-body-lg leading-relaxed text-bb-charcoal">
            We review every inquiry personally. If we can help, we&apos;ll say so clearly.
            If we can&apos;t, we&apos;ll point you in the right direction.
          </p>
        </div>


      </div>
    </section>
  );
}