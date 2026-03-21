import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
import { mockClassSubjectTeachers, mockSubjects, mockClasses, mockStudents } from '@/data/mockData';
import { toast } from 'sonner';

export default function MarksPage() {
    const { user } = useAuth();
    const [selectedAssignmentId, setSelectedAssignmentId] = useState('');
    const [examType, setExamType] = useState('unit-test');
    const [marksData, setMarksData] = useState<Record<string, string>>({});

    // 1. Get assignments for this teacher
    const myAssignments = useMemo(() => {
        if (!user) return [];
        return mockClassSubjectTeachers.filter(cst => cst.teacherId === user.id);
    }, [user]);

    // 2. Resolve assignment details (Subject + Class)
    const assignmentsDetails = useMemo(() => {
        return myAssignments.map(assign => {
            const subject = mockSubjects.find(s => s.id === assign.subjectId);
            const cls = mockClasses.find(c => c.id === assign.classId);
            return {
                ...assign,
                subjectName: subject?.name || 'Unknown',
                className: cls?.name || 'Unknown'
            };
        });
    }, [myAssignments]);

    // 3. Get students for selected assignment
    const currentAssignment = assignmentsDetails.find(a => a.id === selectedAssignmentId);

    const students = useMemo(() => {
        if (!currentAssignment) return [];
        return mockStudents.filter(s => s.classId === currentAssignment.classId);
    }, [currentAssignment]);

    const handleMarkChange = (studentId: string, value: string) => {
        setMarksData(prev => ({ ...prev, [studentId]: value }));
    };

    const handleSave = () => {
        toast.success("Marks saved successfully", {
            description: `Marks entered for ${Object.keys(marksData).length} students.`
        });
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Marks Entry"
                description="Enter marks for your assigned subjects."
                actions={<Button onClick={handleSave}>Save Marks</Button>}
            />

            <Card>
                <CardHeader>
                    <CardTitle>Select Subject & Exam</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-4">
                    <div className="w-[300px]">
                        <Select value={selectedAssignmentId} onValueChange={setSelectedAssignmentId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Subject / Class" />
                            </SelectTrigger>
                            <SelectContent>
                                {assignmentsDetails.map(a => (
                                    <SelectItem key={a.id} value={a.id}>
                                        {a.subjectName} ({a.className})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="w-[200px]">
                        <Select value={examType} onValueChange={setExamType}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Exam Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="unit-test">Unit Test</SelectItem>
                                <SelectItem value="midterm">Midterm</SelectItem>
                                <SelectItem value="final">Final Exam</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {currentAssignment && (
                <Card>
                    <CardHeader>
                        <CardTitle>Student List - {currentAssignment.className}</CardTitle>
                        <CardDescription>Subject: {currentAssignment.subjectName} • Exam: {examType}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Roll No</TableHead>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Marks Obtained</TableHead>
                                    <TableHead>Max Marks</TableHead>
                                    <TableHead>Grade</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.map(student => (
                                    <TableRow key={student.id}>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell>
                                            <Input
                                                type="number"
                                                className="w-24"
                                                value={marksData[student.id] || ''}
                                                onChange={e => handleMarkChange(student.id, e.target.value)}
                                                placeholder="0"
                                            />
                                        </TableCell>
                                        <TableCell>100</TableCell>
                                        <TableCell>
                                            {marksData[student.id] ? (parseInt(marksData[student.id]) >= 90 ? 'A+' : parseInt(marksData[student.id]) >= 80 ? 'A' : 'B') : '-'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}

            {!currentAssignment && (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                    Select a subject to start entering marks.
                </div>
            )}
        </div>
    );
}
