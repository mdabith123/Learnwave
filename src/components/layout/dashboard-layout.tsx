'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Settings,
    LogOut,
    Menu,
    X,
    ChevronLeft,
    ChevronRight,
    UserCheck,
    Bell,
    BarChart3,
    Calendar,
    MessageSquare,
    IndianRupee
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'

interface DashboardLayoutProps {
    children: React.ReactNode
    userRole?: 'ADMIN' | 'MENTOR' | 'STUDENT'
}

interface NavItemProps {
    icon: React.ReactNode
    label: string
    href: string
    active?: boolean
    expanded: boolean
}

function NavItem({ icon, label, href, active, expanded }: NavItemProps) {
    return (
        <Link
            href={href}
            className={`w-full flex items-center ${expanded ? 'gap-3 px-4' : 'justify-center px-2'} py-3 rounded-2xl transition-all ${active
                ? 'bg-[#E8DFD3] text-[#6B5844]'
                : 'text-[#9B8B7E] hover:bg-[#F5F0EA] hover:text-[#6B5844]'
                }`}
            title={!expanded ? label : undefined}
        >
            <span className="w-5 h-5 flex-shrink-0">{icon}</span>
            <motion.span
                initial={false}
                animate={{
                    width: expanded ? 'auto' : 0,
                    opacity: expanded ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="text-sm whitespace-nowrap overflow-hidden"
            >
                {label}
            </motion.span>
        </Link>
    )
}

export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
    const [expanded, setExpanded] = useState(true)
    const { logout, user } = useAuth()
    const router = useRouter()

    const toggleSidebar = () => setExpanded(!expanded)

    const handleLogout = () => {
        logout()
        router.push('/auth/login')
    }

    const getNavItems = () => {
        const role = userRole || user?.role || 'STUDENT'

        switch (role) {
            case 'ADMIN':
                return [
                    { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
                    { label: 'Mentor Approvals', href: '/admin/mentors', icon: <UserCheck size={20} /> },
                    { label: 'All Users', href: '/admin/users', icon: <Users size={20} /> },
                    { label: 'Announcements', href: '/admin/announcements', icon: <Bell size={20} /> },
                    { label: 'All Sessions', href: '/admin/sessions', icon: <Calendar size={20} /> },
                    { label: 'Analytics', href: '/admin/analytics', icon: <BarChart3 size={20} /> },
                    { label: 'Resources', href: '/admin/resources', icon: <BookOpen size={20} /> },
                ]
            case 'MENTOR':
                return [
                    { label: 'Dashboard', href: '/mentor', icon: <LayoutDashboard size={20} /> },
                    { label: 'My Students', href: '/mentor/students', icon: <Users size={20} /> },
                    { label: 'Sessions', href: '/mentor/sessions', icon: <Calendar size={20} /> },
                    { label: 'Earnings', href: '/mentor/earnings', icon: <IndianRupee size={20} /> },
                    { label: 'Resources', href: '/mentor/resources', icon: <BookOpen size={20} /> },
                    { label: 'Messages', href: '/mentor/messages', icon: <MessageSquare size={20} /> },
                ]
            case 'STUDENT':
            default:
                return [
                    { label: 'Dashboard', href: '/student', icon: <LayoutDashboard size={20} /> },
                    { label: 'Find Mentors', href: '/student/mentors', icon: <Users size={20} /> },
                    { label: 'Resources', href: '/student/resources', icon: <BookOpen size={20} /> },
                    { label: 'Messages', href: '/student/messages', icon: <MessageSquare size={20} /> },
                ]
        }
    }

    const pathname = usePathname()

    const navItems = getNavItems()

    const getDashboardTitle = () => {
        const role = userRole || user?.role || 'STUDENT'
        return `LearnWave ${role.charAt(0) + role.slice(1).toLowerCase()}`
    }

    return (
        <div className="min-h-screen bg-[#FDFBF9]">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: expanded ? 256 : 80 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="fixed left-0 top-0 h-screen bg-[#F8F3EE] flex flex-col rounded-r-3xl shadow-sm overflow-hidden z-50"
                style={{ padding: expanded ? '24px' : '16px' }}
            >
                <div className="mb-12 flex items-center justify-between min-h-[32px]">
                    <motion.h1
                        initial={false}
                        animate={{
                            opacity: expanded ? 1 : 0,
                            width: expanded ? 'auto' : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-xl text-[#6B5844] font-semibold whitespace-nowrap overflow-hidden"
                    >
                        {getDashboardTitle()}
                    </motion.h1>
                    <button
                        onClick={toggleSidebar}
                        className="text-[#6B5844] hover:bg-[#E8DFD3] p-2 rounded-xl transition-colors flex-shrink-0"
                        style={{ marginLeft: expanded ? 'auto' : '0' }}
                        aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
                    >
                        {expanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                    </button>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => (
                        <NavItem
                            key={item.href}
                            icon={item.icon}
                            label={item.label}
                            href={item.href}
                            active={pathname === item.href}
                            expanded={expanded}
                        />
                    ))}
                </nav>

                <div className="space-y-2 pt-6 border-t border-[#E8DFD3]">
                    <NavItem
                        icon={<Settings size={20} />}
                        label="Settings"
                        href={userRole === 'MENTOR' ? '/mentor/settings' : userRole === 'ADMIN' ? '/admin/settings' : '/student/settings'}
                        expanded={expanded}
                    />
                    <NavItem
                        icon={<Users size={20} />}
                        label="Profile"
                        href={userRole === 'MENTOR' ? '/mentor/profile' : userRole === 'ADMIN' ? '/admin/profile' : '/student/profile'}
                        expanded={expanded}
                    />
                    <button
                        onClick={handleLogout}
                        className={`w-full flex items-center ${expanded ? 'gap-3 px-4' : 'justify-center px-2'} py-3 rounded-2xl transition-all text-red-600 hover:bg-red-50`}
                        title={!expanded ? 'Logout' : undefined}
                    >
                        <span className="w-5 h-5 flex-shrink-0"><LogOut size={20} /></span>
                        <motion.span
                            initial={false}
                            animate={{
                                width: expanded ? 'auto' : 0,
                                opacity: expanded ? 1 : 0
                            }}
                            transition={{ duration: 0.3 }}
                            className="text-sm whitespace-nowrap overflow-hidden"
                        >
                            Logout
                        </motion.span>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div
                className="transition-all duration-300 ease-in-out flex flex-col min-h-screen"
                style={{ marginLeft: expanded ? '256px' : '80px' }}
            >
                <main className="flex-1 overflow-auto bg-[#FDFBF9]">
                    {children}
                </main>
            </div>
        </div>
    )
}
