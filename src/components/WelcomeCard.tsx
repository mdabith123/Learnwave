import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export function WelcomeCard() {
  const { user } = useAuth();
  return (
    <div className="bg-gradient-to-br from-[#EDE4DA] to-[#E8DFD3] rounded-3xl p-8 mb-8 shadow-sm relative overflow-hidden">
      {/* Decorative Autumn Leaves - Top Right */}
      <div className="absolute top-0 right-0 w-80 h-64 opacity-90">
        {/* Background circular shapes */}
        <div className="absolute top-16 right-32 w-24 h-24 rounded-full bg-[#D4C4B0] opacity-40"></div>
        <div className="absolute top-32 right-20 w-32 h-32 rounded-full bg-[#C9B8A3] opacity-30"></div>
        <div className="absolute top-8 right-48 w-16 h-16 rounded-full bg-[#BFA992] opacity-50"></div>
        <div className="absolute top-24 right-56 w-12 h-12 rounded-full bg-[#D8C8B4] opacity-35"></div>
        <div className="absolute top-36 right-44 w-10 h-10 rounded-full bg-[#C5AA83] opacity-45"></div>

        {/* Large beige leaf - top right */}
        <svg className="absolute top-12 right-12 w-28 h-32 text-[#D4C4B0] transform rotate-[-15deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 5 Q70 25 80 55 Q75 85 50 115 Q40 90 35 55 Q40 25 50 5 Z M50 5 Q35 20 25 50 Q30 60 40 70 M50 5 Q65 20 75 50 Q70 60 60 70" opacity="0.9" />
        </svg>

        {/* Orange/brown leaf - middle right */}
        <svg className="absolute top-8 right-32 w-32 h-36 text-[#C9956A] transform rotate-[25deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 5 Q72 30 82 60 Q70 95 50 115 Q38 85 28 60 Q38 30 50 5 Z M50 5 Q32 18 22 48 Q28 62 38 75 M50 5 Q68 18 78 48 Q72 62 62 75" opacity="0.85" />
        </svg>

        {/* Dark olive/green leaf - overlapping */}
        <svg className="absolute top-20 right-24 w-24 h-28 text-[#6B7456] transform rotate-[-5deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 5 Q68 28 76 58 Q72 88 50 115 Q42 88 36 58 Q42 28 50 5 Z M50 5 Q36 18 28 48 Q32 60 42 72 M50 5 Q64 18 72 48 Q68 60 58 72" opacity="0.9" />
        </svg>

        {/* Light cream leaf - bottom */}
        <svg className="absolute top-28 right-40 w-26 h-30 text-[#E8DFD3] transform rotate-[45deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 5 Q66 26 74 56 Q70 86 50 115 Q40 86 34 56 Q40 26 50 5 Z M50 5 Q38 18 30 48 Q34 58 42 70 M50 5 Q62 18 70 48 Q66 58 58 70" opacity="0.7" />
        </svg>

        {/* Small orange accent leaves */}
        <svg className="absolute top-36 right-16 w-16 h-18 text-[#CC8855] transform rotate-[-35deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 10 Q62 28 68 52 Q64 76 50 95 Q44 76 40 52 Q44 28 50 10 Z" opacity="0.8" />
        </svg>

        <svg className="absolute top-12 right-52 w-14 h-16 text-[#B8885A] transform rotate-[15deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 10 Q62 28 68 52 Q64 76 50 95 Q44 76 40 52 Q44 28 50 10 Z" opacity="0.75" />
        </svg>

        <svg className="absolute top-44 right-28 w-12 h-14 text-[#D4A574] transform rotate-[-25deg]" viewBox="0 0 100 120" fill="currentColor">
          <path d="M50 10 Q62 28 68 52 Q64 76 50 95 Q44 76 40 52 Q44 28 50 10 Z" opacity="0.7" />
        </svg>
      </div>

      <h2 className="text-4xl text-[#4A3F33] mb-6 relative z-10 font-bold">Welcome back, {user?.name || 'User'}</h2>

      <div className="flex items-center gap-8 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-[#6B5844]">Overall Progress</span>
          </div>
          <div className="h-3 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-[#A68968] rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="text-center">
            <div className="text-3xl text-[#4A3F33] mb-1">75%</div>
            <div className="text-sm text-[#6B5844]">Complete</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-[#4A3F33] mb-1">40</div>
            <div className="text-sm text-[#6B5844]">Modules</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-[#4A3F33] mb-1">90</div>
            <div className="text-sm text-[#6B5844]">Tasks</div>
          </div>
        </div>
      </div>
    </div>
  );
}