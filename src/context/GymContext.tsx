import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  Badge,
  Language,
  LeaderboardEntry,
  MuscleGroup,
  PersonalRecord,
  Routine,
  Theme,
  User,
} from '../types/gym';
import { translations } from '../utils/i18n';
import {
  initialBadges,
  initialLeaderboard,
  initialPersonalRecords,
  initialRoutines,
  initialUser,
} from '../utils/mockData';

interface AddExercisePayload {
  routineId: string;
  name: string;
  muscleGroup: MuscleGroup;
  targetSets: number;
  targetReps: number;
  targetWeightKg: number;
}

interface GymContextType {
  user: User;
  routines: Routine[];
  personalRecords: PersonalRecord[];
  badges: Badge[];
  leaderboard: LeaderboardEntry[];
  theme: Theme;
  language: Language;
  toggleTheme: () => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
  completeRoutine: (routineId: string) => void;
  addExercise: (payload: AddExercisePayload) => void;
  deleteExercise: (routineId: string, exerciseId: string) => void;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

export function GymProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(initialUser);
  const [routines, setRoutines] = useState<Routine[]>(initialRoutines);
  const [personalRecords] = useState<PersonalRecord[]>(initialPersonalRecords);
  const [badges] = useState<Badge[]>(initialBadges);
  const [leaderboard] = useState<LeaderboardEntry[]>(initialLeaderboard);

  // Preferencias puramente de UI en localStorage
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('sf_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('sf_lang');
    return saved === 'en' || saved === 'es' ? saved : 'es';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sf_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sf_lang', language);
  }, [language]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const t = useCallback(
    (key: string) => translations[language][key] ?? key,
    [language]
  );

  const completeRoutine = useCallback((routineId: string) => {
    setRoutines((prev) =>
      prev.map((rt) => {
        if (rt.id !== routineId || rt.isCompleted) return rt;
        return {
          ...rt,
          isCompleted: true,
          exercises: rt.exercises.map((ex) => ({ ...ex, isCompleted: true })),
        };
      })
    );

    // Sumar XP y comprobar subida de nivel
    setUser((prev) => {
      const gainedXp = 150;
      const totalXp = prev.xp + gainedXp;
      const leveledUp = totalXp >= prev.xpToNextLevel;

      return {
        ...prev,
        xp: leveledUp ? totalXp - prev.xpToNextLevel : totalXp,
        level: leveledUp ? prev.level + 1 : prev.level,
        currentStreak: prev.currentStreak + 1,
        bestStreak: Math.max(prev.bestStreak, prev.currentStreak + 1),
      };
    });
  }, []);

  const addExercise = useCallback((payload: AddExercisePayload) => {
    setRoutines((prev) =>
      prev.map((rt) => {
        if (rt.id !== payload.routineId) return rt;
        return {
          ...rt,
          exercises: [
            ...rt.exercises,
            {
              id: `re_${Date.now()}`,
              exerciseId: `ex_${Date.now()}`,
              name: payload.name,
              muscleGroup: payload.muscleGroup,
              targetSets: payload.targetSets,
              targetReps: payload.targetReps,
              targetWeightKg: payload.targetWeightKg,
              isCompleted: false,
            },
          ],
        };
      })
    );
  }, []);

  const deleteExercise = useCallback((routineId: string, exerciseId: string) => {
    setRoutines((prev) =>
      prev.map((rt) => {
        if (rt.id !== routineId) return rt;
        return {
          ...rt,
          exercises: rt.exercises.filter((ex) => ex.id !== exerciseId),
        };
      })
    );
  }, []);

  return (
    <GymContext.Provider
      value={{
        user,
        routines,
        personalRecords,
        badges,
        leaderboard,
        theme,
        language,
        toggleTheme,
        toggleLanguage,
        t,
        completeRoutine,
        addExercise,
        deleteExercise,
      }}
    >
      {children}
    </GymContext.Provider>
  );
}

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) {
    throw new Error('useGym debe usarse dentro de un GymProvider');
  }
  return ctx;
}
