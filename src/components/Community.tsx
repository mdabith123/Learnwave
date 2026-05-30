import React from 'react';
import { MessageSquare, Heart, Share2, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Community() {
    const posts = [
        {
            id: 1,
            author: 'Sarah Chen',
            role: 'Computer Science Student',
            avatar: 'SC',
            content: 'Just finished the "Advanced Algorithms" course! The section on Dynamic Programming was particularly helpful. Highly recommend it to anyone preparing for interviews.',
            likes: 24,
            comments: 5,
            time: '2 hours ago',
            tags: ['Algorithms', 'Study Tips']
        },
        {
            id: 2,
            author: 'David Kumar',
            role: 'Mentor',
            avatar: 'DK',
            content: 'Hosting a live Q&A session on "System Design Basics" this weekend. Join if you want to learn about scalability and load balancing!',
            likes: 56,
            comments: 12,
            time: '5 hours ago',
            tags: ['System Design', 'Event']
        },
        {
            id: 3,
            author: 'Priya Patel',
            role: 'Student',
            avatar: 'PP',
            content: 'Anyone interested in forming a study group for the upcoming Data Structures mid-term? We can meet virtually on weekends.',
            likes: 15,
            comments: 8,
            time: '1 day ago',
            tags: ['Study Group', 'Collaboration']
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-2xl text-[#4A3F33]">Community Forum</h3>
                    <p className="text-[#9B8B7E]">Connect, share, and learn with peers</p>
                </div>
                <Button className="bg-[#6B5844] hover:bg-[#8B735B] text-white">Create Post</Button>
            </div>

            <div className="space-y-4">
                {posts.map((post) => (
                    <Card key={post.id} className="bg-white/80 border-[#E8DFD3]">
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="h-10 w-10 rounded-full bg-[#E8DFD3] flex items-center justify-center text-[#6B5844] font-semibold">
                                {post.avatar}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-base text-[#4A3F33]">{post.author}</CardTitle>
                                        <CardDescription className="text-xs text-[#9B8B7E]">{post.role}</CardDescription>
                                    </div>
                                    <span className="text-xs text-[#9B8B7E]">{post.time}</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-[#6B5844] mb-4 text-sm leading-relaxed">{post.content}</p>

                            <div className="flex gap-2 mb-4">
                                {post.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="bg-[#F5F0EA] text-[#9B8B7E] hover:bg-[#E8DFD3]">
                                        #{tag}
                                    </Badge>
                                ))}
                            </div>

                            <div className="flex items-center gap-6 pt-4 border-t border-[#F5F0EA]">
                                <button className="flex items-center gap-2 text-[#9B8B7E] hover:text-[#D48D78] transition-colors text-sm">
                                    <Heart size={16} />
                                    <span>{post.likes}</span>
                                </button>
                                <button className="flex items-center gap-2 text-[#9B8B7E] hover:text-[#6B5844] transition-colors text-sm">
                                    <MessageCircle size={16} />
                                    <span>{post.comments}</span>
                                </button>
                                <button className="flex items-center gap-2 text-[#9B8B7E] hover:text-[#6B5844] transition-colors text-sm ml-auto">
                                    <Share2 size={16} />
                                    <span>Share</span>
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
