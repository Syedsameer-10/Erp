import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  filterStudentsByHierarchy,
  mockClassrooms,
  mockHierarchyStudents,
  mockSections,
  mockStandards,
} from "@/data/schoolStructure";
import type {
  HierarchySelection,
  SchoolClassroom,
  SchoolSection,
  SchoolStandard,
  SchoolStudent,
} from "@/types";

interface CreateStandardInput {
  name: string;
  code: string;
  description?: string;
}

interface CreateClassInput {
  standardId: string;
  name: string;
  code: string;
  roomTeacher: string;
}

interface CreateSectionInput {
  classId: string;
  name: string;
  code: string;
}

interface SchoolStructureContextType {
  standards: SchoolStandard[];
  classrooms: SchoolClassroom[];
  sections: SchoolSection[];
  students: SchoolStudent[];
  getClassesByStandard: (standardId?: string) => SchoolClassroom[];
  getSectionsByClass: (classId?: string) => SchoolSection[];
  getStudentsBySelection: (selection: HierarchySelection) => SchoolStudent[];
  getCountsForSelection: (selection: HierarchySelection) => { standards: number; classes: number; sections: number; students: number };
  createStandard: (input: CreateStandardInput) => void;
  createClassroom: (input: CreateClassInput) => void;
  createSection: (input: CreateSectionInput) => void;
}

const SchoolStructureContext = createContext<SchoolStructureContextType | undefined>(undefined);

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function SchoolStructureProvider({ children }: { children: ReactNode }) {
  const [standards, setStandards] = useState<SchoolStandard[]>(mockStandards);
  const [classrooms, setClassrooms] = useState<SchoolClassroom[]>(mockClassrooms);
  const [sections, setSections] = useState<SchoolSection[]>(mockSections);
  const [students] = useState<SchoolStudent[]>(mockHierarchyStudents);

  const value = useMemo<SchoolStructureContextType>(() => {
    const getClassesByStandard = (standardId?: string) =>
      standardId ? classrooms.filter((classroom) => classroom.standardId === standardId) : classrooms;

    const getSectionsByClass = (classId?: string) =>
      classId ? sections.filter((section) => section.classId === classId) : sections;

    const getStudentsBySelection = (selection: HierarchySelection) =>
      filterStudentsByHierarchy(students, sections, classrooms, selection);

    const getCountsForSelection = (selection: HierarchySelection) => {
      const filteredStandards = selection.standardId
        ? standards.filter((standard) => standard.id === selection.standardId)
        : standards;
      const filteredClasses = selection.standardId
        ? classrooms.filter((classroom) => classroom.standardId === selection.standardId)
        : classrooms;
      const filteredSections = selection.classId
        ? sections.filter((section) => section.classId === selection.classId)
        : selection.standardId
          ? sections.filter((section) => filteredClasses.some((classroom) => classroom.id === section.classId))
          : sections;
      const filteredStudents = getStudentsBySelection(selection);

      return {
        standards: filteredStandards.length,
        classes: filteredClasses.length,
        sections: filteredSections.length,
        students: filteredStudents.length,
      };
    };

    return {
      standards,
      classrooms,
      sections,
      students,
      getClassesByStandard,
      getSectionsByClass,
      getStudentsBySelection,
      getCountsForSelection,
      createStandard: (input) => {
        setStandards((current) => [
          ...current,
          {
            id: makeId("std"),
            name: input.name,
            code: input.code,
            description: input.description,
          },
        ]);
      },
      createClassroom: (input) => {
        setClassrooms((current) => [
          ...current,
          {
            id: makeId("cls"),
            standardId: input.standardId,
            name: input.name,
            code: input.code,
            roomTeacher: input.roomTeacher,
          },
        ]);
      },
      createSection: (input) => {
        setSections((current) => [
          ...current,
          {
            id: makeId("sec"),
            classId: input.classId,
            name: input.name,
            code: input.code,
          },
        ]);
      },
    };
  }, [classrooms, sections, standards, students]);

  return <SchoolStructureContext.Provider value={value}>{children}</SchoolStructureContext.Provider>;
}

export function useSchoolStructure() {
  const context = useContext(SchoolStructureContext);

  if (!context) {
    throw new Error("useSchoolStructure must be used within a SchoolStructureProvider");
  }

  return context;
}
