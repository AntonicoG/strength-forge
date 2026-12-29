import { NavLink, Outlet } from 'react-router-dom';
import { useGym } from '../../context/GymContext';
import { ForgeLogo } from '../ui/ForgeLogo';

export function AppLayout() {
  const { user, theme, language, toggleTheme, toggleLanguage, t } = useGym();

  const xpPercent = Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100));

  const navItems = [
    { to: '/', label: t('nav_dashboard'), icon: '⚡' },
    { to: '/planner', label: t('nav_planner'), icon: '📅' },
    { to: '/gamification', label: t('nav_gamification'), icon: '🏆' },
    { to: '/leaderboard', label: t('nav_leaderboard'), icon: '📊' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 transition-colors duration-200 dark:bg-[#0B0F17] dark:text-slate-100">
      <div className="flex min-h-screen w-full">
        {/* SIDEBAR FIJA (Solo PC / Escritorio) */}
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between border-r border-slate-200 bg-white p-5 dark:border-slate-800/80 dark:bg-[#111827]">
          <div className="space-y-8">
            <ForgeLogo />

            <nav className="space-y-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white'
                    }`
                  }
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Tarjeta compacta de Nivel / XP / Racha + Controles */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F17]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-bold text-white">
                  {user.avatarInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{user.username}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('level')} {user.level} · 🔥 {user.currentStreak} {t('days')}
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>{user.xp} XP</span>
                  <span>{user.xpToNextLevel} XP</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold transition hover:border-orange-500/50 dark:border-slate-800 dark:bg-[#0B0F17]"
              >
                <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
                <span>{theme === 'dark' ? t('light_mode') : t('dark_mode')}</span>
              </button>

              <button
                onClick={toggleLanguage}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold tracking-wide transition hover:border-orange-500/50 dark:border-slate-800 dark:bg-[#0B0F17]"
              >
                {language === 'es' ? 'ES | EN' : 'EN | ES'}
              </button>
            </div>
          </div>
        </aside>

        {/* CONTENEDOR PRINCIPAL FLUIDO (100% del ancho disponible) */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header superior solo en móvil/tablet */}
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#111827]/90">
            <ForgeLogo />
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
              >
                {language.toUpperCase()}
              </button>
              <button
                onClick={toggleTheme}
                className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            </div>
          </header>

          {/* Área de páginas (Full-width con padding cómodo) */}
          <main className="w-full flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 lg:pb-8">
            <Outlet />
          </main>
        </div>
      </div>

      {/* BARRA INFERIOR (Solo móvil/tablet) */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 py-2 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#111827]/95">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                isActive
                  ? 'text-orange-500'
                  : 'text-slate-500 dark:text-slate-400'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
