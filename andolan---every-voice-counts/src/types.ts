export interface Protest {
  id: string;
  title: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    city: string;
  };
  topic: 'unemployment' | 'education' | 'other';
  description: string;
  date: string;
  status: 'ongoing' | 'planned' | 'concluded';
  newsUrl?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  category: 'unemployment' | 'education' | 'general';
}
