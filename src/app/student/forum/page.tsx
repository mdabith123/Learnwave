'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@/contexts/AuthContext'

const Community = dynamic(() => import('@/components/Community').then(mod => mod.Community))

export default function ForumPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to access the community</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Community />
    </div>
  )
}
