import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useGym } from '../context/GymContext';
import { RankBadge } from '../components/ui/RankBadge';

export function DashboardPage() {
  const { user, routines, personalRecords, leaderboard, language, t, completeRoutine } = useGym();

  const todayRoutine = useMemo(
    () => routines.find((r) => !r.isCompleted) ?? routines[0],
    [routines]
  );

  const monthlyVolume = useMemo(() => {
    const me = leaderboard.find((e) => e.isCurrentUser);
    return me ? me.monthlyVolumeKg : 35480;
  }, [leaderboard]);

  const topThree = useMemo(() => leaderboard.slice(0, 3), [leaderboard]);

  const xpPercent = Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100));

  return (
    <div className="w-full space-y-6">
      {/* Cabecera */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t('welcome_back')}, <span className="text-orange-500">{user.username}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('dashboard_subtitle')}
          </p>
        </div>
        <Link
          to="/planner"
          className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
        >
          + {t('add_exercise')}
        </Link>
      </div>

      {/* Tarjetas de estadísticas (Full-width 4 columnas en PC) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141B29]">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('level')}
          </p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-orange-500">Lvl {user.level}</span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {user.xp} / {user.xpToNextLevel} XP
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141B29]">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('streak')}
          </p>
          <p className="mt-2 text-3xl font-extrabold">
            🔥 {user.currentStreak}{' '}
            <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
              {t('days')}
            </span>
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Best: {user.bestStreak} {t('days')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141B29]">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('monthly_volume')}
          </p>
          <p className="mt-2 text-3xl font-extrabold">
            {monthlyVolume.toLocaleString()} <span className="text-base font-semibold text-slate-400">kg</span>
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-500">+12% vs mes anterior</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141B29]">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('personal_records')}
          </p>
          <p className="mt-2 text-3xl font-extrabold">{personalRecords.length}</p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Top: {personalRecords[0]?.exerciseName} ({personalRecords[0]?.bestWeightKg} kg)
          </p>
        </div>
      </div>

      {/* Grid principal: Rutina de hoy (2/3) + Leaderboard Top 3 (1/3) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#141B29]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                {t('today_workout')} · {language === 'es' ? todayRoutine.dayNameEs : todayRoutine.dayNameEn}
              </span>
              <h2 className="mt-1 text-xl font-extrabold">{todayRoutine.title}</h2>
            </div>

            <button
              onClick={() => completeRoutine(todayRoutine.id)}
              disabled={todayRoutine.isCompleted}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                todayRoutine.isCompleted
                  ? 'cursor-default bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:bg-orange-600'
              }`}
            >
              {todayRoutine.isCompleted ? `✓ ${t('completed')}` : t('mark_completed')}
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
            {todayRoutine.exercises.map((ex) => (
              <div key={ex.id} className="flex items-center justify-between py-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{ex.name}</p>
                    {ex.isNewPR && (
                      <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                        NEW PR
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{ex.muscleGroup}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">
                    {ex.targetSets} × {ex.targetReps} @ {ex.targetWeightKg} kg
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {ex.isCompleted ? '✓ Done' : 'Pendiente'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 3 Ranking */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#141B29]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
            <h2 className="text-lg font-extrabold">{t('top_leaderboard')}</h2>
            <Link to="/leaderboard" className="text-xs font-bold text-orange-500 hover:underline">
              {t('view_all')} →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {topThree.map((entry) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between rounded-xl border p-3.5 ${
                  entry.isCurrentUser
                    ? 'border-orange-500/40 bg-orange-500/5'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0B0F17]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-sm font-extrabold dark:bg-slate-800">
                    #{entry.rank}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{entry.username}</p>
                    <RankBadge division={entry.division} />
                  </div>
                </div>
                <p className="text-sm font-extrabold">{entry.monthlyVolumeKg.toLocaleString()} kg</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
