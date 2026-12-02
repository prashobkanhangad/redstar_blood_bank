import Link from 'next/link'
import { Droplets, MapPin, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
              <Droplets className="h-4 w-4" fill="currentColor" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Red Star Youth Center</p>
              <p className="text-xs text-ink-muted">North Kottachery Blood Bank</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted">
            A community-driven blood donor network connecting voluntary donors
            with people in need across North Kottachery, Kanhangad.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold text-ink">Quick Links</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li>
              <Link href="/donors" className="hover:text-brand">
                Find Blood Donors
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-brand">
                Become a Donor
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold text-ink">Contact</p>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              North Kottachery, Kanhangad, Kasarargod, Keralam
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand" />
              <a href="tel:+917356420478" className="hover:text-brand">
                +91 73564 20478
              </a>
            </li>
          </ul>
          <p className="mt-3 pb-2 text-center text-xs text-ink-muted">
            Built by{' '}
            <a
              href="https://www.techweo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink hover:text-brand"
            >
              Techweo
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-border px-4 py-4 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Red Star Youth Center – North Kottachery
        Blood Bank.
      </div>
    </footer>
  )
}
