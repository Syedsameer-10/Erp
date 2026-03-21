import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { getAccessibleRoutes, roleLabels } from "@/config/rbac";
import { useAuth } from "@/contexts/AuthContext";
import { useSchoolConfig } from "@/contexts/SchoolConfigContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

interface SidebarProps {
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

function SidebarBody({
  collapsed,
  onCollapsedChange,
  onNavigate,
}: {
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  onNavigate?: () => void;
}) {
  const { session } = useAuth();
  const { projectName } = useSchoolConfig();
  const location = useLocation();

  if (!session) {
    return null;
  }

  const accessibleRoutes = getAccessibleRoutes(session.role);

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link to="/dashboard" className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sidebar-accent text-sidebar-foreground shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate font-semibold tracking-tight">{projectName}</p>
              <p className="text-xs text-sidebar-foreground/60">Focused workspace</p>
            </div>
          )}
        </Link>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden text-sidebar-foreground hover:bg-sidebar-accent md:inline-flex"
          onClick={() => onCollapsedChange(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <div className="px-4 py-4">
        <div className={cn("rounded-3xl border border-sidebar-border bg-sidebar-accent p-3", collapsed && "p-2 text-center")}>
          {!collapsed && (
            <>
              <p className="text-xs uppercase tracking-[0.18em] text-sidebar-foreground/60">Signed in as</p>
              <p className="mt-2 font-medium">{session.name}</p>
            </>
          )}
          <Badge variant="secondary" className={cn("mt-2 border-0 bg-white/10 text-sidebar-foreground", collapsed && "mx-auto mt-0")}>
            {collapsed ? session.role.slice(0, 3).toUpperCase() : roleLabels[session.role]}
          </Badge>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1 pb-6">
          {accessibleRoutes.map((route) => {
            const isActive = location.pathname === route.path;

            return (
              <NavLink
                key={route.path}
                to={route.path}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition-all duration-300",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-foreground ring-1 ring-white/5"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  collapsed && "justify-center px-2",
                )}
                title={collapsed ? route.title : undefined}
              >
                <span className="shrink-0">{route.icon}</span>
                {!collapsed && (
                  <div className="min-w-0 font-medium">{route.title}</div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </ScrollArea>

      {!collapsed && (
        <div className="border-t border-sidebar-border p-4">
          <div className="rounded-3xl bg-sidebar-accent p-4">
            <p className="text-sm font-medium">Permission-safe navigation</p>
            <p className="mt-1 text-xs text-sidebar-foreground/65">
              Every visible route is filtered from the same manifest used by the access guards.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Sidebar(props: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "hidden border-r border-sidebar-border bg-sidebar transition-all duration-300 md:block",
          props.collapsed ? "w-24" : "w-[320px]",
        )}
      >
        <SidebarBody collapsed={props.collapsed} onCollapsedChange={props.onCollapsedChange} />
      </aside>

      <Sheet open={props.mobileOpen} onOpenChange={props.onMobileOpenChange}>
        <SheetContent side="left" className="w-[92vw] max-w-[320px] border-r bg-sidebar p-0 text-sidebar-foreground">
          <SidebarBody
            collapsed={false}
            onCollapsedChange={props.onCollapsedChange}
            onNavigate={() => props.onMobileOpenChange(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
