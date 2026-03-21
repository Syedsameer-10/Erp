
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockStudyMaterials, mockSubjects } from '@/data/mockData';
import { Search, Plus, FolderOpen, Download, FileText, Image as ImageIcon, Film } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function StudyMaterialsPage() {
    const { user } = useAuth();
    const [search, setSearch] = useState('');

    const filteredMaterials = mockStudyMaterials.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    const getSubjectName = (subjectId: string) => {
        return mockSubjects.find(s => s.id === subjectId)?.name || 'Unknown Subject';
    };

    const getFileIcon = (type: string) => {
        if (type.includes('pdf')) return <FileText className="h-8 w-8 text-red-500" />;
        if (type.includes('image')) return <ImageIcon className="h-8 w-8 text-blue-500" />;
        if (type.includes('video')) return <Film className="h-8 w-8 text-purple-500" />;
        return <FolderOpen className="h-8 w-8 text-yellow-500" />;
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Study Materials"
                description="Access learning resources and documents"
                actions={user?.role === 'teacher' ? <Button><Plus size={16} className="mr-2" />Upload Material</Button> : null}
            />

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search materials..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {filteredMaterials.map((material) => (
                    <Card key={material.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="pt-6 flex flex-col items-center text-center">
                            <div className="mb-4 p-4 bg-muted/50 rounded-full">
                                {getFileIcon(material.fileType)}
                            </div>
                            <CardTitle className="mb-2 line-clamp-1 text-lg">{material.title}</CardTitle>
                            <div className="flex flex-wrap gap-2 justify-center mb-4">
                                <Badge variant="outline">{getSubjectName(material.subjectId)}</Badge>
                                <Badge variant="secondary" className="uppercase">{material.fileType}</Badge>
                            </div>
                            <Button variant="outline" size="sm" className="w-full mt-auto">
                                <Download size={14} className="mr-2" /> Download
                            </Button>
                        </CardContent>
                    </Card>
                ))}
                {filteredMaterials.length === 0 && (
                    <div className="col-span-full text-center py-10 text-muted-foreground">
                        No study materials found.
                    </div>
                )}
            </div>
        </div>
    );
}
