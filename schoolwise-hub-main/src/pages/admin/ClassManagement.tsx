import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { mockGrades, mockClasses, mockTeachers } from '@/data/mockData';
import { Class } from '@/types';
import { Plus, Building, User, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export default function ClassManagement() {
    const [classes, setClasses] = useState<Class[]>(mockClasses);
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [section, setSection] = useState('');
    const [gradeId, setGradeId] = useState('');
    const [teacherId, setTeacherId] = useState('');
    const [capacity, setCapacity] = useState('40');

    const handleAddClass = () => {
        if (!name || !section || !gradeId || !teacherId) return;

        const newClass: Class = {
            id: `cls-${Date.now()}`,
            name,
            section,
            gradeId,
            classTeacherId: teacherId,
            academicYear: '2024-2025',
            capacity: parseInt(capacity),
            status: 'active'
        };

        setClasses([...classes, newClass]);
        setIsAdding(false);
        resetForm();
    };

    const resetForm = () => {
        setName('');
        setSection('');
        setGradeId('');
        setTeacherId('');
        setCapacity('40');
    }

    const handleDelete = (id: string) => {
        setClasses(classes.filter(c => c.id !== id));
    };

    const getTeachersName = (id: string) => mockTeachers.find(t => t.id === id)?.name || 'Unknown';
    const getGradeName = (id: string) => mockGrades.find(g => g.id === id)?.name || 'Unknown';

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Class Management"
                description="Create and manage classes, assign sections and class teachers."
                actions={<Button onClick={() => setIsAdding(!isAdding)}><Plus size={16} className="mr-2" /> Create Class</Button>}
            />

            {isAdding && (
                <Card className="mb-6 border-dashed border-2">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Create New Class</CardTitle>
                        <CardDescription>Define class details and assign a primary teacher.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Grade</label>
                                <Select value={gradeId} onValueChange={setGradeId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Grade" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {mockGrades.map(g => (
                                            <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Class Name (e.g. "9-A")</label>
                                <Input value={name} onChange={e => setName(e.target.value)} placeholder="9-A" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Section (e.g. "A")</label>
                                <Input value={section} onChange={e => setSection(e.target.value)} placeholder="A" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Class Teacher</label>
                                <Select value={teacherId} onValueChange={setTeacherId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Teacher" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {mockTeachers.map(t => (
                                            <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Capacity</label>
                                <Input type="number" value={capacity} onChange={e => setCapacity(e.target.value)} />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={handleAddClass}>Create Class</Button>
                            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Class Name</TableHead>
                                <TableHead>Grade</TableHead>
                                <TableHead>Section</TableHead>
                                <TableHead>Class Teacher</TableHead>
                                <TableHead>Capacity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {classes.map((cls) => (
                                <TableRow key={cls.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <Building size={16} className="text-muted-foreground" />
                                            {cls.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>{getGradeName(cls.gradeId)}</TableCell>
                                    <TableCell><Badge variant="outline">{cls.section}</Badge></TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <User size={14} className="text-muted-foreground" />
                                            {getTeachersName(cls.classTeacherId)}
                                        </div>
                                    </TableCell>
                                    <TableCell>{cls.capacity}</TableCell>
                                    <TableCell>
                                        <Badge className={cls.status === 'active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-700'}>
                                            {cls.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(cls.id)}>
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
