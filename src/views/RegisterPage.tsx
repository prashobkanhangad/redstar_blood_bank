import { DonorRegistrationForm } from '@/components/registration/DonorRegistrationForm'

export function RegisterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
          Join the network
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Become a Blood Donor
        </h1>
        <p className="mt-2 text-sm text-ink-muted sm:text-base">
          Register with Red Star Youth Center and help families across North
          Kottachery find matching donors faster during emergencies.
        </p>
      </div>

      <DonorRegistrationForm />
    </div>
  )
}
