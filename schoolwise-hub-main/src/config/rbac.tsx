import type { ReactNode } from "react";
import {
  Bell,
  BookCopy,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  FileBarChart2,
  FileQuestion,
  GraduationCap,
  LayoutDashboard,
  Library,
  NotebookTabs,
  Settings,
  ShieldCheck,
  UserCircle2,
  Users,
  Wallet,
} from "lucide-react";
import type { UserRole } from "@/types";

export type AppRole = Exclude<UserRole, "governing_body">;

export interface DemoAccount {
  email: string;
  name: string;
  role: AppRole;
  title: string;
  passwordHint: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
}

export interface AppRoute {
  path: string;
  title: string;
  description: string;
  roles: AppRole[];
  icon: ReactNode;
  accent: string;
  summary: string;
}

const allRoles: AppRole[] = ["admin", "principal", "teacher", "student", "parent", "librarian", "accountant"];

export const roleLabels: Record<AppRole, string> = {
  admin: "Admin",
  principal: "Principal",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
  librarian: "Librarian",
  accountant: "Accountant",
};

export const demoAccounts: DemoAccount[] = [
  { email: "admin@schoolwise.edu", name: "Aarav Mehta", role: "admin", title: "System Administrator", passwordHint: "Use any password in demo mode." },
  { email: "principal@schoolwise.edu", name: "Priya Nair", role: "principal", title: "School Principal", passwordHint: "Use any password in demo mode." },
  { email: "teacher@schoolwise.edu", name: "Rahul Verma", role: "teacher", title: "Class Teacher", passwordHint: "Use any password in demo mode." },
  { email: "student@schoolwise.edu", name: "Ananya Singh", role: "student", title: "Grade 10 Student", passwordHint: "Use any password in demo mode." },
  { email: "parent@schoolwise.edu", name: "Vikram Singh", role: "parent", title: "Parent Portal User", passwordHint: "Use any password in demo mode." },
  { email: "librarian@schoolwise.edu", name: "Neha Joseph", role: "librarian", title: "Library Manager", passwordHint: "Use any password in demo mode." },
  { email: "accountant@schoolwise.edu", name: "Karan Shah", role: "accountant", title: "Finance Officer", passwordHint: "Use any password in demo mode." },
];

export const notificationsByRole: Record<AppRole, AppNotification[]> = {
  admin: [
    { id: "n-admin-1", title: "Access request approved", message: "Teacher self-service permissions were updated.", time: "5 min ago" },
    { id: "n-admin-2", title: "Daily sync complete", message: "Admissions and payroll imports finished successfully.", time: "32 min ago" },
    { id: "n-admin-3", title: "Audit reminder", message: "Review role assignments before Monday morning.", time: "2 hr ago" },
  ],
  principal: [
    { id: "n-principal-1", title: "Assembly schedule ready", message: "Tomorrow's program has been finalized.", time: "12 min ago" },
    { id: "n-principal-2", title: "Academic report posted", message: "Mid-term performance trends are available.", time: "1 hr ago" },
  ],
  teacher: [
    { id: "n-teacher-1", title: "Lesson plan due", message: "Upload next week's mathematics plan by 4 PM.", time: "9 min ago" },
    { id: "n-teacher-2", title: "Attendance alert", message: "Three students crossed the absence threshold.", time: "54 min ago" },
  ],
  student: [
    { id: "n-student-1", title: "New class notes", message: "Science revision notes were added for Unit 4.", time: "7 min ago" },
    { id: "n-student-2", title: "Quiz reminder", message: "Mathematics quiz starts tomorrow at 9:30 AM.", time: "1 hr ago" },
  ],
  parent: [
    { id: "n-parent-1", title: "Fee receipt available", message: "March tuition receipt is ready to download.", time: "18 min ago" },
    { id: "n-parent-2", title: "PTM scheduled", message: "Parent-teacher meeting opens for booking this evening.", time: "3 hr ago" },
  ],
  librarian: [
    { id: "n-librarian-1", title: "Return due today", message: "Nine library books are due for return by closing time.", time: "14 min ago" },
    { id: "n-librarian-2", title: "New acquisition approved", message: "Budget cleared for 24 new reference books.", time: "2 hr ago" },
  ],
  accountant: [
    { id: "n-accountant-1", title: "Payment batch pending", message: "Twelve online payments await reconciliation.", time: "11 min ago" },
    { id: "n-accountant-2", title: "Invoice export ready", message: "Quarterly finance export is available.", time: "47 min ago" },
  ],
};

