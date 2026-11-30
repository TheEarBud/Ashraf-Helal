import type { GradeId } from './grades';

export interface CourseItem {
  id: string;
  gradeId: GradeId;
  titleAr: string;
  titleEn: string;
  englishTopic: string;
  descriptionAr: string;
  descriptionEn: string;
  lessonCount: number | null;
  syllabusTopics: string[];
  grammarFocus: string[];
  coverUrl: string | null;
}

export const coursesList: CourseItem[] = [
  {
    id: 'course-g3-grammar-core',
    gradeId: 'grade-3',
    titleAr: 'منهج القواعد المتكامل — الصف الثالث الثانوي',
    titleEn: 'Complete Grammar Curriculum — 3rd Secondary',
    englishTopic: 'Past, Present & Future Tenses · Relative Clauses',
    descriptionAr:
      'دراسة متعمقة للأزمنة والعلاقات الزمنية والروابط وبناء الجملة المعقدة بأسلوب تطبيقي واضح.',
    descriptionEn:
      'In-depth study of tenses, time clauses, conjunctions, and complex sentence structures with applied practice.',
    lessonCount: null,
    syllabusTopics: [
      'Past Simple, Past Continuous & Past Perfect in Context',
      'Present Perfect vs. Past Simple Nuances',
      'Future Forms & Time Clauses',
      'Modal Verbs of Deduction & Necessity'
    ],
    grammarFocus: ['Tenses Mastery', 'Sentence Transformation', 'Common Exam Traps'],
    coverUrl: null
  },
  {
    id: 'course-g3-skills-lab',
    gradeId: 'grade-3',
    titleAr: 'مختبر المهارات والترجمة والمقال',
    titleEn: 'Skills, Essay Writing & Translation Lab',
    englishTopic: 'Reading Comprehension · Essay Writing · Translation',
    descriptionAr:
      'تدريب عملي على استراتيجيات حل قطع الفهم، قواعد الترقيم، وكتابة المقال وفق المعايير الأكاديمية.',
    descriptionEn:
      'Practical training in comprehension strategies, punctuation mechanics, essay structure, and translation.',
    lessonCount: null,
    syllabusTopics: [
      'Skimming, Scanning & Inference Techniques',
      'Punctuation & Paragraph Coherence',
      'Academic Essay Structure',
      'Arabic-English / English-Arabic Translation'
    ],
    grammarFocus: ['Cohesion & Coherence', 'Academic Vocabulary', 'Critical Reading'],
    coverUrl: null
  },
  {
    id: 'course-g2-structures',
    gradeId: 'grade-2',
    titleAr: 'شرح القواعد والمفردات — الصف الثاني الثانوي',
    titleEn: 'Grammar & Vocabulary — 2nd Secondary',
    englishTopic: 'Conditionals · Reported Speech · Passive Voice',
    descriptionAr:
      'بناء مهارات الصف الثاني الثانوي عبر ربط القواعد اللغوية بالنصوص والتدريبات التطبيقية.',
    descriptionEn:
      'Strengthening 2nd Secondary proficiency by connecting grammar rules with authentic texts and drills.',
    lessonCount: null,
    syllabusTopics: [
      'Modal Verbs & Obligation',
      'Comparison & Degree Modifiers',
      'Conditional Sentences (Types 0–3)',
      'Vocabulary Collocations & Idioms'
    ],
    grammarFocus: ['Conditionals', 'Passive Structures', 'Word Choice'],
    coverUrl: null
  },
  {
    id: 'course-g1-starter',
    gradeId: 'grade-1',
    titleAr: 'المدخل المنظم لمنهج الصف الأول الثانوي',
    titleEn: 'Structured Guide — 1st Secondary',
    englishTopic: 'Core Grammar · Everyday Vocabulary · Guided Reading',
    descriptionAr:
      'تغطية منهج أولى ثانوي بأسلوب يرسخ الفهم من البداية ويهيئ الطالب للسنوات التالية.',
    descriptionEn:
      'Comprehensive coverage of 1st Secondary English building solid habits for the next stages.',
    lessonCount: null,
    syllabusTopics: [
      'Parts of Speech & Sentence Foundations',
      'Present & Past Simple / Continuous',
      'Countable & Uncountable Nouns',
      'Guided Translation & Paragraph Writing'
    ],
    grammarFocus: ['Sentence Building', 'Core Tenses', 'Reading Fluency'],
    coverUrl: null
  },
  {
    id: 'course-foundation-grammar',
    gradeId: 'foundation',
    titleAr: 'كورس التأسيس الشامل في اللغة الإنجليزية',
    titleEn: 'Comprehensive English Foundation Course',
    englishTopic: 'English Foundations · Grammar & Sentence Craft',
    descriptionAr:
      'برنامج تأسيسي لمعالجة الفجوات الشائعة في الأزمنة، تكوين السؤال، واستخدام حروف الجر والروابط.',
    descriptionEn:
      'Foundation program addressing core gaps in tenses, question formation, prepositions, and sentence craft.',
    lessonCount: null,
    syllabusTopics: [
      'Subject-Verb Agreement & Word Order',
      'Essential Tenses Overview',
      'Prepositions & Linking Words',
      'Constructing Clear English Paragraphs'
    ],
    grammarFocus: ['Word Order', 'Essential Tenses', 'Writing Confidence'],
    coverUrl: null
  }
];
