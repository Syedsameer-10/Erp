import type {
  HierarchySelection,
  SchoolClassroom,
  SchoolSection,
  SchoolStandard,
  SchoolStudent,
} from "@/types";

export const mockStandards: SchoolStandard[] = [
  { id: "std-6", name: "Standard 6", code: "STD-6", description: "Foundation middle school cohort." },
  { id: "std-7", name: "Standard 7", code: "STD-7", description: "Transition year for advanced core subjects." },
  { id: "std-8", name: "Standard 8", code: "STD-8", description: "Upper middle school academic track." },
  { id: "std-9", name: "Standard 9", code: "STD-9", description: "Secondary school preparation cohort." },
];

export const mockClassrooms: SchoolClassroom[] = [
  { id: "cls-6-a", standardId: "std-6", name: "Class A", code: "6-A", roomTeacher: "Ritika Sinha" },
  { id: "cls-6-b", standardId: "std-6", name: "Class B", code: "6-B", roomTeacher: "Farhan Ali" },
  { id: "cls-7-a", standardId: "std-7", name: "Class A", code: "7-A", roomTeacher: "Monika Dutta" },
  { id: "cls-8-a", standardId: "std-8", name: "Class A", code: "8-A", roomTeacher: "Amit Roy" },
  { id: "cls-8-b", standardId: "std-8", name: "Class B", code: "8-B", roomTeacher: "Neha Sharma" },
  { id: "cls-9-a", standardId: "std-9", name: "Class A", code: "9-A", roomTeacher: "Rahul Verma" },
  { id: "cls-9-b", standardId: "std-9", name: "Class B", code: "9-B", roomTeacher: "Pooja Iyer" },
];

export const mockSections: SchoolSection[] = [
  { id: "sec-6-a-1", classId: "cls-6-a", name: "Section Orchid", code: "ORC" },
  { id: "sec-6-a-2", classId: "cls-6-a", name: "Section Lotus", code: "LOT" },
  { id: "sec-6-b-1", classId: "cls-6-b", name: "Section Cedar", code: "CED" },
  { id: "sec-7-a-1", classId: "cls-7-a", name: "Section Maple", code: "MAP" },
  { id: "sec-8-a-1", classId: "cls-8-a", name: "Section River", code: "RIV" },
  { id: "sec-8-b-1", classId: "cls-8-b", name: "Section Summit", code: "SUM" },
  { id: "sec-9-a-1", classId: "cls-9-a", name: "Section Horizon", code: "HOR" },
  { id: "sec-9-a-2", classId: "cls-9-a", name: "Section Nova", code: "NOV" },
  { id: "sec-9-b-1", classId: "cls-9-b", name: "Section Zenith", code: "ZEN" },
];

export const mockHierarchyStudents: SchoolStudent[] = [
  { id: "stu-601", sectionId: "sec-6-a-1", name: "Aditi Menon", email: "aditi.menon@schoolwise.edu", rollNumber: "601" },
  { id: "stu-602", sectionId: "sec-6-a-1", name: "Rohan Das", email: "rohan.das@schoolwise.edu", rollNumber: "602" },
  { id: "stu-603", sectionId: "sec-6-a-2", name: "Sara Khan", email: "sara.khan@schoolwise.edu", rollNumber: "603" },
  { id: "stu-701", sectionId: "sec-7-a-1", name: "Arjun Pillai", email: "arjun.pillai@schoolwise.edu", rollNumber: "701" },
  { id: "stu-801", sectionId: "sec-8-a-1", name: "Meera Joseph", email: "meera.joseph@schoolwise.edu", rollNumber: "801" },
  { id: "stu-802", sectionId: "sec-8-a-1", name: "Kabir Gupta", email: "kabir.gupta@schoolwise.edu", rollNumber: "802" },
  { id: "stu-821", sectionId: "sec-8-b-1", name: "Ishita Rao", email: "ishita.rao@schoolwise.edu", rollNumber: "821" },
  { id: "stu-901", sectionId: "sec-9-a-1", name: "Ananya Singh", email: "ananya.singh@schoolwise.edu", rollNumber: "901" },
  { id: "stu-902", sectionId: "sec-9-a-1", name: "Dev Malhotra", email: "dev.malhotra@schoolwise.edu", rollNumber: "902" },
  { id: "stu-903", sectionId: "sec-9-a-2", name: "Tara Bedi", email: "tara.bedi@schoolwise.edu", rollNumber: "903" },
  { id: "stu-921", sectionId: "sec-9-b-1", name: "Yash Kapoor", email: "yash.kapoor@schoolwise.edu", rollNumber: "921" },
  { id: "stu-922", sectionId: "sec-9-b-1", name: "Naina Kulkarni", email: "naina.kulkarni@schoolwise.edu", rollNumber: "922" },
];

export function filterStudentsByHierarchy(
  students: SchoolStudent[],
  sections: SchoolSection[],
  classrooms: SchoolClassroom[],
  selection: HierarchySelection,
) {
  const allowedSectionIds = new Set(
    sections
      .filter((section) => {
        if (selection.sectionId) return section.id === selection.sectionId;
        if (selection.classId) return section.classId === selection.classId;
        if (selection.standardId) {
          const classMatch = classrooms.find((room) => room.id === section.classId);
          return classMatch?.standardId === selection.standardId;
        }
        return true;
      })
      .map((section) => section.id),
  );

  return students.filter((student) => allowedSectionIds.has(student.sectionId));
}
