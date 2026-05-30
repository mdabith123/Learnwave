'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@/contexts/AuthContext'

const AIAssistant = dynamic(() => import('@/components/AIAssistant').then(mod => mod.AIAssistant))

export default function AIAssistantPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[#6B5844] text-xl">Please log in to access AI Assistant</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AIAssistant />
    </div>
  )
}
