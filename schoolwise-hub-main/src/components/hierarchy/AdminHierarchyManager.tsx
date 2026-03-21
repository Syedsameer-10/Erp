import { useMemo, useState } from "react";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AdminHierarchyManager() {
  const { standards, getClassesByStandard, createStandard, createClassroom, createSection } = useSchoolStructure();
  const [standardForm, setStandardForm] = useState({ name: "", code: "", description: "" });
  const [classForm, setClassForm] = useState({ standardId: "", name: "", code: "", roomTeacher: "" });
  const [sectionForm, setSectionForm] = useState({ standardId: "", classId: "", name: "", code: "" });

  const availableClasses = useMemo(
    () => getClassesByStandard(sectionForm.standardId || undefined),
    [getClassesByStandard, sectionForm.standardId],
  );

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Create Standard</CardTitle>
          <CardDescription>Top-level academic grouping used by all modules.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={standardForm.name} onChange={(event) => setStandardForm((current) => ({ ...current, name: event.target.value }))} placeholder="Standard 10" />
          </div>
          <div className="space-y-2">
            <Label>Code</Label>
            <Input value={standardForm.code} onChange={(event) => setStandardForm((current) => ({ ...current, code: event.target.value }))} placeholder="STD-10" />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={standardForm.description} onChange={(event) => setStandardForm((current) => ({ ...current, description: event.target.value }))} placeholder="Board exam preparation cohort" />
          </div>
          <Button
            className="w-full"
            onClick={() => {
              if (!standardForm.name || !standardForm.code) return;
              createStandard(standardForm);
              setStandardForm({ name: "", code: "", description: "" });
            }}
          >
            Add Standard
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create Class</CardTitle>
          <CardDescription>Add a class under an existing standard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Standard</Label>
            <Select value={classForm.standardId} onValueChange={(standardId) => setClassForm((current) => ({ ...current, standardId }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select standard" />
              </SelectTrigger>
              <SelectContent>
                {standards.map((standard) => (
                  <SelectItem key={standard.id} value={standard.id}>
                    {standard.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Class name</Label>
            <Input value={classForm.name} onChange={(event) => setClassForm((current) => ({ ...current, name: event.target.value }))} placeholder="Class C" />
          </div>
          <div className="space-y-2">
            <Label>Class code</Label>
            <Input value={classForm.code} onChange={(event) => setClassForm((current) => ({ ...current, code: event.target.value }))} placeholder="10-C" />
          </div>
          <div className="space-y-2">
            <Label>Room teacher</Label>
            <Input value={classForm.roomTeacher} onChange={(event) => setClassForm((current) => ({ ...current, roomTeacher: event.target.value }))} placeholder="Shalini Rao" />
          </div>
          <Button
            className="w-full"
            onClick={() => {
              if (!classForm.standardId || !classForm.name || !classForm.code || !classForm.roomTeacher) return;
              createClassroom(classForm);
              setClassForm({ standardId: "", name: "", code: "", roomTeacher: "" });
            }}
          >
            Add Class
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create Section</CardTitle>
          <CardDescription>Attach a section beneath a specific class.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Standard</Label>
            <Select
              value={sectionForm.standardId}
              onValueChange={(standardId) =>
                setSectionForm({ standardId, classId: "", name: "", code: "" })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select standard" />
              </SelectTrigger>
              <SelectContent>
                {standards.map((standard) => (
                  <SelectItem key={standard.id} value={standard.id}>
                    {standard.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Class</Label>
            <Select value={sectionForm.classId} onValueChange={(classId) => setSectionForm((current) => ({ ...current, classId }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                {availableClasses.map((classroom) => (
                  <SelectItem key={classroom.id} value={classroom.id}>
                    {classroom.code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Section name</Label>
            <Input value={sectionForm.name} onChange={(event) => setSectionForm((current) => ({ ...current, name: event.target.value }))} placeholder="Section Aurora" />
          </div>
          <div className="space-y-2">
            <Label>Section code</Label>
            <Input value={sectionForm.code} onChange={(event) => setSectionForm((current) => ({ ...current, code: event.target.value }))} placeholder="AUR" />
          </div>
          <Button
            className="w-full"
            onClick={() => {
              if (!sectionForm.classId || !sectionForm.name || !sectionForm.code) return;
              createSection({ classId: sectionForm.classId, name: sectionForm.name, code: sectionForm.code });
              setSectionForm({ standardId: "", classId: "", name: "", code: "" });
            }}
          >
            Add Section
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
