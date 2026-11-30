export type GradeId = 'grade-1' | 'grade-2' | 'grade-3' | 'foundation';

export interface GradeCategory {
  id: GradeId;
  number: string;
  titleAr: string;
  shortTitleAr: string;
  titleEn: string;
  shortTitleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  curriculumFocus: string;
}

export const gradeCategories: GradeCategory[] = [
  {
    id: 'grade-1',
    number: '01',
    titleAr: 'الصف الأول الثانوي',
    shortTitleAr: 'أولى ثانوي',
    titleEn: '1st Secondary Grade',
    shortTitleEn: '1st Secondary',
    subtitleAr: 'بناء الأساس اللغوي القوي وفهم منهج الصف الأول الثانوي بأسلوب تفاعلي.',
    subtitleEn: 'Building a strong linguistic foundation for the 1st Secondary curriculum.',
    curriculumFocus: 'Grammar Foundations · Core Vocabulary · Reading & Translation'
  },
  {
    id: 'grade-2',
    number: '02',
    titleAr: 'الصف الثاني الثانوي',
    shortTitleAr: 'تانية ثانوي',
    titleEn: '2nd Secondary Grade',
    shortTitleEn: '2nd Secondary',
    subtitleAr: 'تعميق الفهم القواعدي وتوسيع الحصيلة اللغوية والتدريب على مهارات الامتحان.',
    subtitleEn: 'Deepening grammar accuracy, contextual vocabulary, and exam writing skills.',
    curriculumFocus: 'Advanced Structures · Contextual Usage · Essay & Comprehension'
  },
  {
    id: 'grade-3',
    number: '03',
    titleAr: 'الصف الثالث الثانوي',
    shortTitleAr: 'تالتة ثانوي',
    titleEn: '3rd Secondary (Thanaweya)',
    shortTitleEn: '3rd Secondary',
    subtitleAr: 'إعداد شامل ومنظم لمنهج الثانوية العامة مع تدريبات مكثفة على كل المهارات.',
    subtitleEn: 'Comprehensive Thanaweya Amma preparation with intensive drills and revisions.',
    curriculumFocus: 'Thanaweya Amma Mastery · Novel & Skills · Intensive Practice'
  },
  {
    id: 'foundation',
    number: '04',
    titleAr: 'التأسيس وتقوية اللغة الإنجليزية',
    shortTitleAr: 'التأسيس وتقوية اللغة',
    titleEn: 'English Foundation & Skills',
    shortTitleEn: 'Foundation',
    subtitleAr: 'مسار مخصص لتقوية القواعد الأساسية، تكوين الجملة، وفهم أسس اللغة الإنجليزية.',
    subtitleEn: 'Targeted track to strengthen sentence structure, tenses, and core fluency.',
    curriculumFocus: 'Sentence Structure · Tenses · Pronunciation & Core Skills'
  }
];

export const filterGradeOrder: GradeId[] = [
  'grade-3',
  'grade-2',
  'grade-1',
  'foundation'
];

export function getGradeById(id: GradeId): GradeCategory {
  return gradeCategories.find((g) => g.id === id) ?? gradeCategories[0];
}
