import { 
  Book, Users, AlertCircle, TrendingUp, BookOpen
} from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockBooks, mockLibraryTransactions, mockStudents } from '@/data/mockData';
import { DataTable } from '@/components/shared/DataTable';

export function LibrarianDashboard() {
  const totalBooks = mockBooks.reduce((acc, book) => acc + book.totalCopies, 0);
  const availableBooks = mockBooks.reduce((acc, book) => acc + book.availableCopies, 0);
  const issuedBooks = totalBooks - availableBooks;
  const overdueBooks = mockLibraryTransactions.filter(t => t.status === 'overdue').length;

  const recentTransactions = mockLibraryTransactions.map(t => ({
    ...t,
    bookTitle: mockBooks.find(b => b.id === t.bookId)?.title || '',
    studentName: mockStudents.find(s => s.id === t.studentId)?.name || '',
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Library Dashboard" 
        description="Manage books and track circulation"
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Add Book</Button>
            <Button>Issue Book</Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Books" value={totalBooks} icon={Book} />
        <StatCard title="Available" value={availableBooks} icon={BookOpen} variant="success" />
        <StatCard title="Issued" value={issuedBooks} icon={Users} variant="accent" />
        <StatCard title="Overdue" value={overdueBooks} icon={AlertCircle} variant="destructive" />
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={recentTransactions}
            keyExtractor={(item) => item.id}
            columns={[
              { key: 'bookTitle', header: 'Book' },
              { key: 'studentName', header: 'Student' },
              { key: 'issueDate', header: 'Issue Date' },
              { key: 'dueDate', header: 'Due Date' },
              { 
                key: 'status', 
                header: 'Status',
                render: (item) => (
                  <span className={
                    item.status === 'returned' ? 'badge-success' :
                    item.status === 'overdue' ? 'badge-destructive' : 'badge-info'
                  }>
                    {item.status}
                  </span>
                )
              },
            ]}
          />
        </CardContent>
      </Card>

      {/* Book Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Books by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology'].map((category) => {
              const categoryBooks = mockBooks.filter(b => b.category === category);
              const total = categoryBooks.reduce((acc, b) => acc + b.totalCopies, 0);
              const available = categoryBooks.reduce((acc, b) => acc + b.availableCopies, 0);
              
              return (
                <div key={category} className="p-4 rounded-lg border text-center hover:bg-muted/50 transition-colors">
                  <p className="text-2xl font-bold text-primary">{total}</p>
                  <p className="text-sm font-medium">{category}</p>
                  <p className="text-xs text-muted-foreground">{available} available</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
