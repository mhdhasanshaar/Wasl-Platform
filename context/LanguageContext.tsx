import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Nav
    nav_projects: 'المشاريع',
    nav_stories: 'قصص الأثر',
    nav_transparency: 'الشفافية',
    nav_guide: 'دليل المتبرع',
    nav_login: 'دخول',
    nav_my_account: 'حسابي',
    nav_fast_donate: 'تبرع سريع',
    // Hero
    hero_title_1: 'وصل..',
    hero_title_2: 'كُن الجسر',
    hero_title_3: ' الذي يربط الخير بمستحقيه.',
    hero_subtitle: 'منصة تبرع جماعي عالمية مخصصة لإعادة إعمار الإنسان والمكان في سوريا بشفافية توثيقية كاملة. نضمن لك رؤية أثر تبرعك.',
    hero_cta: 'ابدأ التبرع الآن',
    hero_search: 'ابحث عن مشروع خير...',
    // Stats
    stats_donations: 'إجمالي التبرعات',
    stats_projects: 'مشاريع منجزة',
    stats_beneficiaries: 'مستفيد',
    stats_donors: 'متبرع',
    // Projects Page
    projects_title: 'المشاريع النشطة',
    projects_subtitle: 'اختر مشروعاً وساهم في تغيير واقع عائلة اليوم.',
    projects_view_all: 'مشاهدة كل المشاريع',
    projects_filter_by: 'تصفية حسب:',
    projects_no_results: 'لا توجد مشاريع في هذا التصنيف حالياً.',
    // One Dollar
    one_dollar_title: 'دولار واحد..',
    one_dollar_subtitle: 'حياة كاملة تتغير.',
    one_dollar_desc: 'انضم إلى برنامج "سند اليومي"؛ بضغطة زر واحدة يمكنك أتمتة تبرعك بـ 1$ يومياً لضمان وصول رغيف الخبز، جرعة الدواء، أو مستلزمات التعليم.',
    one_dollar_badge: 'برنامج سند اليومي',
    one_dollar_btn: 'ابدأ أثرك بـ 1$ يومياً',
    // Features
    features_title: 'لماذا وصل؟',
    features_subtitle: 'نحن لا ننقل المال فحسب، بل ننقل الأمانة بشفافية مطلقة وتقنيات حديثة.',
    feat1_title: 'شفافية مطلقة',
    feat1_desc: 'نظام تتبع للتبرعات مدعوم بالـ GPS وتحديثات الفيديو الدورية.',
    feat2_title: 'تبرع بضغطة زر',
    feat2_desc: 'ندعم كافة وسائل الدفع العالمية الحديثة بما فيها Apple Pay والعملات الرقمية.',
    feat3_title: 'وصول ميداني موثوق',
    feat3_desc: 'شراكات استراتيجية مع أقوى الفرق الميدانية المرخصة لضمان الجودة.',
    // Stories Page
    stories_hero_title: 'قصص لا تُنسى',
    stories_hero_subtitle: 'خلف كل رقم قصة، وخلف كل تبرع حياة تغيرت للأبد.',
    stories_success_story: 'قصة نجاح',
    stories_video_doc: 'فيديو التوثيق',
    stories_contribute_new: 'ساهم في قصة جديدة',
    stories_ready_title: 'هل أنت مستعد لتكون بطل القصة القادمة؟',
    stories_cta_btn: 'ابدأ تبرعك الآن',
    // Guide Page
    guide_title: 'دليل المتبرع',
    guide_subtitle: 'كل ما تحتاج معرفته لتكون جزءاً من التغيير، بسهولة وأمان.',
    guide_step1_title: 'اختر المشروع',
    guide_step1_desc: 'تصفح المشاريع المتاحة واختر الحالة الإنسانية التي تلامس قلبك.',
    guide_step2_title: 'تبرع بأمان',
    guide_step2_desc: 'استخدم وسيلة الدفع التي تفضلها. ندعم البطاقات، المحافظ، والعملات الرقمية.',
    guide_step3_title: 'تابع الأثر',
    guide_step3_desc: 'سنرسل لك تقارير دورية وصوراً توثق وصول تبرعك لمستحقيه.',
    guide_payment_title: 'وسائل الدفع المدعومة',
    guide_faq_title: 'الأسئلة الشائعة',
    // Transparency
    trans_title: 'الشفافية أولاً',
    trans_subtitle: 'ثقتكم هي رأس مالنا. نعرض لكم بدقة أين يذهب كل دولار.',
    trans_chart1_title: 'توزيع التبرعات (2024)',
    trans_chart1_p1: 'تنفيذ المشاريع المباشر',
    trans_chart1_p2: 'المصاريف التشغيلية',
    trans_chart1_p3: 'التسويق وجمع التبرعات',
    trans_chart1_note: '* نحن نسعى لتقليل المصاريف الإدارية لضمان أقصى استفادة.',
    trans_chart2_title: 'نمو عدد المستفيدين',
    trans_partners_title: 'شركاء الميدان',
    trans_reports_title: 'التقارير المالية',
    trans_reports_desc: 'حمل التقارير المدققة للربع الأول والثاني من عام 2024.',
    // Dashboard
    dash_welcome: 'أهلاً بك، {name}',
    dash_member_since: 'متبرع منذ 2022 • فاعل خير ذهبي',
    dash_total_donations: 'إجمالي تبرعاتك',
    dash_families_helped: 'ساهمت بمساعدة',
    dash_families_unit: 'عائلة',
    dash_regions: 'مشاريع في',
    dash_regions_unit: 'مناطق',
    dash_map_title: 'خريطة تبرعاتي',
    dash_history_title: 'سجل التبرعات',
    dash_history_view_all: 'عرض الكل',
    dash_updates_title: 'آخر التحديثات',
    dash_watch_photos: 'مشاهدة الصور',
    // Donation Modal
    modal_choose_amount: 'اختر مبلغ التبرع',
    modal_other_amount: 'أو أدخل مبلغاً آخر',
    modal_payment_method: 'طريقة الدفع',
    modal_card_name: 'الاسم على البطاقة',
    modal_card_number: 'رقم البطاقة',
    modal_expiry: 'تاريخ الانتهاء',
    modal_cvc: 'CVC',
    modal_secure_payment: 'عملية دفع آمنة ومشفرة 100% بنظام SSL',
    modal_donate_now_btn: 'تبرع الآن بمبلغ',
    modal_success_title: 'شكراً لعطائك!',
    modal_success_desc: 'تم استلام تبرعك بنجاح. سنرسل لك إيصال التبرع وتحديثات المشروع.',
    modal_back_home: 'العودة للموقع',
    modal_download_receipt: 'تحميل الإيصال',
    // General
    before: 'قبل التبرع',
    after: 'بعد التبرع',
    urgent_tag: 'عاجل جداً',
    days_left: 'باقي {n} يوم',
    donors_count: '{n} متبرع',
    donate_now: 'تبرع الآن',
    footer_desc: 'وصل.. منصة تبرع جماعي عالمية مخصصة لإعادة إعمار الإنسان والمكان في سوريا.',
    footer_quick_links: 'روابط سريعة',
    footer_contact: 'تواصل معنا',
    footer_newsletter: 'النشرة البريدية',
    footer_subscribe: 'اشترك الآن',
    footer_rights: '© 2025 منصة وصل. جميع الحقوق محفوظة.',
  },
  en: {
    // Nav
    nav_projects: 'Projects',
    nav_stories: 'Impact Stories',
    nav_transparency: 'Transparency',
    nav_guide: 'Donor Guide',
    nav_login: 'Login',
    nav_my_account: 'Account',
    nav_fast_donate: 'Quick Donate',
    // Hero
    hero_title_1: 'Wasl..',
    hero_title_2: 'Be the Bridge',
    hero_title_3: ' that connects good to those in need.',
    hero_subtitle: 'A global crowdfunding platform dedicated to reconstructing people and places in Syria with full documentary transparency.',
    hero_cta: 'Start Donating Now',
    hero_search: 'Search for a project...',
    // Stats
    stats_donations: 'Total Donations',
    stats_projects: 'Completed Projects',
    stats_beneficiaries: 'Beneficiaries',
    stats_donors: 'Donors',
    // Projects Page
    projects_title: 'Active Projects',
    projects_subtitle: 'Choose a project and contribute to changing a family\'s reality today.',
    projects_view_all: 'View All Projects',
    projects_filter_by: 'Filter By:',
    projects_no_results: 'No projects available in this category currently.',
    // One Dollar
    one_dollar_title: 'One Dollar..',
    one_dollar_subtitle: 'A Whole Life Changes.',
    one_dollar_desc: 'Join the "Sanad Daily" program; with one click you can automate your $1 daily donation to ensure food, medicine, or education.',
    one_dollar_badge: 'Sanad Daily Program',
    one_dollar_btn: 'Start your impact with $1/day',
    // Features
    features_title: 'Why Wasl?',
    features_subtitle: 'We don\'t just transfer money, we transfer trust with absolute transparency and modern tech.',
    feat1_title: 'Absolute Transparency',
    feat1_desc: 'Donation tracking system supported by GPS and periodic video updates.',
    feat2_title: 'Donate with a Click',
    feat2_desc: 'We support all modern global payment methods including Apple Pay and Crypto.',
    feat3_title: 'Reliable Field Access',
    feat3_desc: 'Strategic partnerships with the strongest licensed field teams to ensure quality.',
    // Stories Page
    stories_hero_title: 'Unforgettable Stories',
    stories_hero_subtitle: 'Behind every number is a story, and behind every donation is a life changed forever.',
    stories_success_story: 'Success Story',
    stories_video_doc: 'Video Doc',
    stories_contribute_new: 'Contribute to a new story',
    stories_ready_title: 'Are you ready to be the hero of the next story?',
    stories_cta_btn: 'Start Donating Now',
    // Guide Page
    guide_title: 'Donor Guide',
    guide_subtitle: 'Everything you need to know to be part of the change, easily and safely.',
    guide_step1_title: 'Choose Project',
    guide_step1_desc: 'Browse available projects and choose the humanitarian case that touches your heart.',
    guide_step2_title: 'Donate Safely',
    guide_step2_desc: 'Use your preferred payment method. We support cards, wallets, and crypto.',
    guide_step3_title: 'Track Impact',
    guide_step3_desc: 'We will send periodic reports and photos documenting your donation reaching its target.',
    guide_payment_title: 'Supported Payment Methods',
    guide_faq_title: 'Frequently Asked Questions',
    // Transparency
    trans_title: 'Transparency First',
    trans_subtitle: 'Your trust is our capital. We show exactly where every dollar goes.',
    trans_chart1_title: 'Donation Allocation (2024)',
    trans_chart1_p1: 'Direct Project Implementation',
    trans_chart1_p2: 'Operational Expenses',
    trans_chart1_p3: 'Marketing & Fundraising',
    trans_chart1_note: '* We strive to minimize admin costs to ensure maximum benefit.',
    trans_chart2_title: 'Beneficiary Growth',
    trans_partners_title: 'Field Partners',
    trans_reports_title: 'Financial Reports',
    trans_reports_desc: 'Download audited reports for Q1 and Q2 of 2024.',
    // Dashboard
    dash_welcome: 'Welcome, {name}',
    dash_member_since: 'Donor since 2022 • Golden Philanthropist',
    dash_total_donations: 'Total Donations',
    dash_families_helped: 'Helped Support',
    dash_families_unit: 'Families',
    dash_regions: 'Projects in',
    dash_regions_unit: 'Regions',
    dash_map_title: 'My Donation Map',
    dash_history_title: 'Donation History',
    dash_history_view_all: 'View All',
    dash_updates_title: 'Latest Updates',
    dash_watch_photos: 'Watch Photos',
    // Donation Modal
    modal_choose_amount: 'Choose Donation Amount',
    modal_other_amount: 'Or enter another amount',
    modal_payment_method: 'Payment Method',
    modal_card_name: 'Cardholder Name',
    modal_card_number: 'Card Number',
    modal_expiry: 'Expiry Date',
    modal_cvc: 'CVC',
    modal_secure_payment: '100% Secure SSL Encrypted Payment',
    modal_donate_now_btn: 'Donate Now with',
    modal_success_title: 'Thank You for Giving!',
    modal_success_desc: 'Your donation was received successfully. We will send the receipt and updates.',
    modal_back_home: 'Back to Site',
    modal_download_receipt: 'Download Receipt',
    // General
    before: 'Before',
    after: 'After',
    urgent_tag: 'Very Urgent',
    days_left: '{n} days left',
    donors_count: '{n} donors',
    donate_now: 'Donate Now',
    footer_desc: 'Wasl.. A global crowdfunding platform dedicated to reconstructing human lives and infrastructure in Syria.',
    footer_quick_links: 'Quick Links',
    footer_contact: 'Contact Us',
    footer_newsletter: 'Newsletter',
    footer_subscribe: 'Subscribe Now',
    footer_rights: '© 2025 Wasl Platform. All rights reserved.',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.body.className = language === 'ar' ? 'font-sans' : 'font-cairo'; 
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};