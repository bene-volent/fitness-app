import { useState, useEffect } from 'react';
import { getSetting, setSetting } from './db/db';
import useToday   from './hooks/useToday';
import AppShell       from './components/layout/AppShell';
import DashboardPage  from './pages/DashboardPage';
import WorkoutPage    from './pages/WorkoutPage';
import RunPage        from './pages/RunPage';
import AnalyticsPage  from './pages/AnalyticsPage';
import HealthPage     from './pages/HealthPage';
import Onboarding     from './components/onboarding/Onboarding';

const App = () => {
  const [ready,      setReady]      = useState(false);
  const [onboarded,  setOnboarded]  = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  // Read from localStorage synchronously so initial render matches the
  // class already applied by the inline script in index.html
  const [darkMode,   setDarkMode]   = useState(
    () => localStorage.getItem('darkMode') !== 'false'
  );

  // Single shared useToday instance for the whole app
  const todayData = useToday();

  // ── Initial load ────────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const startDate = await getSetting('startDate');
      if (cancelled) return;
      setOnboarded(!!startDate);
      setReady(true);
    };
    init();
    return () => { cancelled = true; };
  }, []);

  // ── Dark mode class on root ─────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDark = async () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('darkMode', String(next));
    await setSetting('darkMode', next);
  };

  const handleOnboardingComplete = () => {
    setOnboarded(true);
  };

  // ── Page renderer ───────────────────────────────────────────────────────────
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':  return <DashboardPage  today={todayData} />;
      case 'workout':    return <WorkoutPage    today={todayData} />;
      case 'run':        return <RunPage        today={todayData} />;
      case 'analytics':  return <AnalyticsPage  />;
      case 'health':     return <HealthPage     today={todayData} />;
      default:           return <DashboardPage  today={todayData} />;
    }
  };

  // ── Loading splash ──────────────────────────────────────────────────────────
  if (!ready) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <div className="flex items-center justify-center h-screen"
             style={{ backgroundColor: 'var(--bg-base)' }}>
          <div className="text-center space-y-4">
            {/* Logo mark */}
            <svg viewBox="0 0 32 32" className="w-12 h-12 mx-auto" fill="none">
              <circle cx="16" cy="16" r="14" stroke="var(--accent)"
                      strokeWidth="1.5" strokeDasharray="4 2" opacity="0.4" />
              <circle cx="20" cy="7" r="2" fill="var(--accent)" />
              <path d="M18 9.5l-2 4 3 2-2 5" stroke="var(--accent)" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 20.5l-3 4M17 20.5l2 4" stroke="var(--accent)"
                    strokeWidth="1.8" strokeLinecap="round" />
              <path d="M16 13.5l-3-1.5M16 13.5l2.5-2" stroke="var(--accent)"
                    strokeWidth="1.5" strokeLinecap="round" />
              <path d="M8 26h16" stroke="var(--accent)" strokeWidth="1.5"
                    strokeLinecap="round" opacity="0.3" />
            </svg>
            <div className="space-y-2">
              <div className="w-8 h-8 border-2 border-t-transparent rounded-full
                              animate-spin mx-auto"
                   style={{ borderColor: 'var(--accent)',
                            borderTopColor: 'transparent' }} />
              <p className="text-xs font-semibold tracking-widest uppercase"
                 style={{ color: 'var(--text-faint)' }}>
                Loading
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Onboarding gate ─────────────────────────────────────────────────────────
  if (!onboarded) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <Onboarding onComplete={handleOnboardingComplete} />
      </div>
    );
  }

  // ── Main app ────────────────────────────────────────────────────────────────
  return (
    <AppShell
      activePage={activePage}
      onNavigate={setActivePage}
      darkMode={darkMode}
      onToggleDark={toggleDark}
    >
      {renderPage()}
    </AppShell>
  );
};

export default App;