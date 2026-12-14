export type Category = 'Mindset' | 'Fitness' | 'Self-care' | 'Finance' | 'Productivity';
export type Priority = 'High' | 'Medium' | 'Low';
export interface Habit { id: string; title: string; category: Category; frequency: number; createdAt: string; }
export interface Task { id: string; title: string; category: Category; priority: Priority; dueDate: string; dueTime: string; completed: boolean; habitId?: string; }
export type CyclePhase = 'Menstrual' | 'Follicular' | 'Ovulatory' | 'Luteal' | 'Prefer not to track';
export interface DailyCheckin { mood: string; sleepHours: number; cyclePhase?: CyclePhase; note: string; }
export interface PlannerState { habits: Habit[]; tasks: Task[]; monthlyGoal: string; checkIns: Record<string,string[]>; dailyCheckins: Record<string,DailyCheckin>; challengeDates: string[]; challengeActive: boolean; zodiacSign: string; }
