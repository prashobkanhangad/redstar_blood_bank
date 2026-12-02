import { HeartHandshake, Target, Eye, Phone, Mail, MapPin } from 'lucide-react'

export function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-brand to-brand-dark px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
            About Us
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Red Star Youth Center
          </h1>
          <p className="mt-3 text-base text-white/90 sm:text-lg">
            North Kottachery Charity — building a kinder, faster way for our community
            to find voluntary blood donors when every minute matters.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-ink">Who we are</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Red Star Youth Center is a community charity based in North Kottachery.
              Through youth volunteers and local partners, we support social
              welfare initiatives — including a blood donor directory that
              connects willing donors with people in urgent need.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              This platform is designed to feel human, mobile-first, and
              practical: search by blood group, find nearby donors, and reach
              them with one tap.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-ink">Mission</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Make blood donor discovery simple, respectful, and accessible for
                every family in North Kottachery.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-ink">Vision</h3>
              <p className="mt-2 text-sm text-ink-muted">
                A North Kottachery community where no emergency is delayed because
                finding a matching donor took too long.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-extrabold text-ink">
            Community blood donation initiative
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Blood cannot be manufactured — it must be given. Our initiative
            encourages voluntary, unpaid donation, maintains a searchable
            directory of consenting donors, and raises awareness about safe
            donation practices. Whether you donate once a year or join as a
            standby volunteer, you strengthen a life-saving safety net for
            neighbours, friends, and strangers alike.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-surface p-5">
            <MapPin className="mb-3 h-5 w-5 text-brand" />
            <h3 className="font-bold text-ink">Visit</h3>
            <p className="mt-2 text-sm text-ink-muted">
              North Kottachery, India
            </p>
          </div>
          <div className="rounded-2xl bg-surface p-5">
            <Phone className="mb-3 h-5 w-5 text-brand" />
            <h3 className="font-bold text-ink">Call</h3>
            <a
              href="tel:+918888000111"
              className="mt-2 block text-sm font-medium text-ink-muted hover:text-brand"
            >
              +91 88880 00111
            </a>
          </div>
          <div className="rounded-2xl bg-surface p-5">
            <Mail className="mb-3 h-5 w-5 text-brand" />
            <h3 className="font-bold text-ink">Email</h3>
            <a
              href="mailto:donors@redstaryouthcenter.org"
              className="mt-2 block text-sm font-medium text-ink-muted hover:text-brand break-all"
            >
              donors@redstaryouthcenter.org
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
