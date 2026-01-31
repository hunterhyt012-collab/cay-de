export interface User {
  id: string;
  name: string;
  avatar: string;
  streak: number;
  xp: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface QuizSet {
  id: string;
  title: string;
  subject: string;
  description: string;
  questions: Question[];
  author: string;
  rating: number; // 0-5
  attempts: number;
  isPublic: boolean;
  lastReviewDate?: string; // For spaced repetition
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ExamResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  date: string;
  timeTaken: number; // seconds
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LIBRARY = 'LIBRARY',
  PRACTICE = 'PRACTICE',
  PROGRESS = 'PROGRESS',
  CREATE = 'CREATE'
}
