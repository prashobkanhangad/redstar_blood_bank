import { Heart, ShieldCheck, Users } from 'lucide-react'

const points = [
  {
    icon: Heart,
    title: 'Save lives locally',
    description:
      'A single donation can help accident victims, patients in surgery, and people with chronic conditions in our community.',
  },
  {
    icon: Users,
    title: 'Built by volunteers',
    description:
      'Red Star Youth Center connects willing donors with families who need blood — quickly and transparently.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & respectful',
    description:
      'Donors choose when they are available. Contact details are shared only with consent for emergency coordination.',
  },
]

export function AwarenessSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
            Why it matters
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Blood donation is community care
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            North Kottachery families often scramble to find matching donors during
            emergencies. This directory makes that search faster and kinder.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-border bg-surface p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
