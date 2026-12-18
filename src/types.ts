// JNTUK App Simulator States
export type ActiveTab = 'home' | 'downloads' | 'more' | 'profile';

export interface Subject {
  id: string;
  name: string;
  units: string[];
}

export interface Semester {
  id: string;
  name: string;
  subjects: Subject[];
}

export interface Regulation {
  id: string;
  name: string;
  semesters: Semester[];
}

export interface DownloadedItem {
  id: string;
  title: string;
  subject: string;
  size: string;
  downloadedAt: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  subject: string;
  openedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}
