export interface PlatformFeature {
  number: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  iconName: 'bookOpen' | 'lightbulb' | 'penTool' | 'smartphone' | 'layers';
}

export interface SocialLink {
  id: 'facebook' | 'instagram' | 'tiktok' | 'youtube' | 'whatsapp';
  label: string;
  url: string | null;
}

export interface SalesOutlet {
  id: string;
  name: string;
  governorate: string;
  city: string;
  address: string;
  phone?: string;
  workingHours?: string;
  notes?: string;
}

export interface TeacherProfile {
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  monogram: string;
  heroPhotoUrl: string | null;
  aboutPhotoUrl: string | null;
  campaignBannerUrl: string;
  taglineAr: string;
  taglineEn: string;
  shortBioAr: string;
  shortBioEn: string;
  extendedBioAr: string[];
  extendedBioEn: string[];
  teachingPillars: {
    titleAr: string;
    titleEn: string;
    englishLabel: string;
    descriptionAr: string;
    descriptionEn: string;
  }[];
  /**
   * Keep null until genuine verified values are supplied by الأستاذ أشرف هلال.
   * Statistics blocks remain hidden while values are null.
   */
  stats: {
    yearsOfExperience: string | null;
    studentsTaught: string | null;
  };
}

export interface PlatformConfig {
  siteTitleAr: string;
  siteTitleEn: string;
  metaDescriptionAr: string;
  metaDescriptionEn: string;
  authProviderEnabled: boolean;
  bookOrderingEnabled: boolean;
  packageEnrollmentEnabled: boolean;
  orderingNoticeAr: string;
  orderingNoticeEn: string;
  enrollmentNoticeAr: string;
  enrollmentNoticeEn: string;
  contactEmail: string | null;
  contactPhone: string | null;
}

export const teacherProfile: TeacherProfile = {
  nameAr: 'الأستاذ أشرف هلال',
  nameEn: 'Mr. Ashraf Helal',
  titleAr: 'مدرس اللغة الإنجليزية',
  titleEn: 'English Language Instructor',
  monogram: 'AH',
  heroPhotoUrl: '/src/assets/images/ashraf_helal_portrait_1796057741726.jpg',
  aboutPhotoUrl: '/src/assets/images/ashraf_helal_portrait_1796057741726.jpg',
  campaignBannerUrl: '/assets/aistudio/image_9db5cad5.png',
  taglineAr: 'الأستاذ أشرف هلال | مدرس اللغة الإنجليزية',
  taglineEn: 'Mr. Ashraf Helal | English Language Instructor',
  shortBioAr:
    'منصة تعليمية متخصصة في تدريس اللغة الإنجليزية لطلاب المرحلة الثانوية في مصر وبرامج التأسيس اللغوي، بأسلوب يجمع بين الفهم العميق للقواعد والتدريب المنظم.',
  shortBioEn:
    'A specialized educational platform teaching English to Egyptian secondary school students, combining clear grammar mastery, contextual vocabulary, and structured exam practice.',
  extendedBioAr: [
    'تركز فلسفة التدريس لدى الأستاذ أشرف هلال على تحويل اللغة الإنجليزية من مادة تعتمد على الحفظ المجرد إلى مهارة مفهومة ومترابطة يكتسبها الطالب خطوة بخطوة.',
    'يتم تقديم كل وحدة دراسية من خلال شرح مبسط للقواعد اللغوية (Grammar)، وتوظيف المفردات في سياقها الصحيح (Vocabulary in Context)، مع تطبيقات متدرجة تساعد الطالب على التعامل بثقة مع أسئلة الفهم والترجمة والمقال.',
    'تهدف المنصة إلى توفير بيئة دراسية واضحة ومنظمة تمكّن الطالب من متابعة دروسه ومذكراته ومراجعاته من أي جهاز في أي وقت.'
  ],
  extendedBioEn: [
    'Mr. Ashraf Helal’s teaching philosophy focuses on transforming English from rote memorization into an intuitive, structured language skill mastered step by step.',
    'Every curriculum unit is delivered through simplified Grammar explanations, Vocabulary in Context, and progressive exercises covering reading comprehension, essay writing, and translation.',
    'The platform provides a clean, organized study experience enabling students to follow lessons, workbooks, and final revisions seamlessly from any device.'
  ],
  teachingPillars: [
    {
      titleAr: 'تبسيط القواعد وبناء المنطق اللغوي',
      titleEn: 'Simplified Grammar & Language Logic',
      englishLabel: 'Structured Grammar',
      descriptionAr:
        'عرض القاعدة بأسلوب تدريجي يربط بين القواعد الأساسية والتطبيقات الدقيقة في المنهج المصري.',
      descriptionEn:
        'Step-by-step grammar breakdowns connecting foundational structures to Egyptian secondary exam applications.'
    },
    {
      titleAr: 'إتقان المفردات والتعبيرات في سياقها',
      titleEn: 'Vocabulary & Collocations in Context',
      englishLabel: 'Contextual Vocabulary',
      descriptionAr:
        'التركيز على المتلازمات اللفظية (Collocations) والمرادفات والفروق الدقيقة بين الكلمات.',
      descriptionEn:
        'Mastering collocations, synonyms, antonyms, and subtle word-choice distinctions in authentic context.'
    },
    {
      titleAr: 'تطوير مهارات الفهم والكتابة والترجمة',
      titleEn: 'Reading, Essay & Translation Mastery',
      englishLabel: 'Reading, Writing & Translation',
      descriptionAr:
        'تدريبات عملية على قطع الفهم، وتكوين الجملة السليمة، وصياغة المقال الأكاديمي.',
      descriptionEn:
        'Practical training on comprehension passages, sentence mechanics, and structured academic essay writing.'
    },
    {
      titleAr: 'متابعة منظمة ومراجعة مستمرة',
      titleEn: 'Guided Revision & Structured Tracking',
      englishLabel: 'Guided Revision',
      descriptionAr:
        'تقسيم المنهج إلى وحدات ومراجعات واضحة تساعد الطالب على قياس تقدمه أولاً بأول.',
      descriptionEn:
        'Dividing the syllabus into clear units and comprehensive revision tracks so students stay confident all year.'
    }
  ],
  stats: {
    yearsOfExperience: null,
    studentsTaught: null
  }
};

