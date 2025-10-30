export type TaskCategory = 'drill' | 'listening' | 'grammar' | 'reading' | 'practice' | 'review';

export type Task = {
  id: string;
  description: string;
  category: TaskCategory;
};

export type StudyDay = {
  date: string; // ISO string 'YYYY-MM-DD'
  dayOfWeek: string;
  dayNumber: number;
  tasks: Task[];
};

export type StudyPlan = StudyDay[];
