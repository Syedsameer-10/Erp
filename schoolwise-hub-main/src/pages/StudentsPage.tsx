import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockStudents, mockClasses, mockGrades } from '@/data/mockData';
import { Search, Plus, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { AddStudentModal } from '@/components/students/AddStudentModal';
import { Student } from '@/types';

export default function StudentsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [studentsData, setStudentsData] = useState<Student[]>(mockStudents);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const students = studentsData.map(s => {
    const studentClass = mockClasses.find(c => c.id === s.classId);
    const studentGrade = studentClass ? mockGrades.find(g => g.id === studentClass.gradeId) : null;

    return {
      ...s,
      className: studentClass ? studentClass.name : 'Unassigned',
      sectionName: studentClass ? studentClass.section : '',
      gradeName: studentGrade ? studentGrade.name : '',
    };
  }).filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddStudent = (newStudent: Student) => {
    setStudentsData([...studentsData, newStudent]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Students"
        description="Manage all students in the school"
        actions={user?.role !== 'governing_body' ? <Button onClick={() => setIsAddModalOpen(true)}><Plus size={16} className="mr-2" />Add Student</Button> : null}
      />

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline"><Filter size={16} className="mr-2" />Filters</Button>
          </div>

          <DataTable
            data={students}
            keyExtractor={(item) => item.id}
            columns={[
              { key: 'rollNumber', header: 'Roll No' },
              { key: 'name', header: 'Name' },
              { key: 'email', header: 'Email' },
              { key: 'gradeName', header: 'Grade' },
              { key: 'className', header: 'Class' },
              { key: 'sectionName', header: 'Section' },
              {
                key: 'actions',
                header: 'Actions',
                render: () => <Button variant="ghost" size="sm">View</Button>
              },
            ]}
          />
        </CardContent>
      </Card>

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddStudent}
      />
    </div>
  );
}
