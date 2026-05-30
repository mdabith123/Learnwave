import React, { useState } from 'react';
import { BookOpen, FileText, Download, Search, Filter, Star, Eye, GraduationCap, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function ResourceHub() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
    const [selectedSemester, setSelectedSemester] = useState(searchParams?.get('sem') || '1');
    const [selectedScheme, setSelectedScheme] = useState(searchParams?.get('scheme') || '2022');
    const [selectedBranch, setSelectedBranch] = useState(searchParams?.get('branch') || 'CSE');

    const [recentResources, setRecentResources] = useState<any[]>([]);
    const [isLoadingTrending, setIsLoadingTrending] = useState(false);

    // Update URL when filters change
    useEffect(() => {
        const params = new URLSearchParams(searchParams?.toString() || '');
        if (searchQuery) params.set('q', searchQuery); else params.delete('q');
        params.set('sem', selectedSemester);
        params.set('scheme', selectedScheme);
        params.set('branch', selectedBranch);

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, [searchQuery, selectedSemester, selectedScheme, selectedBranch, pathname, router, searchParams]);

    const [subjectCounts, setSubjectCounts] = useState<Record<string, any>>({});

    // Fetch trending resources and counts
    useEffect(() => {
        const fetchData = async () => {
            setIsLoadingTrending(true);
            try {
                const token = localStorage.getItem('token');

                // Fetch trending
                const trendingRes = await fetch('/api/student/resources?limit=5', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (trendingRes.ok) {
                    const data = await trendingRes.json();
                    setRecentResources(data.resources || []);
                }

                // Fetch counts per subject
                const countsParams = new URLSearchParams({
                    semester: selectedSemester,
                    scheme: selectedScheme,
                    branch: selectedBranch
                });
                const countsRes = await fetch(`/api/student/resources/counts?${countsParams}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (countsRes.ok) {
                    const data = await countsRes.json();
                    setSubjectCounts(data.counts || {});
                }
            } catch (err) {
                console.error("Failed to fetch data", err);
            } finally {
                setIsLoadingTrending(false);
            }
        };
        fetchData();
    }, [selectedSemester, selectedScheme, selectedBranch]);

    const handleViewResources = (subjectCode: string) => {
        router.push(`/student/resources/${subjectCode}`);
    };

    const handleFileAction = async (resourceId: string, isPreview: boolean = false) => {
        try {
            const token = localStorage.getItem('token')
            const url = `/api/uploads?id=${resourceId}${isPreview ? '&preview=true' : ''}`

            if (isPreview) {
                window.open(url, '_blank')
            } else {
                const response = await fetch(url, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                if (response.ok) {
                    const blob = await response.blob()
                    const resource = recentResources.find(r => r.id === resourceId)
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

    const subjects = [
        // SEMESTER 1
        { id: 101, code: 'BMATS101', name: 'Mathematics-I', semester: '1', credits: 4, scheme: '2022', branch: 'COMMON' },
        { id: 102, code: 'BPHYS102', name: 'Applied Physics', semester: '1', credits: 4, scheme: '2022', branch: 'COMMON' },
        { id: 103, code: 'BPOPS103', name: 'Programming in C', semester: '1', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 104, code: 'BESCK104x', name: 'Engineering Science', semester: '1', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 105, code: 'BETCK105x', name: 'ETC / PLC', semester: '1', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 106, code: 'BENGK106', name: 'English', semester: '1', credits: 1, scheme: '2022', branch: 'COMMON' },
        { id: 107, code: 'BIDTK158', name: 'Innovation & Design Thinking', semester: '1', credits: 1, scheme: '2022', branch: 'COMMON' },

        // SEMESTER 2
        { id: 201, code: 'BMATS201', name: 'Mathematics-II', semester: '2', credits: 4, scheme: '2022', branch: 'COMMON' },
        { id: 202, code: 'BCHE202', name: 'Applied Chemistry', semester: '2', credits: 4, scheme: '2022', branch: 'COMMON' },
        { id: 203, code: 'BCEDK203', name: 'Engineering Drawing', semester: '2', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 204, code: 'BESCK204x', name: 'Engineering Science-II', semester: '2', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 205, code: 'BPLCK205x', name: 'PLC / ETC', semester: '2', credits: 3, scheme: '2022', branch: 'COMMON' },
        { id: 206, code: 'BENGK206', name: 'Communicative English', semester: '2', credits: 1, scheme: '2022', branch: 'COMMON' },

        // SEMESTER 3
        { id: 301, code: 'BCS301', name: 'Mathematics for Computer Science', semester: '3', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 302, code: 'BCS302', name: 'Digital Design & Computer Organization', semester: '3', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 303, code: 'BCS303', name: 'Operating Systems', semester: '3', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 304, code: 'BCS304', name: 'Data Structures & Applications', semester: '3', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 305, code: 'BCSL305', name: 'Data Structures Lab', semester: '3', credits: 1, scheme: '2022', branch: 'CSE' },
        { id: 306, code: 'BCS306x', name: 'OOP with Java / C++', semester: '3', credits: 3, scheme: '2022', branch: 'CSE' },

        // SEMESTER 4
        { id: 401, code: 'BCS401', name: 'Analysis & Design of Algorithms', semester: '4', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 402, code: 'BCS402', name: 'Microcontrollers', semester: '4', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 403, code: 'BCS403', name: 'Database Management Systems', semester: '4', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 404, code: 'BCSL404', name: 'ADA Lab', semester: '4', credits: 1, scheme: '2022', branch: 'CSE' },
        { id: 405, code: 'BCS405x', name: 'ESC / ETC / PLC', semester: '4', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 406, code: 'BCS456x', name: 'AEC / SEC – IV', semester: '4', credits: 2, scheme: '2022', branch: 'CSE' },

        // SEMESTER 5
        { id: 501, code: 'BCS501', name: 'Software Engineering & PM', semester: '5', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 502, code: 'BCS502', name: 'Computer Networks', semester: '5', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 503, code: 'BCS503', name: 'Theory of Computation', semester: '5', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 504, code: 'BCS504', name: 'Artificial Intelligence', semester: '5', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 505, code: 'BCSL505', name: 'CN Lab', semester: '5', credits: 1, scheme: '2022', branch: 'CSE' },
        { id: 506, code: 'BCS506x', name: 'Open Elective', semester: '5', credits: 3, scheme: '2022', branch: 'CSE' },

        // SEMESTER 6
        { id: 601, code: 'BCS601', name: 'Cloud Computing', semester: '6', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 602, code: 'BCS602', name: 'Machine Learning', semester: '6', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 603, code: 'BCS603', name: 'Web Technologies', semester: '6', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 604, code: 'BCS604', name: 'Big Data Analytics', semester: '6', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 605, code: 'BCSL605', name: 'CC / ML Lab', semester: '6', credits: 1, scheme: '2022', branch: 'CSE' },
        { id: 606, code: 'BCS606x', name: 'Professional Elective-I', semester: '6', credits: 3, scheme: '2022', branch: 'CSE' },

        // SEMESTER 7
        { id: 701, code: 'BCS701', name: 'Internet of Things', semester: '7', credits: 4, scheme: '2022', branch: 'CSE' },
        { id: 702, code: 'BCS702', name: 'Parallel Computing', semester: '7', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 703, code: 'BCS703', name: 'Cryptographic Network Security', semester: '7', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 704, code: 'BCS714A', name: 'Big Data Analytics', semester: '7', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 705, code: 'BME755A', name: 'Non-Traditional Machining', semester: '7', credits: 3, scheme: '2022', branch: 'CSE' },
        { id: 706, code: 'BCS705', name: 'Project Phase-I', semester: '7', credits: 2, scheme: '2022', branch: 'CSE' },
    ];

    const recentUploads = [
        {
            id: 1,
            title: 'Data Structures - Module 5 Notes',
            subject: 'BCS304',
            type: 'notes',
            uploadedBy: 'Dr. Smith',
            date: '2 days ago',
            downloads: 245,
            rating: 4.8
        },
        {
            id: 2,
            title: 'DBMS Model Question Paper 2024',
            subject: 'BCS403',
            type: 'model',
            uploadedBy: 'Prof. Kumar',
            date: '1 week ago',
            downloads: 189,
            rating: 4.9
        },
        {
            id: 3,
            title: 'OS Previous Year Paper - Dec 2023',
            subject: 'BCS303',
            type: 'previous',
            uploadedBy: 'Admin',
            date: '3 days ago',
            downloads: 312,
            rating: 5.0
        }
    ];

    const filteredSubjects = subjects.filter(subject => {
        const matchesSearch =
            subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            subject.code.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSemester = subject.semester === selectedSemester;
        const matchesScheme = subject.scheme === selectedScheme;
        const matchesBranch = subject.branch === 'COMMON' || subject.branch === selectedBranch;

        return matchesSearch && matchesSemester && matchesScheme && matchesBranch;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <h3 className="text-2xl text-[#4A3F33] mb-2 font-bold">Resource Hub</h3>
                    <p className="text-[#9B8B7E]">Access notes, model papers, and previous year papers as per VTU syllabus</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-[#E8DFD3] text-[#6B5844] rounded-xl hover:bg-[#F5F0EA]">
                        <Filter size={16} className="mr-2" />
                        More Filters
                    </Button>
                </div>
            </div>

            {/* Enhanced Filters Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-6 rounded-3xl shadow-sm border border-[#E8DFD3]">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-[#9B8B7E] uppercase tracking-wider flex items-center gap-2">
                        <Layers size={14} /> Scheme
                    </label>
                    <select
                        value={selectedScheme}
                        onChange={(e) => setSelectedScheme(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8DFD3] bg-[#FDFBF9] text-[#6B5844] focus:ring-2 focus:ring-[#D4C4B0] outline-none transition-all"
                    >
                        <option value="2022">2022 Scheme</option>
                        <option value="2021">2021 Scheme</option>
                        <option value="2018">2018 Scheme</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-[#9B8B7E] uppercase tracking-wider flex items-center gap-2">
                        <GraduationCap size={14} /> Branch
                    </label>
                    <select
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8DFD3] bg-[#FDFBF9] text-[#6B5844] focus:ring-2 focus:ring-[#D4C4B0] outline-none transition-all"
                    >
                        <option value="CSE">Computer Science</option>
                        <option value="ISE">Information Science</option>
                        <option value="ECE">Electronics & Comm.</option>
                        <option value="ME">Mechanical Engg.</option>
                        <option value="CIV">Civil Engg.</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-[#9B8B7E] uppercase tracking-wider flex items-center gap-2">
                        <BookOpen size={14} /> Semester
                    </label>
                    <select
                        value={selectedSemester}
                        onChange={(e) => setSelectedSemester(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8DFD3] bg-[#FDFBF9] text-[#6B5844] focus:ring-2 focus:ring-[#D4C4B0] outline-none transition-all"
                    >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                            <option key={sem} value={sem}>Semester {sem}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-[#9B8B7E] uppercase tracking-wider flex items-center gap-2">
                        <Search size={14} /> Search
                    </label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9B8B7E]" />
                        <Input
                            type="text"
                            placeholder="Subject name or code..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 border-[#E8DFD3] bg-[#FDFBF9] focus:ring-[#D4C4B0] rounded-xl h-11"
                        />
                    </div>
                </div>
            </div>

            {/* Recent Uploads */}
            <Card className="bg-white border-[#E8DFD3] rounded-3xl shadow-sm overflow-hidden">
                <CardHeader className="bg-[#FDFBF9] border-b border-[#E8DFD3]">
                    <CardTitle className="text-[#4A3F33] flex items-center gap-2 text-lg">
                        <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                        Trending Resources
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-[#E8DFD3]">
                        {isLoadingTrending ? (
                            <div className="p-8 text-center text-[#9B8B7E]">Loading trending resources...</div>
                        ) : recentResources.length > 0 ? (
                            recentResources.map((resource) => (
                                <div key={resource.id} className="flex items-center justify-between p-4 hover:bg-[#FDFBF9] transition-colors group">
                                    <div className="flex items-center gap-4 flex-1 min-w-0">
                                        <div className="p-3 bg-[#F5F0EA] rounded-2xl group-hover:scale-110 transition-transform">
                                            <FileText className="h-6 w-6 text-[#6B5844]" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-[#4A3F33] truncate">{resource.title}</h4>
                                            <div className="flex items-center gap-3 text-sm text-[#9B8B7E] mt-1 flex-wrap">
                                                <Badge variant="outline" className="text-[10px] font-bold border-[#D4C4B0]">{resource.subject}</Badge>
                                                <span>•</span>
                                                <span>by {resource.uploadedBy}</span>
                                                <span>•</span>
                                                <span>{new Date(resource.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <div className="hidden sm:flex items-center gap-4 text-sm text-[#9B8B7E] shrink-0">
                                            <div className="flex items-center gap-1">
                                                <Download size={14} />
                                                <span>{resource.downloadCount || 0}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                                <span>4.9</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="bg-[#6B5844] hover:bg-[#4A3F33] text-white ml-4 rounded-xl shrink-0 h-10 px-4"
                                        onClick={() => handleFileAction(resource.id, true)}
                                    >
                                        <Eye size={16} className="mr-2" />
                                        View
                                    </Button>
                                </div>
                            ))
                        ) : (
                            <div className="p-8 text-center text-[#9B8B7E]">No resources uploaded yet.</div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Subjects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSubjects.length > 0 ? (
                    filteredSubjects.map((subject) => (
                        <Card key={subject.id} className="bg-white border-[#E8DFD3] rounded-3xl shadow-sm hover:shadow-md transition-all group border-b-4 border-b-[#D4C4B0]">
                            <CardHeader className="pb-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                        <Badge className="bg-[#E8DFD3] text-[#6B5844] hover:bg-[#E8DFD3] mb-2 px-3 py-1 rounded-full text-[10px] font-bold">{subject.code}</Badge>
                                        <CardTitle className="text-lg text-[#4A3F33] font-bold line-clamp-2 leading-snug h-12">{subject.name}</CardTitle>
                                        <p className="text-xs text-[#9B8B7E] mt-2 font-bold uppercase tracking-widest">{subject.credits} Credits • {subject.branch}</p>
                                    </div>
                                    <div className="p-3 bg-[#F5F0EA] rounded-2xl group-hover:bg-[#E8DFD3] transition-colors">
                                        <BookOpen className="h-6 w-6 text-[#6B5844]" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Tabs defaultValue="notes" className="w-full">
                                    <TabsList className="grid w-full grid-cols-3 bg-[#F5F0EA] p-1 rounded-xl h-10">
                                        <TabsTrigger value="notes" className="text-[10px] font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#6B5844] data-[state=active]:shadow-sm">NOTES</TabsTrigger>
                                        <TabsTrigger value="model" className="text-[10px] font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#6B5844] data-[state=active]:shadow-sm">MODEL</TabsTrigger>
                                        <TabsTrigger value="previous" className="text-[10px] font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#6B5844] data-[state=active]:shadow-sm">PYQ</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="notes" className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between text-xs font-bold text-[#6B5844]">
                                                <span>MODULE WISE NOTES</span>
                                                <span className="bg-[#F5F0EA] px-2 py-0.5 rounded-full">{subjectCounts[subject.code]?.notes || 0} FILES</span>
                                            </div>
                                            <Button
                                                variant="outline"
                                                className="w-full border-[#E8DFD3] text-[#6B5844] hover:bg-[#F5F0EA] rounded-xl h-10 text-xs font-bold"
                                                onClick={() => handleViewResources(subject.code)}
                                            >
                                                <Eye size={14} className="mr-2" />
                                                READ NOTES
                                            </Button>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="model" className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between text-xs font-bold text-[#6B5844]">
                                                <span>MODEL PAPERS</span>
                                                <span className="bg-[#F5F0EA] px-2 py-0.5 rounded-full">{subjectCounts[subject.code]?.model || 0} FILES</span>
                                            </div>
                                            <Button
                                                variant="outline"
                                                className="w-full border-[#E8DFD3] text-[#6B5844] hover:bg-[#F5F0EA] rounded-xl h-10 text-xs font-bold"
                                                onClick={() => handleViewResources(subject.code)}
                                            >
                                                <Eye size={14} className="mr-2" />
                                                VIEW PAPERS
                                            </Button>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="previous" className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between text-xs font-bold text-[#6B5844]">
                                                <span>PREVIOUS YEARS</span>
                                                <span className="bg-[#F5F0EA] px-2 py-0.5 rounded-full">{subjectCounts[subject.code]?.pyq || 0} FILES</span>
                                            </div>
                                            <Button
                                                variant="outline"
                                                className="w-full border-[#E8DFD3] text-[#6B5844] hover:bg-[#F5F0EA] rounded-xl h-10 text-xs font-bold"
                                                onClick={() => handleViewResources(subject.code)}
                                            >
                                                <Eye size={14} className="mr-2" />
                                                REVISE PYQS
                                            </Button>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-[#E8DFD3] border-dashed">
                        <div className="w-20 h-20 bg-[#F5F0EA] rounded-full flex items-center justify-center mx-auto mb-4">
                            <BookOpen size={40} className="text-[#D4C4B0]" />
                        </div>
                        <h4 className="text-[#4A3F33] font-bold text-xl uppercase tracking-wider">No Resources Found</h4>
                        <p className="text-[#9B8B7E] mt-2 max-w-sm mx-auto">We couldn't find any resources matching your current filters. Try selecting a different semester or scheme.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
