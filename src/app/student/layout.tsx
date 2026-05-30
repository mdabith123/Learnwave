'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Sidebar } from '@/components/Sidebar'
import { FallingLeaves } from '@/components/FallingLeaves'
import { useAuth } from '@/contexts/AuthContext'
import { Search, Bell, User, LogOut, Settings as SettingsIcon, UserCircle, ChevronDown } from 'lucide-react'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isAuthenticated, logout } = useAuth()
  const [expanded, setExpanded] = useState(true)
  const [leavesTrigger, setLeavesTrigger] = useState(0)
  const [showUserMenu, setShowUserMenu] = useState(false)

  // Trigger leaves effect when path changes
  useEffect(() => {
    setLeavesTrigger(prev => prev + 1)
  }, [pathname])

  if (!isAuthenticated || !user) {
    if (typeof window !== 'undefined' && !pathname.includes('/auth')) {
        router.push('/auth/login')
    }
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDFBF9]">
        <div className="text-[#6B5844] text-xl">Please log in to access your dashboard</div>
      </div>
    )
  }

  const getCurrentPage = () => {
    if (pathname === '/student') return 'home'
    if (pathname.includes('/student/resources')) return 'resource-hub'
    if (pathname.includes('/student/ai-assistant')) return 'ai-assistant'
    if (pathname.includes('/student/announcements')) return 'announcements'
    if (pathname.includes('/student/circulars')) return 'circulars'
    if (pathname.includes('/student/forum')) return 'community'
    if (pathname.includes('/student/mentors')) return 'mentors'
    if (pathname.includes('/student/messages')) return 'messages'
    if (pathname.includes('/student/settings')) return 'settings'
    if (pathname.includes('/student/profile')) return 'profile'
    return 'home'
  }

  const handleNavClick = (page: string) => {
    switch (page) {
      case 'home':
        router.push('/student')
        break
      case 'resource-hub':
        router.push('/student/resources')
        break
      case 'ai-assistant':
        router.push('/student/ai-assistant')
        break
      case 'announcements':
        router.push('/student/announcements')
        break
      case 'circulars':
        router.push('/student/circulars')
        break
      case 'community':
        router.push('/student/forum')
        break
      case 'mentors':
        router.push('/student/mentors')
        break
      case 'messages':
        router.push('/student/messages')
        break
      case 'settings':
        router.push('/student/settings')
        break
      case 'profile':
        router.push('/student/profile')
        break
      default:
        router.push('/student')
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF9]">
      <FallingLeaves trigger={leavesTrigger} />

      <Sidebar
        expanded={expanded}
        onToggle={() => setExpanded(!expanded)}
        currentPage={getCurrentPage()}
        onNavClick={handleNavClick}
      />

      <div
        className={`transition-all duration-300 ease-in-out flex flex-col min-h-screen`}
        style={{ marginLeft: expanded ? '256px' : '80px' }}
      >
        {/* Top Header Area */}
        <header className="h-20 px-8 flex items-center justify-between sticky top-0 z-40 bg-[#FDFBF9]/80 backdrop-blur-sm">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9B8B7E]" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border-none focus:ring-2 focus:ring-[#E8DFD3] text-[#6B5844] placeholder-[#D4C4B0] shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-[#6B5844] hover:bg-[#F5F0EA] rounded-xl transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full border-2 border-[#FDFBF9]"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-[#E8DFD3] relative">
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-[#4A3F33]">{user.name}</p>
                <p className="text-xs text-[#9B8B7E]">{user.role}</p>
              </div>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 hover:bg-[#F5F0EA] p-2 rounded-xl transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8DFD3] flex items-center justify-center text-[#6B5844]">
                  <User size={20} />
                </div>
                <ChevronDown size={16} className="text-[#9B8B7E]" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-[#E8DFD3] py-2 z-50">
                  <button
                    onClick={() => {
                      router.push('/student/profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-[#F5F0EA] transition-colors flex items-center gap-3 text-[#6B5844]"
                  >
                    <UserCircle size={18} />
                    <span>My Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      router.push('/student/settings');
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-[#F5F0EA] transition-colors flex items-center gap-3 text-[#6B5844]"
                  >
                    <SettingsIcon size={18} />
                    <span>Settings</span>
                  </button>
                  <hr className="my-2 border-[#E8DFD3]" />
                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                      router.push('/auth/login');
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-red-50 transition-colors flex items-center gap-3 text-red-600"
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 animate-in fade-in duration-500">
          {children}
        </main>
      </div>
    </div>
  )
}
