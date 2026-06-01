export default function Home() {
  const faqs = [
    {
      q: "What data sources does the optimizer use?",
      a: "We analyze real-time foot traffic patterns, local weather forecasts, upcoming events, permit zones, and nearby competitor positions to score each potential location."
    },
    {
      q: "How often are location recommendations updated?",
      a: "Recommendations refresh every morning by 6 AM so you can plan your day before hitting the road. You can also trigger a manual refresh anytime from the dashboard."
    },
    {
      q: "Can I manage multiple trucks in a fleet?",
      a: "Yes. The $13/mo plan covers up to 5 trucks. Each truck gets its own daily recommendation feed and the map dashboard shows all trucks simultaneously."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For food truck owners &amp; fleet operators
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Find Your Most Profitable<br />Food Truck Locations
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Stop guessing where to park. Get daily AI-powered location recommendations based on foot traffic, weather, local events, and competitor positions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Optimizing — $13/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-4xl font-bold text-white mb-1">$13<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to maximize daily revenue</p>
          <ul className="space-y-3 mb-8">
            {[
              "Daily location recommendations",
              "Interactive map dashboard",
              "Weather & event integration",
              "Competitor tracking",
              "Up to 5 trucks per account",
              "6 AM morning briefing emails"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
