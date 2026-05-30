import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video, MoreHorizontal, User, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

export function BookedSessions() {
    const router = useRouter();
    const [sessions, setSessions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const response = await fetch('/api/sessions', {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });
                if (response.ok) {
                    const data = await response.json();
                    setSessions(data.sessions || []);
                }
            } catch (error) {
                console.error('Error fetching sessions:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-[#6B5844] mb-4" />
                <p className="text-[#9B8B7E]">Loading your sessions...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-2xl text-[#4A3F33] mb-2">My Sessions</h3>
                <p className="text-[#9B8B7E]">Manage your upcoming mentorship sessions</p>
            </div>

            <div className="space-y-4">
                {sessions.map((session) => (
                    <Card key={session.id} className="bg-white border-[#E8DFD3] hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                <div className="flex flex-col items-center justify-center p-4 bg-[#F5F0EA] rounded-2xl min-w-[100px]">
                                    <span className="text-sm text-[#9B8B7E] uppercase font-bold">{format(new Date(session.date), 'MMM')}</span>
                                    <span className="text-2xl font-bold text-[#6B5844]">{format(new Date(session.date), 'dd')}</span>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h4 className="text-lg font-semibold text-[#4A3F33] mb-1">{session.subject}</h4>
                                    <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-[#9B8B7E]">
                                        <span className="flex items-center gap-2">
                                            <User size={16} /> {session.mentor}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Clock size={16} /> {format(new Date(session.time), 'hh:mm a')}
                                        </span>
                                        <span className="flex items-center gap-2 text-green-600 font-medium capitalize">
                                            {session.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2 w-full md:w-auto">
                                    {session.status === 'pending' ? (
                                        <Badge variant="outline" className="text-yellow-600 border-yellow-200 bg-yellow-50 px-3 py-1 text-xs">Awaiting Approval</Badge>
                                    ) : session.status === 'confirmed' ? (
                                        <Button
                                            className="bg-[#6B5844] hover:bg-[#8B735B] text-white"
                                            onClick={() => session.platform && session.platform !== 'TBD' && window.open(session.platform, '_blank')}
                                            disabled={!session.platform || session.platform === 'TBD'}
                                        >
                                            Join Meeting
                                        </Button>
                                    ) : (
                                        <Badge variant="outline" className="px-3 py-1 text-xs capitalize">{session.status}</Badge>
                                    )}
                                    <Button
                                        variant="ghost"
                                        className="text-[#6B5844] hover:bg-[#F5F0EA] text-xs h-9"
                                        onClick={async () => {
                                            try {
                                                const token = localStorage.getItem('token')
                                                await fetch('/api/messages/init', {
                                                    method: 'POST',
                                                    headers: {
                                                        'Content-Type': 'application/json',
                                                        'Authorization': `Bearer ${token}`
                                                    },
                                                    body: JSON.stringify({ targetUserId: session.mentorUserId })
                                                })
                                                localStorage.setItem('initialChatUserId', session.mentorUserId)
                                                router.push('/student/messages')
                                            } catch (error) {
                                                console.error('Failed to init chat', error)
                                            }
                                        }}
                                    >
                                        Message Mentor
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {sessions.length === 0 && (
                    <div className="text-center py-12 text-[#9B8B7E]">
                        <p>No upcoming sessions scheduled.</p>
                        <Button variant="link" className="text-[#6B5844]">Find a mentor</Button>
                    </div>
                )}
            </div>
        </div>
    );
}
