const services = [
  {
    title: 'Ceramic Coating',
    description:
      '9H-rated nano-ceramic protection that bonds to your clear coat. Hydrophobic finish repels water, UV rays, and contaminants for years.',
    icon: '◆',
  },
  {
    title: 'Paint Correction',
    description:
      'Multi-stage machine polishing to remove swirl marks, scratches, and oxidation. Your paint restored to showroom clarity.',
    icon: '◆',
  },
  {
    title: 'Interior Detailing',
    description:
      'Deep extraction cleaning, leather conditioning, and surface sanitization. Every seam, vent, and crevice addressed.',
    icon: '◆',
  },
  {
    title: 'Exterior Wash Packages',
    description:
      'Hand wash, clay bar decontamination, and sealant application. Maintenance washes to preserve your coating investment.',
    icon: '◆',
  },
  {
    title: 'Mobile Service',
    description:
      'Full equipment arrives at your home or office. No need to drop off your vehicle. We bring the shop to you, anywhere on Oahu.',
    icon: '◆',
  },
  {
    title: 'Fleet Detailing',
    description:
      'Recurring service packages for business fleets. Consistent presentation for every vehicle in your lineup.',
    icon: '◆',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="font-heading text-h2 font-semibold text-cream">
            Premium Detailing Services
          </h2>
          <div className="gold-divider mx-auto mt-6 w-24" />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-md border border-border-subtle bg-surface p-8 transition-all duration-300 hover:border-border hover:shadow-card hover:-translate-y-0.5"
            >
              <span className="text-gold text-lg">{service.icon}</span>
              <h3 className="mt-4 font-heading text-h3 font-semibold text-cream">
                {service.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
