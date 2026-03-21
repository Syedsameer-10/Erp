import { getRouteByPath } from "@/config/rbac";
import { useAuth } from "@/contexts/AuthContext";
import {
  AnalyticsHierarchyView,
  HierarchySummaryCards,
  StudentsHierarchyView,
} from "@/components/hierarchy/HierarchyModuleViews";
import { AttendanceModule } from "@/components/attendance/AttendanceModule";
import { LessonPlanModule, NotesMaterialsModule, QuestionBankModule } from "@/components/learning/LearningModules";
import { MarksModule } from "@/components/marks/MarksModule";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ModulePageProps {
  path: string;
}

const pageMetrics: Record<string, string[]> = {
  "/students": ["1,284 active students", "96% profile completion", "18 support cases open"],
  "/teachers": ["84 faculty members", "14 departments", "7 collaboration requests"],
  "/attendance": ["92.6% attendance today", "21 follow-ups pending", "3 chronic alerts"],
  "/lesson-plans": ["48 plans published", "12 awaiting review", "6 curriculum milestones this week"],
  "/class-notes": ["32 fresh uploads", "88% student access rate", "5 comments pending"],
  "/question-bank": ["1,240 questions tagged", "9 new templates", "4 exam sets prepared"],
  "/study-materials": ["214 learning assets", "17 new uploads", "93% syllabus coverage"],
  "/library": ["8,420 titles cataloged", "54 books issued today", "11 overdue returns"],
  "/fees": ["INR 24.8L collected", "53 invoices pending", "4 payment disputes"],
  "/marks": ["18 exams completed", "92% grading done", "6 reviews requested"],
  "/events": ["7 upcoming events", "3 approval requests", "428 registrations"],
  "/announcements": ["12 active notices", "96% read rate", "2 drafts waiting"],
  "/reports": ["9 executive reports", "4 scheduled exports", "2 KPI anomalies"],
  "/settings": ["18 configurable preferences", "6 active alerts", "2 security reminders"],
  "/profile": ["Profile verified", "2 contact methods", "Last updated today"],
  "/accounts": ["427 active accounts", "5 role changes today", "0 failed audits"],
};

export default function ModulePage({ path }: ModulePageProps) {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  const route = getRouteByPath(path);
  const metrics = pageMetrics[path] ?? ["Workspace ready", "Permissions synced", "Navigation linked"];

  if (!route) {
    return null;
  }

  const renderModuleContent = () => {
    if (path === "/students") {
      return <StudentsHierarchyView />;
    }

    if (path === "/attendance") {
      return <AttendanceModule />;
    }

    if (path === "/reports") {
      return <AnalyticsHierarchyView />;
    }

    if (path === "/lesson-plans") {
      return <LessonPlanModule />;
    }

    if (path === "/class-notes" || path === "/study-materials") {
      return <NotesMaterialsModule />;
    }

    if (path === "/question-bank") {
      return <QuestionBankModule />;
    }

    if (path === "/marks") {
      return <MarksModule />;
    }

    return null;
  };

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
        <div className="p-6 sm:p-8">
          <div className="space-y-3">
            <Badge variant="secondary" className="w-fit bg-muted text-foreground">
                {route.title}
            </Badge>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">{route.title}</h1>
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base">
                {route.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <HierarchySummaryCards />

      <section className="grid gap-4 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric} className="border-border bg-card">
            <CardContent className="flex min-h-28 items-center p-6 text-sm font-medium text-foreground">
              {metric}
            </CardContent>
          </Card>
        ))}
      </section>

      {renderModuleContent()}
    </div>
  );
}
