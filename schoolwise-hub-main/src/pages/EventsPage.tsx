import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEvents } from '@/data/mockData';
import { Calendar, MapPin, Users, Plus } from 'lucide-react';

export default function EventsPage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Events"
        description="View and manage school events"
        actions={user?.role !== 'governing_body' ? <Button><Plus size={16} className="mr-2" />Create Event</Button> : null}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockEvents.map((event) => (
          <Card key={event.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${event.category === 'academic' ? 'bg-primary/10 text-primary' :
                  event.category === 'sports' ? 'bg-success/10 text-success' :
                    'bg-accent/10 text-accent'
                  }`}>
                  {event.category}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${event.status === 'upcoming' ? 'bg-info/10 text-info' : 'bg-muted text-muted-foreground'
                  }`}>
                  {event.status}
                </span>
              </div>
              <CardTitle className="text-lg mt-2">{event.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {event.description}
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} />
                  <span>{event.registeredCount}/{event.capacity} registered</span>
                </div>
              </div>
              {user?.role !== 'governing_body' && <Button className="w-full mt-4" variant="outline">Register</Button>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
