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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type AuthoritiesTableProps = {
  initialReports: Report[];
};

export function AuthoritiesTable({ initialReports }: AuthoritiesTableProps) {
  const [reports, setReports] = React.useState<Report[]>(initialReports);
  const [selectedReportId, setSelectedReportId] = React.useState<string | null>(null);
  const { t } = useTranslations();
  
  const selectedReport = React.useMemo(() => {
    return reports.find(report => report.id === selectedReportId) || null;
  }, [reports, selectedReportId]);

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

  const getTranslatedStatus = (status: Report['status']) => {
    switch (status) {
      case 'OPEN':
        return t('received');
      case 'In Progress':
        return t('inProgress');
      case 'Resolved':
        return t('resolved');
      default:
        return status;
    }
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('location')}</TableHead>
              <TableHead>Problem</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>{t('date')}</TableHead>
              <TableHead className="w-[150px]">{t('status')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id} onClick={() => setSelectedReportId(report.id)} className="cursor-pointer">
                <TableCell>{report.location}</TableCell>
                <TableCell>{report.problem.replace(/_/g, ' ')}</TableCell>
                <TableCell>
                  <Badge variant={getPriorityBadgeVariant(report.priority)}>
                    {report.priority}
                  </Badge>
                </TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>
                  <Select
                    value={report.status}
                    onValueChange={(value: Report['status']) => {
                      // Stop propagation to prevent dialog from opening when changing status
                      // This is not working as expected with Radix Select inside a tr
                      // A better approach would be to have an action menu
                      handleStatusChange(report.id, value);
                    }}
                  >
                    <SelectTrigger
                      onClick={(e) => e.stopPropagation()} // Prevent row click
                      className={cn(
                      'w-full',
                      report.status === 'Resolved' && 'border-green-500',
                      report.status === 'In Progress' && 'border-amber-500'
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

      <Dialog open={!!selectedReport} onOpenChange={(open) => !open && setSelectedReportId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Report Details</DialogTitle>
            <DialogDescription>
              Full details for report ID: {selectedReport?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedReport && (
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <strong className="font-medium text-foreground">Report ID:</strong>
                <p className="text-muted-foreground">{selectedReport.id}</p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Location:</strong>
                <p className="text-muted-foreground">{selectedReport.location}</p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Problem:</strong>
                <p className="text-muted-foreground">{selectedReport.problem.replace(/_/g, ' ')}</p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Description:</strong>
                <p className="text-muted-foreground">{selectedReport.description}</p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Priority:</strong>
                <p>
                  <Badge variant={getPriorityBadgeVariant(selectedReport.priority)}>
                    {selectedReport.priority}
                  </Badge>
                </p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Date:</strong>
                <p className="text-muted-foreground">{selectedReport.date}</p>
              </div>
              <div>
                <strong className="font-medium text-foreground">Status:</strong>
                <p className="text-muted-foreground">{getTranslatedStatus(selectedReport.status)}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
