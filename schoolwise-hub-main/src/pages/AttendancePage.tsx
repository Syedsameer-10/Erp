import { useAuth } from '@/contexts/AuthContext';
import { TeacherAttendanceView } from './attendance/TeacherAttendanceView';
import { StudentAttendanceView } from './attendance/StudentAttendanceView';
import { Card, CardContent } from '@/components/ui/card';

export default function AttendancePage() {
  const { user } = useAuth();

  if (!user) return null;

  if (user.role === 'teacher' || user.role === 'admin' || user.role === 'principal' || user.role === 'governing_body') {
    return <TeacherAttendanceView />;
  }

  if (user.role === 'student' || user.role === 'parent') {
    return <StudentAttendanceView />;
  }

  return (
    <Card>
      <CardContent className="pt-6">
        Attendance module not configured for this role.
      </CardContent>
    </Card>
  );
}
