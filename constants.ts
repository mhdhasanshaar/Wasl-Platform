
import { Project, ProjectCategory, StatItem, ImpactStory, FAQItem, Partner, Notification } from './types';

export const STATS_DATA: StatItem[] = [
  { id: 1, label: 'إجمالي التبرعات', value: '$1,540,200', iconName: 'DollarSign' },
  { id: 2, label: 'مشاريع منجزة', value: '185', iconName: 'CheckCircle' },
  { id: 3, label: 'مستفيد', value: '+90,000', iconName: 'Users' },
  { id: 4, label: 'متبرع', value: '25,400', iconName: 'Heart' },
];

export const PROJECTS: (Project & { titleEn: string })[] = [
  {
    id: '1',
    title: 'ترميم مدرسة الأمل في ريف إدلب',
    titleEn: 'Restoring Al-Amal School in rural Idlib',
    category: ProjectCategory.EDUCATION,
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    raised: 12500,
    goal: 15000,
    daysLeft: 5,
    donorsCount: 320,
    isUrgent: false,
  },
  {
    id: '2',
    title: 'تأمين أدوية لمرضى السرطان',
    titleEn: 'Providing medication for cancer patients',
    category: ProjectCategory.HEALTH,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    raised: 45000,
    goal: 50000,
    daysLeft: 12,
    donorsCount: 850,
    isUrgent: true,
  },
  {
    id: '3',
    title: 'بناء 50 وحدة سكنية للأرامل',
    titleEn: 'Building 50 housing units for widows',
    category: ProjectCategory.SHELTER,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    raised: 8000,
    goal: 120000,
    daysLeft: 45,
    donorsCount: 120,
    isUrgent: false,
  },
  {
    id: '4',
    title: 'سلات غذائية عاجلة لمخيمات الشمال',
    titleEn: 'Urgent food baskets for northern camps',
    category: ProjectCategory.FOOD,
    image: 'https://images.unsplash.com/photo-1615897570627-1bd589326e1c?q=80&w=800&auto=format&fit=crop',
    raised: 2000,
    goal: 5000,
    daysLeft: 2,
    donorsCount: 45,
    isUrgent: true,
  },
  {
    id: '5',
    title: 'كفالة 100 يتيم لمدة عام',
    titleEn: 'Sponsoring 100 orphans for one year',
    category: ProjectCategory.EDUCATION,
    image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=800&auto=format&fit=crop',
    raised: 15000,
    goal: 30000,
    daysLeft: 20,
    donorsCount: 150,
    isUrgent: false,
  },
  {
    id: '6',
    title: 'دفء الشتاء: توزيع وقود للتدفئة',
    titleEn: 'Winter Warmth: Heating fuel distribution',
    category: ProjectCategory.URGENT,
    image: 'https://images.unsplash.com/photo-1604156506307-535790a0740e?q=80&w=800&auto=format&fit=crop',
    raised: 12000,
    goal: 25000,
    daysLeft: 8,
    donorsCount: 410,
    isUrgent: true,
  }
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);

export const IMPACT_STORIES: (ImpactStory & { titleEn: string, descriptionEn: string, statLabelEn: string })[] = [
  {
    id: '1',
    title: 'إعادة الحياة للعلم',
    titleEn: 'Reviving Education',
    description: 'تحولت الفصول الدراسية من ركام ودمار لا يصلح للدراسة، إلى قاعات نموذجية حديثة مجهزة بالمقاعد والتدفئة والوسائل التعليمية.',
    descriptionEn: 'Classrooms transformed from ruins and destruction into modern model halls equipped with desks, heating, and educational aids.',
    imageBefore: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=1200&auto=format&fit=crop', 
    imageAfter: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop', 
    stat: '450',
    statLabel: 'طالب عادوا للمدرسة',
    statLabelEn: 'Students back to school'
  },
  {
    id: '2',
    title: 'من الخيام إلى الكرامة',
    titleEn: 'From Tents to Dignity',
    description: 'بعد سنوات من معاناة البرد والحر في الخيام المهترئة، تم نقل العائلات إلى مجمع سكني يوفر الخصوصية والدفء والأمان.',
    descriptionEn: 'After years of suffering from cold and heat in worn-out tents, families were moved to a housing complex providing privacy, warmth, and safety.',
    imageBefore: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1200&auto=format&fit=crop', 
    imageAfter: 'https://images.unsplash.com/photo-1469532832812-706a5b398647?q=80&w=1200&auto=format&fit=crop', 
    stat: '80',
    statLabel: 'عائلة استلمت مفتاحها',
    statLabelEn: 'Families received keys'
  },
  {
    id: '3',
    title: 'شريان الحياة',
    titleEn: 'The Lifeline',
    description: 'أرض قاحلة كان سكانها يمشون كيلومترات للحصول على الماء، تحولت بفضل البئر الجديد إلى واحة خضراء تضخ الحياة للقرية بأكملها.',
    descriptionEn: 'A parched land where residents walked miles for water has turned into a green oasis pumping life to the whole village thanks to the new well.',
    imageBefore: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop', 
    imageAfter: 'https://images.unsplash.com/photo-1533201357341-8d794a0dac30?q=80&w=1200&auto=format&fit=crop', 
    stat: '5,000+',
    statLabel: 'لتر مياه يومياً',
    statLabelEn: 'Liters of water daily'
  }
];

export const IMPACT_STORY_DATA = {
  image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=1200',
  title: 'عندما يتحول التبرع إلى حياة',
  titleEn: 'When Donation Turns to Life',
  description: 'في ريف إدلب الشمالي، كانت الطفلة ليلى تحلم بمدرسة تقيها حر الصيف وبرد الشتاء. اليوم، وبفضل تبرعاتكم، تدرس ليلى في مدرسة "الأمل" المجهزة بالكامل.',
  descriptionEn: 'In northern rural Idlib, little Layla dreamed of a school that would protect her from the heat of summer and the cold of winter. Today, thanks to your donations, Layla is studying in the fully equipped "Al-Amal" school.',
  quote: 'كنت أحلم بقلم ودفتر، واليوم عندي مدرسة كاملة.',
  quoteEn: 'I used to dream of a pen and a notebook, today I have a whole school.',
  author: 'ليلى - 9 سنوات',
  authorEn: 'Layla - 9 years old'
};

export const PARTNERS: (Partner & { nameEn: string, roleEn: string })[] = [
  { name: 'فريق ملهم التطوعي', nameEn: 'Molham Volunteering Team', logo: 'M', role: 'شريك إيواء', roleEn: 'Shelter Partner' },
  { name: 'منظمة بنفسج', nameEn: 'Violet Organization', logo: 'V', role: 'شريك إغاثي', roleEn: 'Relief Partner' },
  { name: 'الخوذ البيضاء', nameEn: 'White Helmets', logo: 'W', role: 'شريك ميداني', roleEn: 'Field Partner' },
];

// Added missing NOTIFICATIONS export required by DashboardPage.tsx
export const NOTIFICATIONS: Notification[] = [
  { id: 1, text: 'تحديث جديد لمشروع المدرسة الخاص بك', date: 'منذ ساعتين', isRead: false },
  { id: 2, text: 'تم استلام تبرعك بنجاح لمخيمات الشمال', date: 'منذ ٥ ساعات', isRead: true },
  { id: 3, text: 'تقرير جديد متاح لمشروع كفالة الأيتام', date: 'بالأمس', isRead: true },
];
