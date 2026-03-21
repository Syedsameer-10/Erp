import {
  User, Grade, Class, ClassSubjectTeacher, Student, Teacher, Subject,
  AttendanceRecord, LessonPlan, ClassNote, Question, Book,
  LibraryTransaction, FeeStructure, StudentFee, Event,
  EventRegistration, Notification, StudyMaterial, Mark, Announcement
} from '@/types';

// Users
export const mockUsers: User[] = [
  { id: '1', email: 'admin1@school.edu', name: 'Admin 1', role: 'admin', avatar: '' },
  { id: '2', email: 'principal1@school.edu', name: 'Principal 1', role: 'principal', avatar: '' },
  { id: '3', email: 'teacher1@school.edu', name: 'Teacher 1', role: 'teacher', avatar: '' }, // Math
  { id: '4', email: 'teacher2@school.edu', name: 'Teacher 2', role: 'teacher', avatar: '' },   // Science
  { id: 'tea-3', email: 'robert.wilson@school.edu', name: 'Teacher 3', role: 'teacher', avatar: '' }, // English
  { id: '5', email: 'student1@school.edu', name: 'Student 1', role: 'student', classId: 'cls-1' },
  { id: '6', email: 'student2@school.edu', name: 'Student 2', role: 'student', classId: 'cls-1' },
  { id: '7', email: 'parent1@school.edu', name: 'Parent 1', role: 'parent' },
  { id: '8', email: 'governing1@school.edu', name: 'Governing Body 1', role: 'governing_body' },
  { id: '9', email: 'accountant1@school.edu', name: 'Accountant 1', role: 'accountant' },
];

// Grades (Logic Grouping)
export const mockGrades: Grade[] = [
  { id: 'gr-6', name: 'Grade 6', level: 6 },
  { id: 'gr-7', name: 'Grade 7', level: 7 },
  { id: 'gr-8', name: 'Grade 8', level: 8 },
  { id: 'gr-9', name: 'Grade 9', level: 9 },
  { id: 'gr-10', name: 'Grade 10', level: 10 },
  { id: 'gr-11', name: 'Grade 11', level: 11 },
  { id: 'gr-12', name: 'Grade 12', level: 12 },
];

// Classes (Root Entity)
export const mockClasses: Class[] = [
  { id: 'cls-6a', gradeId: 'gr-6', name: '6-A', section: 'A', academicYear: '2024-2025', classTeacherId: 'tea-4', capacity: 40, status: 'active' },
  { id: 'cls-7a', gradeId: 'gr-7', name: '7-A', section: 'A', academicYear: '2024-2025', classTeacherId: 'tea-5', capacity: 40, status: 'active' },
  { id: 'cls-8a', gradeId: 'gr-8', name: '8-A', section: 'A', academicYear: '2024-2025', classTeacherId: 'tea-4', capacity: 40, status: 'active' },
  { id: 'cls-1', gradeId: 'gr-9', name: '9-A', section: 'A', academicYear: '2024-2025', classTeacherId: '3', capacity: 40, status: 'active' },
  { id: 'cls-2', gradeId: 'gr-9', name: '9-B', section: 'B', academicYear: '2024-2025', classTeacherId: 'tea-3', capacity: 40, status: 'active' },
  { id: 'cls-3', gradeId: 'gr-10', name: '10-A', section: 'A', academicYear: '2024-2025', classTeacherId: '4', capacity: 35, status: 'active' },
  { id: 'cls-11a', gradeId: 'gr-11', name: '11-A', section: 'A', academicYear: '2024-2025', classTeacherId: '3', capacity: 35, status: 'active' },
  { id: 'cls-12a', gradeId: 'gr-12', name: '12-A', section: 'A', academicYear: '2024-2025', classTeacherId: '4', capacity: 35, status: 'active' },
];

// Subjects
export const mockSubjects: Subject[] = [
  { id: 'sub-1', name: 'Mathematics', code: 'MATH', gradeId: 'gr-9' },
  { id: 'sub-2', name: 'English', code: 'ENG', gradeId: 'gr-9' },
  { id: 'sub-3', name: 'Science', code: 'SCI', gradeId: 'gr-9' },
  { id: 'sub-4', name: 'Physics', code: 'PHY', gradeId: 'gr-11' },
];

// Class Subject Teachers (Strict Mapping)
export const mockClassSubjectTeachers: ClassSubjectTeacher[] = [
  // 9-A
  { id: 'cst-1', classId: 'cls-1', subjectId: 'sub-1', teacherId: '3' }, // Teacher 1 -> Math
  { id: 'cst-2', classId: 'cls-1', subjectId: 'sub-2', teacherId: 'tea-3' }, // Teacher 3 -> English
  { id: 'cst-3', classId: 'cls-1', subjectId: 'sub-3', teacherId: '4' }, // Teacher 2 -> Science

  // 9-B
  { id: 'cst-4', classId: 'cls-2', subjectId: 'sub-1', teacherId: '3' }, // Teacher 1 -> Math
];

