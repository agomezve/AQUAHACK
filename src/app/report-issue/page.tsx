'use client';

import { FlowiseChatbot } from '@/components/flowise-chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from '@/hooks/use-translations';
import { reports, mapMarkers, generateNewReportId, type Report, type MapMarkerData } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useCallback } from 'react';

// Define the structure of the JSON expected from Flowise
type FlowiseData = {
  location: string;
  problem: 'BROKEN_PUMP' | 'TURBID_WATER' | 'DEAD_ANIMALS' | 'BAD_SMELL' | 'SICKNESS_AFTER_DRINKING';
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
};

export default function ReportIssuePage() {
  const { t } = useTranslations();
  const [chatKey, setChatKey] = useState(0);
  const { toast } = useToast();

  const handleNewReport = () => {
    setChatKey(prevKey => prevKey + 1);
  };

  const geocodeLocation = async (address: string): Promise<{ lat: number; lng: number } | null> => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.error("Google Maps API Key is missing.");
      return null;
    }
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}&region=UG`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.status === 'OK') {
        return data.results[0].geometry.location;
      } else {
        console.error('Geocoding failed:', data.status, data.error_message);
        return null;
      }
    } catch (error) {
      console.error('Error fetching geocode data:', error);
      return null;
    }
  };


  const handleFlowiseData = useCallback(async (event: Event) => {
    const customEvent = event as CustomEvent<FlowiseData>;
    const data = customEvent.detail;

    if (data && data.location && data.problem && data.priority) {
      const position = await geocodeLocation(data.location);

      if (!position) {
        toast({
            variant: "destructive",
            title: t('errorProcessing'),
            description: "Could not find coordinates for the provided location.",
        });
        return;
      }

      const newId = generateNewReportId();
      const currentDate = new Date().toISOString().split('T')[0];

      const newReport: Report = {
        id: newId,
        location: data.location,
        problem: data.problem,
        description: data.description,
        priority: data.priority,
        date: currentDate,
        status: 'OPEN',
      };

      const newMapMarker: MapMarkerData = {
        id: newId,
        position: position,
        problem: data.problem,
        priority: data.priority,
        date: currentDate,
        status: 'OPEN',
        description: data.description,
      };

      // NOTE: In a real application, this would be an API call to a backend.
      // Here, we are directly mutating the in-memory array.
      reports.unshift(newReport);
      mapMarkers.unshift(newMapMarker);

      toast({
        title: t('reportThanks'),
        description: `Report ${newId} for ${data.location} has been created.`,
      });
      
      // Reset chat for the next report
      handleNewReport();
    }
  }, [t, toast]);

  useEffect(() => {
    window.addEventListener('flowise-json', handleFlowiseData);
    return () => {
      window.removeEventListener('flowise-json', handleFlowiseData);
    };
  }, [handleFlowiseData]);


  return (
    <div className="flex h-full flex-col">
      <div className="container mx-auto flex max-w-4xl flex-1 flex-col py-4 md:py-8">
        <Card className="flex flex-1 flex-col overflow-hidden">
          <CardHeader>
            <CardTitle>{t('aiChatReport')}</CardTitle>
            <CardDescription>{t('welcomeMessage')}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-center space-y-4">
             <p className="text-sm text-muted-foreground text-center">
                Click the button to start a new report. The chat window will open.
             </p>
            <Button onClick={handleNewReport}>{t('dashboard_report_cta')}</Button>
            <FlowiseChatbot key={chatKey} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
