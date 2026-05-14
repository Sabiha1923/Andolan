import { Protest, NewsItem } from './types';

export const PROTESTS: Protest[] = [
  {
    id: '1',
    title: 'Student Rally for Education Reform',
    topic: 'education',
    location: {
      lat: 28.6139,
      lng: 77.2090,
      address: 'Jantar Mantar',
      city: 'Delhi',
    },
    description: 'Students from various universities gather to demand better infrastructure and scholarship programs.',
    date: '2024-05-15',
    status: 'ongoing',
  },
  {
    id: '2',
    title: 'Unemployment Awareness March',
    topic: 'unemployment',
    location: {
      lat: 19.0760,
      lng: 72.8777,
      address: 'Azad Maidan',
      city: 'Mumbai',
    },
    description: 'Youth organizations march to highlight the rising unemployment rates and demand job creation.',
    date: '2024-05-20',
    status: 'planned',
  },
  {
    id: '3',
    title: 'Tech Grads Protest for Fair Recruitment',
    topic: 'unemployment',
    location: {
      lat: 12.9716,
      lng: 77.5946,
      address: 'Freedom Park',
      city: 'Bangalore',
    },
    description: 'Engineering graduates protest against unfair recruitment practices in IT sectors.',
    date: '2024-05-18',
    status: 'planned',
  },
  {
    id: '4',
    title: 'Rural Education Equality Movement',
    topic: 'education',
    location: {
      lat: 22.5726,
      lng: 88.3639,
      address: 'Maidan',
      city: 'Kolkata',
    },
    description: 'Activists demand better digital connectivity for rural schools.',
    date: '2024-05-10',
    status: 'concluded',
  }
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: 'n1',
    title: 'Government Announces New Scholarship Scheme',
    summary: 'A new scheme aims to provide financial support to 1 million students from marginalized backgrounds.',
    date: '2024-05-01',
    source: 'National Education Portal',
    category: 'education',
  },
  {
    id: 'n2',
    title: 'Labor Report: Unemployment Dips Slightly in Q1',
    summary: 'The latest labor statistics show a marginal improvement in the employment rate across urban areas.',
    date: '2024-04-28',
    source: 'Economic Times',
    category: 'unemployment',
  },
  {
    id: 'n3',
    title: 'Protests Grow Over Paper Leak Allegations',
    summary: 'Students across multiple states demand a re-examination following reports of a widespread question paper leak.',
    date: '2024-05-05',
    source: 'The Hindu',
    category: 'education',
  }
];
