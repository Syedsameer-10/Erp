
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Building, User as UserIcon, Calendar, Shield } from 'lucide-react';
import { mockStudents, mockTeachers } from '@/data/mockData';

export default function ProfilePage() {
    const { user } = useAuth();

    if (!user) return null;

    // Attempt to find more specific details based on role
    const studentDetails = user.role === 'student' ? mockStudents.find(s => s.userId === user.id) : null;
    const teacherDetails = user.role === 'teacher' ? mockTeachers.find(t => t.userId === user.id) : null;

    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase();

    return (
        <div className="space-y-6 animate-fade-in">
            <PageHeader
                title="My Profile"
                description="Manage your account settings and preferences"
            />

            <div className="grid gap-6 md:grid-cols-3">
                {/* Main Profile Card */}
                <Card className="md:col-span-1">
                    <CardHeader className="flex flex-col items-center text-center pb-2">
                        <Avatar className="h-24 w-24 mb-4">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback className="text-xl bg-primary/10 text-primary">{initials}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl">{user.name}</CardTitle>
                        <Badge variant="secondary" className="mt-2 capitalize px-3 py-1">
                            {user.role.replace('_', ' ')}
                        </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <Shield className="h-4 w-4" />
                            <span>User ID: {user.id}</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Detailed Info Card */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Details associated with your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid gap-4 sm:grid-cols-2">
                            {/* Common Fields */}
                            <div className="grid gap-1">
                                <dt className="text-sm font-medium text-muted-foreground">Full Name</dt>
                                <dd className="text-base">{user.name}</dd>
                            </div>
                            <div className="grid gap-1">
                                <dt className="text-sm font-medium text-muted-foreground">Email Address</dt>
                                <dd className="text-base">{user.email}</dd>
                            </div>

                            {/* Student Specifics */}
                            {studentDetails && (
                                <>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Admission Number</dt>
                                        <dd className="text-base">{studentDetails.rollNumber}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Class</dt>
                                        <dd className="text-base">{studentDetails.classId}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Date of Birth</dt>
                                        <dd className="text-base">{new Date(studentDetails.dateOfBirth).toLocaleDateString()}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Admission Date</dt>
                                        <dd className="text-base">{new Date(studentDetails.admissionDate).toLocaleDateString()}</dd>
                                    </div>
                                </>
                            )}

                            {/* Teacher Specifics */}
                            {teacherDetails && (
                                <>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Qualification</dt>
                                        <dd className="text-base">{teacherDetails.qualification}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Specialization</dt>
                                        <dd className="text-base">{teacherDetails.specialization}</dd>
                                    </div>
                                    <div className="grid gap-1">
                                        <dt className="text-sm font-medium text-muted-foreground">Join Date</dt>
                                        <dd className="text-base">{new Date(teacherDetails.joinDate).toLocaleDateString()}</dd>
                                    </div>
                                </>
                            )}

                            {/* Fallback/Generic */}
                            {!studentDetails && !teacherDetails && (
                                <div className="grid gap-1 sm:col-span-2">
                                    <dt className="text-sm font-medium text-muted-foreground">Account Status</dt>
                                    <dd className="text-base flex items-center gap-2">
                                        <span className="h-2 w-2 rounded-full bg-green-500"></span>
                                        Active
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
