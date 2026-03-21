import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BookOpenCheck,
  CalendarRange,
  CreditCard,
  GraduationCap,
  Layers3,
  LayoutGrid,
  TrendingUp,
  UserSquare2,
  Users,
} from "lucide-react";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import {
  adminKpiBenchmarks,
  adminOperationalInsights,
  classAttendanceData,
  classPerformanceData,
  eventParticipationData,
  libraryCategoryData,
  libraryUsageData,
  sectionAttendanceData,
  standardAttendanceData,
  standardPerformanceData,
} from "@/data/adminAnalytics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const chartPalette = {
  primary: "#3B82F6",
  secondary: "#22C55E",
  accent: "#F59E0B",
  rose: "#EF4444",
  violet: "#64748B",
  emerald: "#22C55E",
  slate: "#94A3B8",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function KpiCard({
  title,
  value,
  detail,
  icon,
  trend,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
  trend: string;
}) {
  return (
    <Card className="overflow-hidden border shadow-sm">
      <CardContent className="relative p-0">
        <div className="absolute inset-x-0 top-0 h-px bg-border" />
        <div className="flex items-start justify-between gap-4 p-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-semibold tracking-tight">{value}</p>
            <p className="text-sm text-muted-foreground">{detail}</p>
            <Badge variant="secondary" className="mt-2 bg-muted text-foreground">
              {trend}
            </Badge>
          </div>
          <div className="rounded-3xl bg-muted p-3 text-foreground">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function ChartCard({
  title,
  description,
  children,
  action,
  className,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="mt-1">{description}</CardDescription>
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function AdminEnterpriseDashboard() {
  const { standards, classrooms, sections, students } = useSchoolStructure();

  const kpis = [
    {
      title: "Total Students",
      value: students.length.toLocaleString(),
      detail: "Active student records across all standards",
      icon: <GraduationCap className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.studentGrowthPercent}% this quarter`,
    },
    {
      title: "Total Teachers",
      value: adminKpiBenchmarks.totalTeachers.toLocaleString(),
      detail: "Faculty mapped to classroom and subject operations",
      icon: <Users className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.teacherGrowthPercent}% this quarter`,
    },
    {
      title: "Standards",
      value: standards.length.toString(),
      detail: "Academic levels currently managed in the system",
      icon: <LayoutGrid className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.standardsGrowthPercent}% this year`,
    },
    {
      title: "Classes",
      value: classrooms.length.toString(),
      detail: "Operational classrooms under active standards",
      icon: <UserSquare2 className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.classesGrowthPercent}% capacity added`,
    },
    {
      title: "Sections",
      value: sections.length.toString(),
      detail: "Sections created to balance class-level density",
      icon: <Layers3 className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.sectionsGrowthPercent}% utilization coverage`,
    },
    {
      title: "Fees Collected",
      value: formatCurrency(adminKpiBenchmarks.totalFeesCollected),
      detail: "Net fees realized in the current academic cycle",
      icon: <CreditCard className="h-6 w-6" />,
      trend: `+${adminKpiBenchmarks.feesGrowthPercent}% against plan`,
    },
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
        <div className="grid gap-8 bg-card p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="bg-muted text-foreground hover:bg-muted">Enterprise Admin Dashboard</Badge>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">School operations at a glance</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                Monitor academic health, attendance, financial collection, event adoption, and library engagement
                from one executive workspace built on structured school hierarchy data.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl">Export executive summary</Button>
              <Button variant="outline" className="rounded-2xl">Review attendance watchlist</Button>
            </div>
          </div>

          <Card className="border bg-muted/20 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-info" />
                Operational Insights
              </CardTitle>
              <CardDescription>Latest signals generated from attendance, academics, events, and library analytics.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {adminOperationalInsights.map((insight, index) => (
                <div key={insight.title}>
                  <div className="space-y-1">
                    <p className="font-medium">{insight.title}</p>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                  </div>
                  {index !== adminOperationalInsights.length - 1 ? <Separator className="mt-4" /> : null}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <ChartCard
          title="Attendance by Standard"
          description="Average attendance percentage across the academic ladder."
          className="xl:col-span-1"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={standardAttendanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="standard" tickLine={false} axisLine={false} />
                <YAxis domain={[85, 100]} tickFormatter={(value) => `${value}%`} />
                <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                <Bar dataKey="attendance" radius={[12, 12, 0, 0]} fill={chartPalette.primary} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Attendance by Class"
          description="Compare daily attendance with late-arrival pressure by class."
          className="xl:col-span-1"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={classAttendanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="className" tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" domain={[85, 100]} tickFormatter={(value) => `${value}%`} />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="right" dataKey="late" name="Late arrivals" radius={[8, 8, 0, 0]} fill={chartPalette.accent} />
                <Line yAxisId="left" type="monotone" dataKey="attendance" name="Attendance %" stroke={chartPalette.secondary} strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Attendance by Section"
          description="Section-level heat reveals clusters needing immediate intervention."
          className="xl:col-span-1"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectionAttendanceData} layout="vertical" margin={{ left: 12 }}>
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" domain={[88, 100]} tickFormatter={(value) => `${value}%`} />
                <YAxis type="category" dataKey="section" width={72} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                <Bar dataKey="attendance" radius={[0, 10, 10, 0]}>
                  {sectionAttendanceData.map((entry) => (
                    <Cell
                      key={entry.section}
                      fill={entry.attendance < 92 ? chartPalette.rose : chartPalette.emerald}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard
          title="Academic Performance by Standard"
          description="Average score, distinction rate, and pass rate across standards."
        >
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={standardPerformanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="standard" tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="averageScore" name="Average score" radius={[10, 10, 0, 0]} fill={chartPalette.violet} />
                <Line yAxisId="right" type="monotone" dataKey="distinctionRate" name="Distinction rate" stroke={chartPalette.accent} strokeWidth={3} />
                <Line yAxisId="right" type="monotone" dataKey="passRate" name="Pass rate" stroke={chartPalette.secondary} strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Class Comparison"
          description="Class-level academic consistency and assignment completion."
        >
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="className" tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="averageScore" name="Average score" fill={chartPalette.primary} radius={[10, 10, 0, 0]} />
                <Bar dataKey="assignments" name="Assignment completion" fill={chartPalette.accent} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <ChartCard
          title="Event Participation Overview"
          description="Track registration, attendance, and target capacity by event."
          action={<Badge variant="secondary" className="bg-muted text-foreground">4 live programs</Badge>}
        >
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventParticipationData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="event" tickLine={false} axisLine={false} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="target" name="Target" fill={chartPalette.slate} radius={[10, 10, 0, 0]} />
                <Bar dataKey="registered" name="Registered" fill={chartPalette.primary} radius={[10, 10, 0, 0]} />
                <Bar dataKey="attended" name="Attended" fill={chartPalette.emerald} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Library Usage Analytics"
          description="Monthly borrowing, returns, and active reader growth."
          action={<Badge variant="secondary" className="bg-muted text-foreground">Reading index +29.7%</Badge>}
        >
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={libraryUsageData}>
                  <defs>
                    <linearGradient id="issuesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartPalette.primary} stopOpacity={0.32} />
                      <stop offset="95%" stopColor={chartPalette.primary} stopOpacity={0.04} />
                    </linearGradient>
                    <linearGradient id="readersFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartPalette.secondary} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={chartPalette.secondary} stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="issues" name="Issues" stroke={chartPalette.primary} fill="url(#issuesFill)" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="returns" name="Returns" stroke={chartPalette.accent} fillOpacity={0} strokeWidth={2.5} />
                  <Area type="monotone" dataKey="activeReaders" name="Active readers" stroke={chartPalette.secondary} fill="url(#readersFill)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={libraryCategoryData}
                    dataKey="usage"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={92}
                    paddingAngle={3}
                  >
                    {libraryCategoryData.map((entry, index) => {
                      const colors = [
                        chartPalette.primary,
                        chartPalette.secondary,
                        chartPalette.accent,
                        chartPalette.violet,
                        chartPalette.rose,
                      ];
                      return <Cell key={entry.category} fill={colors[index % colors.length]} />;
                    })}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`${value}%`, "Usage share"]} />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarRange className="h-5 w-5 text-warning" />
              Attendance Watchlist
            </CardTitle>
            <CardDescription>Lowest-performing segments requiring intervention this week.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sectionAttendanceData
              .slice()
              .sort((a, b) => a.attendance - b.attendance)
              .slice(0, 4)
              .map((entry) => (
                <div key={entry.section} className="rounded-2xl border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{entry.section}</p>
                      <p className="text-sm text-muted-foreground">Attendance recovery plan recommended</p>
                    </div>
                    <Badge variant="destructive">{entry.attendance}%</Badge>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpenCheck className="h-5 w-5 text-info" />
              Executive Snapshot
            </CardTitle>
            <CardDescription>Cross-functional indicators combining academic, event, and library performance.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border bg-muted/25 p-5">
              <p className="text-sm text-muted-foreground">Best-performing standard</p>
              <p className="mt-2 text-2xl font-semibold">Standard 6</p>
              <p className="mt-2 text-sm text-muted-foreground">82 average score, 95.2% attendance, 98% pass rate.</p>
            </div>
            <div className="rounded-2xl border bg-muted/25 p-5">
              <p className="text-sm text-muted-foreground">Top event conversion</p>
              <p className="mt-2 text-2xl font-semibold">Founders Day</p>
              <p className="mt-2 text-sm text-muted-foreground">494 attendees from 520 registrations and 540 target seats.</p>
            </div>
            <div className="rounded-2xl border bg-muted/25 p-5">
              <p className="text-sm text-muted-foreground">Library peak month</p>
              <p className="mt-2 text-2xl font-semibold">June</p>
              <p className="mt-2 text-sm text-muted-foreground">556 issues and 244 active readers across all categories.</p>
            </div>
            <div className="rounded-2xl border bg-muted/25 p-5">
              <p className="text-sm text-muted-foreground">Fee realization status</p>
              <p className="mt-2 text-2xl font-semibold">92.4%</p>
              <p className="mt-2 text-sm text-muted-foreground">Collection pace remains ahead of target with 8.4% growth.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
