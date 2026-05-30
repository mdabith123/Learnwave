'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@/contexts/AuthContext'

const Profile = dynamic(() => import('@/components/Profile').then(mod => mod.Profile))

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to view your profile</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Profile />
    </div>
  )
}
