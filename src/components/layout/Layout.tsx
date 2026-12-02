import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileBottomNavigation } from './MobileBottomNavigation'

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 pb-nav md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNavigation />
    </div>
  )
}
