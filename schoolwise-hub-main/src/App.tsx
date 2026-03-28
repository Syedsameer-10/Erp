import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProtectedRoute } from "@/components/routing/ProtectedRoute";
import { SchoolConfigProvider } from "@/contexts/SchoolConfigContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { SchoolStructureProvider } from "@/contexts/SchoolStructureContext";
import { AttendanceProvider } from "@/contexts/AttendanceContext";
import { LearningModulesProvider } from "@/contexts/LearningModulesContext";
import { MarksProvider } from "@/contexts/MarksContext";
import { WorkspaceDomainProvider } from "@/contexts/WorkspaceDomainContext";
import { appRoutes } from "@/config/rbac";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import ModulePage from "@/pages/ModulePage";
import UnauthorizedPage from "@/pages/UnauthorizedPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <SchoolConfigProvider>
          <SchoolStructureProvider>
            <AttendanceProvider>
              <AuthProvider>
                <LearningModulesProvider>
                  <MarksProvider>
                    <WorkspaceDomainProvider>
                      <TooltipProvider>
                        <Toaster />
                        <Sonner />
                        <BrowserRouter>
                          <Routes>
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/login" element={<LoginPage />} />

                            <Route element={<ProtectedRoute />}>
                              <Route element={<MainLayout />}>
                                <Route path="/dashboard" element={<DashboardPage />} />
                                {appRoutes
                                  .filter((route) => route.path !== "/dashboard")
                                  .map((route) => (
                                    <Route
                                      key={route.path}
                                      element={<ProtectedRoute allowedRoles={route.roles} />}
                                    >
                                      <Route path={route.path} element={<ModulePage path={route.path} />} />
                                    </Route>
                                  ))}
                                <Route path="/unauthorized" element={<UnauthorizedPage />} />
                              </Route>
                            </Route>

                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </BrowserRouter>
                      </TooltipProvider>
                    </WorkspaceDomainProvider>
                  </MarksProvider>
                </LearningModulesProvider>
              </AuthProvider>
            </AttendanceProvider>
          </SchoolStructureProvider>
        </SchoolConfigProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
