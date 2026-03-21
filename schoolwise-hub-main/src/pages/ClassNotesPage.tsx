
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockClassNotes, mockSubjects } from '@/data/mockData';
import { Search, Plus, FileText, Download, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ClassNotesPage() {
    const { user } = useAuth();
    const [search, setSearch] = useState('');

    const filteredNotes = mockClassNotes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase())
    );

    const getSubjectName = (subjectId: string) => {
        return mockSubjects.find(s => s.id === subjectId)?.name || 'Unknown Subject';
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Class Notes"
                description="Access and download class notes and summaries"
                actions={user?.role === 'teacher' ? <Button><Plus size={16} className="mr-2" />Upload Notes</Button> : null}
            />

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search notes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredNotes.map((note) => (
                    <Card key={note.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                                    <FileText className="h-6 w-6 text-blue-600" />
                                </div>
                                <Badge variant="outline">{getSubjectName(note.subjectId)}</Badge>
                            </div>
                            <CardTitle className="mt-4 line-clamp-1">{note.title}</CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(note.uploadedAt).toLocaleDateString()}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                                {note.content}
                            </p>
                            <Button variant="secondary" className="w-full">
                                <Download size={16} className="mr-2" />
                                Download
                            </Button>
                        </CardContent>
                    </Card>
                ))}
                {filteredNotes.length === 0 && (
                    <div className="col-span-full text-center py-10 text-muted-foreground">
                        No notes found.
                    </div>
                )}
            </div>
        </div>
    );
}
