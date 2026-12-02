import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { BLOOD_GROUPS, type BloodGroup, type Gender } from '@/types/donor'

interface FormState {
  fullName: string
  mobile: string
  bloodGroup: BloodGroup | ''
  village: string
  dateOfBirth: string
  gender: Gender | ''
  lastDonation: string
  available: boolean
  consent: boolean
}

const initialState: FormState = {
  fullName: '',
  mobile: '',
  bloodGroup: '',
  village: '',
  dateOfBirth: '',
  gender: '',
  lastDonation: '',
  available: true,
  consent: false,
}

export function DonorRegistrationForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {}

    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      next.fullName = 'Please enter your full name'
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number'
    }
    if (!form.bloodGroup) {
      next.bloodGroup = 'Select your blood group'
    }
    if (!form.village.trim()) {
      next.village = 'Enter your village or area'
    }
    if (!form.dateOfBirth) {
      next.dateOfBirth = 'Date of birth is required'
    } else {
      const dob = new Date(form.dateOfBirth)
      const age =
        (Date.now() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
      if (age < 18 || age > 65) {
        next.dateOfBirth = 'Donors should typically be between 18 and 65 years'
      }
    }
    if (!form.consent) {
      next.consent = 'Consent is required to share your contact details'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) {
      toast.error('Please fix the highlighted fields')
      return
    }

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSuccessOpen(true)
      toast.success('Registration submitted successfully')
      setForm(initialState)
    }, 700)
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              className="mt-2"
              value={form.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              placeholder="e.g. Ashwin"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-brand">{errors.fullName}</p>
            )}
          </div>

          <div>
            <Label htmlFor="mobile">Mobile Number *</Label>
            <Input
              id="mobile"
              className="mt-2"
              inputMode="numeric"
              maxLength={10}
              value={form.mobile}
              onChange={(e) =>
                setField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              placeholder="10-digit mobile"
            />
            {errors.mobile && (
              <p className="mt-1 text-xs text-brand">{errors.mobile}</p>
            )}
          </div>

          <div>
            <Label>Blood Group *</Label>
            <Select
              value={form.bloodGroup}
              onValueChange={(value) => setField('bloodGroup', value as BloodGroup)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select blood group" />
              </SelectTrigger>
              <SelectContent>
                {BLOOD_GROUPS.map((group) => (
                  <SelectItem key={group} value={group}>
                    {group}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.bloodGroup && (
              <p className="mt-1 text-xs text-brand">{errors.bloodGroup}</p>
            )}
          </div>

          <div>
            <Label htmlFor="village">Village / Area *</Label>
            <Input
              id="village"
              className="mt-2"
              value={form.village}
              onChange={(e) => setField('village', e.target.value)}
              placeholder="e.g. North Kottachery"
            />
            {errors.village && (
              <p className="mt-1 text-xs text-brand">{errors.village}</p>
            )}
          </div>

          <div>
            <Label htmlFor="dob">Date of Birth *</Label>
            <Input
              id="dob"
              type="date"
              className="mt-2"
              value={form.dateOfBirth}
              onChange={(e) => setField('dateOfBirth', e.target.value)}
            />
            {errors.dateOfBirth && (
              <p className="mt-1 text-xs text-brand">{errors.dateOfBirth}</p>
            )}
          </div>

          <div>
            <Label>Gender (optional)</Label>
            <Select
              value={form.gender || undefined}
              onValueChange={(value) => setField('gender', value as Gender)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
                <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="lastDonation">Last Blood Donation (optional)</Label>
            <Input
              id="lastDonation"
              type="date"
              className="mt-2"
              value={form.lastDonation}
              onChange={(e) => setField('lastDonation', e.target.value)}
            />
          </div>

          <div>
            <Label>Availability</Label>
            <Select
              value={form.available ? 'yes' : 'no'}
              onValueChange={(value) => setField('available', value === 'yes')}
            >
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Available to donate</SelectItem>
                <SelectItem value="no">Not available right now</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="consent"
              checked={form.consent}
              onCheckedChange={(checked) => setField('consent', checked === true)}
            />
            <Label htmlFor="consent" className="leading-relaxed">
              I consent to sharing my contact details with people searching for
              blood donors through Red Star Youth Center. *
            </Label>
          </div>
          {errors.consent && (
            <p className="mt-2 text-xs text-brand">{errors.consent}</p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Register as a Blood Donor'}
        </Button>
      </form>

      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent>
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-success-light text-success">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <DialogTitle>Thank you for registering!</DialogTitle>
            <DialogDescription>
              You are now part of the Red Star Youth Center voluntary donor
              network. Families in North Kottachery may reach out when they need your
              blood group.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button className="w-full" onClick={() => setSuccessOpen(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
