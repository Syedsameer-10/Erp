import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { demoAccounts, findDemoAccountByEmail, type AppRole, type DemoAccount } from "@/config/rbac";

const SESSION_STORAGE_KEY = "schoolwise-role-session";

export interface SessionUser extends DemoAccount {}

interface AuthContextType {
  session: SessionUser | null;
  user: SessionUser | null;
  isAuthenticated: boolean;
  demoAccounts: SessionUser[];
  login: (email: string) => Promise<{ success: boolean; error?: string; user?: SessionUser }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function readStoredSession(): SessionUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as SessionUser;
    const match = demoAccounts.find((account) => account.email === parsed.email);
    return match ?? null;
  } catch {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

function persistSession(session: SessionUser | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!session) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return;
  }

  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionUser | null>(() => readStoredSession());

  const value = useMemo<AuthContextType>(
    () => ({
      session,
      user: session,
      isAuthenticated: !!session,
      demoAccounts,
      login: async (email: string) => {
        await new Promise((resolve) => window.setTimeout(resolve, 250));

        const account = findDemoAccountByEmail(email);

        if (!account) {
          return {
            success: false,
            error: "No mock session exists for that email. Pick one of the listed demo accounts.",
          };
        }

        const nextSession: SessionUser = {
          email: account.email,
          name: account.name,
          role: account.role as AppRole,
          title: account.title,
          passwordHint: account.passwordHint,
        };

        setSession(nextSession);
        persistSession(nextSession);

        return { success: true, user: nextSession };
      },
      logout: () => {
        setSession(null);
        persistSession(null);
      },
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
