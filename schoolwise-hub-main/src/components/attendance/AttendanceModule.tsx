import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { endOfMonth, format, parseISO, startOfMonth, subMonths } from "date-fns";
import { toast } from "@/components/ui/sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useAttendance } from "@/contexts/AttendanceContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { HierarchyFilters } from "@/components/hierarchy/HierarchyFilters";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AttendanceStatus, HierarchySelection } from "@/types";

const chartColors = {
  primary: "#2563eb",
  secondary: "#0f766e",
  accent: "#f59e0b",
  danger: "#e11d48",
};

function calculatePercentage(records: { status: AttendanceStatus }[]) {
  if (!records.length) return 0;
  const present = records.filter((record) => record.status === "present").length;
  return Number(((present / records.length) * 100).toFixed(1));
}

function TeacherAttendancePanel() {
  const { getStudentsForSelection, getStatusForStudentOnDate, submitAttendance } = useAttendance();
  const { getCountsForSelection } = useSchoolStructure();
  const [selection, setSelection] = useState<HierarchySelection>({});
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const students = getStudentsForSelection(selection);
  const counts = getCountsForSelection(selection);
  const [draft, setDraft] = useState<Record<string, AttendanceStatus>>({});

  useEffect(() => {
    const nextDraft = Object.fromEntries(
      students.map((student) => [
        student.id,
        getStatusForStudentOnDate(student.id, selectedDate) ?? "present",
      ]),
    );

    setDraft(nextDraft);
  }, [getStatusForStudentOnDate, selectedDate, students]);

  const summary = useMemo(() => {
    const values = Object.values(draft);
    return {
      present: values.filter((value) => value === "present").length,
      absent: values.filter((value) => value === "absent").length,
    };
  }, [draft]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" />
            Teacher Attendance Submission
          </CardTitle>
          <CardDescription>Select the hierarchy scope, mark students in bulk or individually, then submit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 xl:grid-cols-[1.4fr_0.6fr]">
            <HierarchyFilters value={selection} onChange={setSelection} />
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline">{counts.standards} standards</Badge>
            <Badge variant="outline">{counts.classes} classes</Badge>
            <Badge variant="outline">{counts.sections} sections</Badge>
            <Badge>{counts.students} students</Badge>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                setDraft(Object.fromEntries(students.map((student) => [student.id, "present" as AttendanceStatus])))
              }
            >
              Mark all present
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                setDraft(Object.fromEntries(students.map((student) => [student.id, "absent" as AttendanceStatus])))
              }
            >
              Mark all absent
            </Button>
            <Button
              onClick={() => {
                submitAttendance(selectedDate, draft);
                toast.success("Attendance submitted", {
                  description: `${students.length} learners updated for ${format(parseISO(selectedDate), "PPP")}.`,
                });
              }}
            >
              Submit attendance
            </Button>
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Students in scope</p>
              <p className="mt-2 text-3xl font-semibold">{students.length}</p>
            </div>
            <Users className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Present</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-600">{summary.present}</p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Absent</p>
              <p className="mt-2 text-3xl font-semibold text-rose-600">{summary.absent}</p>
            </div>
            <XCircle className="h-6 w-6 text-rose-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Attendance rate</p>
              <p className="mt-2 text-3xl font-semibold">{calculatePercentage(Object.values(draft).map((status) => ({ status }))) || 0}%</p>
            </div>
            <TrendingUp className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Student List</CardTitle>
          <CardDescription>Email-based roster generated directly from selected standard, class, and section.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No.</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => {
                const status = draft[student.id] ?? "present";

                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.rollNumber}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant={status === "present" ? "default" : "outline"}
                          className={status === "present" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                          onClick={() => setDraft((current) => ({ ...current, [student.id]: "present" }))}
                        >
                          Present
                        </Button>
                        <Button
                          size="sm"
                          variant={status === "absent" ? "destructive" : "outline"}
                          onClick={() => setDraft((current) => ({ ...current, [student.id]: "absent" }))}
                        >
                          Absent
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function StudentParentAttendancePanel() {
  const { session } = useAuth();
  const { students } = useSchoolStructure();
  const { linkedStudentIdsByRole, getRecordsForStudent } = useAttendance();
  const [activeMonth, setActiveMonth] = useState(startOfMonth(new Date()));

  const linkedIds =
    session?.role === "parent" ? linkedStudentIdsByRole.parent : linkedStudentIdsByRole.student;

  const linkedStudents = students.filter((student) => linkedIds.includes(student.id));
  const [selectedStudentId, setSelectedStudentId] = useState(linkedStudents[0]?.id ?? "");

  useEffect(() => {
    if (!selectedStudentId && linkedStudents[0]) {
      setSelectedStudentId(linkedStudents[0].id);
    }
  }, [linkedStudents, selectedStudentId]);

  const currentStudent = linkedStudents.find((student) => student.id === selectedStudentId) ?? linkedStudents[0];
  const monthlyRecords = currentStudent ? getRecordsForStudent(currentStudent.id, activeMonth) : [];

  const trendData = useMemo(() => {
    if (!currentStudent) return [];

    return [3, 2, 1, 0].map((offset) => {
      const month = subMonths(activeMonth, offset);
      const records = getRecordsForStudent(currentStudent.id, month);
      return {
        month: format(month, "MMM"),
        percentage: calculatePercentage(records),
      };
    });
  }, [activeMonth, currentStudent, getRecordsForStudent]);

  const presentDates = monthlyRecords
    .filter((record) => record.status === "present")
    .map((record) => parseISO(record.date));
  const absentDates = monthlyRecords
    .filter((record) => record.status === "absent")
    .map((record) => parseISO(record.date));

  const monthlyPercentage = calculatePercentage(monthlyRecords);
  const presentCount = monthlyRecords.filter((record) => record.status === "present").length;
  const absentCount = monthlyRecords.filter((record) => record.status === "absent").length;

  if (!currentStudent) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Attendance Calendar</CardTitle>
            <CardDescription>Monthly attendance history for linked learner records.</CardDescription>
          </div>
          <div className="w-full lg:w-72">
            <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
              <SelectTrigger>
                <SelectValue placeholder="Select learner" />
              </SelectTrigger>
              <SelectContent>
                {linkedStudents.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-dashed">
            <CardContent className="flex justify-center p-4">
              <Calendar
                month={activeMonth}
                onMonthChange={setActiveMonth}
                mode="single"
                selected={new Date()}
                modifiers={{ present: presentDates, absent: absentDates }}
                modifiersClassNames={{
                  present: "bg-emerald-100 text-emerald-800 rounded-md",
                  absent: "bg-rose-100 text-rose-800 rounded-md",
                }}
                className="rounded-2xl"
              />
            </CardContent>
          </Card>

          <div className="space-y-4">
            <section className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">Monthly percentage</p>
                  <p className="mt-2 text-3xl font-semibold">{monthlyPercentage}%</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">Present days</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-600">{presentCount}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">Absent days</p>
                  <p className="mt-2 text-3xl font-semibold text-rose-600">{absentCount}</p>
                </CardContent>
              </Card>
            </section>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Attendance Trend</CardTitle>
                <CardDescription>Four-month attendance movement for the selected learner.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <YAxis domain={[75, 100]} tickFormatter={(value) => `${value}%`} />
                      <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                      <Line
                        type="monotone"
                        dataKey="percentage"
                        stroke={chartColors.primary}
                        strokeWidth={3}
                        dot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AttendanceAnalyticsPanel() {
  const { standards, classrooms, sections } = useSchoolStructure();
  const { getRecordsForSelection } = useAttendance();
  const [analyticsMonth, setAnalyticsMonth] = useState(format(new Date(), "yyyy-MM"));
  const analyticsDate = parseISO(`${analyticsMonth}-01`);

  const standardData = useMemo(
    () =>
      standards.map((standard) => {
        const records = getRecordsForSelection({ standardId: standard.id }, analyticsDate);
        return { label: standard.name, percentage: calculatePercentage(records) };
      }),
    [analyticsDate, getRecordsForSelection, standards],
  );

  const classData = useMemo(
    () =>
      classrooms.map((classroom) => {
        const records = getRecordsForSelection({ classId: classroom.id }, analyticsDate);
        return { label: classroom.code, percentage: calculatePercentage(records) };
      }),
    [analyticsDate, classrooms, getRecordsForSelection],
  );

  const sectionData = useMemo(
    () =>
      sections.map((section) => {
        const records = getRecordsForSelection({ sectionId: section.id }, analyticsDate);
        return { label: section.name, percentage: calculatePercentage(records) };
      }),
    [analyticsDate, getRecordsForSelection, sections],
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Attendance Analytics</CardTitle>
            <CardDescription>Standard-wise, class-wise, and section-wise charts from the shared attendance records.</CardDescription>
          </div>
          <div className="w-full lg:w-52">
            <Input type="month" value={analyticsMonth} onChange={(event) => setAnalyticsMonth(event.target.value)} />
          </div>
        </CardHeader>
      </Card>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Standard-wise</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={standardData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis domain={[80, 100]} tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                  <Bar dataKey="percentage" fill={chartColors.primary} radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Class-wise</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={classData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis domain={[80, 100]} tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                  <Line type="monotone" dataKey="percentage" stroke={chartColors.secondary} strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Section-wise</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sectionData} layout="vertical" margin={{ left: 16 }}>
                  <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                  <XAxis type="number" domain={[80, 100]} tickFormatter={(value) => `${value}%`} />
                  <YAxis type="category" dataKey="label" width={80} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value: number) => [`${value}%`, "Attendance"]} />
                  <Bar dataKey="percentage" fill={chartColors.accent} radius={[0, 10, 10, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

export function AttendanceModule() {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  if (session.role === "student" || session.role === "parent") {
    return <StudentParentAttendancePanel />;
  }

  return (
    <Tabs defaultValue="teacher" className="space-y-6">
      <TabsList className="h-auto flex-wrap rounded-2xl p-1">
        <TabsTrigger value="teacher" className="rounded-xl">
          Teacher View
        </TabsTrigger>
        <TabsTrigger value="analytics" className="rounded-xl">
          Analytics
        </TabsTrigger>
      </TabsList>

      <TabsContent value="teacher" className="space-y-6">
        <TeacherAttendancePanel />
      </TabsContent>

      <TabsContent value="analytics" className="space-y-6">
        <AttendanceAnalyticsPanel />
      </TabsContent>
    </Tabs>
  );
}
