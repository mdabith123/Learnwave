'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
    BookOpen,
    ChevronLeft,
    Download,
    FileText,
    Monitor,
    PlayCircle,
    Star,
    CheckCircle2,
    Clock,
    Layers
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

import { useState, useEffect } from 'react'

export default function SubjectResourcesPage() {
    const params = useParams()
    const router = useRouter()
    const subjectCode = (params?.subjectCode as string) || 'Unknown'

    const [realResources, setRealResources] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchResources = async () => {
            setIsLoading(true)
            try {
                const token = localStorage.getItem('token')
                const response = await fetch(`/api/student/resources?subject=${subjectCode}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                if (response.ok) {
                    const data = await response.json()
                    setRealResources(data.resources || [])
                }
            } catch (err) {
                console.error("Failed to fetch subject resources", err)
            } finally {
                setIsLoading(false)
            }
        }
        fetchResources()
    }, [subjectCode])

    // Pre-defined module structures (can be customized or fetched)
    const moduleDefinitions = [
        { id: 1, title: 'Module 1: Basic Principles', description: 'Core fundamentals and introductory concepts.' },
        { id: 2, title: 'Module 2: Core Architecture', description: 'Detailed study of system structures and design patterns.' },
        { id: 3, title: 'Module 3: Advanced Topics', description: 'In-depth exploration of complex methodologies.' },
        { id: 4, title: 'Module 4: Quality & Performance', description: 'Optimization, security, and performance metrics.' },
        { id: 5, title: 'Module 5: Future Directions', description: 'Emerging trends and upcoming industry standards.' }
    ]

    const modules = moduleDefinitions.map(def => {
        const moduleResources = realResources.filter(r => r.moduleNumber === def.id && !r.isModelPaper)
        return {
            ...def,
            resourcesCount: moduleResources.length,
            resources: moduleResources,
            progress: moduleResources.length > 0 ? 100 : 0,
            duration: 'Click to view resources',
            topics: moduleResources.length > 0 ? ['Notes Found', `${moduleResources.length} Files`] : ['Coming Soon']
        }
    })

    const modelPapers = realResources.filter(r => r.isModelPaper)

    const handleFileAction = async (resourceId: string, isPreview: boolean = false) => {
        try {
            const token = localStorage.getItem('token')
            const url = `/api/uploads?id=${resourceId}${isPreview ? '&preview=true' : ''}`

            if (isPreview) {
                // For preview, we open in new tab with token in query for simple direct access 
                // (The API handles session validation via middleware or query token usually)
                window.open(url, '_blank')
            } else {
                const response = await fetch(url, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                if (response.ok) {
                    const blob = await response.blob()
                    const resource = realResources.find(r => r.id === resourceId)
                    const downloadUrl = window.URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = downloadUrl
                    a.download = resource?.fileName || 'download'
                    document.body.appendChild(a)
                    a.click()
                    window.URL.revokeObjectURL(downloadUrl)
                    document.body.removeChild(a)
                }
            }
        } catch (err) {
            console.error("Action failed", err)
        }
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* Breadcrumbs & Back Button */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="text-[#6B5844] hover:bg-[#F5F0EA] rounded-xl"
                >
                    <ChevronLeft size={20} className="mr-2" />
                    Back to Hub
                </Button>
                <div className="h-4 w-px bg-[#E8DFD3]" />
                <p className="text-[#9B8B7E] font-medium">Resources / <span className="text-[#4A3F33] font-bold">{subjectCode}</span></p>
            </div>

            {/* Subject Header Card */}
            <Card className="bg-white border-[#E8DFD3] rounded-[2.5rem] shadow-sm overflow-hidden border-b-8 border-b-[#D4C4B0]">
                <div className="bg-[#6B5844] p-8 md:p-12 text-white relative overflow-hidden">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 blur-2xl" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-4">
                            <Badge className="bg-white/20 text-white hover:bg-white/30 border-none px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md">
                                {subjectCode}
                            </Badge>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Level Up Your Prep</h1>
                            <p className="text-white/80 max-w-2xl text-lg leading-relaxed">
                                Access high-quality, verified notes and previous year papers categorized module-wise for your examination preparation.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center min-w-[100px]">
                                <p className="text-2xl font-bold">5</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Modules</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center min-w-[100px]">
                                <p className="text-2xl font-bold">{realResources.length}</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Resources Found</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Modules List */}
            <div className="space-y-6">
                <div className="flex items-center justify-between px-4">
                    <h2 className="text-2xl font-bold text-[#4A3F33]">Study Modules</h2>
                </div>

                <div className="grid gap-6">
                    {isLoading ? (
                        <div className="py-20 text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B5844] mx-auto mb-4"></div>
                            <p className="text-[#9B8B7E]">Fetching resources...</p>
                        </div>
                    ) : modules.map((module) => (
                        <Card key={module.id} className="bg-white border-[#E8DFD3] rounded-3xl shadow-sm hover:shadow-md transition-all group overflow-hidden">
                            <div className="flex flex-col md:flex-row">
                                {/* Module Number/Icon Area */}
                                <div className="md:w-32 bg-[#FDFBF9] border-r border-[#E8DFD3] p-6 flex flex-col items-center justify-center text-center gap-2">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${module.resourcesCount > 0 ? 'bg-green-100 text-green-600' : 'bg-white text-[#6B5844]'}`}>
                                        {module.resourcesCount > 0 ? <CheckCircle2 size={24} /> : <BookOpen size={24} />}
                                    </div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#9B8B7E]">Mod {module.id}</p>
                                </div>

                                {/* Content Area */}
                                <div className="flex-1 p-6">
                                    <div className="space-y-4">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                            <div className="space-y-1">
                                                <h3 className="text-lg font-bold text-[#4A3F33]">{module.title}</h3>
                                                <p className="text-[#9B8B7E] text-sm leading-relaxed">{module.description}</p>
                                            </div>
                                            <Badge variant="outline" className={`border-[#E8DFD3] font-bold px-3 py-1 rounded-full ${module.resourcesCount > 0 ? 'text-green-600 border-green-200' : 'text-[#9B8B7E]'}`}>
                                                {module.resourcesCount > 0 ? 'Verified Notes' : 'Coming Soon'}
                                            </Badge>
                                        </div>

                                        {/* Dynamic Resource List within Module */}
                                        {module.resourcesCount > 0 ? (
                                            <div className="space-y-3 mt-4">
                                                {module.resources.map((res: any) => (
                                                    <div key={res.id} className="flex items-center justify-between p-4 bg-[#F9F7F5] rounded-2xl border border-[#F0EAE4] hover:border-[#D4C4B0] transition-colors group/item">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-2 bg-white rounded-xl shadow-sm">
                                                                <FileText size={18} className="text-[#6B5844]" />
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-[#4A3F33]">{res.title}</p>
                                                                <p className="text-[10px] text-[#9B8B7E] font-medium">
                                                                    {res.type} • {(res.fileSize / 1024 / 1024).toFixed(2)} MB • {res.downloadCount} downloads
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleFileAction(res.id, true)}
                                                                className="text-[#6B5844] hover:bg-white rounded-lg h-9 w-9 p-0"
                                                                title="Preview"
                                                            >
                                                                <PlayCircle size={18} />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleFileAction(res.id, false)}
                                                                className="text-[#6B5844] hover:bg-white rounded-lg h-9 w-9 p-0"
                                                                title="Download"
                                                            >
                                                                <Download size={18} />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="py-4 text-center border-2 border-dashed border-[#F5F0EA] rounded-2xl">
                                                <p className="text-xs text-[#9B8B7E] font-medium italic">No resources uploaded for this module yet.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Other Resources Section (if any) */}
            {realResources.filter(r => !r.moduleNumber && !r.isModelPaper).length > 0 && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-[#4A3F33] px-4">Other Learning Materials</h2>
                    <Card className="bg-white border-[#E8DFD3] rounded-3xl p-6 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {realResources
                                .filter(r => !r.moduleNumber && !r.isModelPaper)
                                .map((res: any) => (
                                    <div key={res.id} className="flex items-center justify-between p-4 bg-[#F9F7F5] rounded-2xl border border-[#F0EAE4] hover:border-[#D4C4B0] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white rounded-xl shadow-sm">
                                                <Layers size={18} className="text-[#6B5844]" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#4A3F33]">{res.title}</p>
                                                <p className="text-[10px] text-[#9B8B7E] font-medium">
                                                    {res.type} • {(res.fileSize / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => handleFileAction(res.id, true)} className="text-[#6B5844] hover:bg-white rounded-lg h-9 w-9 p-0"><PlayCircle size={18} /></Button>
                                            <Button variant="ghost" size="sm" onClick={() => handleFileAction(res.id, false)} className="text-[#6B5844] hover:bg-white rounded-lg h-9 w-9 p-0"><Download size={18} /></Button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </Card>
                </div>
            )}

            {/* Quick Links / Additional Resources */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-[#FDFBF9] border-[#E8DFD3] rounded-3xl p-6 border-l-4 border-l-[#6B5844]">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                            <Monitor className="text-[#6B5844]" size={24} />
                        </div>
                        <h4 className="font-bold text-[#4A3F33]">Model Question Papers</h4>
                    </div>
                    <p className="text-sm text-[#9B8B7E] mb-4">
                        {modelPapers.length > 0
                            ? `Found ${modelPapers.length} model papers for this subject.`
                            : "Practice with VTU standard model papers for current scheme."}
                    </p>
                    <div className="flex gap-2">
                        <Button
                            variant="link"
                            disabled={modelPapers.length === 0}
                            onClick={() => modelPapers[0] && handleFileAction(modelPapers[0].id, true)}
                            className="text-[#6B5844] p-0 font-bold text-xs uppercase tracking-widest h-auto disabled:opacity-50"
                        >
                            {modelPapers.length > 0 ? "View Papers →" : "No Papers Available"}
                        </Button>
                    </div>
                </Card>

                <Card className="bg-[#FDFBF9] border-[#E8DFD3] rounded-3xl p-6 border-l-4 border-l-[#6B5844]">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                            <Star className="text-yellow-500" size={24} />
                        </div>
                        <h4 className="font-bold text-[#4A3F33]">Previous Year Papers</h4>
                    </div>
                    <p className="text-sm text-[#9B8B7E] mb-4">Comprehensive collection of last 5 years university papers.</p>
                    <Button variant="link" className="text-[#6B5844] p-0 font-bold text-xs uppercase tracking-widest h-auto">View All PYQS →</Button>
                </Card>

                <Card className="bg-[#FDFBF9] border-[#E8DFD3] rounded-3xl p-6 border-l-4 border-l-[#6B5844]">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                            <FileText className="text-blue-500" size={24} />
                        </div>
                        <h4 className="font-bold text-[#4A3F33]">Lab Manuals</h4>
                    </div>
                    <p className="text-sm text-[#9B8B7E] mb-4">Complete laboratory experiments with source code and results.</p>
                    <Button variant="link" className="text-[#6B5844] p-0 font-bold text-xs uppercase tracking-widest h-auto">Access Manuals →</Button>
                </Card>
            </div>
        </div>
    )
}
