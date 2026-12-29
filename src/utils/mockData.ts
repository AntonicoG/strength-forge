import type { Badge, LeaderboardEntry, PersonalRecord, Routine, User } from '../types/gym';

export const initialUser: User = {
  id: 'usr_1',
  username: 'AntonicoG',
  email: 'antonio@strengthforge.app',
  avatarInitials: 'AG',
  xp: 1450,
  level: 6,
  xpToNextLevel: 2000,
  currentStreak: 12,
  bestStreak: 21,
};

export const initialRoutines: Routine[] = [
  {
    id: 'rt_1',
    dayOfWeek: 1,
    dayNameEs: 'Lunes',
    dayNameEn: 'Monday',
    title: 'Pecho y Tríceps',
    isCompleted: true,
    exercises: [
      { id: 're_1', exerciseId: 'ex_bench', name: 'Press de Banca', muscleGroup: 'Pecho', targetSets: 4, targetReps: 8, targetWeightKg: 80, isCompleted: true, isNewPR: true },
      { id: 're_2', exerciseId: 'ex_incline', name: 'Press Inclinado Mancuernas', muscleGroup: 'Pecho', targetSets: 3, targetReps: 10, targetWeightKg: 30, isCompleted: true },
      { id: 're_3', exerciseId: 'ex_triceps', name: 'Fondos en Paralelas', muscleGroup: 'Brazos', targetSets: 3, targetReps: 12, targetWeightKg: 15, isCompleted: true },
    ],
  },
  {
    id: 'rt_2',
    dayOfWeek: 2,
    dayNameEs: 'Martes',
    dayNameEn: 'Tuesday',
    title: 'Espalda y Bíceps',
    isCompleted: false,
    exercises: [
      { id: 're_4', exerciseId: 'ex_deadlift', name: 'Peso Muerto', muscleGroup: 'Espalda', targetSets: 4, targetReps: 5, targetWeightKg: 120, isCompleted: false },
      { id: 're_5', exerciseId: 'ex_pullups', name: 'Dominadas Lastradas', muscleGroup: 'Espalda', targetSets: 4, targetReps: 8, targetWeightKg: 10, isCompleted: false },
      { id: 're_6', exerciseId: 'ex_curl', name: 'Curl Barra Z', muscleGroup: 'Brazos', targetSets: 3, targetReps: 12, targetWeightKg: 32.5, isCompleted: false },
    ],
  },
  {
    id: 'rt_3',
    dayOfWeek: 3,
    dayNameEs: 'Miércoles',
    dayNameEn: 'Wednesday',
    title: 'Descanso Activo / Core',
    isCompleted: false,
    exercises: [
      { id: 're_7', exerciseId: 'ex_plank', name: 'Plancha Abdominal', muscleGroup: 'Core', targetSets: 3, targetReps: 60, targetWeightKg: 0, isCompleted: false },
    ],
  },
  {
    id: 'rt_4',
    dayOfWeek: 4,
    dayNameEs: 'Jueves',
    dayNameEn: 'Thursday',
    title: 'Pierna Completa',
    isCompleted: false,
    exercises: [
      { id: 're_8', exerciseId: 'ex_squat', name: 'Sentadilla Trasera', muscleGroup: 'Piernas', targetSets: 4, targetReps: 6, targetWeightKg: 105, isCompleted: false },
      { id: 're_9', exerciseId: 'ex_rdl', name: 'Peso Muerto Rumano', muscleGroup: 'Piernas', targetSets: 3, targetReps: 10, targetWeightKg: 85, isCompleted: false },
    ],
  },
  {
    id: 'rt_5',
    dayOfWeek: 5,
    dayNameEs: 'Viernes',
    dayNameEn: 'Friday',
    title: 'Hombro y Torso',
    isCompleted: false,
    exercises: [
      { id: 're_10', exerciseId: 'ex_ohp', name: 'Press Militar', muscleGroup: 'Hombros', targetSets: 4, targetReps: 8, targetWeightKg: 52.5, isCompleted: false },
      { id: 're_11', exerciseId: 'ex_latraise', name: 'Elevaciones Laterales', muscleGroup: 'Hombros', targetSets: 4, targetReps: 15, targetWeightKg: 12, isCompleted: false },
    ],
  },
];

