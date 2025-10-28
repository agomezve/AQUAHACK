export type Report = {
  id: string;
  location: string;
  issueType: 'Chemical' | 'Biological' | 'Physical';
  severity: 'Low' | 'Medium' | 'High';
  date: string;
  status: 'Received' | 'In Progress' | 'Resolved';
};

export type Resource = {
  id: string;
  question: string;
  answer: string;
};

export type MapMarkerData = {
  id: string;
  position: { lat: number; lng: number };
  issueType: 'Chemical' | 'Biological' | 'Physical';
  severity: 'Low' | 'Medium' | 'High';
  date: string;
  status: 'Received' | 'In Progress' | 'Resolved';
};

export const reports: Report[] = [
  {
    id: 'REP-001',
    location: 'Greenwood Park',
    issueType: 'Chemical',
    severity: 'High',
    date: '2024-07-20',
    status: 'In Progress',
  },
  {
    id: 'REP-002',
    location: 'Oakwood River',
    issueType: 'Biological',
    severity: 'Medium',
    date: '2024-07-19',
    status: 'Resolved',
  },
  {
    id: 'REP-003',
    location: 'Willow Creek',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-07-21',
    status: 'Received',
  },
  {
    id: 'REP-004',
    location: 'Maple Lake',
    issueType: 'Chemical',
    severity: 'Medium',
    date: '2024-07-18',
    status: 'Resolved',
  },
  {
    id: 'REP-005',
    location: 'Sunrise Beach',
    issueType: 'Biological',
    severity: 'High',
    date: '2024-07-22',
    status: 'In Progress',
  },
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

export const mapMarkers: MapMarkerData[] = [
    {
        id: 'MARK-001',
        position: { lat: 0.3476, lng: 32.5825 }, // Kampala
        issueType: 'Chemical',
        severity: 'High',
        date: '2024-07-20',
        status: 'In Progress',
    },
    {
        id: 'MARK-002',
        position: { lat: 1.5, lng: 32.5 }, // Near Lake Kyoga
        issueType: 'Biological',
        severity: 'Medium',
        date: '2024-07-19',
        status: 'Resolved',
    },
    {
        id: 'MARK-003',
        position: { lat: 2.7725, lng: 32.2896 }, // Gulu
        issueType: 'Physical',
        severity: 'Low',
        date: '2024-07-21',
        status: 'Received',
    },
];
