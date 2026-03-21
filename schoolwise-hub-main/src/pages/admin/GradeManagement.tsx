import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { mockGrades } from '@/data/mockData';
import { Grade } from '@/types';
import { Plus, Layers, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function GradeManagement() {
    const [grades, setGrades] = useState<Grade[]>(mockGrades);
    const [isAdding, setIsAdding] = useState(false);
    const [newGradeName, setNewGradeName] = useState('');
    const [newGradeLevel, setNewGradeLevel] = useState('');

    const handleAddGrade = () => {
        if (!newGradeName || !newGradeLevel) return;

        const newGrade: Grade = {
            id: `gr-${Date.now()}`,
            name: newGradeName,
            level: parseInt(newGradeLevel)
        };

        setGrades([...grades, newGrade]);
        setNewGradeName('');
        setNewGradeLevel('');
        setIsAdding(false);
    };

    const handleDelete = (id: string) => {
        setGrades(grades.filter(g => g.id !== id));
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Grade Management"
                description="Define the academic levels (Grades) for your institution."
                actions={<Button onClick={() => setIsAdding(!isAdding)}><Plus size={16} className="mr-2" /> Add Grade</Button>}
            />

            {isAdding && (
                <Card className="mb-6 border-dashed border-2">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Add New Grade</CardTitle>
                    </CardHeader>
                    <CardContent className="flex gap-4 items-end">
                        <div className="grid gap-2 flex-1">
                            <label className="text-sm font-medium">Grade Name (e.g. "Grade 9")</label>
                            <Input value={newGradeName} onChange={e => setNewGradeName(e.target.value)} placeholder="Enter grade name" />
                        </div>
                        <div className="grid gap-2 w-32">
                            <label className="text-sm font-medium">Level (e.g. 9)</label>
                            <Input type="number" value={newGradeLevel} onChange={e => setNewGradeLevel(e.target.value)} placeholder="9" />
                        </div>
                        <Button onClick={handleAddGrade}>Save Grade</Button>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Level</TableHead>
                                <TableHead>Grade Name</TableHead>
                                <TableHead>ID</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {grades.sort((a, b) => a.level - b.level).map((grade) => (
                                <TableRow key={grade.id}>
                                    <TableCell className="font-medium">{grade.level}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Layers size={16} className="text-muted-foreground" />
                                            {grade.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-xs">{grade.id}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(grade.id)}>
                                            <Trash2 size={16} />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
