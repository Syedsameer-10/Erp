import { useState } from "react";
import { format, parseISO } from "date-fns";
import { CalendarDays, Download, Eye, FolderOpen, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLearningModules } from "@/contexts/LearningModulesContext";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { HierarchyFilters } from "@/components/hierarchy/HierarchyFilters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { HierarchySelection } from "@/types";

const subjectsByStandard: Record<string, string[]> = {
  "std-8": ["English", "Science", "Mathematics"],
  "std-9": ["Mathematics", "Science", "English"],
};

function SectionLabel({
  sectionId,
  classId,
  standardId,
}: {
  sectionId: string;
  classId: string;
  standardId: string;
}) {
  const { standards, classrooms, sections } = useSchoolStructure();
  const standard = standards.find((item) => item.id === standardId);
  const classroom = classrooms.find((item) => item.id === classId);
  const section = sections.find((item) => item.id === sectionId);

  return (
    <span className="text-sm text-muted-foreground">
      {standard?.name} | {classroom?.code} | {section?.name}
    </span>
  );
}

export function LessonPlanModule() {
  const { session } = useAuth();
  const { lessons, notes, questions, addLesson } = useLearningModules();
  const { standards, getClassesByStandard, getSectionsByClass } = useSchoolStructure();
  const [selection, setSelection] = useState<HierarchySelection>({});
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date());
  const [draft, setDraft] = useState({
    standardId: "",
    classId: "",
    sectionId: "",
    subject: "",
    title: "",
    objectives: "",
    content: "",
    activities: "",
    assessment: "",
    resources: "",
    durationMinutes: 45,
    date: format(new Date(), "yyyy-MM-dd"),
  });

  const filteredLessons = lessons.filter((lesson) => {
    if (selection.standardId && lesson.standardId !== selection.standardId) return false;
    if (selection.classId && lesson.classId !== selection.classId) return false;
    if (selection.sectionId && lesson.sectionId !== selection.sectionId) return false;
    return true;
  });

  const calendarLessons = filteredLessons.filter((lesson) =>
    calendarDate ? format(parseISO(lesson.date), "yyyy-MM-dd") === format(calendarDate, "yyyy-MM-dd") : true,
  );

  const subjects = subjectsByStandard[draft.standardId] ?? ["General"];

  return (
    <Tabs defaultValue="form" className="space-y-6">
      <TabsList className="h-auto flex-wrap rounded-2xl p-1">
        <TabsTrigger value="form">Form</TabsTrigger>
        <TabsTrigger value="list">List</TabsTrigger>
        <TabsTrigger value="calendar">Calendar</TabsTrigger>
      </TabsList>

      <TabsContent value="form" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Lesson Plan Builder</CardTitle>
            <CardDescription>Create structured lessons linked to notes and question-bank content.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 xl:grid-cols-2">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Standard</Label>
                <Select
                  value={draft.standardId}
                  onValueChange={(value) => setDraft((current) => ({ ...current, standardId: value, classId: "", sectionId: "", subject: "" }))}
                >
                  <SelectTrigger><SelectValue placeholder="Select standard" /></SelectTrigger>
                  <SelectContent>
                    {standards.map((standard) => (
                      <SelectItem key={standard.id} value={standard.id}>{standard.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Class</Label>
                <Select
                  value={draft.classId}
                  onValueChange={(value) => setDraft((current) => ({ ...current, classId: value, sectionId: "" }))}
                >
                  <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
                  <SelectContent>
                    {getClassesByStandard(draft.standardId).map((classroom) => (
                      <SelectItem key={classroom.id} value={classroom.id}>{classroom.code}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Section</Label>
                <Select value={draft.sectionId} onValueChange={(value) => setDraft((current) => ({ ...current, sectionId: value }))}>
                  <SelectTrigger><SelectValue placeholder="Select section" /></SelectTrigger>
                  <SelectContent>
                    {getSectionsByClass(draft.classId).map((section) => (
                      <SelectItem key={section.id} value={section.id}>{section.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={draft.subject} onValueChange={(value) => setDraft((current) => ({ ...current, subject: value }))}>
                  <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Lesson title</Label>
                <Input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Duration (minutes)</Label>
                <Input type="number" value={draft.durationMinutes} onChange={(event) => setDraft((current) => ({ ...current, durationMinutes: Number(event.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" value={draft.date} onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))} />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Objectives</Label>
                <Textarea value={draft.objectives} onChange={(event) => setDraft((current) => ({ ...current, objectives: event.target.value }))} placeholder="One objective per line" />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea value={draft.content} onChange={(event) => setDraft((current) => ({ ...current, content: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Activities</Label>
                <Textarea value={draft.activities} onChange={(event) => setDraft((current) => ({ ...current, activities: event.target.value }))} placeholder="One activity per line" />
              </div>
              <div className="space-y-2">
                <Label>Assessment</Label>
                <Textarea value={draft.assessment} onChange={(event) => setDraft((current) => ({ ...current, assessment: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Resources</Label>
                <Textarea value={draft.resources} onChange={(event) => setDraft((current) => ({ ...current, resources: event.target.value }))} placeholder="One resource per line" />
              </div>
              <Button
                onClick={() => {
                  addLesson(draft);
                  setDraft({
                    standardId: "",
                    classId: "",
                    sectionId: "",
                    subject: "",
                    title: "",
                    objectives: "",
                    content: "",
                    activities: "",
                    assessment: "",
                    resources: "",
                    durationMinutes: 45,
                    date: format(new Date(), "yyyy-MM-dd"),
                  });
                }}
              >
                Save lesson plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="list" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Lesson Plan Library</CardTitle>
            <CardDescription>Each lesson links forward to notes and question bank assets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <HierarchyFilters value={selection} onChange={setSelection} />
            <div className="grid gap-4">
              {filteredLessons.map((lesson) => {
                const linkedNotes = notes.filter((note) => note.lessonId === lesson.id).length;
                const linkedQuestions = questions.filter((question) => question.lessonId === lesson.id).length;
                return (
                  <Card key={lesson.id} className="border-border/70">
                    <CardContent className="space-y-4 p-6">
                      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge>{lesson.subject}</Badge>
                            <Badge variant="outline">{format(parseISO(lesson.date), "dd MMM yyyy")}</Badge>
                            <Badge variant="outline">{lesson.durationMinutes} mins</Badge>
                          </div>
                          <h3 className="text-xl font-semibold">{lesson.title}</h3>
                          <SectionLabel standardId={lesson.standardId} classId={lesson.classId} sectionId={lesson.sectionId} />
                        </div>
                        <div className="flex gap-2">
                          <Button asChild variant="outline" size="sm">
                            <Link to="/class-notes">Open Class Notes</Link>
                          </Button>
                          <Button asChild variant="outline" size="sm">
                            <Link to="/question-bank">Open Question Bank</Link>
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{lesson.content}</p>
                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <div>
                          <p className="text-sm font-medium">Objectives</p>
                          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">{lesson.objectives.map((item) => <li key={item}>- {item}</li>)}</ul>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Activities</p>
                          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">{lesson.activities.map((item) => <li key={item}>- {item}</li>)}</ul>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Assessment</p>
                          <p className="mt-2 text-sm text-muted-foreground">{lesson.assessment}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Linked Assets</p>
                          <div className="mt-2 space-y-2 text-sm text-muted-foreground">
                            <p>{linkedNotes} notes/materials linked</p>
                            <p>{linkedQuestions} questions aligned</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="calendar" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Lesson Calendar</CardTitle>
            <CardDescription>Daily schedule view for lesson delivery and linked asset readiness.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
            <Card className="border-dashed">
              <CardContent className="p-3">
                <Calendar mode="single" selected={calendarDate} onSelect={setCalendarDate} className="rounded-xl" />
              </CardContent>
            </Card>
            <div className="space-y-4">
              {calendarLessons.map((lesson) => (
                <Card key={lesson.id}>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <CalendarDays className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">{lesson.title}</p>
                        <p className="text-sm text-muted-foreground">{lesson.subject} | {lesson.durationMinutes} mins</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
        {session?.role !== "student" && session?.role !== "parent" ? null : (
          <Card>
            <CardHeader>
              <CardTitle>Student Visibility</CardTitle>
              <CardDescription>Students access lesson-linked learning resources through class notes and study materials for their email-linked section.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
}

export function NotesMaterialsModule() {
  const { session } = useAuth();
  const { visibleLessons, visibleNotes, visibleMaterials } = useLearningModules();
  const { standards, classrooms } = useSchoolStructure();
  const [selection, setSelection] = useState<HierarchySelection>({});
  const [subjectFilter, setSubjectFilter] = useState("all");

  const filteredNotes = visibleNotes.filter((note) => {
    if (selection.standardId && note.standardId !== selection.standardId) return false;
    if (selection.classId && note.classId !== selection.classId) return false;
    if (subjectFilter !== "all" && note.subject !== subjectFilter) return false;
    return true;
  });

  const filteredMaterials = visibleMaterials.filter((material) => {
    if (selection.standardId && material.standardId !== selection.standardId) return false;
    if (selection.classId && material.classId !== selection.classId) return false;
    if (subjectFilter !== "all" && material.subject !== subjectFilter) return false;
    return true;
  });

  const folders = Array.from(new Set([...filteredNotes.map((item) => item.folder), ...filteredMaterials.map((item) => item.folder)]));
  const subjects = Array.from(new Set([...visibleNotes.map((item) => item.subject), ...visibleMaterials.map((item) => item.subject)]));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notes & Study Materials</CardTitle>
          <CardDescription>Folder-style access to lesson-linked resources with version tracking and download controls.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 xl:grid-cols-[1.2fr_0.4fr]">
            <HierarchyFilters value={selection} onChange={setSelection} />
            <div className="space-y-2">
              <Label>Subject</Label>
              <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                <SelectTrigger><SelectValue placeholder="All subjects" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All subjects</SelectItem>
                  {subjects.map((subject) => <SelectItem key={subject} value={subject}>{subject}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          {session?.role === "student" || session?.role === "parent" ? (
            <Badge className="bg-primary/10 text-primary">Email-scoped visibility active for {session.email}</Badge>
          ) : null}
        </CardContent>
      </Card>

      <section className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <CardHeader>
            <CardTitle>Folders</CardTitle>
            <CardDescription>Subjects and lesson assets grouped for quick browsing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {folders.map((folder) => (
              <div key={folder} className="flex items-center gap-3 rounded-2xl border p-4">
                <FolderOpen className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">{folder}</p>
                  <p className="text-sm text-muted-foreground">
                    {filteredNotes.filter((item) => item.folder === folder).length} notes | {filteredMaterials.filter((item) => item.folder === folder).length} materials
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Class Notes</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              {filteredNotes.map((note) => {
                const lesson = visibleLessons.find((item) => item.id === note.lessonId);
                return (
                  <Card key={note.id} className="border-border/70">
                    <CardContent className="p-5">
                      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge>{note.subject}</Badge>
                            <Badge variant="outline">{note.version}</Badge>
                          </div>
                          <h3 className="mt-3 text-lg font-semibold">{note.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">{note.description}</p>
                          <p className="mt-3 text-sm text-muted-foreground">
                            Linked lesson: <span className="font-medium text-foreground">{lesson?.title}</span>
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button asChild variant="outline">
                            <Link to="/lesson-plans">Open Lesson</Link>
                          </Button>
                          <Button variant="outline"><Download className="mr-2 h-4 w-4" />{note.downloadLabel}</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Study Materials</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              {filteredMaterials.map((material) => {
                const standard = standards.find((item) => item.id === material.standardId);
                const classroom = classrooms.find((item) => item.id === material.classId);
                return (
                  <Card key={material.id} className="border-border/70">
                    <CardContent className="p-5">
                      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge>{material.subject}</Badge>
                            <Badge variant="outline">{material.fileType.toUpperCase()}</Badge>
                            <Badge variant="outline">{material.version}</Badge>
                          </div>
                          <h3 className="mt-3 text-lg font-semibold">{material.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">{material.description}</p>
                          <p className="mt-3 text-sm text-muted-foreground">{standard?.name} | {classroom?.code}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline"><Eye className="mr-2 h-4 w-4" />Preview</Button>
                          <Button variant="outline"><Download className="mr-2 h-4 w-4" />{material.downloadLabel}</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export function QuestionBankModule() {
  const { lessons, questions, addQuestion } = useLearningModules();
  const { standards, getClassesByStandard, getSectionsByClass } = useSchoolStructure();
  const [filters, setFilters] = useState({
    standardId: "all",
    subject: "all",
    unit: "all",
    topic: "all",
    difficulty: "all",
    type: "all",
  });
  const [selectedQuestionId, setSelectedQuestionId] = useState(questions[0]?.id ?? "");
  const [paperBuilderIds, setPaperBuilderIds] = useState<string[]>([]);
  const [draft, setDraft] = useState({
    standardId: "",
    classId: "",
    sectionId: "",
    subject: "",
    unit: "",
    topic: "",
    difficulty: "medium" as "easy" | "medium" | "hard",
    type: "mcq" as "mcq" | "short-answer" | "long-answer" | "case-study",
    lessonId: "",
    question: "",
    answer: "",
    marks: 2,
  });

  const filteredQuestions = questions.filter((question) => {
    if (filters.standardId !== "all" && question.standardId !== filters.standardId) return false;
    if (filters.subject !== "all" && question.subject !== filters.subject) return false;
    if (filters.unit !== "all" && question.unit !== filters.unit) return false;
    if (filters.topic !== "all" && question.topic !== filters.topic) return false;
    if (filters.difficulty !== "all" && question.difficulty !== filters.difficulty) return false;
    if (filters.type !== "all" && question.type !== filters.type) return false;
    return true;
  });

  const selectedQuestion = filteredQuestions.find((item) => item.id === selectedQuestionId) ?? filteredQuestions[0];
  const linkedLessons = lessons.filter((lesson) => lesson.standardId === draft.standardId);
  const subjects = Array.from(new Set(questions.map((item) => item.subject)));
  const units = Array.from(new Set(questions.map((item) => item.unit)));
  const topics = Array.from(new Set(questions.map((item) => item.topic)));

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add Question</CardTitle>
            <CardDescription>Create tagged, lesson-linked question assets for reuse and paper building.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Standard</Label>
                <Select value={draft.standardId} onValueChange={(value) => setDraft((current) => ({ ...current, standardId: value, classId: "", sectionId: "", lessonId: "" }))}>
                  <SelectTrigger><SelectValue placeholder="Select standard" /></SelectTrigger>
                  <SelectContent>{standards.map((standard) => <SelectItem key={standard.id} value={standard.id}>{standard.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Class</Label>
                <Select value={draft.classId} onValueChange={(value) => setDraft((current) => ({ ...current, classId: value, sectionId: "" }))}>
                  <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
                  <SelectContent>{getClassesByStandard(draft.standardId).map((classroom) => <SelectItem key={classroom.id} value={classroom.id}>{classroom.code}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Section</Label>
                <Select value={draft.sectionId} onValueChange={(value) => setDraft((current) => ({ ...current, sectionId: value }))}>
                  <SelectTrigger><SelectValue placeholder="Select section" /></SelectTrigger>
                  <SelectContent>{getSectionsByClass(draft.classId).map((section) => <SelectItem key={section.id} value={section.id}>{section.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input value={draft.subject} onChange={(event) => setDraft((current) => ({ ...current, subject: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Unit</Label>
                <Input value={draft.unit} onChange={(event) => setDraft((current) => ({ ...current, unit: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Topic</Label>
                <Input value={draft.topic} onChange={(event) => setDraft((current) => ({ ...current, topic: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select value={draft.difficulty} onValueChange={(value) => setDraft((current) => ({ ...current, difficulty: value as typeof draft.difficulty }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={draft.type} onValueChange={(value) => setDraft((current) => ({ ...current, type: value as typeof draft.type }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mcq">MCQ</SelectItem>
                    <SelectItem value="short-answer">Short Answer</SelectItem>
                    <SelectItem value="long-answer">Long Answer</SelectItem>
                    <SelectItem value="case-study">Case Study</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Linked lesson</Label>
                <Select value={draft.lessonId} onValueChange={(value) => setDraft((current) => ({ ...current, lessonId: value }))}>
                  <SelectTrigger><SelectValue placeholder="Select lesson" /></SelectTrigger>
                  <SelectContent>{linkedLessons.map((lesson) => <SelectItem key={lesson.id} value={lesson.id}>{lesson.title}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Question</Label>
              <Textarea value={draft.question} onChange={(event) => setDraft((current) => ({ ...current, question: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Answer / expected response</Label>
              <Textarea value={draft.answer} onChange={(event) => setDraft((current) => ({ ...current, answer: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Marks</Label>
              <Input type="number" value={draft.marks} onChange={(event) => setDraft((current) => ({ ...current, marks: Number(event.target.value) }))} />
            </div>
            <Button onClick={() => addQuestion(draft)}>Add to question bank</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Question Paper Builder</CardTitle>
            <CardDescription>Select questions from the filtered bank to assemble a draft paper.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Standard</Label>
                <Select value={filters.standardId} onValueChange={(value) => setFilters((current) => ({ ...current, standardId: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem>{standards.map((standard) => <SelectItem key={standard.id} value={standard.id}>{standard.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={filters.subject} onValueChange={(value) => setFilters((current) => ({ ...current, subject: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem>{subjects.map((subject) => <SelectItem key={subject} value={subject}>{subject}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Unit</Label>
                <Select value={filters.unit} onValueChange={(value) => setFilters((current) => ({ ...current, unit: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem>{units.map((unit) => <SelectItem key={unit} value={unit}>{unit}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Topic</Label>
                <Select value={filters.topic} onValueChange={(value) => setFilters((current) => ({ ...current, topic: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem>{topics.map((topic) => <SelectItem key={topic} value={topic}>{topic}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select value={filters.difficulty} onValueChange={(value) => setFilters((current) => ({ ...current, difficulty: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="easy">Easy</SelectItem><SelectItem value="medium">Medium</SelectItem><SelectItem value="hard">Hard</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={filters.type} onValueChange={(value) => setFilters((current) => ({ ...current, type: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="mcq">MCQ</SelectItem><SelectItem value="short-answer">Short Answer</SelectItem><SelectItem value="long-answer">Long Answer</SelectItem><SelectItem value="case-study">Case Study</SelectItem></SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <Card className="border-dashed">
                <CardHeader>
                  <CardTitle className="text-lg">Filterable List</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {filteredQuestions.map((question) => (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => setSelectedQuestionId(question.id)}
                      className="rounded-2xl border p-4 text-left transition-colors hover:bg-muted/40"
                    >
                      <div className="flex flex-wrap gap-2">
                        <Badge>{question.subject}</Badge>
                        <Badge variant="outline">{question.unit}</Badge>
                        <Badge variant="outline">{question.difficulty}</Badge>
                      </div>
                      <p className="mt-3 font-medium">{question.question}</p>
                      <div className="mt-3 flex justify-between text-sm text-muted-foreground">
                        <span>{question.type}</span>
                        <span>{question.marks} marks</span>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Question Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedQuestion ? (
                      <>
                        <div className="flex flex-wrap gap-2">
                          <Badge>{selectedQuestion.subject}</Badge>
                          <Badge variant="outline">{selectedQuestion.topic}</Badge>
                          <Badge variant="outline">{selectedQuestion.difficulty}</Badge>
                        </div>
                        <p className="font-medium">{selectedQuestion.question}</p>
                        <p className="text-sm text-muted-foreground">{selectedQuestion.answer}</p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() =>
                              setPaperBuilderIds((current) =>
                                current.includes(selectedQuestion.id) ? current : [...current, selectedQuestion.id],
                              )
                            }
                          >
                            <PackageCheck className="mr-2 h-4 w-4" />
                            Add to paper
                          </Button>
                          <Button asChild variant="outline">
                            <Link to="/lesson-plans">Open linked lesson</Link>
                          </Button>
                        </div>
                      </>
                    ) : null}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Paper Builder</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {paperBuilderIds.map((id, index) => {
                      const question = questions.find((item) => item.id === id);
                      if (!question) return null;
                      return (
                        <div key={id} className="rounded-2xl border p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-medium">Q{index + 1}. {question.question}</p>
                              <p className="mt-2 text-sm text-muted-foreground">{question.type} | {question.marks} marks</p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setPaperBuilderIds((current) => current.filter((item) => item !== id))}>
                              Remove
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                    <div className="rounded-2xl bg-muted/35 p-4 text-sm">
                      Total marks: {paperBuilderIds.reduce((sum, id) => sum + (questions.find((item) => item.id === id)?.marks ?? 0), 0)}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
