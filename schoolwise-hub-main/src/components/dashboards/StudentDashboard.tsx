import {
  BookOpen, Calendar, CreditCard, Library, Clock,
  TrendingUp, CheckCircle, AlertCircle, Download
} from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mockDashboardStats, mockMarks, mockLessonPlans, mockEvents, mockStudyMaterials, mockSubjects } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const subjectPerformance = [
  { subject: 'Math', score: 84, fullMark: 100 },
  { subject: 'Science', score: 90, fullMark: 100 },
  { subject: 'English', score: 76, fullMark: 100 },
  { subject: 'Social', score: 82, fullMark: 100 },
  { subject: 'Computer', score: 88, fullMark: 100 },
];

const attendanceData = [
  { name: 'Present', value: 96.5, color: 'hsl(var(--success))' },
  { name: 'Absent', value: 3.5, color: 'hsl(var(--destructive))' },
];

export function StudentDashboard() {
  const { user } = useAuth();
  const stats = mockDashboardStats.student;

  const upcomingLessons = mockLessonPlans.filter(l => l.status === 'published').slice(0, 3);
  const registeredEvents = mockEvents.slice(0, 2);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title={`Hello, ${user?.name?.split(' ')[0]}!`}
        description="Here's your academic overview"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Attendance"
          value={`${stats.attendancePercentage}%`}
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="Overall Grade"
          value={stats.overallGrade}
          icon={TrendingUp}
          variant="accent"
        />
        <StatCard
          title="Upcoming Lessons"
          value={stats.upcomingLessons}
          icon={BookOpen}
        />
        <StatCard
          title="Pending Fees"
          value={`₹${stats.pendingFees.toLocaleString()}`}
          icon={CreditCard}
          variant={stats.pendingFees > 0 ? 'warning' : 'default'}
        />
        <StatCard
          title="Books Issued"
          value={stats.booksIssued}
          icon={Library}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Performance Radar */}
        <Card className="lg:col-span-2 hover:shadow-md transition-all duration-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Subject-wise Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={subjectPerformance}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="hsl(var(--accent))"
                  fill="hsl(var(--accent))"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attendance Overview */}
        <Card className="hover:shadow-md transition-all duration-200 flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              Attendance Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="relative flex-1 min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold tracking-tighter">{stats.attendancePercentage}%</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Present</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex flex-col items-center p-2 rounded-lg bg-success/10 border border-success/20">
                <span className="text-xl font-bold text-success">87</span>
                <span className="text-xs text-muted-foreground">Present Days</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                <span className="text-xl font-bold text-destructive">3</span>
                <span className="text-xs text-muted-foreground">Absent Days</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Lessons */}
        <Card className="hover:shadow-md transition-all duration-200">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-accent" />
              Upcoming Lessons
            </CardTitle>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingLessons.map((lesson) => (
              <div key={lesson.id} className="group flex items-start gap-3 p-3 rounded-lg border hover:border-accent/50 hover:bg-accent/5 transition-all duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <BookOpen size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">{lesson.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground font-medium">
                      {mockSubjects.find(s => s.id === lesson.subjectId)?.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      • {new Date(lesson.scheduledDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Study Materials */}
        <Card className="hover:shadow-md transition-all duration-200">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Study Materials</CardTitle>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockStudyMaterials.slice(0, 3).map((material) => (
              <div key={material.id} className="group flex items-center gap-3 p-3 rounded-lg border hover:border-accent/50 hover:bg-accent/5 transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <span className="text-[10px] font-bold text-primary uppercase">
                    {material.fileType}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">{material.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {mockSubjects.find(s => s.id === material.subjectId)?.name}
                  </p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                  <Download size={16} />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Events & Fees */}
        <div className="space-y-6">
          {/* Registered Events */}
          <Card className="hover:shadow-md transition-all duration-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-accent" />
                Registered Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {registeredEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-lg bg-accent/5 border border-accent/20 hover:bg-accent/10 transition-colors">
                  <p className="font-medium text-sm">{event.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(event.date).toLocaleDateString()} • {event.venue}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Fee Status */}
          <Card className="hover:shadow-md transition-all duration-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-accent" />
                Fee Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-muted/30 border space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tuition Fee</span>
                    <span className="badge-success flex items-center gap-1"><CheckCircle size={10} /> Paid</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Library Fee</span>
                    <span className="badge-success flex items-center gap-1"><CheckCircle size={10} /> Paid</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-dashed">
                    <span className="text-sm font-medium">Transport Fee</span>
                    <span className="badge-warning flex items-center gap-1"><Clock size={10} /> Pending</span>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-4 gap-2" variant="default">
                <CreditCard size={16} />
                Pay Pending Fees
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
