import Link from 'next/link'
import { HeartHandshake, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatisticsSection } from './StatisticsSection'
import type { CommunityStats } from '@/types/donor'

interface HeroSectionProps {
  stats: CommunityStats
  loading?: boolean
}

export function HeroSection({ stats, loading = false }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand via-brand to-brand-dark text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.18), transparent 35%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0.15), transparent 45%)',
        }}
      />
      <div className="pointer-events-none absolute -right-16 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-black/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-16">
        <div className="animate-slide-up">
          <p className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white/95">
            Red Star Youth Center · North Kottachery
          </p>
          <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Every Drop Counts. Every Donor Matters.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
            Find blood donors near you and help save lives. Connect with our
            community of voluntary blood donors across North Kottachery.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-white text-brand hover:bg-brand-light"
            >
              <Link href="/donors">
                <Search className="h-4 w-4" />
                Find a Blood Donor
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="border-white/30 bg-transparent text-white hover:bg-white/15"
            >
              <Link href="/register">
                <HeartHandshake className="h-4 w-4" />
                Register as a Donor
              </Link>
            </Button>
          </div>

          <div className="mt-8">
            <StatisticsSection stats={stats} loading={loading} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-fade-in lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-sm">
            <svg
              viewBox="0 0 280 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
              aria-hidden="true"
            >
              <circle cx="140" cy="140" r="110" fill="rgba(255,255,255,0.08)" />
              <circle cx="140" cy="140" r="78" fill="rgba(255,255,255,0.1)" />
              <path
                d="M140 58c0 0-48 50-48 84a48 48 0 0 0 96 0c0-34-48-84-48-84z"
                fill="#fff"
                className="animate-pulse-soft"
              />
              <path
                d="M140 112v44M118 134h44"
                stroke="#D92332"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="70" cy="78" r="8" fill="rgba(255,255,255,0.45)" />
              <circle cx="214" cy="196" r="6" fill="rgba(255,255,255,0.35)" />
              <circle cx="208" cy="72" r="5" fill="rgba(255,255,255,0.3)" />
            </svg>
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 text-ink shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Community Network
              </p>
              <p className="mt-1 text-sm font-bold">
                Voluntary donors across North Kottachery, ready to help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
