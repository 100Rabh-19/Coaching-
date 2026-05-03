export type Role = 'student' | 'semi_admin' | 'super_admin';

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  classSection?: string; // e.g., '12-D' (for student) or assigned class (for teacher/admin)
  subject?: string;
  admissionNo?: string;
  mobile?: string;
  feePaid?: boolean;
}

export interface Notice {
  id: string;
  title: string;
  date: string; // ISO or formatted
  type: 'News' | 'Circular' | 'Important';
  targetAudience?: string; // 'All', 'All Students', 'Class 11', 'Class 12', 'Teachers'
}

export interface ExamPopup {
  enabled: boolean;
  title: string;
  body: string;
}

export interface Settings {
  coachingName: string;
  academicSession: string;
}

export interface TimeSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  subject: string;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  classroom?: string;
  teacher?: string;
}

export interface Timetable {
  id: string;
  classSection: string;
  slots: TimeSlot[];
}

export interface QuizResult {
  id: string;
  subject: string;
  title: string;
  date: string;
  totalMarks: number;
  marksObtained: number;
  percentage: number;
  status: 'Passed' | 'Failed';
  rank?: number;
}

