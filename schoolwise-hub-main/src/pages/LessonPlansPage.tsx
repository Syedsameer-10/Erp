import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockLessonPlans, mockSubjects } from '@/data/mockData';
import { BookOpen, Plus, Calendar } from 'lucide-react';

export default function LessonPlansPage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Lesson Plans"
        description="Create and manage lesson plans"
        actions={user?.role !== 'governing_body' ? <Button><Plus size={16} className="mr-2" />Create Lesson Plan</Button> : null}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLessonPlans.map((lesson) => (
          <Card key={lesson.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <BookOpen size={20} className="text-accent" />
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${lesson.status === 'published' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                  }`}>
                  {lesson.status}
                </span>
              </div>
              <CardTitle className="text-lg mt-3">{lesson.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {lesson.content}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Calendar size={14} />
                <span>{new Date(lesson.scheduledDate).toLocaleDateString()}</span>
                <span>•</span>
                <span>{lesson.duration}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-muted rounded">
                  {mockSubjects.find(s => s.id === lesson.subjectId)?.name}
                </span>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">View</Button>
                {user?.role !== 'governing_body' && <Button size="sm" className="flex-1">Edit</Button>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
