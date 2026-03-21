import {
  Users, BookOpen, ClipboardList, Calendar, Clock,
  TrendingUp, UserCheck, Star
} from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockLessonPlans, mockClasses, mockClassSubjectTeachers, mockSubjects, mockGrades } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export function TeacherDashboard() {
  const { user } = useAuth();

  if (!user) return null;

  // 1. Determine Roles
  const myClass = mockClasses.find(c => c.classTeacherId === user.id);
  const mySubjectAssignments = mockClassSubjectTeachers.filter(cst => cst.teacherId === user.id);

  // 2. Derive Data
  const isClassTeacher = !!myClass;
  const totalStudents = myClass ? myClass.capacity : 0; // simplified
  const assignedSubjectsCount = mySubjectAssignments.length;

  const relevantSubjects = mySubjectAssignments.map(assignment => {
    const subject = mockSubjects.find(s => s.id === assignment.subjectId);
    const cls = mockClasses.find(c => c.id === assignment.classId);
    const grade = cls ? mockGrades.find(g => g.id === cls.gradeId) : null;
    return { ...subject, className: cls?.name, gradeName: grade?.name };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title={`Welcome, ${user?.name?.split(' ')[0]}`}
        description={isClassTeacher ? `Class Teacher of ${myClass.name}` : "Subject Teacher Dashboard"}
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Mark Attendance</Button>
            <Button>Create Lesson Plan</Button>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isClassTeacher && (
          <StatCard
            title="My Class"
            value={myClass.name}
            subtitle={`${totalStudents} Students`}
            icon={Star}
            variant="accent"
          />
        )}
        <StatCard
          title="Assigned Subjects"
          value={assignedSubjectsCount}
          icon={BookOpen}
        />
        <StatCard
          title="Lessons This Week"
          value={18} // Mock
          icon={ClipboardList}
        />
        <StatCard
          title="Pending Tasks"
          value={5} // Mock
          icon={Clock}
          variant="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Teacher Section */}
        {isClassTeacher && (
          <Card className="border-accent/50 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-accent" />
                My Class Overview ({myClass.name})
              </CardTitle>
              <CardDescription>You have full access to this class.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border">
                  <span>Attendance Today</span>
                  <span className="font-bold text-green-600">92%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border">
                  <span>Pending Reports</span>
                  <span className="font-bold text-orange-500">3</span>
                </div>
                <Button className="w-full" variant="secondary">View Full Class Report</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Subject Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              My Subjects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {relevantSubjects.map((sub, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50">
                  <div>
                    <p className="font-medium">{sub.name}</p>
                    <p className="text-xs text-muted-foreground">{sub.className} ({sub.gradeName})</p>
                  </div>
                  <Button variant="ghost" size="sm">View Marks</Button>
                </div>
              ))}
              {relevantSubjects.length === 0 && <p className="text-muted-foreground text-sm">No subjects assigned.</p>}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lesson Plans Section */}
      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Lesson Plans</CardTitle>
          <Button variant="ghost" size="sm">View All</Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockLessonPlans.slice(0, 3).map((lesson) => (
            <div key={lesson.id} className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <BookOpen size={18} className="text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{lesson.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {new Date(lesson.scheduledDate).toLocaleDateString()} • {lesson.duration}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
