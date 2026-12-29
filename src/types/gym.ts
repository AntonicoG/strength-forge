export type Language = 'es' | 'en';
export type Theme = 'dark' | 'light';

export type Division = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export type MuscleGroup = 'Pecho' | 'Espalda' | 'Piernas' | 'Hombros' | 'Brazos' | 'Core';

export interface User {
  id: string;
  username: string;
  email: string;
  avatarInitials: string;
  xp: number;
  level: number;
  xpToNextLevel: number;
  currentStreak: number;
  bestStreak: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  category: 'Compuesto' | 'Aislamiento';
}

export interface RoutineExercise {
  id: string;
  exerciseId: string;
  name: string;
  muscleGroup: MuscleGroup;
  targetSets: number;
  targetReps: number;
  targetWeightKg: number;
  isCompleted: boolean;
  isNewPR?: boolean;
}

export interface Routine {
  id: string;
  dayOfWeek: number; // 1 = Lunes ... 7 = Domingo
  dayNameEs: string;
  dayNameEn: string;
  title: string;
  isCompleted: boolean;
  exercises: RoutineExercise[];
}

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  bestWeightKg: number;
  division: Division;
  achievedAt: string;
  nextDivisionKg: number;
}

export interface Badge {
  id: string;
  code: string;
  nameEs: string;
  nameEn: string;
  descriptionEs: string;
  descriptionEn: string;
  icon: string;
  xpReward: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  username: string;
  level: number;
  division: Division;
  monthlyVolumeKg: number;
  streakDays: number;
  benchPressPrKg: number;
  isCurrentUser?: boolean;
}

export type LeaderboardFilter = 'volume' | 'streak' | 'bench';
