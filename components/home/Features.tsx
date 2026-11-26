const FEATURES = [
  {
    title: "Master stylists",
    text: "Every appointment is led by a specialist with years of training and a signature eye.",
  },
  {
    title: "Premium products",
    text: "We use long-wear, cruelty-free formulas from the world's most respected houses.",
  },
  {
    title: "Unhurried rituals",
    text: "Sessions are never rushed. Arrive, unwind and leave feeling restored.",
  },
];

export function Features() {
  return (
    <section className="border-b border-ink/10 bg-cream">
      <ul className="mx-auto grid max-w-6xl gap-px bg-ink/10 px-0 sm:grid-cols-3 sm:px-8">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="bg-cream px-6 py-10 text-center sm:px-8">
            <h3 className="font-serif text-xl text-ink">{feature.title}</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-stone">{feature.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
