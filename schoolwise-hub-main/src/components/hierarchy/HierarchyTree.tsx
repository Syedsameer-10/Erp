import { Building2, FolderTree, Layers3, Users } from "lucide-react";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function HierarchyTree() {
  const { standards, classrooms, sections, students } = useSchoolStructure();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderTree className="h-5 w-5 text-primary" />
          School Structure
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {standards.map((standard) => {
          const standardClasses = classrooms.filter((classroom) => classroom.standardId === standard.id);

          return (
            <div key={standard.id} className="rounded-2xl border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{standard.name}</p>
                  <p className="text-sm text-muted-foreground">{standard.description || standard.code}</p>
                </div>
                <Badge variant="outline">{standardClasses.length} classes</Badge>
              </div>

              <div className="mt-4 space-y-3">
                {standardClasses.map((classroom) => {
                  const classSections = sections.filter((section) => section.classId === classroom.id);

                  return (
                    <div key={classroom.id} className="rounded-2xl bg-muted/30 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Building2 className="h-4 w-4 text-primary" />
                          <div>
                            <p className="font-medium">{classroom.code}</p>
                            <p className="text-xs text-muted-foreground">Room teacher: {classroom.roomTeacher}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">{classSections.length} sections</Badge>
                      </div>

                      <div className="mt-3 grid gap-3 lg:grid-cols-2">
                        {classSections.map((section) => {
                          const sectionStudents = students.filter((student) => student.sectionId === section.id);

                          return (
                            <div key={section.id} className="rounded-xl border bg-background p-3">
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <Layers3 className="h-4 w-4 text-primary" />
                                  <span className="font-medium">{section.name}</span>
                                </div>
                                <Badge variant="outline">{section.code}</Badge>
                              </div>
                              <div className="mt-3 space-y-2">
                                {sectionStudents.map((student) => (
                                  <div key={student.id} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2 text-sm">
                                    <div className="flex items-center gap-2">
                                      <Users className="h-4 w-4 text-muted-foreground" />
                                      <span>{student.name}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{student.email}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
