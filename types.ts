export type TabId =
  | 'ai-live'
  | 'user-live'
  | 'streaming'
  | 'sports'
  | 'politics'
  | 'business'
  | 'agriculture'
  | 'innovations'
  | 'photos'
  | 'videos'
  | 'podcasts'
  | 'sponsors'
  | 'admin'
  | 'rewards';

export interface Tab {
  id: TabId;
  label: string;
}

export interface NewsArticle {
  title: string;
  summary: string;
  url?: string;
}

export interface User {
  email: string;
  rewards: number;
}

export interface PayoutDetails {
  bank: {
    accountHolder: string;
    iban: string;
    swift: string;
  };
  paypal: {
    email: string;
  };
}
