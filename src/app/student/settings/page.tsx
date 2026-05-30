'use client'

import { Settings } from '@/components/Settings'
import { useAuth } from '@/contexts/AuthContext'

export default function SettingsPage() {
    const { user, isAuthenticated } = useAuth()

    if (!isAuthenticated || !user) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-[#6B5844] text-xl">Please log in to access settings</div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <Settings />
        </div>
    )
}
