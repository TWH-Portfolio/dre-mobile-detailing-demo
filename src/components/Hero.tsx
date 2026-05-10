export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=1920&q=80&auto=format"
          alt="Premium ceramic coating on dark vehicle"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/60 to-bg" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="section-label mb-6">Mobile Auto Detailing, Oahu</p>
        <h1 className="font-heading text-hero font-bold text-cream">
          Protection Your
          <br />
          <span className="text-gold">Paint Deserves</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-body text-lg text-muted">
          Ceramic coating, paint correction, and full interior restoration.
          Professional-grade results delivered to your driveway.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-sm bg-gold px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-bg transition-all hover:bg-gold-hover hover:shadow-glow"
          >
            Get a Quote
          </a>
          <a
            href="tel:8082710578"
            className="rounded-sm border border-gold px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-gold transition-all hover:bg-gold-subtle"
          >
            (808) 271-0578
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-12 w-px bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  )
}