export const appRoutes: AppRoute[] = [
  { path: "/dashboard", title: "Dashboard", description: "Role-based overview of the school workspace.", roles: allRoles, icon: <LayoutDashboard className="h-5 w-5" />, accent: "from-sky-500/20 via-cyan-500/10 to-transparent", summary: "Track the most important updates and jump into daily work." },
  { path: "/students", title: "Students", description: "Admissions, rosters, mentoring, and progress snapshots.", roles: ["admin", "principal", "teacher", "student", "parent"], icon: <GraduationCap className="h-5 w-5" />, accent: "from-indigo-500/20 via-blue-500/10 to-transparent", summary: "Manage student records, class rosters, and learner support." },
  { path: "/teachers", title: "Teachers", description: "Faculty directory, responsibilities, and instructional load.", roles: ["admin", "principal", "teacher"], icon: <Users className="h-5 w-5" />, accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent", summary: "Coordinate faculty schedules, collaboration, and supervision." },
  { path: "/attendance", title: "Attendance", description: "Daily attendance trends, follow-ups, and reporting.", roles: ["admin", "principal", "teacher", "student", "parent"], icon: <ClipboardCheck className="h-5 w-5" />, accent: "from-emerald-500/20 via-green-500/10 to-transparent", summary: "Review presence trends and act quickly on exceptions." },
  { path: "/lesson-plans", title: "Lesson Plans", description: "Unit planning, teaching flow, and classroom readiness.", roles: ["principal", "teacher"], icon: <NotebookTabs className="h-5 w-5" />, accent: "from-amber-500/20 via-orange-500/10 to-transparent", summary: "Build and review instructional plans across classes." },
  { path: "/class-notes", title: "Class Notes", description: "Shared notes, recaps, and follow-up material.", roles: ["teacher", "student", "parent"], icon: <BookOpen className="h-5 w-5" />, accent: "from-cyan-500/20 via-sky-500/10 to-transparent", summary: "Keep lessons connected with notes students can revisit anytime." },
  { path: "/question-bank", title: "Question Bank", description: "Assessment content library for practice and exams.", roles: ["principal", "teacher"], icon: <FileQuestion className="h-5 w-5" />, accent: "from-rose-500/20 via-red-500/10 to-transparent", summary: "Organize reusable questions by subject, difficulty, and term." },
  { path: "/study-materials", title: "Study Materials", description: "Digital content, handouts, and assignment resources.", roles: ["teacher", "student", "parent"], icon: <BookCopy className="h-5 w-5" />, accent: "from-blue-500/20 via-indigo-500/10 to-transparent", summary: "Share learning material in one place for faster access." },
  { path: "/library", title: "Library", description: "Catalog, circulation, and member activity.", roles: ["admin", "principal", "student", "parent", "librarian"], icon: <Library className="h-5 w-5" />, accent: "from-lime-500/20 via-green-500/10 to-transparent", summary: "Manage collections, checkouts, and reading engagement." },
  { path: "/fees", title: "Fees", description: "Billing, receipts, dues, and payment status.", roles: ["admin", "principal", "student", "parent", "accountant"], icon: <CreditCard className="h-5 w-5" />, accent: "from-yellow-500/20 via-amber-500/10 to-transparent", summary: "Keep fee collection transparent for staff and families." },
  { path: "/marks", title: "Marks", description: "Scores, grading, and performance review.", roles: ["principal", "teacher", "student", "parent"], icon: <ShieldCheck className="h-5 w-5" />, accent: "from-teal-500/20 via-emerald-500/10 to-transparent", summary: "Review academic outcomes and track progress over time." },
  { path: "/events", title: "Events", description: "Calendars, school programs, and registration status.", roles: allRoles, icon: <CalendarDays className="h-5 w-5" />, accent: "from-pink-500/20 via-rose-500/10 to-transparent", summary: "Coordinate upcoming activities and school-wide participation." },
  { path: "/announcements", title: "Announcements", description: "Important notices and operational communication.", roles: allRoles, icon: <Bell className="h-5 w-5" />, accent: "from-slate-500/20 via-zinc-500/10 to-transparent", summary: "Publish timely updates that reach the right audience." },
  { path: "/reports", title: "Reports", description: "Analytics, exports, and management snapshots.", roles: ["admin", "principal", "librarian", "accountant"], icon: <FileBarChart2 className="h-5 w-5" />, accent: "from-purple-500/20 via-indigo-500/10 to-transparent", summary: "Turn day-to-day data into decisions with structured reports." },
  { path: "/settings", title: "Settings", description: "Preferences, controls, and application configuration.", roles: allRoles, icon: <Settings className="h-5 w-5" />, accent: "from-stone-500/20 via-neutral-500/10 to-transparent", summary: "Adjust profile preferences, alerts, and workspace options." },
  { path: "/profile", title: "Profile", description: "Personal account details and quick preferences.", roles: allRoles, icon: <UserCircle2 className="h-5 w-5" />, accent: "from-sky-500/20 via-blue-500/10 to-transparent", summary: "Review identity details, contact information, and role access." },
  { path: "/accounts", title: "Accounts", description: "Role setup, audit visibility, and user provisioning.", roles: ["admin", "principal", "accountant"], icon: <Wallet className="h-5 w-5" />, accent: "from-emerald-500/20 via-teal-500/10 to-transparent", summary: "Monitor account ownership, roles, and access governance." },
];

export function getAccessibleRoutes(role: AppRole) {
  return appRoutes.filter((route) => route.roles.includes(role));
}

export function getRouteByPath(path: string) {
  return appRoutes.find((route) => route.path === path);
}

export function getDefaultRoute(role: AppRole) {
  return getAccessibleRoutes(role)[0]?.path ?? "/dashboard";
}

export function findDemoAccountByEmail(email: string) {
  return demoAccounts.find((account) => account.email.toLowerCase() === email.trim().toLowerCase());
}
