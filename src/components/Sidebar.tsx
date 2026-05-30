import React from 'react';
import { Home, BookOpen, Users, Library, Bot, UserCircle, Calendar, Settings, User, ChevronLeft, ChevronRight, Bell, FileText, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  expanded: boolean;
}

function NavItem({ icon, label, active, onClick, expanded }: NavItemProps) {
  return (
    <button
      onClick={onClick}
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
    </button>
  );
}

interface SidebarProps {
  onNavClick: (page: string) => void;
  expanded: boolean;
  onToggle: () => void;
  currentPage: string;
}

export function Sidebar({ onNavClick, expanded, onToggle, currentPage }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: expanded ? 256 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-[#F8F3EE] flex flex-col rounded-r-3xl shadow-sm overflow-hidden"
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
          Learnwave
        </motion.h1>
        <button
          onClick={onToggle}
          className="text-[#6B5844] hover:bg-[#E8DFD3] p-2 rounded-xl transition-colors flex-shrink-0"
          style={{ marginLeft: expanded ? 'auto' : '0' }}
          aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {expanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem icon={<Home size={20} />} label="Home" active={currentPage === 'home'} onClick={() => onNavClick('home')} expanded={expanded} />
        <NavItem icon={<Library size={20} />} label="Resource Hub" active={currentPage === 'resource-hub'} onClick={() => onNavClick('resource-hub')} expanded={expanded} />
        <NavItem icon={<Bot size={20} />} label="AI Assistant" active={currentPage === 'ai-assistant'} onClick={() => onNavClick('ai-assistant')} expanded={expanded} />
        <NavItem icon={<Users size={20} />} label="Community" active={currentPage === 'community'} onClick={() => onNavClick('community')} expanded={expanded} />
        <NavItem icon={<Bell size={20} />} label="Announcements" active={currentPage === 'announcements'} onClick={() => onNavClick('announcements')} expanded={expanded} />
        <NavItem icon={<FileText size={20} />} label="Circulars" active={currentPage === 'circulars'} onClick={() => onNavClick('circulars')} expanded={expanded} />
        <NavItem icon={<UserCircle size={20} />} label="Mentors" active={currentPage === 'mentors'} onClick={() => onNavClick('mentors')} expanded={expanded} />
        <NavItem icon={<Mail size={20} />} label="Messages" active={currentPage === 'messages'} onClick={() => onNavClick('messages')} expanded={expanded} />
      </nav>

      <div className="space-y-2 pt-6 border-t border-[#E8DFD3]">
        <NavItem icon={<Settings size={20} />} label="Settings" active={currentPage === 'settings'} onClick={() => onNavClick('settings')} expanded={expanded} />
        <NavItem icon={<User size={20} />} label="Profile" active={currentPage === 'profile'} onClick={() => onNavClick('profile')} expanded={expanded} />
      </div>
    </motion.aside>
  );
}