export const heroContent = {
  headlineArPrefix: 'مع مستر',
  headlineArHighlight: 'أشرف هلال',
  headlineArSuffix: '... الإنجليزي هيبقى أسهل!',
  headlineEnPrefix: 'With Mr.',
  headlineEnHighlight: 'Ashraf Helal',
  headlineEnSuffix: '... English Becomes Clear & Easy!',
  supportingLineAr: 'افهم، اتدرب، وطور مستواك خطوة بخطوة.',
  supportingLineEn: 'Understand deeply, practice smart, and advance step by step.',
  primaryCtaAr: 'ابدأ رحلتك الآن',
  primaryCtaEn: 'Start Your Journey',
  secondaryCtaAr: 'استكشف الكورسات',
  secondaryCtaEn: 'Explore Courses',
  signatureAr: 'الأستاذ أشرف هلال | English Teacher',
  signatureEn: 'Mr. Ashraf Helal | English Teacher',
  campaignTitleAr: 'مراجعات منهج الإنجليزي — ثانوية عامة 2026 (3 في 1)',
  campaignTitleEn: '2026 Secondary English Final Revisions (3 in 1)',
  campaignDescAr: 'شرح وافي لكل أجزاء المنهج · تدريبات على كل درس · مراجعات نهائية وأهم الأسئلة المتوقعة',
  campaignDescEn: 'Complete curriculum explanation · Lesson drills · Final revisions & key exam questions'
};

export const promoCtaContent = {
  headlineAr: 'جاهز تبدأ رحلتك مع اللغة الإنجليزية؟',
  headlineEn: 'Ready to Start Your English Journey?',
  subtitleAr: 'ابدأ دلوقتي وخلي هدفك تتكلم وتفهم وتتفوق بثقة.',
  subtitleEn: 'Start today with a clear plan, smart practice, and confident mastery.',
  primaryCtaAr: 'إنشاء حساب مجاني',
  primaryCtaEn: 'Create Free Account',
  secondaryCtaAr: 'تسجيل الدخول',
  secondaryCtaEn: 'Sign In'
};

