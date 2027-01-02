interface SemesterOption {
  code: string
  description: string
}

export const semesters = [
  { code: '2026ODDSEM', description: '2026 ODD SEMESTER' },
  { code: '2026EVESEM', description: '2026 EVEN SEMESTER' },
  { code: '2025ODDSEM', description: '2025 ODD SEMESTER' },
  { code: '2025EVESEM', description: '2025 EVEN SEMESTER' },
  { code: '2024ODDSEM', description: '2024 ODD SEMESTER' },
] as const satisfies readonly SemesterOption[]

export type SemesterCode = typeof semesters[number]['code']

export interface SubjectRecord {
  code: string
  description: string
  grade: string | null
  credit: number | null
  points: number | null
  minorSubject: boolean | null
}

type GradeCardResults = Partial<Record<SemesterCode, readonly SubjectRecord[]>>

// The supplied results have no minor subject classifications.
export const gradeCardResults: GradeCardResults = {
  '2026ODDSEM': [
    { code: 'CS003', description: 'SUMMER INTERNSHIP', grade: 'A', credit: 2, points: 9, minorSubject: null },
    { code: 'CS109', description: 'COMPUTER NETWORKS', grade: 'B+', credit: 3, points: 8, minorSubject: null },
    { code: 'CS120', description: 'DEEP LEARNING', grade: 'A', credit: 4, points: 9, minorSubject: null },
    { code: 'CS211', description: 'MINOR PROJECT-1', grade: 'B', credit: 2, points: 7, minorSubject: null },
    { code: 'CS212', description: 'COMPUTER NETWORKS LAB', grade: 'A+', credit: 1, points: 10, minorSubject: null },
    { code: 'CS215', description: 'ADVANCED PROGRAMMING LAB-2', grade: 'B+', credit: 3, points: 8, minorSubject: null },
    { code: 'CS224', description: 'DEEP LEARNING LAB', grade: 'A', credit: 3, points: 9, minorSubject: null },
    { code: 'CS301', description: 'PROMPT ENGINEERING AND GENERATIVE AI SYSTEMS', grade: 'B', credit: 1, points: 7, minorSubject: null },
    { code: 'HS301', description: 'CONCEPTS OF ECONOMICS', grade: 'A', credit: 4, points: 9, minorSubject: null },
    { code: 'MA106', description: 'PROBABILITY THEORY AND RANDOM PROCESSES', grade: 'B+', credit: 2, points: 8, minorSubject: null },
    { code: 'HS 201', description: 'LIFE SKILLS AND EFFECTIVE COMMUNICATION', grade: null, credit: null, points: null, minorSubject: null },
  ],
}