export const initialPersonalRecords: PersonalRecord[] = [
  { id: 'pr_1', exerciseId: 'ex_bench', exerciseName: 'Press de Banca', bestWeightKg: 80, division: 'Gold', achievedAt: '2026-12-28', nextDivisionKg: 100 },
  { id: 'pr_2', exerciseId: 'ex_squat', exerciseName: 'Sentadilla Trasera', bestWeightKg: 105, division: 'Platinum', achievedAt: '2026-12-20', nextDivisionKg: 130 },
  { id: 'pr_3', exerciseId: 'ex_deadlift', exerciseName: 'Peso Muerto', bestWeightKg: 120, division: 'Silver', achievedAt: '2026-12-15', nextDivisionKg: 140 },
  { id: 'pr_4', exerciseId: 'ex_ohp', exerciseName: 'Press Militar', bestWeightKg: 52.5, division: 'Bronze', achievedAt: '2026-12-10', nextDivisionKg: 60 },
];

export const initialBadges: Badge[] = [
  {
    id: 'bd_1',
    code: 'first_streak',
    nameEs: 'Chispa Inicial',
    nameEn: 'First Spark',
    descriptionEs: 'Mantén una racha de 7 días consecutivos.',
    descriptionEn: 'Maintain a 7-day workout streak.',
    icon: '🔥',
    xpReward: 200,
    unlocked: true,
    unlockedAt: '2026-12-22',
  },
  {
    id: 'bd_2',
    code: 'club_100kg',
    nameEs: 'Club de los 100kg',
    nameEn: '100kg Club',
    descriptionEs: 'Levanta 100 kg o más en un ejercicio compuesto.',
    descriptionEn: 'Lift 100 kg or more on a compound exercise.',
    icon: '🏋️',
    xpReward: 350,
    unlocked: true,
    unlockedAt: '2026-12-20',
  },
  {
    id: 'bd_3',
    code: 'pr_hunter',
    nameEs: 'Cazador de PRs',
    nameEn: 'PR Hunter',
    descriptionEs: 'Supera 3 marcas personales en un mismo mes.',
    descriptionEn: 'Break 3 personal records in a single month.',
    icon: '⚡',
    xpReward: 300,
    unlocked: true,
    unlockedAt: '2026-12-28',
  },
  {
    id: 'bd_4',
    code: 'iron_month',
    nameEs: 'Mes de Hierro',
    nameEn: 'Iron Month',
    descriptionEs: 'Completa 30 días de racha sin fallar.',
    descriptionEn: 'Reach a 30-day streak without missing a session.',
    icon: '🛡️',
    xpReward: 600,
    unlocked: false,
  },
];

export const initialLeaderboard: LeaderboardEntry[] = [
  { id: 'lb_1', rank: 1, username: 'ValeriaLift', level: 9, division: 'Diamond', monthlyVolumeKg: 48200, streakDays: 29, benchPressPrKg: 65 },
  { id: 'lb_2', rank: 2, username: 'MarcosTitan', level: 8, division: 'Platinum', monthlyVolumeKg: 42150, streakDays: 18, benchPressPrKg: 110 },
  { id: 'lb_3', rank: 3, username: 'AntonicoG', level: 6, division: 'Gold', monthlyVolumeKg: 35480, streakDays: 12, benchPressPrKg: 80, isCurrentUser: true },
  { id: 'lb_4', rank: 4, username: 'ElenaCore', level: 6, division: 'Gold', monthlyVolumeKg: 31900, streakDays: 15, benchPressPrKg: 55 },
  { id: 'lb_5', rank: 5, username: 'JaviIron', level: 5, division: 'Silver', monthlyVolumeKg: 27400, streakDays: 9, benchPressPrKg: 92.5 },
];
