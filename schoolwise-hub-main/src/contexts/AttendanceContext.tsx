import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { eachDayOfInterval, endOfMonth, format, isWeekend, startOfMonth, subMonths } from "date-fns";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import type {
  AttendanceStatus,
  HierarchySelection,
  SchoolStudent,
  StudentAttendanceEntry,
} from "@/types";

interface AttendanceContextType {
  records: StudentAttendanceEntry[];
  getStudentsForSelection: (selection: HierarchySelection) => SchoolStudent[];
  getRecordsForSelection: (selection: HierarchySelection, monthDate?: Date) => StudentAttendanceEntry[];
  getRecordsForStudent: (studentId: string, monthDate?: Date) => StudentAttendanceEntry[];
  getStatusForStudentOnDate: (studentId: string, date: string) => AttendanceStatus | undefined;
  submitAttendance: (date: string, updates: Record<string, AttendanceStatus>) => void;
  linkedStudentIdsByRole: { student: string[]; parent: string[] };
}

const AttendanceContext = createContext<AttendanceContextType | undefined>(undefined);

function makeSeed(studentId: string, date: string) {
  return `${studentId}-${date}`.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function generateInitialAttendance(students: SchoolStudent[]) {
  const months = [subMonths(new Date(), 3), subMonths(new Date(), 2), subMonths(new Date(), 1), new Date()];
  const entries: StudentAttendanceEntry[] = [];

  students.forEach((student) => {
    months.forEach((month) => {
      eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) }).forEach((day) => {
        if (isWeekend(day)) {
          return;
        }

        const date = format(day, "yyyy-MM-dd");
        const seed = makeSeed(student.id, date);
        const status: AttendanceStatus = seed % 11 === 0 || seed % 17 === 0 ? "absent" : "present";

        entries.push({
          id: `att-${student.id}-${date}`,
          studentId: student.id,
          date,
          status,
        });
      });
    });
  });

  return entries;
}

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const { students, getStudentsBySelection } = useSchoolStructure();
  const [records, setRecords] = useState<StudentAttendanceEntry[]>(() => generateInitialAttendance(students));

  const value = useMemo<AttendanceContextType>(() => {
    const getStudentsForSelection = (selection: HierarchySelection) => getStudentsBySelection(selection);

    const getRecordsForSelection = (selection: HierarchySelection, monthDate?: Date) => {
      const scopedStudents = new Set(getStudentsBySelection(selection).map((student) => student.id));
      const monthKey = monthDate ? format(monthDate, "yyyy-MM") : undefined;

      return records.filter((record) => {
        if (!scopedStudents.has(record.studentId)) return false;
        if (monthKey) return record.date.startsWith(monthKey);
        return true;
      });
    };

    const getRecordsForStudent = (studentId: string, monthDate?: Date) => {
      const monthKey = monthDate ? format(monthDate, "yyyy-MM") : undefined;
      return records.filter((record) => {
        if (record.studentId !== studentId) return false;
        if (monthKey) return record.date.startsWith(monthKey);
        return true;
      });
    };

    return {
      records,
      getStudentsForSelection,
      getRecordsForSelection,
      getRecordsForStudent,
      getStatusForStudentOnDate: (studentId: string, date: string) =>
        records.find((record) => record.studentId === studentId && record.date === date)?.status,
      submitAttendance: (date: string, updates: Record<string, AttendanceStatus>) => {
        setRecords((current) => {
          const withoutSameDate = current.filter(
            (record) => !(record.date === date && Object.prototype.hasOwnProperty.call(updates, record.studentId)),
          );

          const submittedEntries = Object.entries(updates).map(([studentId, status]) => ({
            id: `att-${studentId}-${date}`,
            studentId,
            date,
            status,
          }));

          return [...withoutSameDate, ...submittedEntries];
        });
      },
      linkedStudentIdsByRole: {
        student: students.filter((student) => student.email === "ananya.singh@schoolwise.edu").map((student) => student.id),
        parent: students
          .filter((student) => ["ananya.singh@schoolwise.edu", "dev.malhotra@schoolwise.edu"].includes(student.email))
          .map((student) => student.id),
      },
    };
  }, [getStudentsBySelection, records, students]);

  return <AttendanceContext.Provider value={value}>{children}</AttendanceContext.Provider>;
}

export function useAttendance() {
  const context = useContext(AttendanceContext);

  if (!context) {
    throw new Error("useAttendance must be used within an AttendanceProvider");
  }

  return context;
}
