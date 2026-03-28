import { useMemo } from "react";
import { format, subMonths } from "date-fns";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, CreditCard, GraduationCap, Layers3, Users } from "lucide-react";
import { useAttendance } from "@/contexts/AttendanceContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { adminKpiBenchmarks } from "@/data/adminAnalytics";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-4 p-6">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-semibold tracking-tight">{value}</p>
          <p className="text-sm text-muted-foreground">{detail}</p>
        </div>
        <div className="rounded-2xl bg-muted p-3 text-foreground">{icon}</div>
      </CardContent>
    </Card>
  );
}

export function AdminEnterpriseDashboard() {
  const { students, standards, classrooms, sections } = useSchoolStructure();
  const { records } = useAttendance();

  const leaveTrendData = useMemo(
    () =>
      [5, 4, 3, 2, 1, 0].map((offset) => {
        const month = subMonths(new Date(), offset);
        const monthKey = format(month, "yyyy-MM");
        const monthRecords = records.filter((record) => record.date.startsWith(monthKey));
        const leaveCount = monthRecords.filter((record) => record.status === "absent").length;
        const studentCount = new Set(monthRecords.map((record) => record.studentId)).size || students.length;

        return {
          month: format(month, "MMM"),
          leaves: leaveCount,
          avgPerStudent: Number((leaveCount / Math.max(studentCount, 1)).toFixed(1)),
        };
      }),
    [records, students.length],
  );

  const currentMonthLeaves = leaveTrendData[leaveTrendData.length - 1]?.leaves ?? 0;

  const kpis = [
    {
      title: "Students",
      value: students.length.toString(),
      detail: "Live hierarchy-linked learner records",
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      title: "Teachers",
      value: adminKpiBenchmarks.totalTeachers.toLocaleString(),
      detail: "Faculty capacity in current workspace",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Sections",
      value: sections.length.toString(),
      detail: "Operational sections across active classes",
      icon: <Layers3 className="h-5 w-5" />,
    },
    {
      title: "Fees Collected",
      value: formatCurrency(adminKpiBenchmarks.totalFeesCollected),
      detail: "Mock fee realization for this cycle",
      icon: <CreditCard className="h-5 w-5" />,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border bg-card p-6 sm:p-8">
        <div className="space-y-3">
          <Badge variant="secondary" className="bg-muted text-foreground">Admin overview</Badge>
          <h2 className="text-3xl font-semibold tracking-tight">Leave frequency across the school</h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
            The admin dashboard is intentionally reduced to the core operating view: student leave behavior over time, supported by a small set of top-line counts.
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </section>

      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Student leave frequency</CardTitle>
            <CardDescription>Monthly count of absent attendance records from the shared attendance system.</CardDescription>
          </div>
          <Badge variant="outline" className="w-fit">
            {currentMonthLeaves} leaves this month
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-muted/20">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">Standards in scope</p>
                <p className="mt-2 text-2xl font-semibold">{standards.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-muted/20">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">Classes in scope</p>
                <p className="mt-2 text-2xl font-semibold">{classrooms.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-muted/20">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">Watch level</p>
                <div className="mt-2 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <p className="text-2xl font-semibold">{currentMonthLeaves > 20 ? "Elevated" : "Stable"}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leaveTrendData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(value: number, name: string) =>
                    name === "avgPerStudent" ? [`${value}`, "Avg leave per student"] : [`${value}`, "Leave records"]}
                />
                <Bar dataKey="leaves" fill="#3B82F6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