// Students (Bound to Class)
export const mockStudents: Student[] = [
  { id: 'stu-1', userId: '5', email: 'student1@school.edu', name: 'Student 1', rollNumber: '001', classId: 'cls-1', admissionDate: '2023-04-01', dateOfBirth: '2010-05-15', gender: 'male', bloodGroup: 'A+' },
  { id: 'stu-2', userId: '6', email: 'student2@school.edu', name: 'Student 2', rollNumber: '002', classId: 'cls-1', admissionDate: '2023-04-01', dateOfBirth: '2010-08-22', gender: 'female', bloodGroup: 'B+' },
  { id: 'stu-3', userId: '', email: 'student3@school.edu', name: 'Student 3', rollNumber: '003', classId: 'cls-1', admissionDate: '2023-04-01', dateOfBirth: '2010-02-10', gender: 'male', bloodGroup: 'O+' },
  { id: 'stu-4', userId: '', email: 'student4@school.edu', name: 'Student 4', rollNumber: '001', classId: 'cls-2', admissionDate: '2023-04-01', dateOfBirth: '2010-11-03', gender: 'female', bloodGroup: 'AB+' },
  { id: 'stu-5', userId: '', email: 'student5@school.edu', name: 'Student 5', rollNumber: '002', classId: 'cls-2', admissionDate: '2023-04-01', dateOfBirth: '2010-09-12', gender: 'male', bloodGroup: 'A-' },
  { id: 'stu-6', userId: '', email: 'student6@school.edu', name: 'Student 6', rollNumber: '003', classId: 'cls-2', admissionDate: '2023-04-01', dateOfBirth: '2010-07-25', gender: 'female', bloodGroup: 'O+' },
  { id: 'stu-7', userId: '', email: 'student7@school.edu', name: 'Student 7', rollNumber: '001', classId: 'cls-3', admissionDate: '2023-04-01', dateOfBirth: '2009-05-14', gender: 'male', bloodGroup: 'B+' },
  { id: 'stu-8', userId: '', email: 'student8@school.edu', name: 'Student 8', rollNumber: '002', classId: 'cls-3', admissionDate: '2023-04-01', dateOfBirth: '2009-08-30', gender: 'female', bloodGroup: 'AB-' },
  { id: 'stu-9', userId: '', email: 'student9@school.edu', name: 'Student 9', rollNumber: '003', classId: 'cls-3', admissionDate: '2023-04-01', dateOfBirth: '2009-12-10', gender: 'male', bloodGroup: 'A+' },
  { id: 'stu-10', userId: '', email: 'student10@school.edu', name: 'Student 10', rollNumber: '004', classId: 'cls-3', admissionDate: '2023-04-01', dateOfBirth: '2009-03-22', gender: 'female', bloodGroup: 'O-' },
];

// Teachers (Simplified)
export const mockTeachers: Teacher[] = [
  { id: '3', userId: '3', email: 'teacher1@school.edu', name: 'Teacher 1', qualification: 'M.Sc. Mathematics', joinDate: '2018-06-15', specialization: 'Mathematics', avatar: '' },
  { id: '4', userId: '4', email: 'teacher2@school.edu', name: 'Teacher 2', qualification: 'M.Sc. Physics', joinDate: '2019-08-01', specialization: 'Science', avatar: '' },
  { id: 'tea-3', userId: '', email: 'robert.wilson@school.edu', name: 'Teacher 3', qualification: 'M.A. English Literature', joinDate: '2017-04-10', specialization: 'English', avatar: '' },
  { id: 'tea-4', userId: '', email: 'teacher4@school.edu', name: 'Teacher 4', qualification: 'M.A. History', joinDate: '2020-09-01', specialization: 'History', avatar: '' },
  { id: 'tea-5', userId: '', email: 'teacher5@school.edu', name: 'Teacher 5', qualification: 'M.Sc. Biology', joinDate: '2021-02-15', specialization: 'Biology', avatar: '' },
];

// Attendance Records
const generateAttendanceRecords = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const statuses: AttendanceRecord['status'][] = ['present', 'present', 'present', 'present', 'absent', 'late'];

  mockStudents.forEach(student => {
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        records.push({
          id: `att-${student.id}-${i}`,
          studentId: student.id,
          classId: student.classId, // Derived from student
          date: date.toISOString().split('T')[0],
          status: statuses[Math.floor(Math.random() * statuses.length)],
          markedBy: '3', // Default teacher
        });
      }
    }
  });

  return records;
};

export const mockAttendanceRecords = generateAttendanceRecords();

