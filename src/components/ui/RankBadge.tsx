import type { Division } from '../../types/gym';

interface RankBadgeProps {
  division: Division;
}

const divisionStyles: Record<Division, string> = {
  Bronze: 'bg-amber-700/15 text-amber-700 border-amber-700/30 dark:text-amber-400 dark:border-amber-500/30',
  Silver: 'bg-slate-400/15 text-slate-600 border-slate-400/30 dark:text-slate-300 dark:border-slate-500/30',
  Gold: 'bg-yellow-400/15 text-yellow-700 border-yellow-500/40 dark:text-yellow-300 dark:border-yellow-400/40',
  Platinum: 'bg-sky-400/15 text-sky-700 border-sky-500/30 dark:text-sky-300 dark:border-sky-400/30',
  Diamond: 'bg-purple-500/15 text-purple-700 border-purple-500/30 dark:text-purple-300 dark:border-purple-400/30',
};

export function RankBadge({ division }: RankBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold tracking-wide ${divisionStyles[division]}`}
    >
      {division}
    </span>
  );
}
