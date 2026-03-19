import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

const PHASE_COLORS = {
  'Weeks 1–4: Foundation Walking':   '#14b8a6',
  'Weeks 5–8: Walk-Jog Intervals':   '#6366f1',
  'Weeks 9–12: Extended Jog Blocks': '#8b5cf6',
  'Weeks 13–16: 1 km Build':         '#f59e0b',
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-xl px-3 py-2 text-xs space-y-1 border"
         style={{ backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)' }}>
      <p style={{ color: 'var(--text-muted)' }}>Week {d.week}</p>
      <p className="font-bold" style={{ color: payload[0].fill }}>
        {d.duration} min
      </p>
      <p className="max-w-[160px] leading-relaxed"
         style={{ color: 'var(--text-faint)' }}>
        {d.prescription}
      </p>
    </div>
  );
};

const RunChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3"
           style={{ color: 'var(--text-muted)' }}>
          Running Progression
        </p>
        <p className="text-sm text-center py-6"
           style={{ color: 'var(--text-faint)' }}>
          No run sessions logged yet.
        </p>
      </div>
    );
  }

  const chartData = data.map(s => ({
    week: s.week, label: `W${s.week}`,
    duration: s.durationMin || 0,
    phase: s.phase, prescription: s.prescription,
  }));

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Running Progression
        </p>
        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
          {data.length} sessions
        </p>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={chartData}
          margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border-default)"
            strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label"
            tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false} unit=" m" />
          <Tooltip content={<CustomTooltip />}
            cursor={{ fill: 'var(--bg-elevated)' }} />
          <Bar dataKey="duration" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={PHASE_COLORS[entry.phase] || 'var(--accent)'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
        {Object.entries(PHASE_COLORS).map(([phase, color]) => (
          <div key={phase} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full flex-shrink-0"
                 style={{ backgroundColor: color }} />
            <span className="text-[10px]" style={{ color: 'var(--text-faint)' }}>
              {phase.split(':')[0]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RunChart;