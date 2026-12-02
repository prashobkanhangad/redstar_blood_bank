'use client'

import { Calendar, MapPin, MessageCircle, Phone, User } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { trackTraffic } from '@/lib/api'
import { formatDate, getCallUrl, getWhatsAppUrl } from '@/lib/utils'
import type { Donor } from '@/types/donor'

interface DonorDetailsModalProps {
  donor: Donor | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DonorDetailsModal({
  donor,
  open,
  onOpenChange,
}: DonorDetailsModalProps) {
  if (!donor) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-start justify-between gap-3 pr-6">
            <div>
              <DialogTitle>{donor.name}</DialogTitle>
              <DialogDescription className="mt-1">
                Voluntary blood donor · Red Star Youth Center network
              </DialogDescription>
            </div>
            <Badge className="text-sm">{donor.bloodGroup}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-3 rounded-xl bg-surface p-4 text-sm">
          <div className="flex items-center gap-2 text-ink">
            <MapPin className="h-4 w-4 text-brand" />
            {donor.location}, {donor.area}
          </div>
          <div className="flex items-center gap-2 text-ink">
            <Phone className="h-4 w-4 text-brand" />
            <a
              href={getCallUrl(donor.phone)}
              className="font-semibold hover:text-brand"
              onClick={() =>
                trackTraffic({
                  type: 'call',
                  donorId: donor.id,
                  donorName: donor.name,
                  phone: donor.phone,
                  source: 'modal_phone',
                })
              }
            >
              {donor.phone}
            </a>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <Calendar className="h-4 w-4 text-brand" />
            Last donation: {formatDate(donor.lastDonation)}
          </div>
          {(donor.age || donor.gender) && (
            <div className="flex items-center gap-2 text-ink">
              <User className="h-4 w-4 text-brand" />
              {[donor.gender, donor.age ? `${donor.age} yrs` : null]
                .filter(Boolean)
                .join(' · ')}
            </div>
          )}
          <Badge variant={donor.available ? 'success' : 'warning'}>
            {donor.available ? 'Currently available' : 'Currently unavailable'}
          </Badge>
          {donor.notes && (
            <p className="text-ink-muted">{donor.notes}</p>
          )}
        </div>

        <DialogFooter className="sm:justify-stretch">
          <Button asChild className="w-full sm:flex-1">
            <a
              href={getCallUrl(donor.phone)}
              onClick={() =>
                trackTraffic({
                  type: 'call',
                  donorId: donor.id,
                  donorName: donor.name,
                  phone: donor.phone,
                  source: 'modal',
                })
              }
            >
              <Phone className="h-4 w-4" />
              Call Donor
            </a>
          </Button>
          <Button asChild variant="whatsapp" className="w-full sm:flex-1">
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
                  source: 'modal',
                })
              }
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
