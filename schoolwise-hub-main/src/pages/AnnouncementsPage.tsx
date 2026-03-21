import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { mockAnnouncements } from '@/data/mockData';
import { Plus, Bell, Megaphone, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AnnouncementsPage() {
    const { user } = useAuth();
    const [announcements, setAnnouncements] = useState(mockAnnouncements);

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Announcements"
                description="School-wide and specific announcements"
                actions={user?.role === 'admin' ? <Button><Plus size={16} className="mr-2" />New Announcement</Button> : null}
            />

            <div className="grid gap-4">
                {announcements.map((announcement) => (
                    <Card key={announcement.id} className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-start justify-between pb-2">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-primary/10 rounded-full">
                                    <Megaphone className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">{announcement.title}</CardTitle>
                                    <CardDescription className="flex items-center gap-2 mt-1">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(announcement.createdAt).toLocaleDateString()}
                                        </span>
                                        <span>•</span>
                                        <span>By Admin</span>
                                    </CardDescription>
                                </div>
                            </div>
                            <Badge variant={announcement.type === 'school-wide' ? 'default' : 'secondary'}>
                                {announcement.type.replace('-', ' ')}
                            </Badge>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{announcement.content}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
