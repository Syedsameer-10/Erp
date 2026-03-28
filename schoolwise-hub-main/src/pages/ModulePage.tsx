import { getRouteByPath } from "@/config/rbac";
import { useAuth } from "@/contexts/AuthContext";
import { AnalyticsHierarchyView, StudentsHierarchyView } from "@/components/hierarchy/HierarchyModuleViews";
import { AttendanceModule } from "@/components/attendance/AttendanceModule";
import { LessonPlanModule, NotesMaterialsModule, QuestionBankModule } from "@/components/learning/LearningModules";
import { MarksModule } from "@/components/marks/MarksModule";
import { WorkspaceDomainModule } from "@/components/workspace/WorkspaceDomainModule";
import { Badge } from "@/components/ui/badge";

interface ModulePageProps {
  path: string;
}

export default function ModulePage({ path }: ModulePageProps) {
  const { session } = useAuth();

  if (!session) {
    return null;
  }

  const route = getRouteByPath(path);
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

    return <WorkspaceDomainModule path={path} />;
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

      {renderModuleContent()}
    </div>
  );
}
