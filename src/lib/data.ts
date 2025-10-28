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
    location: 'Kampala',
    issueType: 'Chemical',
    severity: 'High',
    date: '2024-07-20',
    status: 'In Progress',
  },
  {
    id: 'REP-002',
    location: 'Gulu',
    issueType: 'Biological',
    severity: 'Medium',
    date: '2024-07-19',
    status: 'Resolved',
  },
  {
    id: 'REP-003',
    location: 'Jinja',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-07-21',
    status: 'Received',
  },
  {
    id: 'REP-004',
    location: 'Mbarara',
    issueType: 'Chemical',
    severity: 'Medium',
    date: '2024-07-18',
    status: 'Resolved',
  },
  {
    id: 'REP-005',
    location: 'Entebbe',
    issueType: 'Biological',
    severity: 'High',
    date: '2024-07-22',
    status: 'In Progress',
  },
  {
    id: 'REP-006',
    location: 'Fort Portal',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-07-23',
    status: 'Received',
  },
  {
    id: 'REP-007',
    location: 'Lira',
    issueType: 'Chemical',
    severity: 'High',
    date: '2024-07-24',
    status: 'Received',
  },
  {
    id: 'REP-008',
    location: 'Masaka',
    issueType: 'Biological',
    severity: 'Medium',
    date: '2024-07-25',
    status: 'In Progress',
  },
  {
    id: 'REP-009',
    location: 'Kasese',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-07-26',
    status: 'Resolved',
  },
  {
    id: 'REP-010',
    location: 'Soroti',
    issueType: 'Chemical',
    severity: 'Medium',
    date: '2024-07-27',
    status: 'Received',
  },
  {
    id: 'REP-011',
    location: 'Arua',
    issueType: 'Biological',
    severity: 'High',
    date: '2024-07-28',
    status: 'In Progress',
  },
  {
    id: 'REP-012',
    location: 'Mbale',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-07-29',
    status: 'Resolved',
  },
  {
    id: 'REP-013',
    location: 'Hoima',
    issueType: 'Chemical',
    severity: 'High',
    date: '2024-07-30',
    status: 'Received',
  },
  {
    id: 'REP-014',
    location: 'Masindi',
    issueType: 'Biological',
    severity: 'Medium',
    date: '2024-07-31',
    status: 'In Progress',
  },
  {
    id: 'REP-015',
    location: 'Nebbi',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-08-01',
    status: 'Resolved',
  },
  {
    id: 'REP-016',
    location: 'Iganga',
    issueType: 'Chemical',
    severity: 'Medium',
    date: '2024-08-02',
    status: 'Received',
  },
  {
    id: 'REP-017',
    location: 'Kabale',
    issueType: 'Biological',
    severity: 'High',
    date: '2024-08-03',
    status: 'In Progress',
  },
  {
    id: 'REP-018',
    location: 'Busia',
    issueType: 'Physical',
    severity: 'Low',
    date: '2024-08-04',
    status: 'Resolved',
  },
  {
    id: 'REP-019',
    location: 'Tororo',
    issueType: 'Chemical',
    severity: 'High',
    date: '2024-08-05',
    status: 'Received',
  },
  {
    id: 'REP-020',
    location: 'Paidha',
    issueType: 'Biological',
    severity: 'Medium',
    date: '2024-08-06',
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
        position: { lat: 2.7725, lng: 32.2896 }, // Gulu
        issueType: 'Biological',
        severity: 'Medium',
        date: '2024-07-19',
        status: 'Resolved',
    },
    {
        id: 'MARK-003',
        position: { lat: 0.4244, lng: 33.2044 }, // Jinja
        issueType: 'Physical',
        severity: 'Low',
        date: '2024-07-21',
        status: 'Received',
    },
    {
        id: 'MARK-004',
        position: { lat: -0.6072, lng: 30.6552 }, // Mbarara
        issueType: 'Chemical',
        severity: 'Medium',
        date: '2024-07-18',
        status: 'Resolved',
    },
    {
        id: 'MARK-005',
        position: { lat: 0.056, lng: 32.46 }, // Entebbe
        issueType: 'Biological',
        severity: 'High',
        date: '2024-07-22',
        status: 'In Progress',
    },
    {
        id: 'MARK-006',
        position: { lat: 0.656, lng: 30.275 }, // Fort Portal
        issueType: 'Physical',
        severity: 'Low',
        date: '2024-07-23',
        status: 'Received',
    },
    {
      id: 'MARK-007',
      position: { lat: 2.237, lng: 32.899 }, // Lira
      issueType: 'Chemical',
      severity: 'High',
      date: '2024-07-24',
      status: 'Received',
    },
    {
      id: 'MARK-008',
      position: { lat: -0.339, lng: 31.734 }, // Masaka
      issueType: 'Biological',
      severity: 'Medium',
      date: '2024-07-25',
      status: 'In Progress',
    },
    {
      id: 'MARK-009',
      position: { lat: 0.186, lng: 30.03 }, // Kasese
      issueType: 'Physical',
      severity: 'Low',
      date: '2024-07-26',
      status: 'Resolved',
    },
    {
      id: 'MARK-010',
      position: { lat: 1.715, lng: 33.611 }, // Soroti
      issueType: 'Chemical',
      severity: 'Medium',
      date: '2024-07-27',
      status: 'Received',
    },
    {
      id: 'MARK-011',
      position: { lat: 3.021, lng: 30.911 }, // Arua
      issueType: 'Biological',
      severity: 'High',
      date: '2024-07-28',
      status: 'In Progress',
    },
    {
      id: 'MARK-012',
      position: { lat: 1.071, lng: 34.175 }, // Mbale
      issueType: 'Physical',
      severity: 'Low',
      date: '2024-07-29',
      status: 'Resolved',
    },
    {
      id: 'MARK-013',
      position: { lat: 1.428, lng: 31.355 }, // Hoima
      issueType: 'Chemical',
      severity: 'High',
      date: '2024-07-30',
      status: 'Received',
    },
    {
      id: 'MARK-014',
      position: { lat: 1.673, lng: 31.794 }, // Masindi
      issueType: 'Biological',
      severity: 'Medium',
      date: '2024-07-31',
      status: 'In Progress',
    },
    {
      id: 'MARK-015',
      position: { lat: 2.458, lng: 31.088 }, // Nebbi
      issueType: 'Physical',
      severity: 'Low',
      date: '2024-08-01',
      status: 'Resolved',
    },
    {
      id: 'MARK-016',
      position: { lat: 0.612, lng: 33.485 }, // Iganga
      issueType: 'Chemical',
      severity: 'Medium',
      date: '2024-08-02',
      status: 'Received',
    },
    {
      id: 'MARK-017',
      position: { lat: -1.25, lng: 29.989 }, // Kabale
      issueType: 'Biological',
      severity: 'High',
      date: '2024-08-03',
      status: 'In Progress',
    },
    {
      id: 'MARK-018',
      position: { lat: 0.465, lng: 34.093 }, // Busia
      issueType: 'Physical',
      severity: 'Low',
      date: '2024-08-04',
      status: 'Resolved',
    },
    {
      id: 'MARK-019',
      position: { lat: 0.692, lng: 34.18 }, // Tororo
      issueType: 'Chemical',
      severity: 'High',
      date: '2024-08-05',
      status: 'Received',
    },
    {
      id: 'MARK-020',
      position: { lat: 2.417, lng: 30.983 }, // Paidha
      issueType: 'Biological',
      severity: 'Medium',
      date: '2024-08-06',
      status: 'In Progress',
    },
];
