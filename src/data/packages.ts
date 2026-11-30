import type { GradeId } from './grades';

export interface CoursePackage {
  id: string;
  gradeId: GradeId;
  titleAr: string;
  titleEn: string;
  englishSubtitle: string;
  coverUrl: string | null;
  descriptionAr: string;
  descriptionEn: string;
  includedLessonsAr: string[];
  includedLessonsEn: string[];
  includedMaterialsAr: string[];
  includedMaterialsEn: string[];
  accessDuration: string | null;
  priceEgp: number | null;
}

export const coursePackages: CoursePackage[] = [
  {
    id: 'pkg-g3-unit1-4',
    gradeId: 'grade-3',
    titleAr: 'باقة التأسيس والوحدات الأولى — الصف الثالث الثانوي',
    titleEn: 'Foundation & Units 1–4 Package — 3rd Secondary',
    englishSubtitle: 'Units 1–4 · Grammar & Skills',
    coverUrl: null,
    descriptionAr:
      'تغطية منظمة لبداية منهج الصف الثالث الثانوي مع شرح مفصل للأزمنة والمفردات والمهارات.',
    descriptionEn:
      'Structured coverage of the first 3rd Secondary units with clear tense mastery and vocabulary drills.',
    includedLessonsAr: [
      'شرح القواعد الأساسية والمتقدمة للوحدات الأولى',
      'تحليل المفردات والمتلازمات اللفظية في السياق',
      'تطبيقات على مهارات الفهم والترجمة'
    ],
    includedLessonsEn: [
      'Core and advanced grammar breakdown for initial units',
      'Contextual vocabulary & collocation analysis',
      'Applied comprehension & translation practice'
    ],
    includedMaterialsAr: [
      'ملخصات شرح منظمة بصيغة رقمية',
      'بنك تدريبات متدرجة على كل وحدة'
    ],
    includedMaterialsEn: [
      'Structured digital revision summaries',
      'Graduated practice question bank per unit'
    ],
    accessDuration: null,
    priceEgp: null
  },
  {
    id: 'pkg-g3-skills',
    gradeId: 'grade-3',
    titleAr: 'باقة المهارات الشاملة — الثانوية العامة',
    titleEn: 'Complete Skills Track — Thanaweya Amma',
    englishSubtitle: 'Comprehension · Essay · Translation',
    coverUrl: null,
    descriptionAr:
      'مسار تدريبي مخصص لإتقان قطع الفهم، كتابة المقال الأكاديمي، والترجمة وفق النظام الحديث.',
    descriptionEn:
      'Focused training track for reading comprehension passages, academic essay writing, and translation.',
    includedLessonsAr: [
      'منهجية التعامل مع أسئلة الفهم والاستنتاج',
      'بناء الفقرة والمقال وعلامات الترقيم',
      'أسس الترجمة السليمة من وإلى الإنجليزية'
    ],
    includedLessonsEn: [
      'Passage inference and critical reading strategies',
      'Paragraph structure, essay craft & punctuation',
      'Arabic-English / English-Arabic translation principles'
    ],
    includedMaterialsAr: [
      'نماذج تطبيقية محلولة بالخطوات',
      'تدريبات مهارات أسبوعية'
    ],
    includedMaterialsEn: [
      'Step-by-step solved writing models',
      'Weekly skill drills'
    ],
    accessDuration: null,
    priceEgp: null
  },
  {
    id: 'pkg-g2-term1',
    gradeId: 'grade-2',
    titleAr: 'باقة المنهج المتكامل — الصف الثاني الثانوي',
    titleEn: 'Complete Curriculum Package — 2nd Secondary',
    englishSubtitle: 'Term Curriculum · Grammar & Vocab',
    coverUrl: null,
    descriptionAr:
      'شرح مبسط ومنظم لقواعد ومفردات الصف الثاني الثانوي مع تدريبات تطبيقية بعد كل درس.',
    descriptionEn:
      'Simplified, well-paced lessons covering 2nd Secondary grammar and vocabulary with post-lesson practice.',
    includedLessonsAr: [
      'شرح قواعد الوحدات الدراسية خطوة بخطوة',
      'تبسيط الفروق اللغوية والتعبيرات الشائعة',
      'مراجعات دورية على أجزاء المنهج'
    ],
    includedLessonsEn: [
      'Step-by-step unit grammar walkthroughs',
      'Clear word-choice distinctions and common idioms',
      'Periodic curriculum checkpoint revisions'
    ],
    includedMaterialsAr: [
      'ملفات ملخصة للقواعد والمفردات',
      'مجموعات أسئلة تدريبية متنوعة'
    ],
    includedMaterialsEn: [
      'Grammar & vocabulary summary sheets',
      'Varied practice question sets'
    ],
    accessDuration: null,
    priceEgp: null
  },
  {
    id: 'pkg-g1-term1',
    gradeId: 'grade-1',
    titleAr: 'باقة الانطلاقة المنظمة — الصف الأول الثانوي',
    titleEn: 'Structured Starter Package — 1st Secondary',
    englishSubtitle: '1st Secondary · Complete Track',
    coverUrl: null,
    descriptionAr:
      'مساعدة طالب أولى ثانوي على الانتقال السلس لنظام المرحلة الثانوية وفهم أساسيات اللغة.',
    descriptionEn:
      'Helping 1st Secondary students transition smoothly into secondary-level English with clear fundamentals.',
    includedLessonsAr: [
      'مراجعة تأسيسية لقواعد الجملة والأزمنة',
      'شرح وحدات المنهج المقرر بأسلوب واضح',
      'تدريب عملي على الفهم والترجمة'
    ],
    includedLessonsEn: [
      'Foundational sentence & tense review',
      'Clear explanation of assigned curriculum units',
      'Guided reading & translation practice'
    ],
    includedMaterialsAr: [
      'أوراق عمل تدريبية لكل درس',
      'ملخصات مركزة للمفاهيم اللغوية'
    ],
    includedMaterialsEn: [
      'Practice worksheets for every lesson',
      'Focused concept summary notes'
    ],
    accessDuration: null,
    priceEgp: null
  }
];
