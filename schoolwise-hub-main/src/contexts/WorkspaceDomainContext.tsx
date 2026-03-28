import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export interface WorkspaceItem {
  id: string;
  title: string;
  secondary: string;
  description: string;
  status: string;
  date: string;
  amount?: string;
}

type DomainRecords = Record<string, WorkspaceItem[]>;

interface CreateWorkspaceItemInput {
  title: string;
  secondary: string;
  description: string;
  status: string;
  date: string;
  amount?: string;
}

interface WorkspaceDomainContextType {
  recordsByPath: DomainRecords;
  createRecord: (path: string, input: CreateWorkspaceItemInput) => void;
  deleteRecord: (path: string, id: string) => void;
}

const WorkspaceDomainContext = createContext<WorkspaceDomainContextType | undefined>(undefined);

const initialRecords: DomainRecords = {
  "/teachers": [
    { id: "teacher-1", title: "Rahul Verma", secondary: "Mathematics Department", description: "Class teacher for 9-A with active lesson and marks workflows.", status: "Active", date: "2026-03-20" },
    { id: "teacher-2", title: "Pooja Iyer", secondary: "Science Department", description: "Handles senior science labs and midterm review preparation.", status: "Active", date: "2026-03-18" },
    { id: "teacher-3", title: "Monika Dutta", secondary: "English Department", description: "Mentors language improvement plans across middle school.", status: "On Review", date: "2026-03-15" },
    { id: "teacher-4", title: "Farhan Ali", secondary: "Social Studies", description: "Supports section-level remediation and event participation.", status: "Active", date: "2026-03-11" },
  ],
  "/library": [
    { id: "library-1", title: "Contemporary Science Pack", secondary: "Reference Shelf A2", description: "High-demand science issue set linked to active class notes.", status: "Available", date: "2026-03-21" },
    { id: "library-2", title: "Exam Skills Handbook", secondary: "Study Support", description: "Frequently borrowed during unit-test cycles.", status: "Issued", date: "2026-03-19" },
    { id: "library-3", title: "Reading Circle Collection", secondary: "Language Resources", description: "Shared reader bundle for guided classroom reading.", status: "Available", date: "2026-03-17" },
    { id: "library-4", title: "Atlas Series Volume 3", secondary: "Humanities Archive", description: "Resource used by project-based sections this month.", status: "Maintenance", date: "2026-03-12" },
  ],
  "/fees": [
    { id: "fee-1", title: "Term 1 Tuition", secondary: "Ananya Singh", description: "Core academic fee cycle for Standard 9 learner account.", status: "Paid", date: "2026-03-08", amount: "INR 24,000" },
    { id: "fee-2", title: "Transport Fee", secondary: "Dev Malhotra", description: "Monthly transport invoice awaiting parent confirmation.", status: "Pending", date: "2026-03-11", amount: "INR 3,500" },
    { id: "fee-3", title: "Lab Fee", secondary: "Yash Kapoor", description: "Science practical fee posted for current assessment cycle.", status: "Partial", date: "2026-03-14", amount: "INR 2,200" },
    { id: "fee-4", title: "Library Fine", secondary: "Naina Kulkarni", description: "Small overdue charge generated after return delay.", status: "Pending", date: "2026-03-20", amount: "INR 350" },
  ],
  "/events": [
    { id: "event-1", title: "Founders Day Rehearsal", secondary: "Whole School", description: "Final practice schedule published for stage teams.", status: "Scheduled", date: "2026-03-24" },
    { id: "event-2", title: "Mathematics Fair", secondary: "Standard 8 and 9", description: "Faculty-led showcase for cross-section project work.", status: "Open", date: "2026-03-28" },
    { id: "event-3", title: "Parent Interaction Evening", secondary: "Parent Community", description: "Structured meeting slot release for family engagement.", status: "Open", date: "2026-04-02" },
    { id: "event-4", title: "Library Reading Sprint", secondary: "Student Clubs", description: "Weekly reading challenge anchored by the library team.", status: "Closed", date: "2026-03-16" },
  ],
  "/announcements": [
    { id: "announcement-1", title: "Midterm timetable released", secondary: "Academic Office", description: "The consolidated exam timetable is available to teachers and parents.", status: "Published", date: "2026-03-21" },
    { id: "announcement-2", title: "Attendance review reminder", secondary: "Admin Desk", description: "Section-wise low attendance cases must be reviewed before Friday.", status: "Published", date: "2026-03-20" },
    { id: "announcement-3", title: "Fee desk support hours", secondary: "Finance Team", description: "Support window extended for the current invoice cycle.", status: "Draft", date: "2026-03-19" },
    { id: "announcement-4", title: "Library stock update", secondary: "Library", description: "New reference resources are available for class-linked borrowing.", status: "Published", date: "2026-03-17" },
  ],
  "/settings": [
    { id: "settings-1", title: "Attendance reminder cadence", secondary: "Notifications", description: "Daily reminder dispatch aligned to teacher submission windows.", status: "Enabled", date: "2026-03-20" },
    { id: "settings-2", title: "Parent digest delivery", secondary: "Communication", description: "Weekly family summary with attendance and notes updates.", status: "Enabled", date: "2026-03-18" },
    { id: "settings-3", title: "Report export retention", secondary: "Analytics", description: "Saved exports retained for internal review for 30 days.", status: "Enabled", date: "2026-03-15" },
  ],
  "/profile": [
    { id: "profile-1", title: "Primary contact email", secondary: "teacher@schoolwise.edu", description: "Main communication channel used for alerts and workflow updates.", status: "Verified", date: "2026-03-20" },
    { id: "profile-2", title: "Emergency contact", secondary: "Updated contact", description: "Secondary contact profile is available for school escalation.", status: "Verified", date: "2026-03-18" },
    { id: "profile-3", title: "Department assignment", secondary: "Academic Operations", description: "Role metadata synced with class and permissions manifest.", status: "Current", date: "2026-03-16" },
  ],
  "/accounts": [
    { id: "account-1", title: "Principal access review", secondary: "Role governance", description: "Annual access audit pending sign-off from administration.", status: "Pending", date: "2026-03-21" },
    { id: "account-2", title: "Finance workspace account", secondary: "Accountant", description: "Billing access approved for current fee cycle oversight.", status: "Active", date: "2026-03-19" },
    { id: "account-3", title: "Library desk profile", secondary: "Librarian", description: "Circulation permissions refreshed for resource operations.", status: "Active", date: "2026-03-14" },
  ],
};

export function WorkspaceDomainProvider({ children }: { children: ReactNode }) {
  const [recordsByPath, setRecordsByPath] = useState<DomainRecords>(initialRecords);

  const value = useMemo<WorkspaceDomainContextType>(
    () => ({
      recordsByPath,
      createRecord: (path, input) => {
        setRecordsByPath((current) => ({
          ...current,
          [path]: [
            {
              id: `${path}-${Math.random().toString(36).slice(2, 8)}`,
              ...input,
            },
            ...(current[path] ?? []),
          ],
        }));
      },
      deleteRecord: (path, id) => {
        setRecordsByPath((current) => ({
          ...current,
          [path]: (current[path] ?? []).filter((item) => item.id !== id),
        }));
      },
    }),
    [recordsByPath],
  );

  return <WorkspaceDomainContext.Provider value={value}>{children}</WorkspaceDomainContext.Provider>;
}

export function useWorkspaceDomain() {
  const context = useContext(WorkspaceDomainContext);

  if (!context) {
    throw new Error("useWorkspaceDomain must be used within a WorkspaceDomainProvider");
  }

  return context;
}
