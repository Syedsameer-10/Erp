import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockStudents, mockClasses } from '@/data/mockData';
import { Check, X, Search, Calendar, Save, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

export function TeacherAttendanceView() {
    const { user } = useAuth();
    const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
    const [searchTerm, setSearchTerm] = useState('');

    // 1. Identify Teacher's Class
    const myClass = useMemo(() => {
        if (!user) return null;
        return mockClasses.find(c => c.classTeacherId === user.id);
    }, [user]);

    // 2. Filter Students by Class
    const classStudents = useMemo(() => {
        if (!myClass) return [];
        return mockStudents.filter(s => s.classId === myClass.id);
    }, [myClass]);

    // Initialize all as present if not set
    const getStatus = (id: string) => attendance[id] || 'present';

    const toggleStatus = (id: string) => {
        if (user?.role === 'governing_body') return;
        setAttendance(prev => {
            const current = prev[id] || 'present';
            const next = current === 'present' ? 'absent' : current === 'absent' ? 'late' : 'present';
            return { ...prev, [id]: next };
        });
    };

    const handleSave = () => {
        if (user?.role === 'governing_body') return;
        toast.success("Attendance submitted successfully", {
            description: `Attendance for ${classStudents.length} students recorded for ${format(new Date(date), 'PPP')}.`
        });
    };

    const filteredStudents = classStudents.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.rollNumber.includes(searchTerm)
    );

    const stats = {
        present: filteredStudents.filter(s => getStatus(s.id) === 'present').length,
        absent: filteredStudents.filter(s => getStatus(s.id) === 'absent').length,
        late: filteredStudents.filter(s => getStatus(s.id) === 'late').length,
    };

    if (!myClass && user?.role === 'teacher') {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
                <AlertTriangle className="h-12 w-12 text-yellow-500" />
                <h2 className="text-xl font-semibold">No Class Assigned</h2>
                <p className="text-muted-foreground">You are not assigned as a Class Teacher for any class.</p>
                <p className="text-sm">Attendance marking is restricted to Class Teachers.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Mark Attendance</h2>
                    <p className="text-muted-foreground">
                        {myClass ? `${myClass.name} (${myClass.academicYear})` : 'All Classes'} • {format(new Date(date), 'PPP')}
                    </p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="pl-9 w-[180px]"
                        />
                    </div>
                    {user?.role !== 'governing_body' && <Button onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Submit</Button>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-green-50/50 border-green-200">
                    <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-green-700">{stats.present}</div>
                        <p className="text-sm text-green-600 font-medium">Present</p>
                    </CardContent>
                </Card>
                <Card className="bg-red-50/50 border-red-200">
                    <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-red-700">{stats.absent}</div>
                        <p className="text-sm text-red-600 font-medium">Absent</p>
                    </CardContent>
                </Card>
                <Card className="bg-yellow-50/50 border-yellow-200">
                    <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-yellow-700">{stats.late}</div>
                        <p className="text-sm text-yellow-600 font-medium">Late</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Student List</CardTitle>
                        <div className="relative w-64">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search student..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8"
                            />
                        </div>
                    </div>
                    <CardDescription>Click on the status button to toggle (Present → Absent → Late)</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {filteredStudents.map((student) => {
                            const status = getStatus(student.id);
                            return (
                                <div key={student.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                            {student.rollNumber}
                                        </div>
                                        <div>
                                            <p className="font-medium">{student.name}</p>
                                            <p className="text-xs text-muted-foreground">{student.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Button
                                            variant={status === 'present' ? 'default' : 'outline'}
                                            className={`w-28 justification-between ${status === 'present' ? 'bg-green-600 hover:bg-green-700' : ''}`}
                                            onClick={() => toggleStatus(student.id)}
                                            disabled={user?.role === 'governing_body'}
                                        >
                                            {status === 'present' ? 'Present' : status === 'absent' ? 'Absent' : 'Late'}
                                            {status === 'present' && <Check className="ml-2 h-4 w-4" />}
                                            {status === 'absent' && <X className="ml-2 h-4 w-4" />}
                                            {status === 'late' && <Calendar className="ml-2 h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
