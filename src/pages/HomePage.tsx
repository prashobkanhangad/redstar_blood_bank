import { AwarenessSection } from '@/components/home/AwarenessSection'
import { BloodGroupGrid } from '@/components/home/BloodGroupGrid'
import { EmergencyBanner } from '@/components/home/EmergencyBanner'
import { FAQSection } from '@/components/home/FAQSection'
import { HeroSection } from '@/components/home/HeroSection'
import { getBloodGroupStats, getCommunityStats } from '@/data/donors'

export function HomePage() {
  const stats = getCommunityStats()
  const bloodGroupStats = getBloodGroupStats()

  return (
    <>
      <EmergencyBanner />
      <HeroSection stats={stats} />
      <BloodGroupGrid stats={bloodGroupStats} />
      <AwarenessSection />
      <FAQSection />
    </>
  )
}
