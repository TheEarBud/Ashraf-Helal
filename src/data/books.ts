import type { GradeId } from './grades';

export interface EducationalBook {
  id: string;
  gradeId: GradeId;
  titleAr: string;
  titleEn: string;
  englishTitle: string;
  gradeLabelAr: string;
  gradeLabelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  coverUrl: string | null;
  priceEgp: number | null;
  availabilityStatusAr: string | null;
  availabilityStatusEn: string | null;
  editionLabel: string;
}

export const booksCatalogue: EducationalBook[] = [
  {
    id: 'book-g3-grammar',
    gradeId: 'grade-3',
    titleAr: 'مذكرة القواعد والتطبيقات — الصف الثالث الثانوي',
    titleEn: 'Grammar & Practice Guide — 3rd Secondary',
    englishTitle: 'Thanaweya Grammar & Practice Guide',
    gradeLabelAr: 'الصف الثالث الثانوي',
    gradeLabelEn: '3rd Secondary',
    descriptionAr:
      'شرح منظم لقواعد منهج الصف الثالث الثانوي مع أمثلة توضيحية وتدريبات متدرجة على كل قاعدة.',
    descriptionEn:
      'Structured explanation of 3rd Secondary grammar rules with illustrative examples and graduated drills.',
    coverUrl: null,
    priceEgp: null,
    availabilityStatusAr: null,
    availabilityStatusEn: null,
    editionLabel: 'Grammar Reference'
  },
  {
    id: 'book-g3-skills',
    gradeId: 'grade-3',
    titleAr: 'كتاب المهارات والترجمة والمقال — 3 ثانوي',
    titleEn: 'Skills, Essay & Translation Workbook — 3rd Sec',
    englishTitle: 'Skills, Comprehension & Essay Workbook',
    gradeLabelAr: 'الصف الثالث الثانوي',
    gradeLabelEn: '3rd Secondary',
    descriptionAr:
      'مرجع عملي للتدريب على قطع الفهم، كتابة المقال، قواعد الترقيم، والترجمة المنهجية.',
    descriptionEn:
      'Practical workbook for comprehension passages, essay writing, punctuation, and systematic translation.',
    coverUrl: null,
    priceEgp: null,
    availabilityStatusAr: null,
    availabilityStatusEn: null,
    editionLabel: 'Skills Workbook'
  },
  {
    id: 'book-g2-core',
    gradeId: 'grade-2',
    titleAr: 'المذكرة المتكاملة — الصف الثاني الثانوي',
    titleEn: 'Complete Study Notes — 2nd Secondary',
    englishTitle: '2nd Secondary Complete Study Notes',
    gradeLabelAr: 'الصف الثاني الثانوي',
    gradeLabelEn: '2nd Secondary',
    descriptionAr:
      'محتوى شامل لوحدات الصف الثاني الثانوي يضم المفردات والقواعد وتدريبات تطبيقية متنوعة.',
    descriptionEn:
      'Complete 2nd Secondary unit notes combining vocabulary, grammar breakdowns, and varied exercises.',
    coverUrl: null,
    priceEgp: null,
    availabilityStatusAr: null,
    availabilityStatusEn: null,
    editionLabel: 'Course Notes'
  },
  {
    id: 'book-g1-core',
    gradeId: 'grade-1',
    titleAr: 'دليل المنهج والتأسيس — الصف الأول الثانوي',
    titleEn: 'Guided Companion — 1st Secondary',
    englishTitle: '1st Secondary Guided Companion',
    gradeLabelAr: 'الصف الأول الثانوي',
    gradeLabelEn: '1st Secondary',
    descriptionAr:
      'مذكرة تأسيسية ومنهجية تساعد طالب أولى ثانوي على فهم الدروس وتثبيت القواعد الأساسية.',
    descriptionEn:
      'Structured study companion helping 1st Secondary students master lessons and core grammar.',
    coverUrl: null,
    priceEgp: null,
    availabilityStatusAr: null,
    availabilityStatusEn: null,
    editionLabel: 'Study Companion'
  },
  {
    id: 'book-foundation',
    gradeId: 'foundation',
    titleAr: 'مذكرة التأسيس في القواعد وبناء الجملة',
    titleEn: 'English Foundation & Sentence Craft Manual',
    englishTitle: 'Essential English Foundation Manual',
    gradeLabelAr: 'التأسيس وتقوية اللغة الإنجليزية',
    gradeLabelEn: 'English Foundation',
    descriptionAr:
      'دليل عملي لتقوية أساسيات اللغة الإنجليزية وتكوين الجملة السليمة واستخدام الأزمنة.',
    descriptionEn:
      'Practical manual for strengthening core English fundamentals, sentence structure, and essential tenses.',
    coverUrl: null,
    priceEgp: null,
    availabilityStatusAr: null,
    availabilityStatusEn: null,
    editionLabel: 'Foundation Manual'
  }
];
