import { useGym } from '../context/GymContext';
import { RankBadge } from '../components/ui/RankBadge';

export function GamificationPage() {
  const { personalRecords, badges, language, t } = useGym();

  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {t('gamification_title')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('gamification_subtitle')}
        </p>
      </div>

      {/* Divisiones por ejercicio */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold">{t('exercise_divisions')}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {personalRecords.map((pr) => {
            const pct = Math.min(100, Math.round((pr.bestWeightKg / pr.nextDivisionKg) * 100));
            return (
              <div
                key={pr.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141B29]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold">{pr.exerciseName}</h3>
                  <RankBadge division={pr.division} />
                </div>
                <p className="mt-3 text-3xl font-extrabold">
                  {pr.bestWeightKg} <span className="text-sm font-semibold text-slate-400">kg</span>
                </p>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <span>PR Actual</span>
                    <span>Siguiente: {pr.nextDivisionKg} kg</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insignias */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold">{t('badges_title')}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {badges.map((bd) => (
            <div
              key={bd.id}
              className={`rounded-2xl border p-5 transition ${
                bd.unlocked
                  ? 'border-orange-500/30 bg-white dark:bg-[#141B29]'
                  : 'border-slate-200 bg-slate-100/60 opacity-65 dark:border-slate-800 dark:bg-[#0B0F17]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{bd.icon}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    bd.unlocked
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {bd.unlocked ? t('unlocked') : t('locked')}
                </span>
              </div>
              <h3 className="mt-3 font-extrabold">
                {language === 'es' ? bd.nameEs : bd.nameEn}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {language === 'es' ? bd.descriptionEs : bd.descriptionEn}
              </p>
              <p className="mt-3 text-xs font-bold text-orange-500">+{bd.xpReward} XP</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
