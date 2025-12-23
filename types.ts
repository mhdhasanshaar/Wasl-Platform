export enum ProjectCategory {
  ALL = 'الكل',
  HEALTH = 'صحة',
  EDUCATION = 'تعليم',
  SHELTER = 'إيواء',
  FOOD = 'غذاء',
  URGENT = 'إغاثة عاجلة'
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  raised: number;
  goal: number;
  daysLeft: number;
  donorsCount: number;
  isUrgent?: boolean;
}

export interface StatItem {
  id: number;
  label: string;
  value: string;
  iconName: string;
}

export interface ImpactStory {
  id: string;
  title: string;
  description: string;
  imageBefore: string;
  imageAfter: string;
  videoUrl?: string;
  stat: string;
  statLabel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Partner {
  name: string;
  logo: string;
  role: string;
}

export interface Notification {
  id: number;
  text: string;
  date: string;
  isRead: boolean;
}