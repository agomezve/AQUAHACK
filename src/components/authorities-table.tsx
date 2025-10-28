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

type AuthoritiesTableProps = {
  initialReports: Report[];
};

export function AuthoritiesTable({ initialReports }: AuthoritiesTableProps) {
  const [reports, setReports] = React.useState<Report[]>(initialReports);

  const handleStatusChange = (reportId: string, newStatus: Report['status']) => {
    setReports((prevReports) =>
      prevReports.map((report) =>
        report.id === reportId ? { ...report, status: newStatus } : report
      )
    );
  };

  const getSeverityBadgeVariant = (severity: Report['severity']) => {
    switch (severity) {
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'default';
      case 'Low':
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
            <TableHead>Report ID</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Issue Type</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="w-[150px]">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id}>
              <TableCell className="font-medium">{report.id}</TableCell>
              <TableCell>{report.location}</TableCell>
              <TableCell>{report.issueType}</TableCell>
              <TableCell>
                <Badge variant={getSeverityBadgeVariant(report.severity)}>
                  {report.severity}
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
                    <SelectValue placeholder="Set Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Received">Received</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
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
