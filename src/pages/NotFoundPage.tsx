import { Link } from 'react-router-dom';
import { useGym } from '../context/GymContext';

export function NotFoundPage() {
  const { t } = useGym();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-7xl font-extrabold text-orange-500">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">{t('not_found_title')}</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
        {t('not_found_desc')}
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
      >
        {t('back_home')}
      </Link>
    </div>
  );
}
