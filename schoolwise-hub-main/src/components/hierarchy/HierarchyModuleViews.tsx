import { useMemo, useState } from "react";
import { Activity, BarChart3, GraduationCap, School, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { HierarchyTree } from "./HierarchyTree";
import { HierarchyFilters } from "./HierarchyFilters";
import { AdminHierarchyManager } from "./AdminHierarchyManager";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { HierarchySelection } from "@/types";

function useSelectionState() {
  return useState<HierarchySelection>({});
}

export function HierarchySummaryCards() {
  const { getCountsForSelection } = useSchoolStructure();
  const counts = getCountsForSelection({});

  const items = [
    { label: "Standards", value: counts.standards, icon: <School className="h-5 w-5" /> },
    { label: "Classes", value: counts.classes, icon: <GraduationCap className="h-5 w-5" /> },
    { label: "Sections", value: counts.sections, icon: <Activity className="h-5 w-5" /> },
    { label: "Students", value: counts.students, icon: <Users className="h-5 w-5" /> },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label}>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">{item.icon}</div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

export function StudentsHierarchyView() {
  const { session } = useAuth();
  const { classrooms, sections, getStudentsBySelection } = useSchoolStructure();
  const [selection, setSelection] = useSelectionState();
  const students = getStudentsBySelection(selection);

  return (
    <div className="space-y-6">
      {session?.role === "admin" ? <AdminHierarchyManager /> : null}
      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>Chained filters narrow students from standard to class to section.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <HierarchyFilters value={selection} onChange={setSelection} />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Class</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => {
                const section = sections.find((item) => item.id === student.sectionId);
                const classroom = classrooms.find((item) => item.id === section?.classId);

                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{section?.name}</TableCell>
                    <TableCell>{classroom?.code}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <HierarchyTree />
    </div>
  );
}

export function AttendanceHierarchyView() {
  const { classrooms, sections, getStudentsBySelection, getCountsForSelection } = useSchoolStructure();
  const [selection, setSelection] = useSelectionState();
  const students = getStudentsBySelection(selection);
  const counts = getCountsForSelection(selection);

  const attendanceRows = useMemo(
    () =>
      students.map((student, index) => ({
        ...student,
        status: index % 5 === 0 ? "Late" : index % 7 === 0 ? "Absent" : "Present",
        percentage: `${96 - (index % 6)}%`,
      })),
    [students],
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Attendance Filters</CardTitle>
          <CardDescription>Attendance consumes the same structure and chained selectors as the student module.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <HierarchyFilters value={selection} onChange={setSelection} />
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline">{counts.standards} standards</Badge>
            <Badge variant="outline">{counts.classes} classes</Badge>
            <Badge variant="outline">{counts.sections} sections</Badge>
            <Badge>{counts.students} students in scope</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Register</CardTitle>
          <CardDescription>Reusable hierarchy selection drives attendance scope for every row below.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>30-day trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceRows.map((student) => {
                const section = sections.find((item) => item.id === student.sectionId);
                const classroom = classrooms.find((item) => item.id === section?.classId);

                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{classroom?.code}</TableCell>
                    <TableCell>{section?.name}</TableCell>
                    <TableCell>{student.status}</TableCell>
                    <TableCell>{student.percentage}</TableCell>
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

export function AnalyticsHierarchyView() {
  const { standards, getClassesByStandard, getSectionsByClass, getStudentsBySelection } = useSchoolStructure();

  const analyticsRows = useMemo(
    () =>
      standards.map((standard) => {
        const classes = getClassesByStandard(standard.id);
        const sections = classes.flatMap((classroom) => getSectionsByClass(classroom.id));
        const students = getStudentsBySelection({ standardId: standard.id });

        return {
          standard: standard.name,
          classes: classes.length,
          sections: sections.length,
          students: students.length,
          utilization: `${Math.min(98, 70 + students.length * 2)}%`,
        };
      }),
    [getClassesByStandard, getSectionsByClass, getStudentsBySelection, standards],
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Analytics by Hierarchy
          </CardTitle>
          <CardDescription>Reports aggregate directly from the shared academic structure.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Standard</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Sections</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Utilization</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analyticsRows.map((row) => (
                <TableRow key={row.standard}>
                  <TableCell className="font-medium">{row.standard}</TableCell>
                  <TableCell>{row.classes}</TableCell>
                  <TableCell>{row.sections}</TableCell>
                  <TableCell>{row.students}</TableCell>
                  <TableCell>{row.utilization}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
