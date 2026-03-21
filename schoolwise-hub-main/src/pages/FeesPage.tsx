import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/shared/PageHeader';
import { DataTable } from '@/components/shared/DataTable';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockStudentFees, mockFeeStructures, mockStudents } from '@/data/mockData';

export default function FeesPage() {
  const { user } = useAuth();
  const fees = mockStudentFees.map(f => ({
    ...f,
    studentName: mockStudents.find(s => s.id === f.studentId)?.name || '',
    feeName: mockFeeStructures.find(fs => fs.id === f.feeStructureId)?.name || '',
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Fees & Payments"
        description="Manage fee collection and payments"
        actions={user?.role !== 'governing_body' ? <Button>Record Payment</Button> : null}
      />

      <Card>
        <CardContent className="pt-6">
          <DataTable
            data={fees}
            keyExtractor={(item) => item.id}
            columns={[
              { key: 'studentName', header: 'Student' },
              { key: 'feeName', header: 'Fee Type' },
              { key: 'amount', header: 'Amount', render: (item) => `₹${item.amount.toLocaleString()}` },
              { key: 'paidAmount', header: 'Paid', render: (item) => `₹${item.paidAmount.toLocaleString()}` },
              { key: 'dueDate', header: 'Due Date' },
              {
                key: 'status',
                header: 'Status',
                render: (item) => (
                  <span className={
                    item.status === 'paid' ? 'badge-success' :
                      item.status === 'overdue' ? 'badge-destructive' :
                        item.status === 'partial' ? 'badge-warning' : 'badge-info'
                  }>
                    {item.status}
                  </span>
                )
              },
              { key: 'actions', header: '', render: () => user?.role !== 'governing_body' && user?.role !== 'admin' ? <Button size="sm">Pay Now</Button> : null },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