export const platformFeatures: PlatformFeature[] = [
  {
    number: '01',
    titleAr: 'محتوى تعليمي متكامل',
    titleEn: 'Complete Curriculum Content',
    descriptionAr: 'محتوى منظم يساعدك تفهم موضوعات المنهج وتراجعها خطوة بخطوة.',
    descriptionEn: 'Structured units designed to help you understand and review every topic step by step.',
    iconName: 'bookOpen'
  },
  {
    number: '02',
    titleAr: 'شرح مبسط وواضح',
    titleEn: 'Clear & Simplified Explanations',
    descriptionAr: 'تبسيط القواعد والمفردات والمهارات اللغوية بطريقة سهلة ومنظمة.',
    descriptionEn: 'Breaking down grammar rules, vocabulary, and language skills clearly and systematically.',
    iconName: 'lightbulb'
  },
  {
    number: '03',
    titleAr: 'تدريب وتطبيق مستمر',
    titleEn: 'Continuous Practice & Drills',
    descriptionAr: 'تدريبات وأسئلة متنوعة تساعدك على تطبيق اللي اتعلمته.',
    descriptionEn: 'Diverse practice exercises and exam-style questions to reinforce every lesson.',
    iconName: 'penTool'
  },
  {
    number: '04',
    titleAr: 'سهولة الوصول',
    titleEn: 'Seamless Access Anywhere',
    descriptionAr: 'واجهة سهلة الاستخدام تقدر تتصفحها من الموبايل أو الكمبيوتر.',
    descriptionEn: 'Clean, responsive interface accessible smoothly from mobile phones, tablets, or desktops.',
    iconName: 'smartphone'
  },
  {
    number: '05',
    titleAr: 'تنظيم رحلة التعلم',
    titleEn: 'Organized Learning Journey',
    descriptionAr: 'تنظيم الكورسات والمحتوى التعليمي بطريقة تساعدك تتابع دراستك.',
    descriptionEn: 'Well-structured courses and materials that keep your study plan focused and trackable.',
    iconName: 'layers'
  }
];

export const socialLinks: SocialLink[] = [
  { id: 'facebook', label: 'Facebook', url: null },
  { id: 'instagram', label: 'Instagram', url: null },
  { id: 'tiktok', label: 'TikTok', url: null },
  { id: 'youtube', label: 'YouTube', url: null },
  { id: 'whatsapp', label: 'WhatsApp', url: null }
];

export const salesOutlets: SalesOutlet[] = [];

export const platformConfig: PlatformConfig = {
  siteTitleAr: 'الأستاذ أشرف هلال | مدرس اللغة الإنجليزية',
  siteTitleEn: 'Mr. Ashraf Helal | English Language Platform',
  metaDescriptionAr:
    'منصة الأستاذ أشرف هلال التعليمية لتعلم اللغة الإنجليزية ومتابعة الكورسات والمحتوى التعليمي بطريقة منظمة.',
  metaDescriptionEn:
    'Mr. Ashraf Helal educational platform for learning English, structured secondary courses, and revision materials.',
  authProviderEnabled: false,
  bookOrderingEnabled: false,
  packageEnrollmentEnabled: false,
  orderingNoticeAr:
    'خدمة إرسال طلبات الكتب أونلاين غير مفعّلة حاليًا؛ يرجى تفعيل الربط البرمجي لاستقبال الطلبات أو مراجعة صفحة منافذ البيع عند إتاحتها.',
  orderingNoticeEn:
    'Online book order submission is not enabled yet. Please connect an ordering backend or check authorized sales outlets once listed.',
  enrollmentNoticeAr:
    'بوابة الاشتراك والدفع الإلكتروني غير مفعّلة حاليًا. يتم عرض تفاصيل الباقات للمعاينة حتى ربط نظام الاشتراكات الفعلي.',
  enrollmentNoticeEn:
    'Online enrollment and payment are not enabled yet. Package details are shown for preview until enrollment integration is connected.',
  contactEmail: null,
  contactPhone: null
};
