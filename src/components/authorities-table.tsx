'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { type Report } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useTranslations } from '@/hooks/use-translations';

type AuthoritiesTableProps = {
  initialReports: Report[];
};

export function AuthoritiesTable({ initialReports }: AuthoritiesTableProps) {
  const [reports, setReports] = React.useState<Report[]>(initialReports);
  const { t } = useTranslations();

  const handleStatusChange = (reportId: string, newStatus: Report['status']) => {
    setReports((prevReports) =>
      prevReports.map((report) =>
        report.id === reportId ? { ...report, status: newStatus } : report
      )
    );
  };

  const getPriorityBadgeVariant = (priority: Report['priority']) => {
    switch (priority) {
      case 'HIGH':
        return 'destructive';
      case 'MEDIUM':
        return 'default';
      case 'LOW':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('reportId')}</TableHead>
            <TableHead>{t('location')}</TableHead>
            <TableHead>Problem</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>{t('date')}</TableHead>
            <TableHead className="w-[150px]">{t('status')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id}>
              <TableCell className="font-medium">{report.id}</TableCell>
              <TableCell>{report.location}</TableCell>
              <TableCell>{report.problem.replace(/_/g, ' ')}</TableCell>
              <TableCell className="max-w-[300px] truncate">{report.description}</TableCell>
              <TableCell>
                <Badge variant={getPriorityBadgeVariant(report.priority)}>
                  {report.priority}
                </Badge>
              </TableCell>
              <TableCell>{report.date}</TableCell>
              <TableCell>
                <Select
                  value={report.status}
                  onValueChange={(value: Report['status']) =>
                    handleStatusChange(report.id, value)
                  }
                >
                  <SelectTrigger className={cn(
                    report.status === 'Resolved' && 'border-green-500',
                    report.status === 'In Progress' && 'border-amber-500',
                  )}>
                    <SelectValue placeholder={t('setStatus')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="OPEN">{t('received')}</SelectItem>
                    <SelectItem value="In Progress">{t('inProgress')}</SelectItem>
                    <SelectItem value="Resolved">{t('resolved')}</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
