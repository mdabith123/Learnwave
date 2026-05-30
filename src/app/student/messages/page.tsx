'use client'

import { useEffect, useState, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/hooks/use-toast'
import { Send, Search, Mail, Loader2 } from 'lucide-react'

interface Message {
    id: string
    sender: {
        id: string
        name: string
        avatar?: string
    }
    content: string
    timestamp: string
}

interface Chat {
    id: string
    user: {
        id: string
        name: string
        avatar?: string
    }
    lastMessage?: string
    unread: number
}

export default function StudentMessagesPage() {
    const { user, isAuthenticated } = useAuth()
    const { toast } = useToast()
    const [chats, setChats] = useState<Chat[]>([])
    const [messages, setMessages] = useState<Message[]>([])
    const [selectedChat, setSelectedChat] = useState<string | null>(null)
    const [newMessage, setNewMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const scrollRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }

    useEffect(() => {
        if (messages.length > 0) {
            scrollToBottom()
        }
    }, [messages])

    const fetchRooms = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch('/api/messages/rooms', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            if (response.ok) {
                const data = await response.json()
                const transformedRooms = data.rooms.map((room: any) => ({
                    id: room.id,
                    user: room.users[0] || { id: 'unknown', name: 'Unknown User' },
                    lastMessage: room.lastMessage,
                    unread: 0
                }))
                setChats(transformedRooms)

                // Handle initial chat selection from local storage
                const initialChatUserId = localStorage.getItem('initialChatUserId')
                if (initialChatUserId) {
                    const targetRoom = transformedRooms.find((r: any) => r.user.id === initialChatUserId)
                    if (targetRoom) {
                        setSelectedChat(targetRoom.id)
                    }
                    localStorage.removeItem('initialChatUserId')
                }
            }
        } catch (error) {
            console.error('Error fetching chat rooms:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            fetchRooms()
        }
    }, [isAuthenticated])

    useEffect(() => {
        const fetchMessages = async () => {
            if (!selectedChat) return
            try {
                const token = localStorage.getItem('token')
                const response = await fetch(`/api/messages/rooms/${selectedChat}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                if (response.ok) {
                    const data = await response.json()
                    setMessages(data.messages)
                }
            } catch (error) {
                console.error('Error fetching messages:', error)
            }
        }

        fetchMessages()
        const interval = setInterval(fetchMessages, 5000)
        return () => clearInterval(interval)
    }, [selectedChat])

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !selectedChat) return

        try {
            const token = localStorage.getItem('token')
            const response = await fetch('/api/messages/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    roomId: selectedChat,
                    content: newMessage
                })
            })

            if (response.ok) {
                const data = await response.json()
                setMessages(prev => [...prev, data.message])
                setNewMessage('')

                setChats(prev => prev.map(chat =>
                    chat.id === selectedChat
                        ? { ...chat, lastMessage: newMessage }
                        : chat
                ))
            }
        } catch (error) {
            console.error('Error sending message:', error)
            toast({
                title: "Error",
                description: "Failed to send message",
                variant: "destructive"
            })
        }
    }

    if (!isAuthenticated || !user) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-[#6B5844] text-xl">Please log in to view messages</div>
            </div>
        )
    }

    return (
        <div className="h-[calc(100vh-160px)] flex flex-col overflow-hidden">
            <div className="flex-1 flex gap-6 min-h-0 overflow-hidden">
                {/* Chats List */}
                <Card className="w-64 bg-white border-[#E8DFD3] flex flex-col shadow-sm shrink-0 overflow-hidden">
                    <CardHeader className="p-4 border-b border-[#E8DFD3]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9B8B7E]" />
                            <Input
                                placeholder="Search chats..."
                                className="pl-9 bg-[#FDFBF9] border-[#E8DFD3] text-sm h-10 rounded-xl"
                            />
                        </div>
                    </CardHeader>
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        <div className="p-2 space-y-1">
                            {chats.length === 0 && !loading && (
                                <div className="text-center py-12 px-4">
                                    <div className="w-12 h-12 bg-[#F5F0EA] rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Mail className="h-6 w-6 text-[#D4C4B0]" />
                                    </div>
                                    <p className="text-sm font-medium text-[#4A3F33]">No messages</p>
                                    <p className="text-xs text-[#9B8B7E] mt-1">Book a session to start chatting with mentors.</p>
                                </div>
                            )}
                            {chats.map((chat) => (
                                <button
                                    key={chat.id}
                                    onClick={() => setSelectedChat(chat.id)}
                                    className={`w-full p-4 rounded-2xl flex items-center space-x-3 transition-all ${selectedChat === chat.id
                                        ? 'bg-[#E8DFD3] text-[#6B5844] shadow-sm'
                                        : 'hover:bg-[#F5F0EA] text-[#9B8B7E]'
                                        }`}
                                >
                                    <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                        <AvatarImage src={chat.user.avatar} />
                                        <AvatarFallback className="bg-[#D4C4B0] text-[#6B5800] font-bold">{chat.user.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 text-left min-w-0">
                                        <div className="flex justify-between items-center mb-0.5">
                                            <p className="font-bold text-sm truncate text-[#4A3F33]">{chat.user.name}</p>
                                        </div>
                                        <p className="text-xs truncate opacity-70 font-medium">{chat.lastMessage || 'Start a conversation'}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Chat Area */}
                <Card className="flex-1 bg-white border-[#E8DFD3] flex flex-col shadow-sm overflow-hidden rounded-3xl">
                    {selectedChat ? (
                        <>
                            {/* Chat Header */}
                            <div className="p-4 border-b border-[#E8DFD3] flex items-center space-x-4 bg-white">
                                <Avatar className="h-12 w-12 border-2 border-[#E8DFD3]">
                                    <AvatarImage src={chats.find(c => c.id === selectedChat)?.user.avatar} />
                                    <AvatarFallback className="bg-[#E8DFD3] text-[#6B5844] font-bold">
                                        {chats.find(c => c.id === selectedChat)?.user.name?.[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="font-bold text-[#4A3F33] text-lg">
                                        {chats.find(c => c.id === selectedChat)?.user.name}
                                    </h2>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <p className="text-xs text-green-600 font-bold uppercase tracking-wider">Mentor</p>
                                    </div>
                                </div>
                            </div>

                            {/* Messages Scroll Area */}
                            <div className="flex-1 overflow-y-auto p-6 bg-[#FDFBF9] custom-scrollbar">
                                <div className="space-y-6">
                                    {messages.length === 0 && (
                                        <div className="text-center py-32 text-[#9B8B7E]">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                                                <Mail size={32} className="opacity-20" />
                                            </div>
                                            <p className="font-medium text-[#4A3F33]">No messages yet</p>
                                            <p className="text-sm">Start the conversation with your mentor!</p>
                                        </div>
                                    )}
                                    {messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.sender.id === user.id ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`flex flex-col ${message.sender.id === user.id ? 'items-end' : 'items-start'} max-w-[75%]`}>
                                                <div
                                                    className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${message.sender.id === user.id
                                                        ? 'bg-[#6B5844] text-white rounded-tr-none'
                                                        : 'bg-white border border-[#E8DFD3] text-[#4A3F33] rounded-tl-none font-medium'
                                                        }`}
                                                >
                                                    {message.content}
                                                </div>
                                                <span className="text-[10px] text-[#9B8B7E] mt-2 font-bold px-1">
                                                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={scrollRef} />
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className="p-6 bg-white border-t border-[#E8DFD3] shrink-0">
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault()
                                        handleSendMessage()
                                    }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex-1 relative">
                                        <Input
                                            placeholder="Type your message..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            className="w-full bg-[#FDFBF9] border-[#E8DFD3] rounded-2xl h-12 px-5 pr-12 focus-visible:ring-[#6B5844] border-2 transition-all"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={!newMessage.trim()}
                                        className="bg-[#6B5844] hover:bg-[#4A3F33] text-white rounded-2xl h-12 w-12 p-0 shrink-0 shadow-lg shadow-[#6B5844]/20 transition-all hover:scale-105 active:scale-95"
                                    >
                                        <Send size={20} />
                                    </Button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-[#9B8B7E] space-y-6">
                            <div className="h-24 w-24 rounded-3xl bg-[#F5F0EA] flex items-center justify-center text-[#D4C4B0] rotate-3 shadow-inner">
                                <Mail size={48} />
                            </div>
                            <div className="text-center px-8">
                                <h3 className="text-2xl font-bold text-[#4A3F33] mb-2">Mentor Chat</h3>
                                <p className="text-sm max-w-xs mx-auto font-medium">Select one of your mentors from the list on the left to start a conversation.</p>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
