import React from 'react';
import { BookOpen, TrendingUp, Award, Clock, Calendar, Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BookedSessions } from './BookedSessions';

interface HomeContentProps {
    user: any;
}

export function HomeContent({ user }: HomeContentProps) {
    const stats = [
        { label: 'Study Streak', value: '7 days', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
        { label: 'Avg Score', value: '85%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Completed', value: '12 Quizzes', icon: Award, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Enrolled', value: '6 Subjects', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' }
    ];

    const upcomingEvents = [
        { title: 'Data Structures Quiz', time: 'Today, 2:00 PM', type: 'quiz' },
        { title: 'Assignment Deadline', time: 'Tomorrow, 11:59 PM', type: 'deadline' },
        { title: 'Mentor Session', time: 'Jan 8, 4:00 PM', type: 'session' }
    ];

    const recentActivity = [
        { action: 'Completed', item: 'Algorithm Analysis Module 3', time: '2 hours ago' },
        { action: 'Submitted', item: 'Database Assignment #2', time: '1 day ago' },
        { action: 'Joined', item: 'Web Development Study Group', time: '2 days ago' }
    ];

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Card key={idx} className="bg-white border-[#E8DFD3] hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-[#9B8B7E] mb-1">{stat.label}</p>
                                    <p className="text-2xl font-bold text-[#4A3F33]">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bg}`}>
                                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Upcoming Events */}
                <Card className="lg:col-span-2 bg-white border-[#E8DFD3]">
                    <CardHeader>
                        <CardTitle className="text-[#4A3F33] flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Upcoming Events
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {upcomingEvents.map((event, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-[#F5F0EA] rounded-xl hover:bg-[#E8DFD3] transition-colors">
                                <div>
                                    <p className="font-medium text-[#4A3F33]">{event.title}</p>
                                    <p className="text-sm text-[#9B8B7E]">{event.time}</p>
                                </div>
                                <Badge className={
                                    event.type === 'quiz' ? 'bg-blue-100 text-blue-700' :
                                        event.type === 'deadline' ? 'bg-red-100 text-red-700' :
                                            'bg-green-100 text-green-700'
                                }>
                                    {event.type}
                                </Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-white border-[#E8DFD3]">
                    <CardHeader>
                        <CardTitle className="text-[#4A3F33] flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {recentActivity.map((activity, idx) => (
                            <div key={idx} className="border-l-2 border-[#D4C4B0] pl-3">
                                <p className="text-sm font-medium text-[#4A3F33]">
                                    <span className="text-[#9B8B7E]">{activity.action}</span> {activity.item}
                                </p>
                                <p className="text-xs text-[#9B8B7E] mt-1">{activity.time}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Progress Overview */}
            <Card className="bg-white border-[#E8DFD3]">
                <CardHeader>
                    <CardTitle className="text-[#4A3F33]">Current Semester Progress</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-[#6B5844]">Overall Completion</span>
                                <span className="font-semibold text-[#4A3F33]">75%</span>
                            </div>
                            <Progress value={75} className="h-3" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                            <div className="text-center p-4 bg-[#F5F0EA] rounded-xl">
                                <p className="text-2xl font-bold text-[#4A3F33]">45/60</p>
                                <p className="text-sm text-[#9B8B7E]">Credits Earned</p>
                            </div>
                            <div className="text-center p-4 bg-[#F5F0EA] rounded-xl">
                                <p className="text-2xl font-bold text-[#4A3F33]">88%</p>
                                <p className="text-sm text-[#9B8B7E]">Attendance</p>
                            </div>
                            <div className="text-center p-4 bg-[#F5F0EA] rounded-xl">
                                <p className="text-2xl font-bold text-[#4A3F33]">9.2</p>
                                <p className="text-sm text-[#9B8B7E]">CGPA</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Added Booked Sessions directly to Home */}
            <div className="pt-4">
                <BookedSessions />
            </div>
        </div>
    );
}