// Lesson Plans
export const mockLessonPlans: LessonPlan[] = [
  {
    id: 'lp-1',
    title: 'Introduction to Polynomials',
    standardId: 'gr-9', // Legacy field support if needed or update type to gradeId
    classId: 'cls-1',
    sectionId: 'sec-1', // To be removed or mapped
    subjectId: 'sub-1',
    objectives: ['Understand polynomial expressions'],
    content: 'Polynomial basics...',
    activities: ['Problem solving'],
    assessmentMethod: 'Quiz',
    resources: ['Textbook'],
    duration: '45 minutes',
    scheduledDate: '2026-01-15',
    createdBy: '3',
    status: 'published',
  },
];

// Class Notes
export const mockClassNotes: ClassNote[] = [
  { id: 'cn-1', lessonPlanId: 'lp-1', title: 'Polynomials Notes', content: 'Notes...', subjectId: 'sub-1', classId: 'cls-1', uploadedBy: '3', uploadedAt: '2026-01-15' },
];

// Questions
export const mockQuestions: Question[] = [
  { id: 'q-1', text: 'Degree of 3x² + 5x + 7?', type: 'mcq', subjectId: 'sub-1', standardId: 'gr-9', unitId: 'u-1', topicId: 't-1', difficulty: 'easy', options: ['1', '2', '3'], correctAnswer: '2', marks: 1, createdBy: '3' },
];

// Books
export const mockBooks: Book[] = [
  { id: 'bk-1', title: 'Advanced Mathematics', author: 'R.D. Sharma', isbn: '978-1234567890', category: 'Mathematics', totalCopies: 50, availableCopies: 42, location: 'Shelf A-1' },
];

// Library Transactions
export const mockLibraryTransactions: LibraryTransaction[] = [
  { id: 'lt-1', bookId: 'bk-1', studentId: 'stu-1', issueDate: '2026-01-01', dueDate: '2026-01-15', status: 'issued' },
];

// Fee Structures
export const mockFeeStructures: FeeStructure[] = [
  { id: 'fs-1', name: 'Tuition Fee - Term 1', amount: 25000, dueDate: '2026-01-31', standardId: 'gr-9', type: 'tuition' },
];

// Student Fees
export const mockStudentFees: StudentFee[] = [
  { id: 'sf-1', studentId: 'stu-1', feeStructureId: 'fs-1', amount: 25000, dueDate: '2026-01-31', paidAmount: 25000, paidDate: '2026-01-10', status: 'paid', fineAmount: 0 },
];

// Events
export const mockEvents: Event[] = [
  { id: 'ev-1', name: 'Science Fair', description: 'Projects...', date: '2026-02-15', time: '09:00', venue: 'Hall', capacity: 200, registeredCount: 145, createdBy: '4', status: 'upcoming', category: 'academic' },
];

// Event Registrations
export const mockEventRegistrations: EventRegistration[] = [
  { id: 'er-1', eventId: 'ev-1', studentId: 'stu-1', registrationDate: '2026-01-10', status: 'registered' },
];

// Notifications
export const mockNotifications: Notification[] = [
  { id: 'not-1', userId: '5', title: 'Attendance Alert', message: 'Marked late.', type: 'attendance', read: false, createdAt: '2026-01-14T09:00:00' },
];

// Study Materials
export const mockStudyMaterials: StudyMaterial[] = [
  { id: 'sm-1', title: 'Polynomials Guide', fileUrl: '/materials.pdf', fileType: 'pdf', subjectId: 'sub-1', standardId: 'gr-9', classId: 'cls-1', uploadedBy: '3', uploadedAt: '2026-01-10', version: 1 },
];

// Marks
export const mockMarks: Mark[] = [
  { id: 'm-1', studentId: 'stu-1', subjectId: 'sub-1', examType: 'unit-test', marksObtained: 42, maxMarks: 50, grade: 'A', examDate: '2026-01-05' },
];

// Announcements
export const mockAnnouncements: Announcement[] = [
  { id: 'ann-1', title: 'Winter Break', content: 'Closed.', type: 'school-wide', createdBy: '2', createdAt: '2026-01-10' },
];

// Dashboard Statistics
export const mockDashboardStats = {
  admin: {
    totalStudents: 1250,
    totalTeachers: 85,
    totalStandards: 4,
    totalClasses: 48,
    totalSections: 96,
    totalFeesCollected: 15250000,
    pendingFees: 3750000,
    attendanceToday: 92.5,
    upcomingEvents: 4,
  },
  teacher: {
    assignedClasses: 6,
    totalStudents: 240,
    lessonsThisWeek: 18,
    pendingAssignments: 12,
    averageAttendance: 94.2,
  },
  student: {
    attendancePercentage: 45.5,
    overallGrade: 'A',
    upcomingLessons: 5,
    pendingFees: 6000,
    booksIssued: 2,
  },
};
