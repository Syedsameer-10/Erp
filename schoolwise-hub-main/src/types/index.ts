// User Roles
export type UserRole = 'admin' | 'principal' | 'teacher' | 'student' | 'parent' | 'librarian' | 'accountant' | 'governing_body';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  standardId?: string;
  classId?: string;
  sectionId?: string;
}

// Academic Structure
export interface Grade {
  id: string;
  name: string; // "9", "10"
  level: number; // 9, 10
}

export interface Class {
  id: string;
  gradeId: string;
  name: string; // "9-A"
  section: string; // "A"
  academicYear: string; // "2024-2025"
  classTeacherId: string;
  capacity: number;
  status: 'active' | 'archived';
}

// Strict Subject-Teacher Mapping per Class
export interface ClassSubjectTeacher {
  id: string;
  classId: string;
  subjectId: string;
  teacherId: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  gradeId: string; // Subjects belong to a Grade level (e.g., 9th Grade Math)
}

// Student (Bound to Class)
export interface Student {
  id: string;
  userId: string;
  email: string;
  name: string;
  rollNumber: string;
  classId: string; // The SINGLE source of truth
  admissionDate: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string;
  avatar?: string;
  parentEmail?: string;
}

export interface StudentMedicalInfo {
  id: string;
  studentId: string;
  allergies: string[];
  bloodGroup: string;
  medicalConditions: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
}

// Teacher (Dual Roles Derived from Class & ClassSubjectTeacher)
export interface Teacher {
  id: string;
  userId: string;
  email: string;
  name: string;
  qualification: string;
  joinDate: string;
  specialization: string; // e.g., "Mathematics"
  avatar?: string;
  // Note: assignedClasses and subjects are now derived from ClassSubjectTeacher mapping
}

// Attendance (Class Scoped)
export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  markedBy: string; // Teacher ID
}

export interface AttendanceStats {
  totalDays: number;
  present: number;
  absent: number;
  late: number;
  percentage: number;
}

export type AttendanceStatus = 'present' | 'absent';

export interface StudentAttendanceEntry {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
}

// Lesson Plan
export interface LessonPlan {
  id: string;
  title: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subjectId: string;
  objectives: string[];
  content: string;
  activities: string[];
  assessmentMethod: string;
  resources: string[];
  duration: string;
  scheduledDate: string;
  createdBy: string;
  status: 'draft' | 'published';
}

// Class Notes
export interface ClassNote {
  id: string;
  lessonPlanId: string;
  title: string;
  content: string;
  fileUrl?: string;
  subjectId: string;
  classId: string;
  uploadedBy: string;
  uploadedAt: string;
}

// Question Bank
export type QuestionType = 'mcq' | 'fill-blank' | 'short-answer' | 'long-answer' | 'match';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  subjectId: string;
  standardId: string;
  unitId: string;
  topicId: string;
  difficulty: DifficultyLevel;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  marks: number;
  createdBy: string;
}

// Library
export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  location: string;
  coverImage?: string;
}

export interface LibraryTransaction {
  id: string;
  bookId: string;
  studentId: string;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'issued' | 'returned' | 'overdue';
  fine?: number;
}

// Fees
export interface FeeStructure {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  standardId: string;
  type: 'tuition' | 'transport' | 'library' | 'lab' | 'other';
}

export interface StudentFee {
  id: string;
  studentId: string;
  feeStructureId: string;
  amount: number;
  dueDate: string;
  paidAmount: number;
  paidDate?: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  fineAmount: number;
}

// Events
export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  registeredCount: number;
  createdBy: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  category: 'academic' | 'sports' | 'cultural' | 'other';
}

export interface EventRegistration {
  id: string;
  eventId: string;
  studentId: string;
  registrationDate: string;
  status: 'registered' | 'attended' | 'cancelled';
}

// Notifications
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'attendance' | 'marks' | 'fee' | 'event' | 'announcement' | 'lesson';
  read: boolean;
  createdAt: string;
}

// Study Materials
export interface StudyMaterial {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType: 'pdf' | 'doc' | 'video' | 'image' | 'other';
  subjectId: string;
  standardId: string;
  classId: string;
  uploadedBy: string;
  uploadedAt: string;
  version: number;
}

// Marks
export interface Mark {
  id: string;
  studentId: string;
  subjectId: string;
  examType: 'unit-test' | 'midterm' | 'final' | 'practical' | 'assignment';
  marksObtained: number;
  maxMarks: number;
  grade?: string;
  examDate: string;
}

// Announcements
export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'school-wide' | 'standard' | 'class';
  targetId?: string;
  createdBy: string;
  createdAt: string;
  expiresAt?: string;
}

export interface SchoolStandard {
  id: string;
  name: string;
  code: string;
  description?: string;
}

export interface SchoolClassroom {
  id: string;
  standardId: string;
  name: string;
  code: string;
  roomTeacher: string;
}

export interface SchoolSection {
  id: string;
  classId: string;
  name: string;
  code: string;
}

export interface SchoolStudent {
  id: string;
  sectionId: string;
  name: string;
  email: string;
  rollNumber: string;
}

export interface HierarchySelection {
  standardId?: string;
  classId?: string;
  sectionId?: string;
}

export interface LearningLessonPlan {
  id: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  title: string;
  objectives: string[];
  content: string;
  activities: string[];
  assessment: string;
  resources: string[];
  durationMinutes: number;
  date: string;
}

export interface LearningClassNote {
  id: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  lessonId: string;
  folder: string;
  title: string;
  description: string;
  version: string;
  downloadLabel: string;
}

export interface LearningStudyMaterial {
  id: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  lessonId: string;
  folder: string;
  title: string;
  description: string;
  version: string;
  fileType: 'pdf' | 'ppt' | 'worksheet' | 'video';
  downloadLabel: string;
}

export interface QuestionBankEntry {
  id: string;
  standardId: string;
  classId: string;
  sectionId: string;
  subject: string;
  unit: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'mcq' | 'short-answer' | 'long-answer' | 'case-study';
  lessonId: string;
  question: string;
  answer: string;
  marks: number;
}
