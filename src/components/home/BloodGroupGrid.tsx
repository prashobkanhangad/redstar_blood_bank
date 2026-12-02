import { BloodGroupCard } from './BloodGroupCard'
import type { BloodGroupStat } from '@/types/donor'

interface BloodGroupGridProps {
  stats: BloodGroupStat[]
}

export function BloodGroupGrid({ stats }: BloodGroupGridProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 text-center sm:mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
          Quick Search
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Search by Blood Group
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
          Select a blood group to instantly view matching voluntary donors in
          North Kottachery.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {stats.map((stat, index) => (
          <BloodGroupCard
            key={stat.group}
            group={stat.group}
            count={stat.count}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
