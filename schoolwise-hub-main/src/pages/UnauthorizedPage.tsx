import { Link, useLocation } from "react-router-dom";
import { LockKeyhole, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { getDefaultRoute } from "@/config/rbac";

export default function UnauthorizedPage() {
  const { session } = useAuth();
  const location = useLocation();
  const attemptedPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
      <Card className="w-full max-w-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-destructive/15 via-warning/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-destructive/10 p-3 text-destructive">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <CardTitle>Unauthorized Access</CardTitle>
              <CardDescription>
                Your current role does not have permission to open this route.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Attempted route</p>
            <p className="mt-1">{attemptedPath ?? "Unknown route"}</p>
            <p className="mt-3 flex items-center gap-2">
              <LockKeyhole className="h-4 w-4" />
              Signed in as <span className="font-medium text-foreground">{session?.role ?? "guest"}</span>
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="flex-1">
              <Link to={session ? getDefaultRoute(session.role) : "/login"}>Go to allowed area</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link to="/login">Switch account</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
