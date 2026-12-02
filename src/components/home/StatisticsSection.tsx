import { MapPinned, Users, Droplet } from 'lucide-react'
import type { CommunityStats } from '@/types/donor'

interface StatisticsSectionProps {
  stats: CommunityStats
  loading?: boolean
}

const items = [
  {
    key: 'totalDonors' as const,
    label: 'Registered Donors',
    icon: Users,
  },
  {
    key: 'bloodGroupsAvailable' as const,
    label: 'Blood Groups Available',
    icon: Droplet,
  },
  {
    key: 'areasCovered' as const,
    label: 'Areas Covered',
    icon: MapPinned,
  },
]

export function StatisticsSection({
  stats,
  loading = false,
}: StatisticsSectionProps) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
      {items.map(({ key, label, icon: Icon }, index) => (
        <div
          key={key}
          className="rounded-2xl border border-white/20 bg-white/10 px-2 py-3 text-center backdrop-blur-sm sm:px-4 sm:py-4"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <Icon className="mx-auto mb-1.5 h-4 w-4 text-white/90 sm:h-5 sm:w-5" />
          <p className="text-lg font-extrabold text-white sm:text-2xl">
            {loading ? '…' : stats[key]}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-tight text-white/80 sm:text-xs">
            {label}
          </p>
        </div>
      ))}
    </div>
  )
}
