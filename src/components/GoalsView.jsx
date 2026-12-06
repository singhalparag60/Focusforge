import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Plus, Sparkles, Target, Trash2 } from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';

const GOAL_TAGS = ['C++', 'Web Dev', 'GATE', 'DSA', 'Academics'];

export default function GoalsView() {
  const { state, addGoal, toggleGoal, deleteGoal } = useFocusForge();
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('C++');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  const completedCount = state.goals.filter((g) => g.completed).length;
  const totalCount = state.goals.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredGoals = useMemo(() => {
    return state.goals.filter((g) => {
      if (filter === 'active') return !g.completed;
      if (filter === 'completed') return g.completed;
      return true;
    });
  }, [state.goals, filter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addGoal(title, tag);
    setTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Daily Learning Goals
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Break down your syllabus and earn <strong className="text-cyan-300">+25 XP</strong> for
            every goal you complete.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d1124] px-4 py-2.5">
          <Target className="h-5 w-5 text-emerald-400" />
          <div className="text-xs">
            <span className="font-bold text-white">
              {completedCount} / {totalCount}
            </span>{' '}
            <span className="text-slate-400">completed ({progressPct}%)</span>
          </div>
        </div>
      </div>

      {/* Progress Bar Card */}
      <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-slate-300">Daily Goal Completion</span>
          <span className="font-semibold text-cyan-300">{progressPct}%</span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Add New Goal Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1124] p-4 sm:flex-row sm:items-center"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a learning goal (e.g., Complete C++ OOP Inheritance)..."
          className="flex-1 rounded-xl border border-white/10 bg-[#080b18] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500"
        />

        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-slate-200 outline-none focus:border-violet-500"
        >
          {GOAL_TAGS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          <span>Add Goal</span>
        </button>
      </form>

      {/* Filters */}
      <div className="flex gap-2">
        {[
          { id: 'all', label: `All (${totalCount})` },
          { id: 'active', label: `Active (${totalCount - completedCount})` },
          { id: 'completed', label: `Completed (${completedCount})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === f.id
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                : 'border border-white/10 bg-[#0d1124] text-slate-400 hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Goals List */}
      <div className="space-y-2.5">
        {filteredGoals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0d1124]/60 p-10 text-center text-sm text-slate-400">
            No goals in this view yet. Add a new engineering task above!
          </div>
        ) : (
          filteredGoals.map((goal) => (
            <div
              key={goal.id}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition ${
                goal.completed
                  ? 'border-emerald-500/25 bg-emerald-500/10'
                  : 'border-white/10 bg-[#0d1124] hover:border-violet-500/40'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleGoal(goal.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                {goal.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-slate-500 hover:text-violet-400" />
                )}
                <span
                  className={`truncate text-sm font-medium ${
                    goal.completed ? 'text-slate-400 line-through' : 'text-white'
                  }`}
                >
                  {goal.title}
                </span>
              </button>

              <div className="flex shrink-0 items-center gap-2.5">
                <span className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                  {goal.tag}
                </span>
                <span className="hidden items-center gap-1 rounded-lg bg-violet-500/15 px-2 py-1 text-[11px] font-semibold text-violet-300 sm:inline-flex">
                  <Sparkles className="h-3 w-3" />
                  +{goal.xpReward} XP
                </span>
                <button
                  type="button"
                  onClick={() => deleteGoal(goal.id)}
                  className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/15 hover:text-rose-400"
                  aria-label="Delete goal"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
