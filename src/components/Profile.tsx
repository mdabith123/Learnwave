import React from 'react';
import { User, MapPin, Mail, Phone, BookOpen, Award, GraduationCap, Monitor, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

export function Profile() {
    const { user } = useAuth();

    if (!user) return null;

    // Get initials for profile picture
    const initials = user.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
        : '??';

    return (
        <div className="space-y-6">
            {/* Profile Header */}
            <div className="relative bg-gradient-to-r from-[#D4C4B0] to-[#E8DFD3] h-48 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-[#00000005]"></div>
                <div className="absolute bottom-6 right-6 flex gap-3">
                    <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">Edit Cover</Button>
                </div>
            </div>

            <div className="px-6 relative -mt-12 flex flex-col md:flex-row items-center md:items-end gap-6">
                <div className="h-32 w-32 rounded-full border-4 border-[#FDFBF9] bg-[#C9B8A3] shadow-md flex items-center justify-center text-white text-3xl font-bold z-10 shrink-0">
                    {initials}
                </div>

                <div className="flex-1 pb-2 text-center md:text-left">
                    <h2 className="text-3xl font-bold text-[#4A3F33]">{user.name || 'Student Name'}</h2>
                    <p className="text-[#6B5844] font-medium">{user.branch || 'Branch N/A'} • Semester {user.semester || 'N/A'}</p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3 text-sm text-[#9B8B7E]">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Bangalore, India</span>
                        <span className="flex items-center gap-1"><Mail size={14} /> {user.email}</span>
                        {user.usn && <Badge variant="secondary" className="bg-[#F5F0EA] text-[#6B5844] hover:bg-[#E8DFD3] border-none text-[10px] py-0">{user.usn}</Badge>}
                    </div>
                </div>

                <div className="flex gap-3 pb-2">
                    <Button className="bg-[#6B5844] hover:bg-[#8B735B] text-white shadow-sm">Edit Profile</Button>
                    <Button variant="outline" className="border-[#E8DFD3] text-[#6B5844] bg-white/50 backdrop-blur-sm">Share</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                {/* Left Column - Stats & Info */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F5F0EA]">
                        <h3 className="font-semibold text-[#4A3F33] mb-4">Academic Stats</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-[#6B5844]">CGPA</span>
                                    <span className="font-bold text-[#4A3F33]">9.2/10</span>
                                </div>
                                <Progress value={92} className="h-2 bg-[#F5F0EA]" />
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-[#6B5844]">Attendance</span>
                                    <span className="font-bold text-[#4A3F33]">88%</span>
                                </div>
                                <Progress value={88} className="h-2 bg-[#F5F0EA]" />
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-[#6B5844]">Credits Earned</span>
                                    <span className="font-bold text-[#4A3F33]">45/60</span>
                                </div>
                                <Progress value={75} className="h-2 bg-[#F5F0EA]" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F5F0EA]">
                        <h3 className="font-semibold text-[#4A3F33] mb-4">Achievements</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-[#FDF4E7] rounded-lg text-[#E8B870]">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-[#4A3F33]">Dean's List</p>
                                    <p className="text-xs text-[#9B8B7E]">Fall 2025</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-[#E7F3FD] rounded-lg text-[#70A8E8]">
                                    <GraduationCap size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-[#4A3F33]">Scholar</p>
                                    <p className="text-xs text-[#9B8B7E]">Top 5% of class</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Timeline/Activity */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F5F0EA]">
                        <h3 className="font-semibold text-[#4A3F33] mb-6">Current Courses</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 py-2 border-b border-[#F5F0EA] last:border-0">
                                <div className="h-12 w-12 rounded-xl bg-[#F5F0EA] flex items-center justify-center text-[#6B5844]">
                                    <BookOpen size={20} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[#4A3F33] font-medium">Data Structures & Algorithms</h4>
                                    <p className="text-xs text-[#9B8B7E]">CS-301 • Prof. Smith</p>
                                </div>
                                <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">Active</Badge>
                            </div>
                            <div className="flex items-center gap-4 py-2 border-b border-[#F5F0EA] last:border-0">
                                <div className="h-12 w-12 rounded-xl bg-[#F5F0EA] flex items-center justify-center text-[#6B5844]">
                                    <Monitor size={20} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[#4A3F33] font-medium">Web Development Bootcamp</h4>
                                    <p className="text-xs text-[#9B8B7E]">CS-305 • Dr. Chen</p>
                                </div>
                                <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">Active</Badge>
                            </div>
                            <div className="flex items-center gap-4 py-2 border-b border-[#F5F0EA] last:border-0">
                                <div className="h-12 w-12 rounded-xl bg-[#F5F0EA] flex items-center justify-center text-[#6B5844]">
                                    <BookOpen size={20} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[#4A3F33] font-medium">Database Management Systems</h4>
                                    <p className="text-xs text-[#9B8B7E]">CS-310 • Prof. Brown</p>
                                </div>
                                <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">Active</Badge>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F5F0EA]">
                        <h3 className="font-semibold text-[#4A3F33] mb-6">About</h3>
                        <p className="text-[#6B5844] leading-relaxed">
                            Passionate Computer Science student at VTU. Focused on developing scalable web applications and exploring the intersection of AI and education.
                            Active member of the university coding club and partial to contributing to open source projects.
                        </p>
                        <div className="grid grid-cols-2 mt-6 gap-4">
                            <div className="flex items-center gap-3 text-sm text-[#9B8B7E]">
                                <Calendar size={16} />
                                <span>Joined Sept 2023</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#9B8B7E]">
                                <GraduationCap size={16} />
                                <span>CS Engineering</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
