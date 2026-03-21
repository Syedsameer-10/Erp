
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';

interface PlaceholderPageProps {
  title: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title={title} 
        description="This module is currently under development."
      />
      <Card>
        <CardContent className="pt-6 h-[400px] flex items-center justify-center text-muted-foreground bg-muted/20 border-dashed border-2 m-6 rounded-xl">
          <div className="text-center">
            <h3 className="text-lg font-semibold">Coming Soon</h3>
            <p>The {title} module will be available shortly.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
