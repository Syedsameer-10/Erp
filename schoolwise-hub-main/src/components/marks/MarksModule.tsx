import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookCheck, CheckCircle2, GraduationCap, Save, TrendingUp } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useAttendance } from "@/contexts/AttendanceContext";
import { useMarks } from "@/contexts/MarksContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const marksChartColor = "#3B82F6";

const subjectMapByStandard: Record<string, string[]> = {
  "std-6": ["English", "Mathematics", "Science"],
  "std-7": ["English", "Mathematics", "Science"],
  "std-8": ["English", "Mathematics", "Science"],
  "std-9": ["English", "Mathematics", "Science"],
};

type TeacherDraft = Record<string, string>;

function gradeFromScore(score: number, maxMarks: number) {
  const percentage = maxMarks ? (score / maxMarks) * 100 : 0;
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  return "D";
}

function TeacherMarksPanel() {
  const { session } = useAuth();
  const { records, upsertMarks } = useMarks();
  const { standards, classrooms, sections, students } = useSchoolStructure();
  const [selectedClassId, setSelectedClassId] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [examType, setExamType] = useState<"unit-test" | "midterm" | "final" | "assignment">("unit-test");
  const [examDate, setExamDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [maxMarks, setMaxMarks] = useState("100");
  const [draft, setDraft] = useState<TeacherDraft>({});

  const myClasses = useMemo(
    () => classrooms.filter((classroom) => classroom.roomTeacher === session?.name),
    [classrooms, session?.name],
  );

  const selectedClass = myClasses.find((item) => item.id === selectedClassId) ?? myClasses[0];
  const classSections = sections.filter((section) => section.classId === selectedClass?.id);
  const selectedSection = classSections.find((item) => item.id === selectedSectionId) ?? classSections[0];
  const currentStandard = standards.find((item) => item.id === selectedClass?.standardId);
  const subjects = useMemo(
    () => subjectMapByStandard[selectedClass?.standardId ?? ""] ?? ["General"],
    [selectedClass?.standardId],
  );
  const currentSubject = selectedSubject || subjects[0];
  const scopedStudents = students.filter((student) => student.sectionId === selectedSection?.id);

  useEffect(() => {
    if (!selectedClassId && myClasses[0]) {
      setSelectedClassId(myClasses[0].id);
    }
  }, [myClasses, selectedClassId]);

  useEffect(() => {
    if (selectedClass && !classSections.some((item) => item.id === selectedSectionId)) {
      setSelectedSectionId(classSections[0]?.id ?? "");
    }
  }, [classSections, selectedClass, selectedSectionId]);

  useEffect(() => {
    if (!selectedSubject && subjects[0]) {
      setSelectedSubject(subjects[0]);
    }
  }, [selectedSubject, subjects]);

  useEffect(() => {
    if (!selectedSection || !currentSubject) return;

    const nextDraft = Object.fromEntries(
      scopedStudents.map((student) => {
        const existing = records.find(
          (record) =>
            record.studentId === student.id &&
            record.sectionId === selectedSection.id &&
            record.subject === currentSubject &&
            record.examType === examType,
        );

        return [student.id, existing ? String(existing.marksObtained) : ""];
      }),
    );

    setDraft(nextDraft);
  }, [currentSubject, examType, records, scopedStudents, selectedSection]);

  const summary = useMemo(() => {
    const values = scopedStudents
      .map((student) => Number(draft[student.id]))
      .filter((value) => Number.isFinite(value) && value >= 0);

    const total = values.length;
    const average = total ? Math.round(values.reduce((sum, value) => sum + value, 0) / total) : 0;
    const highPerformers = values.filter((value) => value >= Math.round(Number(maxMarks || 0) * 0.8)).length;

    return { total, average, highPerformers };
  }, [draft, maxMarks, scopedStudents]);

  const chartData = scopedStudents.map((student) => ({
    name: student.rollNumber,
    marks: Number(draft[student.id]) || 0,
  }));

  if (!session) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookCheck className="h-5 w-5 text-info" />
            Teacher Marks Entry
          </CardTitle>
          <CardDescription>Enter and update marks for students assigned to your class-teacher login.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 xl:grid-cols-5">
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
                <SelectContent>
                  {myClasses.map((classroom) => (
                    <SelectItem key={classroom.id} value={classroom.id}>{classroom.code}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Section</Label>
              <Select value={selectedSectionId} onValueChange={setSelectedSectionId}>
                <SelectTrigger><SelectValue placeholder="Select section" /></SelectTrigger>
                <SelectContent>
                  {classSections.map((section) => (
                    <SelectItem key={section.id} value={section.id}>{section.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Select value={currentSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Exam type</Label>
              <Select value={examType} onValueChange={(value) => setExamType(value as typeof examType)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="unit-test">Unit Test</SelectItem>
                  <SelectItem value="midterm">Midterm</SelectItem>
                  <SelectItem value="final">Final</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" value={examDate} onChange={(event) => setExamDate(event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Max marks</Label>
                <Input type="number" min="1" value={maxMarks} onChange={(event) => setMaxMarks(event.target.value)} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentStandard ? <Badge variant="outline">{currentStandard.name}</Badge> : null}
            {selectedClass ? <Badge variant="outline">{selectedClass.code}</Badge> : null}
            {selectedSection ? <Badge variant="outline">{selectedSection.name}</Badge> : null}
            <Badge>{scopedStudents.length} students in scope</Badge>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={() => {
                if (!selectedClass || !selectedSection || !currentSubject) {
                  return;
                }

                const numericMaxMarks = Number(maxMarks) || 100;
                const payload = scopedStudents
                  .filter((student) => draft[student.id] !== "" && Number.isFinite(Number(draft[student.id])))
                  .map((student) => ({
                    studentId: student.id,
                    standardId: selectedClass.standardId,
                    classId: selectedClass.id,
                    sectionId: selectedSection.id,
                    subject: currentSubject,
                    examType,
                    examDate,
                    maxMarks: numericMaxMarks,
                    marksObtained: Number(draft[student.id]),
                    enteredBy: session.name,
                  }));

                upsertMarks(payload);
                toast.success("Marks updated", {
                  description: `${payload.length} student records saved for ${currentSubject}.`,
                });
              }}
            >
              <Save className="mr-2 h-4 w-4" />
              Save marks
            </Button>
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Students</p>
              <p className="mt-2 text-3xl font-semibold">{scopedStudents.length}</p>
            </div>
            <GraduationCap className="h-6 w-6 text-info" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">Average score</p>
              <p className="mt-2 text-3xl font-semibold">{summary.average}</p>
            </div>
            <TrendingUp className="h-6 w-6 text-warning" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">High performers</p>
              <p className="mt-2 text-3xl font-semibold">{summary.highPerformers}</p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-success" />
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Student Marks Sheet</CardTitle>
          <CardDescription>Teacher-owned roster filtered from the shared hierarchy and current session.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No.</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scopedStudents.map((student) => {
                const score = Number(draft[student.id]) || 0;
                const numericMaxMarks = Number(maxMarks) || 100;

                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.rollNumber}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        max={numericMaxMarks}
                        className="w-28"
                        value={draft[student.id] ?? ""}
                        onChange={(event) => setDraft((current) => ({ ...current, [student.id]: event.target.value }))}
                        placeholder="0"
                      />
                    </TableCell>
                    <TableCell>{draft[student.id] ? gradeFromScore(score, numericMaxMarks) : "-"}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Section Performance Snapshot</CardTitle>
          <CardDescription>Live chart from the marks currently on the sheet before or after save.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis />
                <Tooltip formatter={(value: number) => [`${value}`, "Marks"]} />
                <Bar dataKey="marks" fill={marksChartColor} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StudentParentMarksPanel() {
  const { session } = useAuth();
  const { linkedStudentIdsByRole } = useAttendance();
  const { students } = useSchoolStructure();
  const { getRecordsForStudent } = useMarks();
  const linkedIds = session?.role === "parent" ? linkedStudentIdsByRole.parent : linkedStudentIdsByRole.student;
  const linkedStudents = students.filter((student) => linkedIds.includes(student.id));
  const [selectedStudentId, setSelectedStudentId] = useState(linkedStudents[0]?.id ?? "");

  useEffect(() => {
    if (!selectedStudentId && linkedStudents[0]) {
      setSelectedStudentId(linkedStudents[0].id);
    }
  }, [linkedStudents, selectedStudentId]);

  const activeStudent = linkedStudents.find((student) => student.id === selectedStudentId) ?? linkedStudents[0];
  const records = activeStudent ? getRecordsForStudent(activeStudent.id) : [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Marks Overview</CardTitle>
            <CardDescription>Academic records available for the learner linked to this login.</CardDescription>
          </div>
          <div className="w-full lg:w-72">
            <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
              <SelectTrigger><SelectValue placeholder="Select learner" /></SelectTrigger>
              <SelectContent>
                {linkedStudents.map((student) => (
                  <SelectItem key={student.id} value={student.id}>{student.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Exam</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.subject}</TableCell>
                  <TableCell className="capitalize">{record.examType.replace("-", " ")}</TableCell>
                  <TableCell>{record.examDate}</TableCell>
                  <TableCell>{record.marksObtained}/{record.maxMarks}</TableCell>
                  <TableCell>{gradeFromScore(record.marksObtained, record.maxMarks)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export function MarksModule() {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  if (session.role === "teacher") {
    return <TeacherMarksPanel />;
  }

  if (session.role === "student" || session.role === "parent") {
    return <StudentParentMarksPanel />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Marks Workspace</CardTitle>
        <CardDescription>Marks data is available to this role in read-only workflow mode.</CardDescription>
      </CardHeader>
    </Card>
  );
}
