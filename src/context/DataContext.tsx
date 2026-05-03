'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Notice, ExamPopup, Settings, Timetable, QuizResult } from '@/types';

interface DataContextType {
  notices: Notice[];
  addNotice: (notice: Notice) => void;
  deleteNotice: (id: string) => void;
  popup: ExamPopup;
  updatePopup: (popup: ExamPopup) => void;
  settings: Settings;
  updateSettings: (settings: Settings) => void;
  timetable: Timetable;
  updateTimetable: (timetable: Timetable) => void;
  quizResults: QuizResult[];
  updateQuizResults: (results: QuizResult[]) => void;
}

const DEFAULT_NOTICES: Notice[] = [
  { id: '1', title: 'Classes IX & XI Date sheet - Annual Examination 2025-26', date: '05 Feb 2026', type: 'News', targetAudience: 'All' },
  { id: '2', title: 'Classes Nursery, LKG & UKG Date sheet - Annual Examination 2025-26', date: '05 Feb 2026', type: 'News', targetAudience: 'All' },
  { id: '3', title: 'Classes I–V Date sheet - Annual Examination 2025-26', date: '03 Feb 2026', type: 'News', targetAudience: 'All Students' },
  { id: '4', title: 'KINDERGARTEN NEWSLETTER', date: '21 Nov 2025', type: 'News', targetAudience: 'Class 11' }
];

const DEFAULT_POPUP: ExamPopup = {
  enabled: true,
  title: 'Exam Timetable Available',
  body: 'The annual examination timetable for all classes has been published in the communication section.'
};

const DEFAULT_SETTINGS: Settings = {
  coachingName: 'S.S. Classes',
  academicSession: '2025-2026'
};

