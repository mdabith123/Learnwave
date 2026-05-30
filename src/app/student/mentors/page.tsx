'use client'

import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

const Mentors = dynamic(() => import('@/components/Mentors').then(mod => mod.Mentors))

export default function MentorsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to connect with mentors</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Mentors onMessage={() => router.push('/student/messages')} />
    </div>
  )
}
