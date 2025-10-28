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
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

type SeverityColors = {
    [key in 'Low' | 'Medium' | 'High']: { background: string, glyphColor: string, borderColor: string }
}

const severityColors: SeverityColors = {
    Low: { background: '#34D399', glyphColor: '#ffffff', borderColor: '#10B981' }, // green
    Medium: { background: '#FBBF24', glyphColor: '#ffffff', borderColor: '#F59E0B' }, // amber
    High: { background: 'hsl(var(--destructive))', glyphColor: 'hsl(var(--destructive-foreground))', borderColor: 'hsl(var(--destructive))' }, // red from theme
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
                background={severityColors[marker.severity].background}
                glyphColor={severityColors[marker.severity].glyphColor}
                borderColor={severityColors[marker.severity].borderColor}
             />
          </AdvancedMarker>
        ))}

        {selectedMarkerId && markers.find(m => m.id === selectedMarkerId) && (
          <InfoWindow
            position={markers.find(m => m.id === selectedMarkerId)?.position}
            onCloseClick={() => setSelectedMarkerId(null)}
          >
            <Card className="border-none shadow-none">
              <CardHeader className="p-2">
                <CardTitle className="flex items-center justify-between text-base">
                  Incident Report
                  <Badge variant={markers.find(m => m.id === selectedMarkerId)?.status === 'Resolved' ? 'secondary' : 'default'} className={
                    markers.find(m => m.id === selectedMarkerId)?.severity === 'High' ? 'bg-destructive text-destructive-foreground' : ''
                  }>
                    {markers.find(m => m.id === selectedMarkerId)?.severity}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 text-sm text-muted-foreground">
                <p><strong>Type:</strong> {markers.find(m => m.id === selectedMarkerId)?.issueType}</p>
                <p><strong>Date:</strong> {markers.find(m => m.id === selectedMarkerId)?.date}</p>
                <p><strong>Status:</strong> {markers.find(m => m.id === selectedMarkerId)?.status}</p>
              </CardContent>
            </Card>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}
