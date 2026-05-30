import { useState, useEffect } from 'react';
import { Star, Clock, Calendar, Video, Mail, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { BookSessionModal } from './BookSessionModal';
import { BookedSessions } from './BookedSessions';

interface Mentor {
    id: string;
    mentorId: string;
    name: string;
    avatar?: string;
    expertise: string[];
    rating: number;
    reviews: number;
    availability: string;
    bio: string;
}

interface MentorsProps {
    onMessage?: () => void;
}

export function Mentors({ onMessage }: MentorsProps) {
    const [mentors, setMentors] = useState<Mentor[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMentor, setSelectedMentor] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const fetchMentors = async () => {
            try {
                const response = await fetch('/api/mentors');
                if (response.ok) {
                    const data = await response.json();
                    setMentors(data.mentors);
                }
            } catch (error) {
                console.error('Error fetching mentors:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMentors();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#6B5844]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-2xl text-[#4A3F33] font-bold">Find a Mentor</h3>
                    <p className="text-[#9B8B7E]">Connect with experts to accelerate your learning</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-[#E8DFD3] text-[#6B5844]">Filter</Button>
                    <Button className="bg-[#6B5844] hover:bg-[#8B735B] text-white">View All</Button>
                </div>
            </div>

            {mentors.length === 0 ? (
                <div className="text-center p-12 bg-white rounded-2xl border border-dashed border-[#E8DFD3]">
                    <Search className="h-12 w-12 mx-auto text-[#D4C4B0] mb-4" />
                    <h4 className="text-lg font-medium text-[#4A3F33]">No mentors found</h4>
                    <p className="text-[#9B8B7E]">Check back later as we onboard more experts.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mentors.map((mentor) => (
                        <Card key={mentor.id} className="bg-white border-[#E8DFD3] overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="h-16 w-16 rounded-2xl bg-[#E8DFD3] overflow-hidden flex items-center justify-center text-[#6B5844] text-xl font-bold border border-[#FDFBF9]">
                                        {mentor.avatar ? (
                                            <img src={mentor.avatar} alt={mentor.name} className="h-full w-full object-cover" />
                                        ) : (
                                            mentor.name.split(' ').map(n => n[0]).join('')
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-lg font-bold text-[#4A3F33]">{mentor.name}</h4>
                                            <div className="flex items-center gap-1 bg-[#FDFBF9] border border-[#E8DFD3] px-2.5 py-1 rounded-full shadow-sm">
                                                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                                <span className="text-xs font-bold text-[#6B5844]">{mentor.rating.toFixed(1)}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-1 mb-2">
                                            {mentor.expertise.slice(0, 3).map((exp, i) => (
                                                <Badge key={i} variant="secondary" className="bg-[#F5F0EA] text-[#6B5844] border-none text-[10px] px-2">
                                                    {exp}
                                                </Badge>
                                            ))}
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-[#9B8B7E]">
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} /> {mentor.reviews} Reviews
                                            </span>
                                            <span className={`flex items-center gap-1 ${mentor.availability === 'Available Today' ? 'text-green-600 font-medium' : 'text-[#9B8B7E]'}`}>
                                                <Calendar size={14} /> {mentor.availability}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <p className="mt-4 text-sm text-[#6B5844] line-clamp-2 italic">
                                    "{mentor.bio}"
                                </p>

                                <div className="mt-6 flex gap-3">
                                    <Button
                                        className="flex-1 bg-[#6B5844] hover:bg-[#8B735B] text-white text-xs h-10 rounded-xl transition-colors shadow-sm"
                                        onClick={() => {
                                            setSelectedMentor(mentor);
                                            setIsModalOpen(true);
                                        }}
                                    >
                                        <Calendar size={14} className="mr-2" /> Book Session
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex-1 border-[#E8DFD3] text-[#6B5844] hover:bg-[#F5F0EA] text-xs h-10 rounded-xl transition-colors"
                                        onClick={async () => {
                                            try {
                                                const token = localStorage.getItem('token')
                                                await fetch('/api/messages/init', {
                                                    method: 'POST',
                                                    headers: {
                                                        'Content-Type': 'application/json',
                                                        'Authorization': `Bearer ${token}`
                                                    },
                                                    body: JSON.stringify({ targetUserId: mentor.id })
                                                })
                                                localStorage.setItem('initialChatUserId', mentor.id)
                                                router.push(`/student/messages`)
                                            } catch (error) {
                                                console.error('Failed to init chat', error)
                                            }
                                        }}
                                    >
                                        <Mail size={14} className="mr-2" /> Message
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <BookSessionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                mentor={selectedMentor}
            />

            <div className="mt-12 pt-12 border-t border-[#E8DFD3]">
                <BookedSessions />
            </div>
        </div>
    );
}
