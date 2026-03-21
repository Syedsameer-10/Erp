import { 
  CreditCard, TrendingUp, AlertCircle, CheckCircle, Clock
} from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockStudentFees, mockFeeStructures, mockStudents } from '@/data/mockData';
import { DataTable } from '@/components/shared/DataTable';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export function AccountantDashboard() {
  const totalAmount = mockStudentFees.reduce((acc, f) => acc + f.amount, 0);
  const collectedAmount = mockStudentFees.reduce((acc, f) => acc + f.paidAmount, 0);
  const pendingAmount = totalAmount - collectedAmount;
  const overdueCount = mockStudentFees.filter(f => f.status === 'overdue').length;

  const feeData = [
    { name: 'Collected', value: collectedAmount, color: 'hsl(var(--success))' },
    { name: 'Pending', value: pendingAmount - (overdueCount * 500), color: 'hsl(var(--warning))' },
    { name: 'Overdue', value: overdueCount * 25000, color: 'hsl(var(--destructive))' },
  ];

  const feeRecords = mockStudentFees.map(f => ({
    ...f,
    studentName: mockStudents.find(s => s.id === f.studentId)?.name || '',
    feeName: mockFeeStructures.find(fs => fs.id === f.feeStructureId)?.name || '',
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Finance Dashboard" 
        description="Track fee collection and payments"
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Generate Report</Button>
            <Button>Record Payment</Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Expected" 
          value={`₹${(totalAmount / 100000).toFixed(1)}L`} 
          icon={CreditCard} 
        />
        <StatCard 
          title="Collected" 
          value={`₹${(collectedAmount / 100000).toFixed(1)}L`} 
          icon={CheckCircle} 
          variant="success" 
        />
        <StatCard 
          title="Pending" 
          value={`₹${(pendingAmount / 100000).toFixed(1)}L`} 
          icon={Clock} 
          variant="warning" 
        />
        <StatCard 
          title="Overdue Accounts" 
          value={overdueCount} 
          icon={AlertCircle} 
          variant="destructive" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fee Collection Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Collection Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={feeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {feeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `₹${(value / 1000).toFixed(1)}K`}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Payments Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Fee Records</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={feeRecords}
              keyExtractor={(item) => item.id}
              columns={[
                { key: 'studentName', header: 'Student' },
                { key: 'feeName', header: 'Fee Type' },
                { 
                  key: 'amount', 
                  header: 'Amount',
                  render: (item) => `₹${item.amount.toLocaleString()}`
                },
                { 
                  key: 'paidAmount', 
                  header: 'Paid',
                  render: (item) => `₹${item.paidAmount.toLocaleString()}`
                },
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
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
