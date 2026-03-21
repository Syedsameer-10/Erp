import { useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { GraduationCap, Loader2, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useSchoolConfig } from "@/contexts/SchoolConfigContext";
import { demoAccounts, getDefaultRoute, roleLabels } from "@/config/rbac";

export default function LoginPage() {
  const { session, isAuthenticated, login } = useAuth();
  const { projectName, backgroundImage } = useSchoolConfig();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(demoAccounts[0].email);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTarget = useMemo(() => {
    const state = location.state as { from?: { pathname?: string } } | null;
    return state?.from?.pathname;
  }, [location.state]);

  if (isAuthenticated && session) {
    return <Navigate to={redirectTarget || getDefaultRoute(session.role)} replace />;
  }

  async function handleLogin(nextEmail: string) {
    setIsLoading(true);
    setError("");

    const result = await login(nextEmail);

    setIsLoading(false);

    if (!result.success || !result.user) {
      setError(result.error ?? "Unable to start a mock session.");
      return;
    }

    navigate(redirectTarget || getDefaultRoute(result.user.role), { replace: true });
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.25),transparent_34%),linear-gradient(135deg,rgba(2,6,23,0.88),rgba(15,23,42,0.95))]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-12">
        <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="hidden rounded-[2rem] border border-white/10 bg-white/5 p-10 text-white shadow-2xl backdrop-blur lg:block">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex rounded-2xl bg-white/10 p-4">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-tight">
                  {projectName} role-based control center
                </h1>
                <p className="mt-5 max-w-2xl text-base text-slate-200">
                  This demo uses email-based mock sessions to route each user into the exact workspace they are
                  allowed to access. Sidebar menus, guarded routes, and redirects all stay synchronized.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {demoAccounts.slice(0, 4).map((account) => (
                  <div key={account.email} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-300">{roleLabels[account.role]}</p>
                    <p className="mt-2 text-lg font-medium">{account.email}</p>
                    <p className="mt-2 text-sm text-slate-300">{account.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Card className="border-white/15 bg-white/95 shadow-2xl backdrop-blur">
            <CardHeader className="space-y-3 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-3xl">Sign in</CardTitle>
                <CardDescription className="mt-2">
                  Enter one of the demo emails below. Password is ignored for the mock session.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <form
                className="space-y-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  await handleLogin(email);
                }}
              >
                {error ? <div className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div> : null}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="h-11 pl-10"
                      placeholder="teacher@schoolwise.edu"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-11"
                    placeholder="Any password works in demo mode"
                  />
                </div>

                <Button type="submit" className="h-11 w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Starting session
                    </>
                  ) : (
                    "Continue to workspace"
                  )}
                </Button>
              </form>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Quick accounts</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {demoAccounts.map((account) => (
                    <button
                      key={account.email}
                      type="button"
                      className="rounded-2xl border p-4 text-left transition-colors hover:bg-muted/50"
                      onClick={() => {
                        setEmail(account.email);
                        void handleLogin(account.email);
                      }}
                      disabled={isLoading}
                    >
                      <p className="font-medium">{roleLabels[account.role]}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{account.email}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{account.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
