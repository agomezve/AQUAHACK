export type Report = {
  id: string;
  location: string;
  problem: 'BROKEN_PUMP' | 'TURBID_WATER' | 'DEAD_ANIMALS' | 'BAD_SMELL' | 'SICKNESS_AFTER_DRINKING';
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  date: string;
  status: 'OPEN' | 'In Progress' | 'Resolved';
};

export type Resource = {
  id: string;
  question: string;
  answer: string;
};

export type MapMarkerData = {
  id: string;
  position: { lat: number; lng: number };
  problem: 'BROKEN_PUMP' | 'TURBID_WATER' | 'DEAD_ANIMALS' | 'BAD_SMELL' | 'SICKNESS_AFTER_DRINKING';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  date: string;
  status: 'OPEN' | 'In Progress' | 'Resolved';
  description: string;
};

// Based on the user's SQL schema
export const reports: Report[] = [
  {
    id: 'REP-001',
    location: 'Kisozi Village, Gomba District',
    problem: 'BROKEN_PUMP',
    description: 'The main borehole pump handle has snapped off. The entire community has no access to clean water.',
    priority: 'HIGH',
    date: '2024-08-01',
    status: 'OPEN',
  },
  {
    id: 'REP-002',
    location: 'Bwaise, Kampala',
    problem: 'SICKNESS_AFTER_DRINKING',
    description: 'Multiple children are reporting severe diarrhea and vomiting after drinking from the spring well near the market.',
    priority: 'HIGH',
    date: '2024-08-02',
    status: 'OPEN',
  },
  {
    id: 'REP-003',
    location: 'Jinja, near the Nile',
    problem: 'TURBID_WATER',
    description: 'Water from the public tap is very brown and muddy, likely due to heavy rains. It is clogging filters.',
    priority: 'LOW',
    date: '2024-08-03',
    status: 'OPEN',
  },
  {
    id: 'REP-004',
    location: 'Gulu Town, Pece Division',
    problem: 'BAD_SMELL',
    description: 'A strong chemical or sewage smell is coming from the well water. People are refusing to use it.',
    priority: 'MEDIUM',
    date: '2024-08-04',
    status: 'OPEN',
  },
  {
    id: 'REP-005',
    location: 'Arua District, Vurra County',
    problem: 'DEAD_ANIMALS',
    description: 'A small animal, possibly a rat, was found floating in the open well this morning. The water is contaminated.',
    priority: 'MEDIUM',
    date: '2024-08-05',
    status: 'OPEN',
  },
  {
    id: 'REP-006',
    location: 'Mbarara, Kakoba Market',
    problem: 'BROKEN_PUMP',
    description: 'The pump is not broken, but it is leaking badly at the base and the water pressure is very low. It takes 10 minutes to fill one jerrycan.',
    priority: 'MEDIUM',
    date: '2024-08-06',
    status: 'OPEN',
  }
];


// Note: The content of resources is now managed in en.json and es.json
// This remains as a structural example but is not directly used in the UI anymore.
export const resources: Resource[] = [
  {
    id: 'res-1',
    question: 'What are the common signs of water contamination?',
    answer: 'Common signs include unusual taste or smell (like bleach, gasoline, or fish), discoloration (cloudy, brown, or green water), and the presence of particles or sediment. If you notice any of these, avoid using the water and report it immediately.',
  },
  {
    id: 'res-2',
    question: 'What should I do if I suspect my water is contaminated?',
    answer: 'Do not drink, cook with, or bathe in the water. Use an alternative water source like bottled water if possible. Report the issue to your local water authority and through our app. Seek medical attention if you or your family members show symptoms of illness.',
  },
  {
    id: 'res-3',
    question: 'How can I prevent water contamination at home?',
    answer: 'You can prevent contamination by properly disposing of hazardous household chemicals, avoiding flushing non-degradable items, maintaining your septic system, and using water filters. Regularly check your pipes for leaks or damage.',
  },
  {
    id: 'res-4',
    question: 'What are the health risks of drinking contaminated water?',
    answer: 'Contaminated water can cause a range of health issues, from gastrointestinal problems like diarrhea and vomiting to more severe conditions like typhoid, cholera, and long-term effects from chemical exposure. Vulnerable populations like children and the elderly are at higher risk.',
  },
];

// Geocoded locations for the new reports
export const mapMarkers: MapMarkerData[] = [
    {
        id: 'REP-001',
        position: { lat: 0.2336, lng: 31.9509 }, // Gomba District
        problem: 'BROKEN_PUMP',
        description: 'The main borehole pump handle has snapped off. The entire community has no access to clean water.',
        priority: 'HIGH',
        date: '2024-08-01',
        status: 'OPEN',
    },
    {
        id: 'REP-002',
        position: { lat: 0.3347, lng: 32.5695 }, // Bwaise, Kampala
        problem: 'SICKNESS_AFTER_DRINKING',
        description: 'Multiple children are reporting severe diarrhea and vomiting after drinking from the spring well near the market.',
        priority: 'HIGH',
        date: '2024-08-02',
        status: 'OPEN',
    },
    {
        id: 'REP-003',
        position: { lat: 0.4244, lng: 33.2044 }, // Jinja
        problem: 'TURBID_WATER',
        description: 'Water from the public tap is very brown and muddy, likely due to heavy rains. It is clogging filters.',
        priority: 'LOW',
        date: '2024-08-03',
        status: 'OPEN',
    },
    {
        id: 'REP-004',
        position: { lat: 2.7725, lng: 32.2896 }, // Gulu
        problem: 'BAD_SMELL',
        description: 'A strong chemical or sewage smell is coming from the well water. People are refusing to use it.',
        priority: 'MEDIUM',
        date: '2024-08-04',
        status: 'OPEN',
    },
    {
        id: 'REP-005',
        position: { lat: 3.021, lng: 30.911 }, // Arua
        problem: 'DEAD_ANIMALS',
        description: 'A small animal, possibly a rat, was found floating in the open well this morning. The water is contaminated.',
        priority: 'MEDIUM',
        date: '2024-08-05',
        status: 'OPEN',
    },
    {
        id: 'REP-006',
        position: { lat: -0.6072, lng: 30.6552 }, // Mbarara
        problem: 'BROKEN_PUMP',
        description: 'The pump is not broken, but it is leaking badly at the base and the water pressure is very low. It takes 10 minutes to fill one jerrycan.',
        priority: 'MEDIUM',
        date: '2024-08-06',
        status: 'OPEN',
    },
];
