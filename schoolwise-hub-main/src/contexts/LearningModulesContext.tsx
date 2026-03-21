import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  classNotesSeed,
  lessonPlansSeed,
  questionBankSeed,
  studentEmailAccessMap,
  studyMaterialsSeed,
} from "@/data/learningModules";
import { useAuth } from "@/contexts/AuthContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import type {
  LearningClassNote,
  LearningLessonPlan,
  LearningStudyMaterial,
  QuestionBankEntry,
} from "@/types";

interface LessonDraftInput {
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  title: string;
  objectives: string;
  content: string;
  activities: string;
  assessment: string;
  resources: string;
  durationMinutes: number;
  date: string;
}

interface QuestionDraftInput {
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  unit: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  type: "mcq" | "short-answer" | "long-answer" | "case-study";
  lessonId: string;
  question: string;
  answer: string;
  marks: number;
}

interface LearningModulesContextType {
  lessons: LearningLessonPlan[];
  notes: LearningClassNote[];
  materials: LearningStudyMaterial[];
  questions: QuestionBankEntry[];
  visibleLessons: LearningLessonPlan[];
  visibleNotes: LearningClassNote[];
  visibleMaterials: LearningStudyMaterial[];
  addLesson: (input: LessonDraftInput) => void;
  addQuestion: (input: QuestionDraftInput) => void;
}

const LearningModulesContext = createContext<LearningModulesContextType | undefined>(undefined);

function toList(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function LearningModulesProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const { students } = useSchoolStructure();
  const [lessons, setLessons] = useState<LearningLessonPlan[]>(lessonPlansSeed);
  const [questions, setQuestions] = useState<QuestionBankEntry[]>(questionBankSeed);
  const [notes] = useState<LearningClassNote[]>(classNotesSeed);
  const [materials] = useState<LearningStudyMaterial[]>(studyMaterialsSeed);

  const value = useMemo<LearningModulesContextType>(() => {
    const learnerEmails =
      session?.email ? studentEmailAccessMap[session.email] ?? [] : [];

    const visibleSectionIds = students
      .filter((student) => learnerEmails.includes(student.email))
      .map((student) => student.sectionId);

    const visibleLessons =
      session?.role === "student" || session?.role === "parent"
        ? lessons.filter((lesson) => visibleSectionIds.includes(lesson.sectionId))
        : lessons;

    const visibleNotes =
      session?.role === "student" || session?.role === "parent"
        ? notes.filter((note) => visibleSectionIds.includes(note.sectionId))
        : notes;

    const visibleMaterials =
      session?.role === "student" || session?.role === "parent"
        ? materials.filter((material) => visibleSectionIds.includes(material.sectionId))
        : materials;

    return {
      lessons,
      notes,
      materials,
      questions,
      visibleLessons,
      visibleNotes,
      visibleMaterials,
      addLesson: (input) => {
        setLessons((current) => [
          ...current,
          {
            id: makeId("lesson"),
            standardId: input.standardId,
            classId: input.classId,
            sectionId: input.sectionId,
            subject: input.subject,
            title: input.title,
            objectives: toList(input.objectives),
            content: input.content,
            activities: toList(input.activities),
            assessment: input.assessment,
            resources: toList(input.resources),
            durationMinutes: input.durationMinutes,
            date: input.date,
          },
        ]);
      },
      addQuestion: (input) => {
        setQuestions((current) => [
          ...current,
          {
            id: makeId("qbank"),
            standardId: input.standardId,
            classId: input.classId,
            sectionId: input.sectionId,
            subject: input.subject,
            unit: input.unit,
            topic: input.topic,
            difficulty: input.difficulty,
            type: input.type,
            lessonId: input.lessonId,
            question: input.question,
            answer: input.answer,
            marks: input.marks,
          },
        ]);
      },
    };
  }, [lessons, materials, notes, questions, session?.email, session?.role, students]);

  return <LearningModulesContext.Provider value={value}>{children}</LearningModulesContext.Provider>;
}

export function useLearningModules() {
  const context = useContext(LearningModulesContext);

  if (!context) {
    throw new Error("useLearningModules must be used within a LearningModulesProvider");
  }

  return context;
}
