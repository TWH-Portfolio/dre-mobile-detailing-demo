const steps = [
  {
    number: '01',
    title: 'Book',
    description: 'Call or fill out the contact form. Tell us your vehicle, location, and what you need.',
  },
  {
    number: '02',
    title: 'Assess',
    description: 'We evaluate your paint condition on arrival and confirm the service plan with you.',
  },
  {
    number: '03',
    title: 'Detail',
    description: 'Full service performed on-site with professional equipment and commercial-grade products.',
  },
  {
    number: '04',
    title: 'Protect',
    description: 'Final inspection together. Aftercare instructions and maintenance schedule provided.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="font-heading text-h2 font-semibold text-cream">
            Four Steps to Protected Paint
          </h2>
          <div className="gold-divider mx-auto mt-6 w-24" />
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <span className="font-heading text-5xl font-bold text-gold/20">
                {step.number}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-cream">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
