import { useState } from 'react';
import BottomNav    from './BottomNav';
import SettingsDrawer from './SettingsDrawer';

const PAGE_TITLES = {
  dashboard: 'Today',
  workout:   'Workout',
  run:       'Run',
  analytics: 'Progress',
  health:    'Health Log',
};

// ── Logo SVG ─────────────────────────────────────────────────────────────────
const Logo = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
    {/* Outer ring */}
    <circle cx="16" cy="16" r="14" stroke="var(--accent)" strokeWidth="1.5"
            strokeDasharray="4 2" opacity="0.4" />
    {/* Running figure */}
    {/* Head */}
    <circle cx="20" cy="7" r="2" fill="var(--accent)" />
    {/* Body + arms */}
    <path d="M18 9.5l-2 4 3 2-2 5" stroke="var(--accent)" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" />
    {/* Front leg */}
    <path d="M17 20.5l-3 4" stroke="var(--accent)" strokeWidth="1.8"
          strokeLinecap="round" />
    {/* Back leg */}
    <path d="M17 20.5l2 4" stroke="var(--accent)" strokeWidth="1.8"
          strokeLinecap="round" />
    {/* Arms */}
    <path d="M16 13.5l-3-1.5M16 13.5l2.5-2" stroke="var(--accent)" strokeWidth="1.5"
          strokeLinecap="round" />
    {/* Ground line */}
    <path d="M8 26h16" stroke="var(--accent)" strokeWidth="1.5"
          strokeLinecap="round" opacity="0.3" />
  </svg>
);

const AppShell = ({ children, activePage, onNavigate, darkMode, onToggleDark }) => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col"
         style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}>

      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center
                         justify-between px-4 h-14 border-b"
              style={{ backgroundColor: 'var(--bg-surface)',
                       borderColor: 'var(--border-default)' }}>

        {/* Logo + name */}
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-xs font-bold tracking-widest uppercase hidden md:inline"
                style={{ color: 'var(--text-primary)' }}>
            Conditioned
          </span>
        </div>

        {/* Page title */}
        <h1 className="absolute left-1/2 -translate-x-1/2 text-sm font-semibold
                       tracking-wide pointer-events-none"
            style={{ color: 'var(--text-secondary)' }}>
          {PAGE_TITLES[activePage] || ''}
        </h1>

        {/* Right controls */}
        <div className="flex items-center gap-1">
          {/* Dark mode toggle */}
          <button onClick={onToggleDark}
                  className="w-8 h-8 flex items-center justify-center
                             rounded-full transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Toggle dark mode">
            {darkMode ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth={1.8} className="w-5 h-5">
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round"
                      d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72
                         1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42
                         M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth={1.8} className="w-5 h-5">
                <path strokeLinecap="round"
                      d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
              </svg>
            )}
          </button>

          {/* Settings */}
          <button onClick={() => setSettingsOpen(true)}
                  className="w-8 h-8 flex items-center justify-center
                             rounded-full transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Settings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
                 className="w-5 h-5">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010
                       2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33
                       1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65
                       0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83
                       -2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0
                       00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65
                       1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06
                       A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0
                       014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33
                       l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0
                       0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65
                       1.65 0 00-1.51 1z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 mt-14 mb-16 overflow-y-auto">
        <div className="max-w-lg mx-auto px-4 py-5">
          {children}
        </div>
      </main>

      <BottomNav activePage={activePage} onNavigate={onNavigate} />

      {/* Settings drawer */}
      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        darkMode={darkMode}
        onToggleDark={onToggleDark}
      />
    </div>
  );
};

export default AppShell;