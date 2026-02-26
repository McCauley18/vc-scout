export interface Company {
  id: string;
  name: string;
  tagline: string;
  website: string;
  sector: string;
  stage: 'seed' | 'series-a' | 'series-b' | 'series-c' | 'growth' | 'public';
  yearFounded: number;
  headcount: string;
  location: string;
  description: string;
  founders: string[];
  lastRound?: {
    amount: string;
    date: string;
  };
}

export interface EnrichedCompany extends Company {
  enrichment?: {
    summary: string;
    whatTheyDo: string[];
    keywords: string[];
    signals: string[];
    sources: string[];
    timestamp: string;
  };
}

export interface CompanyList {
  id: string;
  name: string;
  description: string;
  companies: string[];
  createdAt: string;
  tags: string[];
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: {
    keywords?: string;
    sector?: string;
    stage?: string;
    location?: string;
    headcountMin?: string;
    headcountMax?: string;
  };
  createdAt: string;
  lastRun: string;
  resultCount: number;
}

export interface Note {
  id: string;
  companyId: string;
  content: string;
  createdAt: string;
}
