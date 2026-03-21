import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BookText,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  CreditCard,
  FileBarChart2,
  Layers3,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import { notificationsByRole, roleLabels } from "@/config/rbac";
import { useAuth } from "@/contexts/AuthContext";
import { useLearningModules } from "@/contexts/LearningModulesContext";
import { useAttendance } from "@/contexts/AttendanceContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { AdminEnterpriseDashboard } from "@/components/dashboard/AdminEnterpriseDashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type QuickAction = {
  label: string;
  to: string;
  icon: React.ReactNode;
  tone: string;
};

type Insight = {
  title: string;
  body: string;
  icon: React.ReactNode;
  tone: string;
};

const quickActionsByRole: Record<string, QuickAction[]> = {
  admin: [
    { label: "Create Student", to: "/students", icon: <BriefcaseBusiness className="h-4 w-4" />, tone: "status-info" },
    { label: "Create Class", to: "/students", icon: <Layers3 className="h-4 w-4" />, tone: "status-warning" },
    { label: "View Reports", to: "/reports", icon: <FileBarChart2 className="h-4 w-4" />, tone: "status-success" },
  ],
  teacher: [
    { label: "Mark Attendance", to: "/attendance", icon: <ClipboardCheck className="h-4 w-4" />, tone: "status-success" },
    { label: "Upload Notes", to: "/class-notes", icon: <BookText className="h-4 w-4" />, tone: "status-info" },
    { label: "View Timetable", to: "/lesson-plans", icon: <CalendarClock className="h-4 w-4" />, tone: "status-warning" },
  ],
  student: [
    { label: "View Attendance", to: "/attendance", icon: <ClipboardCheck className="h-4 w-4" />, tone: "status-info" },
    { label: "Study Materials", to: "/study-materials", icon: <BookOpen className="h-4 w-4" />, tone: "status-warning" },
    { label: "Check Fees", to: "/fees", icon: <CreditCard className="h-4 w-4" />, tone: "status-success" },
  ],
  parent: [
    { label: "View Attendance", to: "/attendance", icon: <ClipboardCheck className="h-4 w-4" />, tone: "status-info" },
    { label: "Class Notes", to: "/class-notes", icon: <BookText className="h-4 w-4" />, tone: "status-warning" },
    { label: "Check Fees", to: "/fees", icon: <CreditCard className="h-4 w-4" />, tone: "status-success" },
  ],
  principal: [
    { label: "Review Lessons", to: "/lesson-plans", icon: <BookOpen className="h-4 w-4" />, tone: "status-warning" },
    { label: "Monitor Attendance", to: "/attendance", icon: <ClipboardCheck className="h-4 w-4" />, tone: "status-info" },
    { label: "Open Reports", to: "/reports", icon: <FileBarChart2 className="h-4 w-4" />, tone: "status-success" },
  ],
  librarian: [
    { label: "Open Library", to: "/library", icon: <BookOpen className="h-4 w-4" />, tone: "status-info" },
    { label: "View Reports", to: "/reports", icon: <FileBarChart2 className="h-4 w-4" />, tone: "status-success" },
    { label: "Announcements", to: "/announcements", icon: <CircleAlert className="h-4 w-4" />, tone: "status-danger" },
  ],
  accountant: [
    { label: "Check Fees", to: "/fees", icon: <CreditCard className="h-4 w-4" />, tone: "status-success" },
    { label: "View Reports", to: "/reports", icon: <FileBarChart2 className="h-4 w-4" />, tone: "status-info" },
    { label: "Announcements", to: "/announcements", icon: <CircleAlert className="h-4 w-4" />, tone: "status-danger" },
  ],
};

