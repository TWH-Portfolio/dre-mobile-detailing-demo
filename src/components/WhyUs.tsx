const reasons = [
  {
    stat: '100%',
    label: 'Mobile',
    detail: 'We come to your home, office, or anywhere on Oahu. No drop-offs, no waiting rooms.',
  },
  {
    stat: '5★',
    label: 'Google Rated',
    detail: 'Consistent five-star reviews from vehicle owners across the island.',
  },
  {
    stat: 'Pro',
    label: 'Grade Products',
    detail: 'Commercial-grade coatings and compounds. The same products used by certified coating studios.',
  },
  {
    stat: 'Oahu',
    label: 'Local',
    detail: 'Based in Honolulu, serving the entire island. We know what Hawaiian sun does to paint.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: image */}
          <div className="relative overflow-hidden rounded-md">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80&auto=format"
              alt="Detailing professional applying ceramic coating"
              className="h-full w-full object-cover"
              width={800}
              height={600}
              loading="lazy"
            />
            <div className="absolute inset-0 border border-border-subtle rounded-md" />
          </div>

          {/* Right: content */}
          <div>
            <p className="section-label mb-4">Why DRE</p>
            <h2 className="font-heading text-h2 font-semibold text-cream">
              The Detail Shop That Comes to You
            </h2>
            <p className="mt-4 font-body text-muted">
              Your vehicle sits in direct Hawaiian sun every day. Salt air, UV exposure, and volcanic
              dust break down unprotected paint. DRE delivers professional-grade protection without
              disrupting your schedule.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {reasons.map((r) => (
                <div key={r.label} className="border-l border-gold/30 pl-4">
                  <p className="font-heading text-2xl font-bold text-gold">{r.stat}</p>
                  <p className="font-body text-sm font-medium uppercase tracking-wide text-cream">
                    {r.label}
                  </p>
                  <p className="mt-1 font-body text-xs text-muted">{r.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
