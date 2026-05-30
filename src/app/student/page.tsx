'use client'

import dynamic from 'next/dynamic'
import { WelcomeCard } from '@/components/WelcomeCard'
import { useAuth } from '@/contexts/AuthContext'

// Dynamic imports for large components to save memory and improve performance
const HomeContent = dynamic(() => import('@/components/HomeContent').then(mod => mod.HomeContent))

export default function StudentHome() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to access your dashboard</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <WelcomeCard />
      <HomeContent user={user} />
    </div>
  )
}