function PremiumDashboardShell() {
  const { session } = useAuth();
  const { visibleLessons, visibleNotes, visibleMaterials, questions } = useLearningModules();
  const { linkedStudentIdsByRole, getRecordsForStudent } = useAttendance();
  const { students, standards, classrooms, sections } = useSchoolStructure();

  if (!session) {
    return null;
  }

  const notifications = notificationsByRole[session.role];
  const quickActions = quickActionsByRole[session.role] ?? quickActionsByRole.student;

  const activityFeed = [
    ...visibleLessons.slice(0, 2).map((lesson) => ({
      title: `${lesson.title} scheduled`,
      body: `${lesson.subject} lesson added for ${lesson.date}`,
      to: "/lesson-plans",
    })),
    ...visibleNotes.slice(0, 2).map((note) => ({
      title: `${note.title} uploaded`,
      body: `${note.version} published in ${note.folder}`,
      to: "/class-notes",
    })),
    ...notifications.slice(0, 2).map((item) => ({
      title: item.title,
      body: item.message,
      to: "/announcements",
    })),
  ].slice(0, 5);

  const linkedIds =
    session.role === "student"
      ? linkedStudentIdsByRole.student
      : session.role === "parent"
        ? linkedStudentIdsByRole.parent
        : [];

  const learnerRecords = linkedIds.flatMap((id) => getRecordsForStudent(id, new Date()));
  const learnerAttendance =
    learnerRecords.length > 0
      ? Math.round((learnerRecords.filter((record) => record.status === "present").length / learnerRecords.length) * 100)
      : 91;

  const smartInsightsByRole: Record<string, Insight[]> = {
    admin: [
      {
        title: "Low attendance cluster",
        body: "Two sections dropped below 92% this week and need intervention.",
        icon: <AlertTriangle className="h-5 w-5" />,
        tone: "status-danger",
      },
      {
        title: "Pending academic approvals",
        body: `${visibleLessons.length} lessons are available for curriculum review and release tracking.`,
        icon: <BookOpen className="h-5 w-5" />,
        tone: "status-warning",
      },
      {
        title: "Performance watch",
        body: "Assessment variance widened in senior classes compared with last cycle.",
        icon: <TrendingDown className="h-5 w-5" />,
        tone: "status-danger",
      },
    ],
    teacher: [
      {
        title: "Attendance follow-up",
        body: "Your current class has 3 students below the attendance threshold.",
        icon: <AlertTriangle className="h-5 w-5" />,
        tone: "status-warning",
      },
      {
        title: "Pending uploads",
        body: `${visibleNotes.length} notes and ${visibleMaterials.length} materials are ready for distribution.`,
        icon: <BookText className="h-5 w-5" />,
        tone: "status-info",
      },
      {
        title: "Question readiness",
        body: `${questions.length} questions can be assembled into the next formative assessment.`,
        icon: <CheckCircle2 className="h-5 w-5" />,
        tone: "status-success",
      },
    ],
    student: [
      {
        title: "Attendance watch",
        body: `Your current monthly attendance is ${learnerAttendance}% and needs attention if it drops further.`,
        icon: <AlertTriangle className="h-5 w-5" />,
        tone: "status-warning",
      },
      {
        title: "Study flow",
        body: `${visibleMaterials.length} study materials and ${visibleNotes.length} note sets are ready for revision.`,
        icon: <BookOpen className="h-5 w-5" />,
        tone: "status-info",
      },
      {
        title: "Performance support",
        body: "Question bank practice is recommended before the next scheduled lesson block.",
        icon: <TrendingDown className="h-5 w-5" />,
        tone: "status-danger",
      },
    ],
    parent: [
      {
        title: "Child attendance alert",
        body: `Linked learner attendance is currently ${learnerAttendance}% this month.`,
        icon: <AlertTriangle className="h-5 w-5" />,
        tone: "status-warning",
      },
      {
        title: "Pending academic review",
        body: `${visibleNotes.length} notes and ${visibleMaterials.length} resources are available for home review.`,
        icon: <BookText className="h-5 w-5" />,
        tone: "status-info",
      },
      {
        title: "Fee visibility",
        body: "Finance review is recommended before the next billing cycle closes.",
        icon: <CreditCard className="h-5 w-5" />,
        tone: "status-success",
      },
    ],
    principal: [
      {
        title: "Curriculum oversight",
        body: `${visibleLessons.length} lesson plans are active across the shared teaching calendar.`,
        icon: <BookOpen className="h-5 w-5" />,
        tone: "status-info",
      },
      {
        title: "Operational alert",
        body: "Attendance variance is increasing between middle and senior standards.",
        icon: <AlertTriangle className="h-5 w-5" />,
        tone: "status-warning",
      },
      {
        title: "Performance signal",
        body: "Recent assessment trends show a small drop in advanced-topic completion rates.",
        icon: <TrendingDown className="h-5 w-5" />,
        tone: "status-danger",
      },
    ],
    librarian: [
      {
        title: "Reading engagement",
        body: `${visibleMaterials.length} digital learning materials are now connected to active lessons.`,
        icon: <BookOpen className="h-5 w-5" />,
        tone: "status-info",
      },
      {
        title: "Notice priority",
        body: "New circulation updates should be published before tomorrow's peak hours.",
        icon: <CircleAlert className="h-5 w-5" />,
        tone: "status-danger",
      },
      {
        title: "Cross-module value",
        body: "Lesson-linked resources are increasing demand on the library support desk.",
        icon: <Sparkles className="h-5 w-5" />,
        tone: "status-warning",
      },
    ],
    accountant: [
      {
        title: "Fee reconciliation",
        body: "Pending fee tasks should be cleared before the next batch export.",
        icon: <CreditCard className="h-5 w-5" />,
        tone: "status-success",
      },
      {
        title: "Notification priority",
        body: `${notifications.length} finance-relevant updates are available for review.`,
        icon: <CircleAlert className="h-5 w-5" />,
        tone: "status-danger",
      },
      {
        title: "Cross-functional signal",
        body: "Attendance and academic activity continue to correlate with fee follow-up volume.",
        icon: <Sparkles className="h-5 w-5" />,
        tone: "status-info",
      },
    ],
  };

  const insights = smartInsightsByRole[session.role] ?? smartInsightsByRole.student;

  const topStats = [
    { label: "Standards", value: standards.length, tone: "status-info" },
    { label: "Classes", value: classrooms.length, tone: "status-warning" },
    { label: "Sections", value: sections.length, tone: "status-success" },
    { label: "Student Emails", value: students.length, tone: "status-info" },
  ];

  return (
    <div className="space-y-6">
      <section className="premium-card overflow-hidden animate-enter">
        <div className="grid gap-6 p-6 lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
          <div className="space-y-5">
            <Badge variant="secondary" className="w-fit rounded-full bg-muted text-foreground hover:bg-muted">
              {roleLabels[session.role]} Workspace
            </Badge>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">A focused workspace built around what needs attention now</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                The dashboard prioritizes your next actions, active signals, and recent operational changes without duplicating navigation already present in the sidebar.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className="group rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className={`inline-flex rounded-2xl p-2 ${action.tone}`}>{action.icon}</div>
                  <p className="mt-4 font-medium">{action.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground group-hover:text-foreground">Open and continue workflow</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {topStats.map((item) => (
              <Card key={item.label} className="rounded-3xl border-border bg-card">
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold">{item.value}</p>
                  <Badge className={`mt-3 rounded-full ${item.tone}`}>Live hierarchy context</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="premium-card animate-enter-delay-1">
          <CardHeader>
            <CardTitle>Smart Insights</CardTitle>
            <CardDescription>Role-specific alerts, pending actions, and performance signals surfaced first.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {insights.map((insight) => (
              <div key={insight.title} className="rounded-3xl border border-border bg-muted/20 p-4 transition-all duration-300 hover:shadow-sm">
                <div className="flex items-start gap-4">
                  <div className={`rounded-2xl p-3 ${insight.tone}`}>{insight.icon}</div>
                  <div>
                    <p className="font-medium">{insight.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{insight.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="premium-card animate-enter-delay-1">
          <CardHeader>
            <CardTitle>Enhanced Notifications</CardTitle>
            <CardDescription>High-signal updates with clearer visual grouping and faster scanning.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {notifications.map((item, index) => (
              <div key={item.id} className="rounded-3xl border border-border bg-muted/20 p-4 transition-all duration-300 hover:shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={index === 0 ? "status-dot-alert" : "h-2.5 w-2.5 rounded-full bg-info"} />
                      <p className="font-medium">{item.title}</p>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.message}</p>
                  </div>
                  <Badge variant="outline" className="rounded-full">{item.time}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="premium-card animate-enter-delay-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest lessons, note uploads, and operational events across your workflow.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activityFeed.map((item, index) => (
              <Link
                key={`${item.title}-${index}`}
                to={item.to}
                className="flex items-start gap-4 rounded-3xl border border-border bg-muted/20 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className={`rounded-2xl p-3 ${index % 3 === 0 ? "status-info" : index % 3 === 1 ? "status-success" : "status-danger"}`}>
                  {index % 3 === 0 ? <BookOpen className="h-5 w-5" /> : index % 3 === 1 ? <ClipboardCheck className="h-5 w-5" /> : <CircleAlert className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="premium-card animate-enter-delay-2">
          <CardHeader>
            <CardTitle>Priority Overview</CardTitle>
            <CardDescription>Meaningful color is used only to show state, urgency, and completion.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-3xl border border-border bg-muted/20 p-5">
              <Badge className="status-info rounded-full">Info</Badge>
              <p className="mt-3 font-medium">Blue highlights general data, context, and trackable changes.</p>
            </div>
            <div className="rounded-3xl border border-border bg-muted/20 p-5">
              <Badge className="status-success rounded-full status-glow-success">Success</Badge>
              <p className="mt-3 font-medium">Green is reserved for healthy completion, strong attendance, and cleared actions.</p>
            </div>
            <div className="rounded-3xl border border-border bg-muted/20 p-5">
              <Badge className="status-warning rounded-full">Warning</Badge>
              <p className="mt-3 font-medium">Yellow marks items that need follow-up soon but are not yet critical.</p>
            </div>
            <div className="rounded-3xl border border-border bg-muted/20 p-5">
              <Badge className="status-danger rounded-full">Critical</Badge>
              <p className="mt-3 font-medium">Red is used sparingly for urgent risks, attendance drops, and high-priority alerts.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  return (
    <div className="space-y-6">
      <PremiumDashboardShell />
      {session.role === "admin" ? <AdminEnterpriseDashboard /> : null}
    </div>
  );
}
