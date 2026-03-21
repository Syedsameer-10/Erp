import {
  Users, GraduationCap, Building, Layers, CreditCard,
  TrendingUp, Calendar, BookOpen, UserCheck, AlertCircle, ChevronRight, User
} from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockDashboardStats, mockEvents, mockAnnouncements, mockGrades, mockClasses, mockStudents, mockTeachers } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const attendanceData = [
  { name: 'Grade 9', present: 92, absent: 8 },
  { name: 'Grade 10', present: 88, absent: 12 },
  { name: 'Grade 11', present: 95, absent: 5 },
  { name: 'Grade 12', present: 90, absent: 10 },
];

const performanceData = [
  { subject: 'Math', grade9: 78, grade10: 82, grade11: 75, grade12: 80 },
  { subject: 'Science', grade9: 85, grade10: 79, grade11: 88, grade12: 84 },
  { subject: 'English', grade9: 72, grade10: 76, grade11: 80, grade12: 78 },
  { subject: 'Social', grade9: 80, grade10: 84, grade11: 82, grade12: 86 },
];

const feeCollectionData = [
  { name: 'Collected', value: 15250000, color: 'hsl(var(--success))' },
  { name: 'Pending', value: 3750000, color: 'hsl(var(--warning))' },
  { name: 'Overdue', value: 500000, color: 'hsl(var(--destructive))' },
];

const monthlyAttendanceTrend = [
  { month: 'Sep', attendance: 94 },
  { month: 'Oct', attendance: 92 },
  { month: 'Nov', attendance: 95 },
  { month: 'Dec', attendance: 88 },
  { month: 'Jan', attendance: 93 },
];

export function AdminDashboard() {
  const stats = mockDashboardStats.admin;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Admin Dashboard"
        description="Welcome back! Here's an overview of your school."
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Download Report</Button>
            <Button>Quick Actions</Button>
          </div>
        }
      />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="structure">Class Structure</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <StatCard
              title="Total Students"
              value={stats.totalStudents}
              icon={GraduationCap}
              trend={{ value: 5.2, isPositive: true }}
            />
            <StatCard
              title="Total Teachers"
              value={stats.totalTeachers}
              icon={Users}
              trend={{ value: 2.1, isPositive: true }}
            />
            <StatCard
              title="Total Classes"
              value={stats.totalClasses}
              subtitle={`${stats.totalSections} sections`}
              icon={Building}
            />
            <StatCard
              title="Today's Attendance"
              value={`${stats.attendanceToday}%`}
              icon={UserCheck}
              variant="accent"
            />
            <StatCard
              title="Fees Collected"
              value={`₹${(stats.totalFeesCollected / 100000).toFixed(1)}L`}
              subtitle={`₹${(stats.pendingFees / 100000).toFixed(1)}L pending`}
              icon={CreditCard}
              variant="success"
            />
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Attendance by Standard */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-accent" />
                  Attendance by Standard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="present" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Present %" />
                    <Bar dataKey="absent" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} name="Absent %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Fee Collection Status */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-accent" />
                  Fee Collection Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={feeCollectionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {feeCollectionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) => `₹${(value / 100000).toFixed(1)}L`}
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance Analytics */}
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  Academic Performance by Standard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="subject" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="grade9" fill="hsl(var(--chart-1))" name="Grade 9" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="grade10" fill="hsl(var(--chart-2))" name="Grade 10" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="grade11" fill="hsl(var(--chart-3))" name="Grade 11" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="grade12" fill="hsl(var(--chart-4))" name="Grade 12" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Attendance Trend */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold">Attendance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={monthlyAttendanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="hsl(var(--accent))"
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--accent))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-accent" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockEvents.slice(0, 4).map((event) => (
                  <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex flex-col items-center justify-center">
                      <span className="text-xs font-bold text-accent">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase">
                        {new Date(event.date).toLocaleString('default', { month: 'short' })}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{event.name}</p>
                      <p className="text-xs text-muted-foreground">{event.venue}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {event.registeredCount}/{event.capacity} registered
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Announcements */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-accent" />
                  Recent Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex-start items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${announcement.type === 'school-wide'
                        ? 'bg-primary/10 text-primary'
                        : announcement.type === 'standard'
                          ? 'bg-accent/10 text-accent'
                          : 'bg-muted text-muted-foreground'
                        }`}>
                        {announcement.type === 'school-wide' ? 'All' : announcement.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(announcement.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="font-medium text-sm">{announcement.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                      {announcement.content}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <GraduationCap size={16} />
                  Add New Student
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Users size={16} />
                  Add New Teacher
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Building size={16} />
                  Create Class
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Layers size={16} />
                  Manage Grades
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <BookOpen size={16} />
                  View Reports
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Calendar size={16} />
                  Schedule Event
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="structure">
          <Card>
            <CardHeader>
              <CardTitle>School Hierarchy</CardTitle>
              <CardDescription>View and manage Grades, Classes, and assigned staff.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="w-full">
                {mockGrades.map((grade) => {
                  const gradeClasses = mockClasses.filter(c => c.gradeId === grade.id);
                  return (
                    <AccordionItem key={grade.id} value={grade.id}>
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center gap-3">
                          <Layers className="text-primary w-5 h-5" />
                          <span>{grade.name}</span>
                          <Badge variant="secondary" className="ml-2">{gradeClasses.length} Classes</Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-6 space-y-2">
                        {gradeClasses.length > 0 ? (
                          gradeClasses.map(cls => {
                            const studentCount = mockStudents.filter(s => s.classId === cls.id).length;
                            const teacher = mockTeachers.find(t => t.id === cls.classTeacherId);
                            return (
                              <div key={cls.id} className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                                <div className="flex items-center gap-3">
                                  <Building className="text-muted-foreground w-4 h-4" />
                                  <span className="font-medium">{cls.name}</span>
                                  <Badge variant="outline" className="text-xs">{cls.section}</Badge>
                                </div>
                                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {studentCount} Students
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {teacher?.name || 'No Teacher'}
                                  </div>
                                  <Button variant="ghost" size="sm" className="h-6">View Details <ChevronRight className="w-3 h-3 ml-1" /></Button>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="text-sm text-muted-foreground p-2">No classes added to this grade yet.</div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
