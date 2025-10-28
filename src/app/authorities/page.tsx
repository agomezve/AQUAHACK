import { AuthoritiesTable } from '@/components/authorities-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { reports } from '@/lib/data';

export default function AuthoritiesPage() {
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Reports Dashboard</CardTitle>
          <CardDescription>
            View and manage all user-submitted water contamination reports.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AuthoritiesTable initialReports={reports} />
        </CardContent>
      </Card>
    </div>
  );
}
