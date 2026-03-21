import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { format, subMonths } from "date-fns";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";

export interface MarkRecord {
  id: string;
  studentId: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  examType: "unit-test" | "midterm" | "final" | "assignment";
  examDate: string;
  maxMarks: number;
  marksObtained: number;
  enteredBy: string;
}

interface UpsertMarkInput {
  studentId: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  examType: MarkRecord["examType"];
  examDate: string;
  maxMarks: number;
  marksObtained: number;
  enteredBy: string;
}

interface MarksContextType {
  records: MarkRecord[];
  getRecordsForStudent: (studentId: string) => MarkRecord[];
  getRecordsForSelection: (selection: { standardId?: string; classId?: string; sectionId?: string; subject?: string; examType?: string }) => MarkRecord[];
  upsertMarks: (entries: UpsertMarkInput[]) => void;
}

const MarksContext = createContext<MarksContextType | undefined>(undefined);

const subjectMapByStandard: Record<string, string[]> = {
  "std-6": ["English", "Mathematics", "Science"],
  "std-7": ["English", "Mathematics", "Science"],
  "std-8": ["English", "Mathematics", "Science"],
  "std-9": ["English", "Mathematics", "Science"],
};

function seedFrom(...parts: string[]) {
  return parts.join("-").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function buildInitialRecords(input: {
  students: ReturnType<typeof useSchoolStructure>["students"];
  sections: ReturnType<typeof useSchoolStructure>["sections"];
  classrooms: ReturnType<typeof useSchoolStructure>["classrooms"];
}) {
  const { students, sections, classrooms } = input;
  const examTemplates: Array<Pick<MarkRecord, "examType" | "maxMarks" | "examDate">> = [
    { examType: "unit-test", maxMarks: 30, examDate: format(subMonths(new Date(), 2), "yyyy-MM-12") },
    { examType: "midterm", maxMarks: 50, examDate: format(subMonths(new Date(), 1), "yyyy-MM-18") },
  ];

  return students.flatMap((student) => {
    const section = sections.find((item) => item.id === student.sectionId);
    if (!section) return [];
    const classroom = classrooms.find((item) => item.id === section.classId);
    if (!classroom) return [];

    const subjects = subjectMapByStandard[classroom.standardId] ?? ["General"];

    return examTemplates.flatMap((exam) =>
      subjects.map((subject) => {
        const seed = seedFrom(student.id, subject, exam.examType);
        const marksObtained = Math.max(Math.round(exam.maxMarks * 0.58), Math.min(exam.maxMarks, exam.maxMarks - (seed % 13)));

        return {
          id: `mark-${student.id}-${subject.toLowerCase()}-${exam.examType}`,
          studentId: student.id,
          standardId: classroom.standardId,
          classId: classroom.id,
          sectionId: section.id,
          subject,
          examType: exam.examType,
          examDate: exam.examDate,
          maxMarks: exam.maxMarks,
          marksObtained,
          enteredBy: classroom.roomTeacher,
        } satisfies MarkRecord;
      }),
    );
  });
}

export function MarksProvider({ children }: { children: ReactNode }) {
  const { students, sections, classrooms } = useSchoolStructure();
  const [records, setRecords] = useState<MarkRecord[]>(() => buildInitialRecords({ students, sections, classrooms }));

  const value = useMemo<MarksContextType>(
    () => ({
      records,
      getRecordsForStudent: (studentId) => records.filter((record) => record.studentId === studentId),
      getRecordsForSelection: (selection) =>
        records.filter((record) => {
          if (selection.standardId && record.standardId !== selection.standardId) return false;
          if (selection.classId && record.classId !== selection.classId) return false;
          if (selection.sectionId && record.sectionId !== selection.sectionId) return false;
          if (selection.subject && record.subject !== selection.subject) return false;
          if (selection.examType && record.examType !== selection.examType) return false;
          return true;
        }),
      upsertMarks: (entries) => {
        setRecords((current) => {
          const next = [...current];

          entries.forEach((entry) => {
            const index = next.findIndex(
              (record) =>
                record.studentId === entry.studentId &&
                record.subject === entry.subject &&
                record.examType === entry.examType &&
                record.examDate === entry.examDate,
            );

            const record: MarkRecord = {
              id: index >= 0 ? next[index].id : `mark-${entry.studentId}-${entry.subject.toLowerCase()}-${entry.examType}-${entry.examDate}`,
              ...entry,
            };

            if (index >= 0) {
              next[index] = record;
            } else {
              next.push(record);
            }
          });

          return next;
        });
      },
    }),
    [records],
  );

  return <MarksContext.Provider value={value}>{children}</MarksContext.Provider>;
}

export function useMarks() {
  const context = useContext(MarksContext);

  if (!context) {
    throw new Error("useMarks must be used within a MarksProvider");
  }

  return context;
}
