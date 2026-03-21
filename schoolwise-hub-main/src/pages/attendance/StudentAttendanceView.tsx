
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';

export function StudentAttendanceView() {
    const [date, setDate] = useState<Date | undefined>(new Date());

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">My Attendance</h2>
                <p className="text-muted-foreground">View your attendance record.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Attendance Calendar</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border"
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center p-4 border rounded-lg bg-green-50">
                            <span className="font-medium">Present Days</span>
                            <span className="text-2xl font-bold text-green-700">145</span>
                        </div>
                        <div className="flex justify-between items-center p-4 border rounded-lg bg-red-50">
                            <span className="font-medium">Absent Days</span>
                            <span className="text-2xl font-bold text-red-700">5</span>
                        </div>
                        <div className="pt-4">
                            <div className="text-center">
                                <span className="text-4xl font-bold text-primary">96.5%</span>
                                <p className="text-sm text-muted-foreground">Overall Attendance</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
