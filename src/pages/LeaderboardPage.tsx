import { useMemo, useState } from 'react';
import { useGym } from '../context/GymContext';
import type { LeaderboardFilter } from '../types/gym';
import { RankBadge } from '../components/ui/RankBadge';

export function LeaderboardPage() {
  const { leaderboard, t } = useGym();
  const [filter, setFilter] = useState<LeaderboardFilter>('volume');

  const sortedEntries = useMemo(() => {
    const copy = [...leaderboard];
    if (filter === 'volume') copy.sort((a, b) => b.monthlyVolumeKg - a.monthlyVolumeKg);
    if (filter === 'streak') copy.sort((a, b) => b.streakDays - a.streakDays);
    if (filter === 'bench') copy.sort((a, b) => b.benchPressPrKg - a.benchPressPrKg);
    return copy.map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [leaderboard, filter]);

  const filters: { id: LeaderboardFilter; label: string }[] = [
    { id: 'volume', label: t('filter_volume') },
    { id: 'streak', label: t('filter_streak') },
    { id: 'bench', label: t('filter_bench') },
  ];

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {t('leaderboard_title')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('leaderboard_subtitle')}
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
              filter === f.id
                ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'border-slate-200 bg-white text-slate-600 hover:border-orange-500/40 dark:border-slate-800 dark:bg-[#141B29] dark:text-slate-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Tabla responsive a ancho completo */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141B29]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-[#0B0F17] dark:text-slate-400">
            <tr>
              <th className="px-6 py-4">{t('col_rank')}</th>
              <th className="px-6 py-4">{t('col_athlete')}</th>
              <th className="px-6 py-4">{t('col_division')}</th>
              <th className="px-6 py-4 text-right">{t('col_score')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {sortedEntries.map((entry) => (
              <tr
                key={entry.id}
                className={entry.isCurrentUser ? 'bg-orange-500/5' : ''}
              >
                <td className="px-6 py-4 font-extrabold">#{entry.rank}</td>
                <td className="px-6 py-4">
                  <span className="font-bold">{entry.username}</span>
                  <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                    Lvl {entry.level}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <RankBadge division={entry.division} />
                </td>
                <td className="px-6 py-4 text-right font-extrabold">
                  {filter === 'volume' && `${entry.monthlyVolumeKg.toLocaleString()} kg`}
                  {filter === 'streak' && `🔥 ${entry.streakDays} ${t('days')}`}
                  {filter === 'bench' && `${entry.benchPressPrKg} kg`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
