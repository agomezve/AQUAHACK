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
import { Calendar as CalendarIcon, SlidersHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { Calendar } from './ui/calendar';
import { mapMarkers, type MapMarkerData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useTranslations } from '@/hooks/use-translations';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

export function MapDashboard() {
  const [markers, setMarkers] = React.useState<MapMarkerData[]>(mapMarkers);
  const [date, setDate] = React.useState<Date>();
  const [problem, setProblem] = React.useState('all');
  const [priority, setPriority] = React.useState('all');
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useTranslations();

  React.useEffect(() => {
    let filteredMarkers = mapMarkers;

    if (date) {
      filteredMarkers = filteredMarkers.filter(
        (marker) => new Date(marker.date).toDateString() === date.toDateString()
      );
    }
    if (problem !== 'all') {
      filteredMarkers = filteredMarkers.filter(
        (marker) => marker.problem === problem
      );
    }
    if (priority !== 'all') {
      filteredMarkers = filteredMarkers.filter(
        (marker) => marker.priority === priority
      );
    }

    setMarkers(filteredMarkers);
  }, [date, problem, priority]);

  const handleClearFilters = () => {
    setDate(undefined);
    setProblem('all');
    setPriority('all');
  };

  return (
    <div className="relative h-full">
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="absolute top-0 left-0 z-10 w-full p-4"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="flex justify-end">
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="mb-2 shadow-lg">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {t('showFilters')}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            <div className="grid grid-cols-1 gap-2 rounded-lg border bg-background/80 p-4 shadow-lg backdrop-blur-sm sm:grid-cols-2 md:grid-cols-4">
              <Select value={problem} onValueChange={setProblem}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filterByType')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allProblemTypes')}</SelectItem>
                  <SelectItem value="BROKEN_PUMP">
                    {t('problem_brokenpump')}
                  </SelectItem>
                  <SelectItem value="TURBID_WATER">
                    {t('problem_turbidwater')}
                  </SelectItem>
                  <SelectItem value="DEAD_ANIMALS">
                    {t('problem_deadanimals')}
                  </SelectItem>
                  <SelectItem value="BAD_SMELL">{t('problem_badsmell')}</SelectItem>
                  <SelectItem value="SICKNESS_AFTER_DRINKING">
                    {t('problem_sicknessafterdrinking')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filterByPriority')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allPriorities')}</SelectItem>
                  <SelectItem value="LOW">{t('priority_low')}</SelectItem>
                  <SelectItem value="MEDIUM">{t('priority_medium')}</SelectItem>
                  <SelectItem value="HIGH">{t('priority_high')}</SelectItem>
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
                    {date ? format(date, 'PPP') : <span>{t('pickADate')}</span>}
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
              <Button onClick={handleClearFilters}>{t('clearFilters')}</Button>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
      <ContaminationMap markers={markers} />
    </div>
  );
}
