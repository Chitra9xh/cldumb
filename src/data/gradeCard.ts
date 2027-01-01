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
  grade: string
  credit: number
  points: number
  minorSubject: boolean | null
}

type GradeCardResults = Partial<Record<SemesterCode, readonly SubjectRecord[]>>

// The supplied results have no minor subject classifications.
export const gradeCardResults: GradeCardResults = {
  '2026ODDSEM': [
    { code: 'DE101', description: 'DESIGN WORKSHOP', grade: 'A', credit: 2, points: 9, minorSubject: null },
    { code: 'DE102', description: 'STATISTICS', grade: 'B+', credit: 3, points: 8, minorSubject: null },
    { code: 'DE103', description: 'PROGRAMMING FUNDAMENTALS', grade: 'A', credit: 4, points: 9, minorSubject: null },
    { code: 'DE104', description: 'TECHNICAL WRITING', grade: 'B', credit: 2, points: 7, minorSubject: null },
    { code: 'DE105', description: 'APPLIED COMPUTING LAB', grade: 'A+', credit: 1, points: 10, minorSubject: null },
    { code: 'DE106', description: 'DIGITAL LOGIC', grade: 'B+', credit: 3, points: 8, minorSubject: null },
    { code: 'DE107', description: 'ENGINEERING SCIENCE', grade: 'A', credit: 3, points: 9, minorSubject: null },
    { code: 'DE108', description: 'PROJECT LAB', grade: 'B', credit: 1, points: 7, minorSubject: null },
    { code: 'DE109', description: 'DISCRETE STRUCTURES', grade: 'A', credit: 4, points: 9, minorSubject: null },
    { code: 'DE110', description: 'ENVIRONMENTAL STUDIES', grade: 'B+', credit: 2, points: 8, minorSubject: null },
  ],
}
