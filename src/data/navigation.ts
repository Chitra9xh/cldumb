export const paths = {
  home: '/',
  password: '/password',
  dashboard: '/dashboard',
  gradeCard: '/student-grade-card',
} as const

export const dashboardLabel = 'View My Dashboard'

export interface Subsection {
  label: string
  path?: string
  available?: boolean
}

export interface Section {
  label: string
  items: Subsection[]
}

export const sections: Section[] = [
  {
    label: 'Feed Back',
    items: [{ label: 'Faculty FeedBack' }],
  },
  {
    label: 'Student Information',
    items: [
      { label: 'Student Medical Info' },
      { label: 'My Personal Information' },
    ],
  },
  {
    label: 'Academic Detail',
    items: [
      { label: 'No Dues Status' },
      { label: 'Student Fee Ledger' },
      { label: 'Fee Demand Report' },
      { label: 'Pay Academic Fee' },
      { label: 'Hostel Allocation Details' },
    ],
  },
  {
    label: 'Registration',
    items: [
      { label: 'Subject Pre Registration' },
      { label: 'Summer Subject Registration' },
      { label: 'GIP Subject Registration' },
      { label: 'Registration Slip' },
      { label: 'Subject Choice Print' },
    ],
  },
  {
    label: 'Teaching Load and Attendance',
    items: [
      { label: 'My Class Attendance by Student' },
      { label: 'Registered Subjects of Student With Faculty' },
    ],
  },
  {
    label: 'Examination Detail',
    items: [
      { label: 'View Event Subject Marks By Student' },
      { label: 'Student Grade Card', path: paths.gradeCard, available: false },
      { label: "Student's Result" },
      { label: 'Provision Certificate Acceptance' },
    ],
  },
  {
    label: 'MOOC Subjects',
    items: [
      { label: 'Subject Preference' },
      { label: 'Subject Status' },
    ],
  },
]
