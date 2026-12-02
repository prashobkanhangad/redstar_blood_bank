'use client'

import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { trackTraffic } from '@/lib/api'
import { formatDate, getCallUrl, getWhatsAppUrl } from '@/lib/utils'
import type { Donor } from '@/types/donor'

interface DonorCardProps {
  donor: Donor
  onViewDetails: (donor: Donor) => void
}

export function DonorCard({ donor, onViewDetails }: DonorCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onViewDetails(donor)}
            className="text-left text-base font-bold text-ink hover:text-brand sm:text-lg"
          >
            {donor.name}
          </button>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {donor.location}, {donor.area}
            </span>
          </p>
        </div>
        <Badge className="shrink-0 text-sm">{donor.bloodGroup}</Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant={donor.available ? 'success' : 'warning'}>
          {donor.available ? 'Available' : 'Unavailable'}
        </Badge>
        <span className="text-xs text-ink-muted">
          Last donation: {formatDate(donor.lastDonation)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button asChild variant="default" size="sm" className="w-full">
          <a
            href={getCallUrl(donor.phone)}
            onClick={() =>
              trackTraffic({
                type: 'call',
                donorId: donor.id,
                donorName: donor.name,
                phone: donor.phone,
                source: 'card',
              })
            }
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
        </Button>
        <Button asChild variant="whatsapp" size="sm" className="w-full">
          <a
            href={getWhatsAppUrl(donor.phone, donor.name)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackTraffic({
                type: 'whatsapp',
                donorId: donor.id,
                donorName: donor.name,
                phone: donor.phone,
                source: 'card',
              })
            }
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </Button>
      </div>

      <button
        type="button"
        onClick={() => onViewDetails(donor)}
        className="mt-3 text-center text-xs font-semibold text-brand hover:underline"
      >
        View full details
      </button>
    </article>
  )
}
