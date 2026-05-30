'use client'

import React, { useState, useMemo } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { Clock, Loader2, ChevronRight, Info, X, Video } from 'lucide-react'
import { format, addDays, isSameDay } from 'date-fns'
import { Badge } from '@/components/ui/badge'

interface BookSessionModalProps {
    isOpen: boolean
    onClose: () => void
    mentor: {
        id: string
        mentorId: string
        name: string
    } | null
}

export function BookSessionModal({ isOpen, onClose, mentor }: BookSessionModalProps) {
    const [date, setDate] = useState<Date>(new Date())
    const [time, setTime] = useState<string>('10:00')
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()

    const availableDates = useMemo(() => {
        const dates = []
        let current = new Date()
        while (dates.length < 14) {
            if (current.getDay() !== 0) {
                dates.push(new Date(current))
            }
            current = addDays(current, 1)
        }
        return dates
    }, [])

    if (!mentor) return null

    const handleBook = async () => {
        setLoading(true)
        try {
            const [hours, minutes] = time.split(':').map(Number)
            const scheduledAt = new Date(date)
            scheduledAt.setHours(hours, minutes, 0, 0)

            const response = await fetch('/api/sessions/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    mentorId: mentor.mentorId,
                    scheduledAt: scheduledAt.toISOString(),
                    durationMinutes: 60
                })
            })

            const data = await response.json()

            if (response.ok) {
                toast({
                    title: "Session Booked!",
                    description: `Successfully scheduled for ${format(scheduledAt, 'PPP p')}.`,
                })
                onClose()
            } else {
                toast({
                    title: "Booking Failed",
                    description: data.error || "Please try again later.",
                    variant: "destructive"
                })
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "A network error occurred.",
                variant: "destructive"
            })
        } finally {
            setLoading(false)
        }
    }

    const timeSlots = [
        "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
        "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
    ]

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            {/* Using !important for width to ensure custom sizing works consistently */}
            <DialogContent className="!max-w-[800px] !w-[800px] p-0 overflow-hidden bg-white border-none rounded-[32px] shadow-2xl">
                <div className="flex h-full w-full">

                    {/* LEFT PANEL: FIXED WIDTH */}
                    <div className="w-[300px] bg-[#6B5844] p-10 text-white flex flex-col justify-between flex-shrink-0 relative">
                        <div>
                            <Badge className="bg-white/10 text-white border-none mb-6 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-black">
                                Mentorship
                            </Badge>
                            <h2 className="text-3xl font-bold leading-tight mb-4">{mentor.name}</h2>
                            <div className="space-y-4 opacity-70">
                                <div className="flex items-center gap-3 text-sm">
                                    <Clock size={16} /> 60-min session
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Video size={16} /> Video call
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 bg-black/10 rounded-2xl p-6 border border-white/5">
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-2">Selected Time</p>
                            <p className="text-sm font-bold">{format(date, 'EEEE, MMM d')}</p>
                            <p className="text-4xl font-black text-[#D4C4B0]">{time}</p>
                        </div>
                    </div>

                    {/* RIGHT PANEL: FIXED WIDTH */}
                    <div className="w-[500px] p-10 bg-[#FDFBF9] flex flex-col relative flex-shrink-0">
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F5F0EA] text-[#9B8B7E] z-20"
                        >
                            <X size={20} />
                        </button>

                        <div className="space-y-10 flex-1">
                            {/* DATE SELECTION */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-black text-[#6B5844] uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-lg bg-[#6B5844] text-white flex items-center justify-center text-[10px]">1</span>
                                    CHOOSE DATE
                                </h3>
                                <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar-h">
                                    {availableDates.map((d) => {
                                        const isSelected = isSameDay(d, date)
                                        return (
                                            <button
                                                key={d.toISOString()}
                                                onClick={() => setDate(d)}
                                                className={`flex flex-col items-center justify-center min-w-[70px] py-3 rounded-2xl transition-all border-2 ${isSelected
                                                        ? 'bg-[#6B5844] text-white border-[#6B5844] shadow-md'
                                                        : 'bg-white text-[#6B5844] border-[#F5F0EA] hover:border-[#6B5844]'
                                                    }`}
                                            >
                                                <span className="text-[9px] font-bold uppercase mb-1 opacity-60">
                                                    {format(d, 'EEE')}
                                                </span>
                                                <span className="text-xl font-black">{format(d, 'd')}</span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* TIME SELECTION */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-black text-[#6B5844] uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-lg bg-[#6B5844] text-white flex items-center justify-center text-[10px]">2</span>
                                    CHOOSE TIME
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {timeSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            onClick={() => setTime(slot)}
                                            className={`h-11 rounded-xl transition-all font-bold text-xs border-2 ${time === slot
                                                    ? 'bg-[#D4C4B0] text-[#6B5844] border-[#D4C4B0]'
                                                    : 'bg-white text-[#6B5844] border-[#F5F0EA] hover:border-[#6B5844]'
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ACTION AREA */}
                        <div className="mt-auto pt-8 border-t border-[#F5F0EA] flex flex-col gap-4">
                            <Button
                                onClick={handleBook}
                                disabled={loading}
                                className="w-full h-14 bg-[#6B5844] hover:bg-[#4A3F33] text-white rounded-2xl shadow-xl transition-all font-black text-lg group flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    <>
                                        Confirm Booking
                                        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </Button>
                            <p className="text-[10px] text-[#9B8B7E] font-medium text-center">
                                Confirmation sent immediately after booking.
                            </p>
                        </div>
                    </div>
                </div>

                <style jsx global>{`
                    .custom-scrollbar-h::-webkit-scrollbar {
                        height: 4px;
                    }
                    .custom-scrollbar-h::-webkit-scrollbar-thumb {
                        background: #E8DFD3;
                        border-radius: 10px;
                    }
                `}</style>
            </DialogContent>
        </Dialog>
    )
}
