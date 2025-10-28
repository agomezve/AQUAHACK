'use client';

import * as React from 'react';
import { ContaminationMap } from './contamination-map';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Calendar } from './ui/calendar';
import { mapMarkers, type MapMarkerData } from '@/lib/data';
import { cn } from '@/lib/utils';

export function MapDashboard() {
  const [markers, setMarkers] = React.useState<MapMarkerData[]>(mapMarkers);
  const [date, setDate] = React.useState<Date>();
  const [issueType, setIssueType] = React.useState('all');
  const [severity, setSeverity] = React.useState('all');

  React.useEffect(() => {
    let filteredMarkers = mapMarkers;

    if (date) {
        filteredMarkers = filteredMarkers.filter(
        (marker) => new Date(marker.date).toDateString() === date.toDateString()
        );
    }
    if (issueType !== 'all') {
        filteredMarkers = filteredMarkers.filter(
        (marker) => marker.issueType === issueType
        );
    }
    if (severity !== 'all') {
        filteredMarkers = filteredMarkers.filter(
        (marker) => marker.severity === severity
        );
    }

    setMarkers(filteredMarkers);
  }, [date, issueType, severity]);

  return (
    <div className="relative h-full">
      <div className="absolute top-0 left-0 z-10 w-full p-4">
        <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-2 rounded-lg border bg-background/80 p-4 shadow-lg backdrop-blur-sm sm:grid-cols-2 md:grid-cols-4">
              <Select value={issueType} onValueChange={setIssueType}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Issue Types</SelectItem>
                  <SelectItem value="Chemical">Chemical</SelectItem>
                  <SelectItem value="Biological">Biological</SelectItem>
                  <SelectItem value="Physical">Physical</SelectItem>
                </SelectContent>
              </Select>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by severity..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                </SelectContent>
              </Select>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <Button onClick={() => {
                  setDate(undefined);
                  setIssueType('all');
                  setSeverity('all');
              }}>
                Clear Filters
              </Button>
            </div>
        </div>
      </div>
      <ContaminationMap markers={markers} />
    </div>
  );
}
