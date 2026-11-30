import type { GradeId } from './grades';

export interface StudentAchievement {
  id: string;
  name: string;
  gradeId: GradeId;
  gradeLabel: string;
  verifiedAchievement: string;
  description?: string;
  photoUrl?: string | null;
  academicYear?: string;
}

/**
 * Genuine student achievement records only.
 * Leave empty until verified student names, photographs, and results are supplied by الأستاذ أشرف هلال.
 *
 * Example entry structure:
 * {
 *   id: 'student-1',
 *   name: 'الاسم الكامل للطالب',
 *   gradeId: 'grade-3',
 *   gradeLabel: 'الصف الثالث الثانوي',
 *   verifiedAchievement: 'النتيجة أو التكريم الموثق',
 *   description: 'وصف اختياري للإنجاز',
 *   photoUrl: '/assets/students/student-1.jpg',
 *   academicYear: '2025 / 2026'
 * }
 */
export const studentAchievements: StudentAchievement[] = [];
