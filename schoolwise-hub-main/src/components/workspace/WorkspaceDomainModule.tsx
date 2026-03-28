import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useWorkspaceDomain } from "@/contexts/WorkspaceDomainContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const domainConfig: Record<string, { singular: string; secondaryLabel: string; amountLabel?: string; emptyCopy: string }> = {
  "/teachers": { singular: "teacher record", secondaryLabel: "Department / Team", emptyCopy: "No faculty records are available yet." },
  "/library": { singular: "library item", secondaryLabel: "Category / Shelf", emptyCopy: "No library resources are listed yet." },
  "/fees": { singular: "fee record", secondaryLabel: "Student / Account", amountLabel: "Amount", emptyCopy: "No fee entries are listed yet." },
  "/events": { singular: "event", secondaryLabel: "Audience / Scope", emptyCopy: "No events are scheduled yet." },
  "/announcements": { singular: "announcement", secondaryLabel: "Source / Audience", emptyCopy: "No announcements are available yet." },
  "/settings": { singular: "setting item", secondaryLabel: "Category", emptyCopy: "No settings entries are listed yet." },
  "/profile": { singular: "profile item", secondaryLabel: "Value / Type", emptyCopy: "No profile items are listed yet." },
  "/accounts": { singular: "account item", secondaryLabel: "Role / Context", emptyCopy: "No account records are listed yet." },
};

export function WorkspaceDomainModule({ path }: { path: string }) {
  const { recordsByPath, createRecord, deleteRecord } = useWorkspaceDomain();
  const config = domainConfig[path] ?? {
    singular: "record",
    secondaryLabel: "Detail",
    emptyCopy: "No records are available yet.",
  };

  const records = useMemo(() => recordsByPath[path] ?? [], [path, recordsByPath]);
  const [draft, setDraft] = useState({
    title: "",
    secondary: "",
    description: "",
    status: "Active",
    date: new Date().toISOString().slice(0, 10),
    amount: "",
  });

  const stats = useMemo(
    () => ({
      total: records.length,
      active: records.filter((item) => ["Active", "Published", "Enabled", "Verified", "Paid", "Available", "Scheduled", "Open", "Current"].includes(item.status)).length,
    }),
    [records],
  );

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total records</p>
            <p className="mt-2 text-3xl font-semibold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Active records</p>
            <p className="mt-2 text-3xl font-semibold">{stats.active}</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Create {config.singular}</CardTitle>
          <CardDescription>Dummy data updates instantly in the UI and can be removed at any time.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>{config.secondaryLabel}</Label>
              <Input value={draft.secondary} onChange={(event) => setDraft((current) => ({ ...current, secondary: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Input value={draft.status} onChange={(event) => setDraft((current) => ({ ...current, status: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={draft.date} onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))} />
            </div>
            {config.amountLabel ? (
              <div className="space-y-2 md:col-span-2">
                <Label>{config.amountLabel}</Label>
                <Input value={draft.amount} onChange={(event) => setDraft((current) => ({ ...current, amount: event.target.value }))} />
              </div>
            ) : null}
            <div className="space-y-2 md:col-span-2">
              <Label>Description</Label>
              <Textarea value={draft.description} onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))} />
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={() => {
                if (!draft.title.trim()) {
                  toast.error("Title is required");
                  return;
                }

                createRecord(path, {
                  title: draft.title,
                  secondary: draft.secondary || "General",
                  description: draft.description || "New dummy record created from the workspace form.",
                  status: draft.status || "Active",
                  date: draft.date,
                  amount: draft.amount || undefined,
                });

                setDraft({
                  title: "",
                  secondary: "",
                  description: "",
                  status: "Active",
                  date: new Date().toISOString().slice(0, 10),
                  amount: "",
                });

                toast.success("Record created", {
                  description: `The ${config.singular} was added to the current UI list.`,
                });
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Create
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current records</CardTitle>
          <CardDescription>Minimal, scrollable list of live dummy records for this section.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {records.length ? (
            records.map((item) => (
              <div key={item.id} className="rounded-3xl border p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium">{item.title}</p>
                      <Badge variant="outline">{item.status}</Badge>
                      <Badge variant="secondary">{item.date}</Badge>
                      {item.amount ? <Badge>{item.amount}</Badge> : null}
                    </div>
                    <p className="text-sm text-foreground">{item.secondary}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      deleteRecord(path, item.id);
                      toast.success("Record deleted", {
                        description: `The ${config.singular} was removed from the UI list.`,
                      });
                    }}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">{config.emptyCopy}</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
