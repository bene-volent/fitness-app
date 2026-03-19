const MUSCLE_COLORS = {
  chest:     '#f43f5e',
  back:      '#10b981',
  shoulders: '#f59e0b',
  legs:      '#3b82f6',
  arms:      '#a78bfa',
  core:      '#06b6d4',
  rest:      'var(--text-faint)',
};

const MORNING_ICONS = {
  run:  '↑ Run',
  walk: '↑ Walk',
  rest: '↑ Rest',
};

const WeekScheduleCard = ({ schedule, currentPos }) => {
  if (!schedule) return null;

  return (
    <div className="card">
      <p className="text-xs font-semibold uppercase tracking-widest mb-4"
         style={{ color: 'var(--text-muted)' }}>
        This Week
      </p>

      <div className="space-y-1.5">
        {schedule.map((day, idx) => {
          const isCurrent = idx === currentPos;
          const isPast    = idx < currentPos;
          const color     = MUSCLE_COLORS[day.evening] || 'var(--text-muted)';

          return (
            <div
              key={idx}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl
                         transition-colors"
              style={{
                backgroundColor: isCurrent
                  ? 'var(--accent-subtle)'
                  : 'var(--bg-elevated)',
                border: isCurrent
                  ? '1px solid var(--accent-border)'
                  : '1px solid transparent',
                opacity: isPast ? 0.45 : 1,
              }}
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center
                              flex-shrink-0 text-[10px] font-bold"
                   style={{
                     backgroundColor: isCurrent ? 'var(--accent)' : 'var(--border-default)',
                     color: isCurrent ? '#ffffff' : 'var(--text-muted)',
                   }}>
                {idx + 1}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium truncate">
                    {day.label}
                  </span>
                  {isCurrent && (
                    <span className="text-[10px] font-semibold uppercase
                                     tracking-widest flex-shrink-0"
                          style={{ color: 'var(--accent)' }}>
                      Today
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
                  {MORNING_ICONS[day.morning] || ''}
                  {day.evening !== 'rest' && (
                    <span className="ml-2" style={{ color }}>
                      {day.exerciseBlock?.label || day.evening}
                    </span>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeekScheduleCard;