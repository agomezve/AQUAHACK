'use client';

import { FlowiseChatbot } from '@/components/flowise-chatbot';
import { reports, mapMarkers, generateNewReportId, type Report, type MapMarkerData } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useCallback } from 'react';
import { useTranslations } from '@/hooks/use-translations';

type FlowiseData = {
  location: string;
  problem: 'BROKEN_PUMP' | 'TURBID_WATER' | 'DEAD_ANIMALS' | 'BAD_SMELL' | 'SICKNESS_AFTER_DRINKING';
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
};

export default function ReportIssuePage() {
  const { t } = useTranslations();
  const { toast } = useToast();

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

      reports.unshift(newReport);
      mapMarkers.unshift(newMapMarker);

      toast({
        title: t('reportThanks'),
        description: `Report ${newId} for ${data.location} has been created.`,
      });
      
    }
  }, [t, toast]);

  useEffect(() => {
    window.addEventListener('flowise-json', handleFlowiseData);
    return () => {
      window.removeEventListener('flowise-json', handleFlowiseData);
    };
  }, [handleFlowiseData]);


  return (
    <div className="h-full w-full">
      <FlowiseChatbot />
    </div>
  );
}
