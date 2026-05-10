export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div>
            <p className="font-heading text-xl font-semibold text-cream">
              DRE<span className="text-gold">.</span> Mobile Detailing
            </p>
            <p className="mt-1 font-body text-xs text-muted">
              Premium auto detailing, delivered to your door.
            </p>
          </div>

          <div className="text-center md:text-right">
            <a
              href="tel:8082710578"
              className="font-body text-sm font-medium text-gold transition-colors hover:text-gold-hover"
            >
              (808) 271-0578
            </a>
            <p className="mt-1 font-body text-xs text-muted">
              Honolulu, HI &middot; Serving all of Oahu
            </p>
          </div>
        </div>

        <div className="gold-divider mt-8" />

        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <nav className="flex gap-6">
            <a href="#services" className="font-body text-xs text-muted transition-colors hover:text-gold">
              Services
            </a>
            <a href="#process" className="font-body text-xs text-muted transition-colors hover:text-gold">
              Process
            </a>
            <a href="#reviews" className="font-body text-xs text-muted transition-colors hover:text-gold">
              Reviews
            </a>
            <a href="#contact" className="font-body text-xs text-muted transition-colors hover:text-gold">
              Contact
            </a>
          </nav>
          <p className="font-body text-xs text-muted/60">
            &copy; {new Date().getFullYear()} DRE Mobile Detailing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
