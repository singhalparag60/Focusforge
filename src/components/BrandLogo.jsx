import React, { useId } from 'react';

export default function BrandLogo({ compact = false, onClick }) {
  const uid = useId().replace(/:/g, '');
  const gradOuter = `ff-shield-outer-${uid}`;
  const gradCheck = `ff-shield-check-${uid}`;
  const gradGlow = `ff-shield-glow-${uid}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left focus:outline-none"
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-[#0b1024] shadow-lg shadow-violet-600/25 transition-all duration-200 group-hover:scale-105 group-hover:border-cyan-400/45 group-hover:shadow-cyan-500/25">
        {/* Subtle ambient glow behind shield */}
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-cyan-400/20 opacity-80 transition group-hover:opacity-100" />

        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-8 w-8 drop-shadow-[0_2px_8px_rgba(56,189,248,0.35)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradOuter} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
            <linearGradient id={gradGlow} x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={gradCheck} x1="13" y1="20" x2="29" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#67E8F9" />
            </linearGradient>
          </defs>

          {/* Outer precision shield crest */}
          <path
            d="M20 3.5L32.5 8.2C33.1 8.4 33.5 9 33.5 9.6V18.8C33.5 27.1 27.9 33.8 20.4 36.4C20.1 36.5 19.9 36.5 19.6 36.4C12.1 33.8 6.5 27.1 6.5 18.8V9.6C6.5 9 6.9 8.4 7.5 8.2L20 3.5Z"
            fill={`url(#${gradGlow})`}
            stroke={`url(#${gradOuter})`}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Inner shield facet + accuracy reticle arc */}
          <path
            d="M20 7.2L29.6 10.8V18.6C29.6 25 25.4 30.2 20 32.4C14.6 30.2 10.4 25 10.4 18.6V10.8L20 7.2Z"
            fill="#090D1F"
            fillOpacity="0.88"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />

          {/* Precision accuracy reticle ticks */}
          <path
            d="M20 9.5V11.8M12.6 18.8H14.5M25.5 18.8H27.4"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Accurate checkmark sign */}
          <path
            d="M14.2 19.6L18.3 23.7L26.8 14.8"
            stroke={`url(#${gradCheck})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="leading-tight">
          <div className="font-display text-lg font-bold tracking-tight text-white">
            Focus
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Forge
            </span>
          </div>
          <div className="text-[11px] font-medium text-slate-400">
            Study Together. Level Up Together.
          </div>
        </div>
      )}
    </button>
  );
}
