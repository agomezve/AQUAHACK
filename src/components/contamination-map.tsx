'use client';

import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from '@vis.gl/react-google-maps';
import { type MapMarkerData } from '@/lib/data';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

type PriorityColors = {
    [key in 'LOW' | 'MEDIUM' | 'HIGH']: { background: string, glyphColor: string, borderColor: string }
}

const priorityColors: PriorityColors = {
    LOW: { background: '#34D399', glyphColor: '#ffffff', borderColor: '#10B981' }, // green
    MEDIUM: { background: '#FBBF24', glyphColor: '#ffffff', borderColor: '#F59E0B' }, // amber
    HIGH: { background: 'hsl(var(--destructive))', glyphColor: 'hsl(var(--destructive-foreground))', borderColor: 'hsl(var(--destructive))' }, // red from theme
};

export function ContaminationMap({ markers }: { markers: MapMarkerData[] }) {
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

  if (!API_KEY) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg bg-muted">
        <div className="max-w-md text-center">
          <h2 className="text-xl font-semibold text-foreground">Map Unavailable</h2>
          <p className="mt-2 text-muted-foreground">
            The Google Maps API Key is missing. Please add the
            `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to your environment variables to
            display the map.
          </p>
        </div>
      </div>
    );
  }

  const defaultCenter = {
    lat: 1.3733,
    lng: 32.2903,
  };

  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        mapId={'a7b472e3347a55b3'}
        defaultZoom={7}
        defaultCenter={defaultCenter}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {markers.map((marker) => (
          <AdvancedMarker
            key={marker.id}
            position={marker.position}
            onClick={() => setSelectedMarkerId(marker.id)}
          >
             <Pin 
                background={priorityColors[marker.priority].background}
                glyphColor={priorityColors[marker.priority].glyphColor}
                borderColor={priorityColors[marker.priority].borderColor}
             />
          </AdvancedMarker>
        ))}

        {selectedMarkerId && markers.find(m => m.id === selectedMarkerId) && (() => {
          const selectedMarker = markers.find(m => m.id === selectedMarkerId);
          if (!selectedMarker) return null;
          
          return (
            <InfoWindow
              position={selectedMarker.position}
              onCloseClick={() => setSelectedMarkerId(null)}
            >
              <Card className="border-none shadow-none max-w-xs">
                <CardHeader className="p-2">
                  <CardTitle className="flex items-center justify-between text-base">
                    Incident Report
                    <Badge variant={selectedMarker.status === 'Resolved' ? 'secondary' : 'default'} className={
                      selectedMarker.priority === 'HIGH' ? 'bg-destructive text-destructive-foreground' : ''
                    }>
                      {selectedMarker.priority}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-2 text-sm text-muted-foreground space-y-1">
                  <p><strong>Problem:</strong> {selectedMarker.problem.replace(/_/g, ' ')}</p>
                  <p><strong>Description:</strong> {selectedMarker.description}</p>
                  <p><strong>Date:</strong> {selectedMarker.date}</p>
                  <p><strong>Status:</strong> {selectedMarker.status}</p>
                </CardContent>
              </Card>
            </InfoWindow>
          )
        })()}
      </Map>
    </APIProvider>
  );
}
