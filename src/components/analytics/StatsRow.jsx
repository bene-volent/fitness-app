const StatsRow = ({ weightLog, runSessions, todayCtx }) => {
  const firstWeight = weightLog[0]?.weight;
  const lastWeight  = weightLog[weightLog.length - 1]?.weight;
  const weightDelta = firstWeight && lastWeight
    ? (lastWeight - firstWeight).toFixed(1) : null;
  const runCount    = runSessions.length;
  const totalRunMin = runSessions.reduce((s, r) => s + (r.durationMin || 0), 0);
  const week        = todayCtx?.weekNumber || 1;

  const stats = [
    {
      label: 'Current Weight',
      value: lastWeight ? `${lastWeight} kg` : '—',
      sub:   weightDelta !== null
        ? `${weightDelta > 0 ? '+' : ''}${weightDelta} kg`
        : 'No data yet',
      color: weightDelta < 0 ? '#10b981' : 'var(--text-primary)',
    },
    {
      label: 'Runs Done',
      value: runCount,
      sub:   `${totalRunMin} min total`,
      color: 'var(--accent)',
    },
    {
      label: 'Programme',
      value: `Week ${week}`,
      sub:   'of 16',
      color: '#f59e0b',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {stats.map(({ label, value, sub, color }) => (
        <div key={label}
             className="rounded-2xl p-3 text-center space-y-1 border"
             style={{ backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-default)' }}>
          <p className="text-[10px] uppercase tracking-widest"
             style={{ color: 'var(--text-faint)' }}>
            {label}
          </p>
          <p className="text-base font-bold leading-tight" style={{ color }}>
            {value}
          </p>
          <p className="text-[10px] leading-tight"
             style={{ color: 'var(--text-faint)' }}>
            {sub}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;