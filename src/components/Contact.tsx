import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: info */}
          <div>
            <p className="section-label mb-4">Get Started</p>
            <h2 className="font-heading text-h2 font-semibold text-cream">
              Book Your Detail
            </h2>
            <p className="mt-4 font-body text-muted">
              Ready to protect your investment? Call directly for fastest scheduling, or send us a
              message with your vehicle details and preferred date.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold-subtle">
                  <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-cream">(808) 271-0578</p>
                  <p className="font-body text-xs text-muted">Call or text anytime</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold-subtle">
                  <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-cream">Serving All of Oahu</p>
                  <p className="font-body text-xs text-muted">Honolulu, Kailua, Kapolei, North Shore</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold-subtle">
                  <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-cream">7 Days a Week</p>
                  <p className="font-body text-xs text-muted">Flexible scheduling, early morning available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-md border border-border-subtle bg-surface p-8">
            {submitted ? (
              <div className="flex h-full items-center justify-center text-center">
                <div>
                  <p className="font-heading text-2xl font-semibold text-gold">Message Sent</p>
                  <p className="mt-2 font-body text-sm text-muted">
                    We will get back to you within a few hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

                <div>
                  <label htmlFor="name" className="block font-body text-xs font-medium uppercase tracking-wide text-muted">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-2 w-full rounded-sm border border-border-subtle bg-surface-raised px-4 py-3 font-body text-sm text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body text-xs font-medium uppercase tracking-wide text-muted">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="mt-2 w-full rounded-sm border border-border-subtle bg-surface-raised px-4 py-3 font-body text-sm text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
                    placeholder="(808) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="vehicle" className="block font-body text-xs font-medium uppercase tracking-wide text-muted">
                    Vehicle
                  </label>
                  <input
                    type="text"
                    id="vehicle"
                    name="vehicle"
                    className="mt-2 w-full rounded-sm border border-border-subtle bg-surface-raised px-4 py-3 font-body text-sm text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
                    placeholder="Year, make, model"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block font-body text-xs font-medium uppercase tracking-wide text-muted">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="mt-2 w-full rounded-sm border border-border-subtle bg-surface-raised px-4 py-3 font-body text-sm text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
                  >
                    <option value="">Select a service</option>
                    <option value="ceramic-coating">Ceramic Coating</option>
                    <option value="paint-correction">Paint Correction</option>
                    <option value="interior-detail">Interior Detailing</option>
                    <option value="exterior-wash">Exterior Wash</option>
                    <option value="full-detail">Full Detail Package</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-body text-xs font-medium uppercase tracking-wide text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-sm border border-border-subtle bg-surface-raised px-4 py-3 font-body text-sm text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
                    placeholder="Anything else we should know?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-gold px-6 py-4 font-body text-sm font-semibold uppercase tracking-wide text-bg transition-all hover:bg-gold-hover hover:shadow-glow"
                >
                  Request a Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
