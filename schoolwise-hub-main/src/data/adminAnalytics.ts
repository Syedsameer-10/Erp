export const adminKpiBenchmarks = {
  totalTeachers: 126,
  totalFeesCollected: 24850000,
  feesGrowthPercent: 8.4,
  studentGrowthPercent: 5.8,
  teacherGrowthPercent: 3.1,
  standardsGrowthPercent: 1.2,
  classesGrowthPercent: 4.6,
  sectionsGrowthPercent: 6.3,
};

export const standardAttendanceData = [
  { standard: "Standard 6", attendance: 95.2, present: 362, absent: 18 },
  { standard: "Standard 7", attendance: 94.1, present: 338, absent: 21 },
  { standard: "Standard 8", attendance: 92.8, present: 401, absent: 31 },
  { standard: "Standard 9", attendance: 91.6, present: 387, absent: 36 },
];

export const classAttendanceData = [
  { className: "6-A", attendance: 96.1, late: 6, leave: 2 },
  { className: "6-B", attendance: 94.3, late: 7, leave: 4 },
  { className: "7-A", attendance: 93.8, late: 9, leave: 5 },
  { className: "8-A", attendance: 93.4, late: 10, leave: 4 },
  { className: "8-B", attendance: 92.1, late: 12, leave: 6 },
  { className: "9-A", attendance: 91.9, late: 14, leave: 5 },
  { className: "9-B", attendance: 90.8, late: 13, leave: 7 },
];

export const sectionAttendanceData = [
  { section: "Orchid", attendance: 96.8 },
  { section: "Lotus", attendance: 94.9 },
  { section: "Cedar", attendance: 94.2 },
  { section: "Maple", attendance: 93.8 },
  { section: "River", attendance: 93.3 },
  { section: "Summit", attendance: 92.0 },
  { section: "Horizon", attendance: 91.7 },
  { section: "Nova", attendance: 91.1 },
  { section: "Zenith", attendance: 90.6 },
];

export const standardPerformanceData = [
  { standard: "Standard 6", averageScore: 82, distinctionRate: 26, passRate: 98 },
  { standard: "Standard 7", averageScore: 80, distinctionRate: 22, passRate: 96 },
  { standard: "Standard 8", averageScore: 77, distinctionRate: 18, passRate: 94 },
  { standard: "Standard 9", averageScore: 74, distinctionRate: 15, passRate: 92 },
];

export const classPerformanceData = [
  { className: "6-A", averageScore: 84, assignments: 96 },
  { className: "6-B", averageScore: 80, assignments: 92 },
  { className: "7-A", averageScore: 79, assignments: 90 },
  { className: "8-A", averageScore: 78, assignments: 91 },
  { className: "8-B", averageScore: 75, assignments: 88 },
  { className: "9-A", averageScore: 76, assignments: 89 },
  { className: "9-B", averageScore: 72, assignments: 86 },
];

export const eventParticipationData = [
  { event: "Science Fair", registered: 280, attended: 248, target: 300 },
  { event: "Founders Day", registered: 520, attended: 494, target: 540 },
  { event: "Sports Meet", registered: 430, attended: 401, target: 450 },
  { event: "Debate League", registered: 165, attended: 149, target: 180 },
];

export const libraryUsageData = [
  { month: "Jan", issues: 420, returns: 398, activeReaders: 188 },
  { month: "Feb", issues: 468, returns: 441, activeReaders: 205 },
  { month: "Mar", issues: 512, returns: 486, activeReaders: 218 },
  { month: "Apr", issues: 540, returns: 529, activeReaders: 236 },
  { month: "May", issues: 498, returns: 475, activeReaders: 227 },
  { month: "Jun", issues: 556, returns: 533, activeReaders: 244 },
];

export const libraryCategoryData = [
  { category: "Reference", usage: 34 },
  { category: "Science", usage: 24 },
  { category: "Literature", usage: 18 },
  { category: "History", usage: 13 },
  { category: "Language", usage: 11 },
];

export const adminOperationalInsights = [
  {
    title: "Attendance risk concentration",
    description: "Standard 9 shows the lowest attendance rate at 91.6%, driven mainly by Section Zenith and Section Nova.",
  },
  {
    title: "Academic performance spread",
    description: "The average score gap between Standard 6 and Standard 9 is 8 points, with distinction rates narrowing steadily.",
  },
  {
    title: "Event adoption",
    description: "Founders Day remains the highest-engagement event at 91.5% attendance against target capacity.",
  },
  {
    title: "Library momentum",
    description: "Active readers climbed from 188 in January to 244 in June, led by reference and science borrowing.",
  },
];
