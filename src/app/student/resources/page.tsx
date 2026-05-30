'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@/contexts/AuthContext'

const ResourceHub = dynamic(() => import('@/components/ResourceHub').then(mod => mod.ResourceHub))

export default function ResourcesPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to access resources</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ResourceHub />
    </div>
  )
}
