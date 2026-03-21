import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { mockDashboardStats } from '@/data/mockData';

const attendanceData = [
    { name: 'Mon', present: 95 },
    { name: 'Tue', present: 92 },
    { name: 'Wed', present: 96 },
    { name: 'Thu', present: 94 },
    { name: 'Fri', present: 90 },
];

const gradeDistribution = [
    { name: 'Grade A', value: 400 },
    { name: 'Grade B', value: 300 },
    { name: 'Grade C', value: 300 },
    { name: 'Grade D', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function ReportsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Reports & Analytics"
                description="Comprehensive insights into school performance"
            />

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Students</CardTitle>
                        <CardDescription>Current academic year</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{mockDashboardStats.admin.totalStudents}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Fees Collected</CardTitle>
                        <CardDescription>Total revenue</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">${mockDashboardStats.admin.totalFeesCollected.toLocaleString()}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Avg. Attendance</CardTitle>
                        <CardDescription>School-wide average</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{mockDashboardStats.admin.attendanceToday}%</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Weekly Attendance Trends</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                                <XAxis dataKey="name" stroke="#888888" />
                                <YAxis stroke="#888888" />
                                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                                <Line type="monotone" dataKey="present" stroke="#8884d8" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Grade Distribution</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={gradeDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {gradeDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
