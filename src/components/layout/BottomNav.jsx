const NAV_ITEMS = [
  {
    key: 'dashboard',
    label: 'Today',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
           className="w-5 h-5">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    key: 'workout',
    label: 'Workout',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
           className="w-5 h-5">
        <path d="M6 4v16M18 4v16M3 8h18M3 16h18" />
      </svg>
    ),
  },
  {
    key: 'run',
    label: 'Run',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
           className="w-5 h-5">
        <circle cx="14" cy="4" r="1.5" />
        <path d="M10 8.5l2 2.5h4l1.5 4.5" />
        <path d="M7 13l3-2 2 3-3 3" />
        <path d="M14 11l-1 5-3 1" />
      </svg>
    ),
  },
  {
    key: 'analytics',
    label: 'Progress',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
           className="w-5 h-5">
        <path d="M4 20h16" />
        <path d="M4 20V14l4-4 4 4 4-6 4 2" />
      </svg>
    ),
  },
  {
    key: 'health',
    label: 'Health',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
           className="w-5 h-5">
        <path d="M12 21C12 21 4 14 4 9a4 4 0 018 0 4 4 0 018 0c0 5-8 12-8 12z" />
      </svg>
    ),
  },
];

const BottomNav = ({ activePage, onNavigate }) => (
  <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom border-t"
       style={{ backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)' }}>
    <div className="flex items-stretch h-16">
      {NAV_ITEMS.map(({ key, label, icon }) => {
        const active = activePage === key;
        return (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            className="flex-1 flex flex-col items-center justify-center gap-1
                       transition-colors duration-150 relative"
            style={{ color: active ? 'var(--accent)' : 'var(--text-faint)' }}
          >
            {/* Active indicator bar */}
            {active && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2
                               w-8 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }} />
            )}
            {/* Icon — always the same, colour changes via parent color */}
            <span className="flex items-center justify-center w-6 h-6">
              {icon}
            </span>
            <span className="text-[10px] font-medium tracking-wide leading-none">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  </nav>
);

export default BottomNav;