const DEFAULT_TIMETABLE: Timetable = {
  id: '1',
  classSection: '12-A',
  slots: [
    // Monday
    { id: '1', day: 'Monday', subject: 'Mathematics', startTime: '09:00', endTime: '10:30', classroom: 'Room 101', teacher: 'Mr. Sharma' },
    { id: '2', day: 'Monday', subject: 'Physics', startTime: '10:45', endTime: '12:15', classroom: 'Room 101', teacher: 'Dr. Verma' },
    { id: '3', day: 'Monday', subject: 'Chemistry', startTime: '13:15', endTime: '14:45', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    
    // Tuesday
    { id: '4', day: 'Tuesday', subject: 'Physics', startTime: '09:00', endTime: '10:30', classroom: 'Room 101', teacher: 'Dr. Verma' },
    { id: '5', day: 'Tuesday', subject: 'Chemistry', startTime: '10:45', endTime: '12:15', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    { id: '6', day: 'Tuesday', subject: 'Mathematics', startTime: '13:15', endTime: '14:45', classroom: 'Room 101', teacher: 'Mr. Sharma' },
    
    // Wednesday
    { id: '7', day: 'Wednesday', subject: 'Chemistry', startTime: '09:00', endTime: '10:30', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    { id: '8', day: 'Wednesday', subject: 'Mathematics', startTime: '10:45', endTime: '12:15', classroom: 'Room 101', teacher: 'Mr. Sharma' },
    { id: '9', day: 'Wednesday', subject: 'Physics', startTime: '13:15', endTime: '14:45', classroom: 'Room 101', teacher: 'Dr. Verma' },
    
    // Thursday
    { id: '10', day: 'Thursday', subject: 'Mathematics', startTime: '09:00', endTime: '10:30', classroom: 'Room 101', teacher: 'Mr. Sharma' },
    { id: '11', day: 'Thursday', subject: 'Chemistry', startTime: '10:45', endTime: '12:15', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    { id: '12', day: 'Thursday', subject: 'Physics', startTime: '13:15', endTime: '14:45', classroom: 'Room 101', teacher: 'Dr. Verma' },
    
    // Friday
    { id: '13', day: 'Friday', subject: 'Physics', startTime: '09:00', endTime: '10:30', classroom: 'Room 101', teacher: 'Dr. Verma' },
    { id: '14', day: 'Friday', subject: 'Mathematics', startTime: '10:45', endTime: '12:15', classroom: 'Room 101', teacher: 'Mr. Sharma' },
    { id: '15', day: 'Friday', subject: 'Chemistry', startTime: '13:15', endTime: '14:45', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    
    // Saturday
    { id: '16', day: 'Saturday', subject: 'Chemistry', startTime: '09:00', endTime: '10:30', classroom: 'Lab 1', teacher: 'Ms. Gupta' },
    { id: '17', day: 'Saturday', subject: 'Physics', startTime: '10:45', endTime: '12:15', classroom: 'Room 101', teacher: 'Dr. Verma' },
    { id: '18', day: 'Saturday', subject: 'Mathematics', startTime: '13:15', endTime: '14:45', classroom: 'Room 101', teacher: 'Mr. Sharma' },
  ]
};

const DEFAULT_QUIZ_RESULTS: QuizResult[] = [
  { id: '1', subject: 'Mathematics', title: 'Calculus - Limits & Continuity', date: '15 Apr 2026', totalMarks: 50, marksObtained: 46, percentage: 92, status: 'Passed', rank: 1 },
  { id: '2', subject: 'Physics', title: 'Electromagnetism Quiz', date: '12 Apr 2026', totalMarks: 40, marksObtained: 31, percentage: 78, status: 'Passed', rank: 4 },
  { id: '3', subject: 'Chemistry', title: 'Organic Chemistry - Hydrocarbons', date: '10 Apr 2026', totalMarks: 50, marksObtained: 24, percentage: 48, status: 'Failed', rank: 18 },
  { id: '4', subject: 'English', title: 'Literature - Poetry Analysis', date: '08 Apr 2026', totalMarks: 40, marksObtained: 35, percentage: 88, status: 'Passed', rank: 2 },
  { id: '5', subject: 'Computer Science', title: 'Data Structures - Arrays', date: '05 Apr 2026', totalMarks: 60, marksObtained: 38, percentage: 63, status: 'Passed', rank: 9 },
  { id: '6', subject: 'Biology', title: 'Cell Structure Rapid Test', date: '02 Apr 2026', totalMarks: 30, marksObtained: 12, percentage: 40, status: 'Failed', rank: 22 },
];

const DataContext = createContext<DataContextType | undefined>(undefined);

const getStoredValue = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;

  const savedValue = localStorage.getItem(key);
  return savedValue ? JSON.parse(savedValue) : fallback;
};

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [notices, setNotices] = useState<Notice[]>(() => getStoredValue('coaching_notices', DEFAULT_NOTICES));
  const [popup, setPopup] = useState<ExamPopup>(() => getStoredValue('coaching_popup', DEFAULT_POPUP));
  const [settings, setSettings] = useState<Settings>(() => getStoredValue('coaching_settings', DEFAULT_SETTINGS));
  const [timetable, setTimetable] = useState<Timetable>(() => getStoredValue('coaching_timetable', DEFAULT_TIMETABLE));
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() => getStoredValue('coaching_quiz_results', DEFAULT_QUIZ_RESULTS));

  const addNotice = (notice: Notice) => {
    const updated = [notice, ...notices];
    setNotices(updated);
    localStorage.setItem('coaching_notices', JSON.stringify(updated));
  };

  const deleteNotice = (id: string) => {
    const updated = notices.filter(n => n.id !== id);
    setNotices(updated);
    localStorage.setItem('coaching_notices', JSON.stringify(updated));
  };

  const updatePopup = (newPopup: ExamPopup) => {
    setPopup(newPopup);
    localStorage.setItem('coaching_popup', JSON.stringify(newPopup));
  };

  const updateSettings = (newSettings: Settings) => {
    setSettings(newSettings);
    localStorage.setItem('coaching_settings', JSON.stringify(newSettings));
  };

  const updateTimetable = (newTimetable: Timetable) => {
    setTimetable(newTimetable);
    localStorage.setItem('coaching_timetable', JSON.stringify(newTimetable));
  };

  const updateQuizResults = (newResults: QuizResult[]) => {
    setQuizResults(newResults);
    localStorage.setItem('coaching_quiz_results', JSON.stringify(newResults));
  };

  return (
    <DataContext.Provider value={{ notices, addNotice, deleteNotice, popup, updatePopup, settings, updateSettings, timetable, updateTimetable, quizResults, updateQuizResults }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
