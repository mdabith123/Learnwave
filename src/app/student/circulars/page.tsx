'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@/contexts/AuthContext'

const Circulars = dynamic(() => import('@/components/Circulars').then(mod => mod.Circulars))

export default function CircularsPage() {
    const { user, isAuthenticated } = useAuth()

    if (!isAuthenticated || !user) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-[#6B5844] text-xl">Please log in to access circulars</div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <h3 className="text-2xl text-[#4A3F33] mb-6">VTU Circulars</h3>
            <Circulars />
        </div>
    )
}
