'use client';

import { AuthoritiesTable } from '@/components/authorities-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { reports } from '@/lib/data';
import { useTranslations } from '@/hooks/use-translations';

export default function AuthoritiesPage() {
  const { t } = useTranslations();

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('reportsDashboard')}</CardTitle>
          <CardDescription>
            {t('reportsDashboardDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AuthoritiesTable initialReports={reports} />
        </CardContent>
      </Card>
    </div>
  );
}
