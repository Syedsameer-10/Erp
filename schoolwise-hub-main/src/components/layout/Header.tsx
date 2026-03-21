import { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, SunMedium, UserCircle2 } from "lucide-react";
import { useTheme } from "next-themes";
import { appRoutes, notificationsByRole, roleLabels } from "@/config/rbac";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface HeaderProps {
  collapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
}

export function Header({ collapsed, onToggleSidebar, onOpenMobileSidebar }: HeaderProps) {
  const { session, logout } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const activeRoute = useMemo(
    () => appRoutes.find((route) => route.path === location.pathname),
    [location.pathname],
  );

  if (!session) {
    return null;
  }

  const notifications = notificationsByRole[session.role];

  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/78">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-2xl md:hidden" onClick={onOpenMobileSidebar}>
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden rounded-2xl md:inline-flex" onClick={onToggleSidebar}>
            {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
          </Button>
          <div className="min-w-0">
            <p className="truncate text-sm text-muted-foreground">Current workspace</p>
            <div className="flex items-center gap-2">
              <h1 className="truncate text-lg font-semibold">{activeRoute?.title ?? "School ERP"}</h1>
              <Badge variant="outline" className="hidden rounded-full sm:inline-flex">
                {roleLabels[session.role]}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-2xl border border-transparent hover:border-border"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative rounded-2xl border border-transparent hover:border-border">
                <Bell className="h-5 w-5" />
                <span className="status-dot-alert absolute right-1.5 top-1.5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-[380px] overflow-hidden rounded-3xl border p-0 shadow-xl">
              <div className="border-b bg-muted/40 px-4 py-4">
                <p className="font-medium">Notifications</p>
                <p className="text-sm text-muted-foreground">Personalized, prioritized, and grouped for your current role.</p>
              </div>
              <div className="max-h-[320px] overflow-auto">
                {notifications.map((item) => (
                  <div key={item.id} className="border-b px-4 py-4 last:border-b-0 transition-colors duration-200 hover:bg-muted/35">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-info" />
                          <p className="font-medium">{item.title}</p>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{item.message}</p>
                      </div>
                      <Badge variant="outline" className="whitespace-nowrap rounded-full">
                        {item.time}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-11 gap-3 rounded-2xl px-2 sm:px-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-muted text-foreground">
                    {session.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-medium leading-none">{session.name}</p>
                  <p className="text-xs text-muted-foreground">{session.title}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-2xl">
              <DropdownMenuLabel>
                <div className="space-y-1">
                  <p>{session.email}</p>
                  <p className="text-xs font-normal text-muted-foreground">{roleLabels[session.role]}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/profile">
                  <UserCircle2 className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings">Preferences</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
