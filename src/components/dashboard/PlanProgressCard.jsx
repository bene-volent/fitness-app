const PlanProgressCard = ({ progress, daysLeft, weekNumber, cycle }) => {
  const runPhase = () => {
    if (weekNumber <= 4)  return 'Foundation Walking';
    if (weekNumber <= 8)  return 'Walk-Jog Intervals';
    if (weekNumber <= 12) return 'Extended Jog Blocks';
    return '1 km Build';
  };

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Plan Progress
        </p>
        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
          {daysLeft} days remaining
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs" style={{ color: 'var(--text-faint)' }}>
          <span>Week {weekNumber} of 16</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden"
             style={{ backgroundColor: 'var(--bg-elevated)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-1">
        <Stat label="Week"    value={weekNumber} suffix="/ 16" />
        <Stat label="Cycle"   value={cycle} />
        <Stat label="Running" value={runPhase()} small />
      </div>
    </div>
  );
};

const Stat = ({ label, value, suffix, small }) => (
  <div className="rounded-xl p-3 text-center"
       style={{ backgroundColor: 'var(--bg-elevated)' }}>
    <p className="text-xs uppercase tracking-widest mb-1"
       style={{ color: 'var(--text-faint)' }}>
      {label}
    </p>
    <p className={`font-bold leading-tight ${small ? 'text-xs' : 'text-xl'}`}>
      {value}
      {suffix && (
        <span className="text-xs font-normal ml-1"
              style={{ color: 'var(--text-faint)' }}>
          {suffix}
        </span>
      )}
    </p>
  </div>
);

export default PlanProgressCard;