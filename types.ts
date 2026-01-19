
export enum AppTab {
  DASHBOARD = 'dashboard',
  SCRIPTURE = 'scripture',
  MENTOR = 'mentor',
  MINISTRY = 'ministry',
  RESOURCES = 'resources',
  PARTNERING = 'partnering'
}

export interface Devotional {
  verse: string;
  reference: string;
  summary: string;
  prayer: string;
  commitment: string;
}

export interface PrayerItem {
  id: string;
  text: string;
  timestamp: number;
  isAnswered: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ResourceLink {
  title: string;
  url: string;
  description: string;
  category: 'Study' | 'Community' | 'News' | 'Media';
}
