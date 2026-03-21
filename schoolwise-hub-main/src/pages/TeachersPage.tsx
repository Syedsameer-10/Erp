
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockTeachers } from '@/data/mockData';
import { Search, Plus, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Teacher } from '@/types';

export default function TeachersPage() {
    const { user } = useAuth();
    const [search, setSearch] = useState('');
    const [teachersData] = useState<Teacher[]>(mockTeachers);

    const teachers = teachersData.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.email.toLowerCase().includes(search.toLowerCase()) ||
        t.specialization.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="Teachers"
                description="Manage school faculty and staff"
                actions={user?.role === 'admin' ? <Button><Plus size={16} className="mr-2" />Add Teacher</Button> : null}
            />

            <Card>
                <CardContent className="pt-6">
                    <div className="flex gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search teachers..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Button variant="outline"><Filter size={16} className="mr-2" />Filters</Button>
                    </div>

                    <DataTable
                        data={teachers}
                        keyExtractor={(item) => item.id}
                        columns={[
                            { key: 'name', header: 'Name' },
                            { key: 'email', header: 'Email' },
                            { key: 'qualification', header: 'Qualification' },
                            { key: 'specialization', header: 'Specialization' },
                            { key: 'joinDate', header: 'Join Date' },
                            {
                                key: 'actions',
                                header: 'Actions',
                                render: () => <Button variant="ghost" size="sm">View</Button>
                            },
                        ]}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
