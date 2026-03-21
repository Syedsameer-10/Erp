import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockGrades, mockClasses, mockStudents } from '@/data/mockData';
import { Student } from '@/types';

interface AddStudentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (student: Student) => void;
}

export function AddStudentModal({ isOpen, onClose, onAdd }: AddStudentModalProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [rollNo, setRollNo] = useState('');
    const [gradeId, setGradeId] = useState('');
    const [classId, setClassId] = useState('');

    const filteredClasses = mockClasses.filter(c => c.gradeId === gradeId);

    const handleSubmit = () => {
        if (!name || !email || !rollNo || !classId) return;

        const newStudent: Student = {
            id: `stu-${Date.now()}`,
            userId: '',
            name,
            email,
            rollNumber: rollNo,
            classId: classId,
            admissionDate: new Date().toISOString().split('T')[0],
            dateOfBirth: '2010-01-01', // Default
            gender: 'other',
            avatar: ''
        };

        onAdd(newStudent);
        onClose();
        resetForm();
    };

    const resetForm = () => {
        setName('');
        setEmail('');
        setRollNo('');
        setGradeId('');
        setClassId('');
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Student</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input id="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Grade</Label>
                        <Select value={gradeId} onValueChange={setGradeId}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockGrades.map(g => (
                                    <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Class</Label>
                        <Select value={classId} onValueChange={setClassId} disabled={!gradeId}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                            <SelectContent>
                                {filteredClasses.map(c => (
                                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="roll" className="text-right">Roll No</Label>
                        <Input id="roll" value={rollNo} onChange={e => setRollNo(e.target.value)} className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit" onClick={handleSubmit}>Save Student</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
