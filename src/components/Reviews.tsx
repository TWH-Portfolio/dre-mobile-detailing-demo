const reviews = [
  {
    name: 'Marcus K.',
    text: 'Had my truck ceramic coated by DRE. They came to my house in Kailua and the results are incredible. Water just beads right off. Worth every dollar.',
    vehicle: '2022 Toyota Tacoma',
  },
  {
    name: 'Tina L.',
    text: 'The interior detail brought my car back to life. They got stains out of my seats I thought were permanent. Professional and on time.',
    vehicle: '2019 Honda CR-V',
  },
  {
    name: 'Jason R.',
    text: 'Paint correction removed years of swirl marks from my black paint. It looks better than the day I bought it. These guys know their craft.',
    vehicle: '2021 BMW 3 Series',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="section-label mb-4">Client Reviews</p>
          <h2 className="font-heading text-h2 font-semibold text-cream">
            Trusted by Vehicle Owners Across Oahu
          </h2>
          <div className="gold-divider mx-auto mt-6 w-24" />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-md border border-border-subtle bg-surface-raised p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 font-body text-sm leading-relaxed text-cream/90">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="font-body text-sm font-medium text-cream">{review.name}</p>
                <p className="font-body text-xs text-muted">{review.vehicle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
