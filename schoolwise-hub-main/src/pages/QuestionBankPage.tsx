
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { mockQuestions, mockSubjects } from '@/data/mockData';
import { Search, Plus, HelpCircle, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export default function QuestionBankPage() {
    const { user } = useAuth();
    const [search, setSearch] = useState('');

    const filteredQuestions = mockQuestions.filter(q =>
        q.text.toLowerCase().includes(search.toLowerCase())
    );

    const getSubjectName = (subjectId: string) => {
        return mockSubjects.find(s => s.id === subjectId)?.name || 'Unknown Subject';
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'easy': return 'bg-green-500/10 text-green-700 hover:bg-green-500/20';
            case 'medium': return 'bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20';
            case 'hard': return 'bg-red-500/10 text-red-700 hover:bg-red-500/20';
            default: return 'bg-gray-100';
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Question Bank"
                description="Repository of questions for tests and exams"
                actions={user?.role === 'teacher' ? <Button><Plus size={16} className="mr-2" />Add Question</Button> : null}
            />

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search questions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
            </div>

            <div className="space-y-4">
                {filteredQuestions.map((question) => (
                    <Card key={question.id}>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline">{getSubjectName(question.subjectId)}</Badge>
                                    <Badge className={getDifficultyColor(question.difficulty)} variant="secondary">
                                        {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                                    </Badge>
                                    <Badge variant="secondary">{question.marks} Marks</Badge>
                                </div>
                                <Button variant="ghost" size="sm"><Eye size={16} /></Button>
                            </div>
                            <CardTitle className="text-lg mt-2">{question.text}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {question.type === 'mcq' && question.options && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                                    {question.options.map((option, idx) => (
                                        <div key={idx} className={`p-3 rounded-md border ${question.correctAnswer === option ? 'border-green-500 bg-green-50' : 'border-input'}`}>
                                            <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span> {option}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
                {filteredQuestions.length === 0 && (
                    <div className="col-span-full text-center py-10 text-muted-foreground">
                        No questions found.
                    </div>
                )}
            </div>
        </div>
    );
}
