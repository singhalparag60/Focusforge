import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';
import BrandLogo from './BrandLogo';

export default function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalMode,
    enterAppAsDemo,
    signUpPrototype,
    state,
  } = useFocusForge();

  const [mode, setMode] = useState(authModalMode);
  const [name, setName] = useState(state.user.name);
  const [email, setEmail] = useState(state.user.email);
  const [branch, setBranch] = useState(state.user.branch);

  React.useEffect(() => {
    setMode(authModalMode);
  }, [authModalMode, authModalOpen]);

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      enterAppAsDemo('dashboard');
    } else {
      signUpPrototype({ name, email, branch });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1124] p-6 shadow-2xl shadow-violet-950/50">
        <button
          type="button"
          onClick={() => setAuthModalOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5">
          <BrandLogo />
        </div>

        <div className="mb-5 flex rounded-xl border border-white/10 bg-[#080b18] p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
              mode === 'login'
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
              mode === 'signup'
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-3 text-xs text-cyan-200">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            <strong>Prototype Mode:</strong> No backend authentication is used.
            Your session and XP persist locally in browser storage.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Student Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Parag Sharma"
                  className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Branch & Semester
                </label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="e.g., B.Tech CSE • Sem 4"
                  className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              University Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parag.cse27@jecrcu.edu.in"
              className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
          >
            <span>{mode === 'login' ? 'Enter Dashboard as Demo Student' : 'Create Local Student Profile'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => enterAppAsDemo('dashboard')}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
        >
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          1-Click Instant Demo Access (Parag Sharma)
        </button>
      </div>
    </div>
  );
}
