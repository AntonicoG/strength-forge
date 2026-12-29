import { useState } from 'react';
import type { FormEvent } from 'react';
import { useGym } from '../context/GymContext';
import type { MuscleGroup } from '../types/gym';

const muscleGroups: MuscleGroup[] = ['Pecho', 'Espalda', 'Piernas', 'Hombros', 'Brazos', 'Core'];

export function PlannerPage() {
  const { routines, language, t, addExercise, deleteExercise, completeRoutine } = useGym();
  const [selectedDayId, setSelectedDayId] = useState<string>(routines[0]?.id ?? '');

  // Estado del formulario controlado
  const [name, setName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>('Pecho');
  const [sets, setSets] = useState('4');
  const [reps, setReps] = useState('8');
  const [weight, setWeight] = useState('60');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const activeRoutine = routines.find((r) => r.id === selectedDayId) ?? routines[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!name.trim()) {
      setError('Introduce el nombre del ejercicio.');
      return;
    }

    const parsedSets = Number(sets);
    const parsedReps = Number(reps);
    const parsedWeight = Number(weight);

    if (parsedSets <= 0 || parsedReps <= 0 || parsedWeight < 0) {
      setError('Series y repeticiones deben ser mayores que 0.');
      return;
    }

    addExercise({
      routineId: activeRoutine.id,
      name: name.trim(),
      muscleGroup,
      targetSets: parsedSets,
      targetReps: parsedReps,
      targetWeightKg: parsedWeight,
    });

    setName('');
    setSuccessMsg('Ejercicio añadido correctamente.');
    setTimeout(() => setSuccessMsg(''), 2500);
  };

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t('planner_title')}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('planner_subtitle')}</p>
      </div>

      {/* Selector de días */}
      <div className="flex flex-wrap gap-2">
        {routines.map((rt) => (
          <button
            key={rt.id}
            onClick={() => setSelectedDayId(rt.id)}
            className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
              rt.id === activeRoutine.id
                ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'border-slate-200 bg-white text-slate-600 hover:border-orange-500/40 dark:border-slate-800 dark:bg-[#141B29] dark:text-slate-300'
            }`}
          >
            {language === 'es' ? rt.dayNameEs : rt.dayNameEn}
            {rt.isCompleted && <span className="ml-1.5">✓</span>}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Lista de ejercicios del día */}
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#141B29]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-xl font-extrabold">{activeRoutine.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeRoutine.exercises.length} {t('exercises')}
              </p>
            </div>
            <button
              onClick={() => completeRoutine(activeRoutine.id)}
              disabled={activeRoutine.isCompleted}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeRoutine.isCompleted
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              {activeRoutine.isCompleted ? `✓ ${t('completed')}` : t('mark_completed')}
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {activeRoutine.exercises.map((ex) => (
              <div
                key={ex.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F17]"
              >
                <div>
                  <p className="font-bold">{ex.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{ex.muscleGroup}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-extrabold">
                    {ex.targetSets} × {ex.targetReps} @ {ex.targetWeightKg} kg
                  </span>
                  <button
                    onClick={() => deleteExercise(activeRoutine.id, ex.id)}
                    className="rounded-lg border border-red-500/30 px-2.5 py-1 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
                  >
                    {t('delete')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formulario controlado */}
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-[#141B29]"
        >
          <h3 className="text-lg font-extrabold">{t('add_exercise')}</h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('exercise_name')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Press Militar"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-[#0B0F17]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('muscle_group')}
            </label>
            <select
              value={muscleGroup}
              onChange={(e) => setMuscleGroup(e.target.value as MuscleGroup)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-[#0B0F17]"
            >
              {muscleGroups.map((mg) => (
                <option key={mg} value={mg}>
                  {mg}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t('sets')}
              </label>
              <input
                type="number"
                min="1"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-[#0B0F17]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t('reps')}
              </label>
              <input
                type="number"
                min="1"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-[#0B0F17]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t('weight_kg')}
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-[#0B0F17]"
              />
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
          {successMsg && <p className="text-xs font-semibold text-emerald-500">{successMsg}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            {t('save_exercise')}
          </button>
        </form>
      </div>
    </div>
  );
}
