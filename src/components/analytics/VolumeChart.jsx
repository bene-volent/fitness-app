import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';

const MUSCLE_COLORS = {
  chest: '#f43f5e', back: '#10b981', shoulders: '#f59e0b',
  legs:  '#3b82f6', arms: '#a78bfa', core:      '#06b6d4',
};
const MUSCLES = Object.keys(MUSCLE_COLORS);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2 text-xs space-y-1 min-w-[120px] border"
         style={{ backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)' }}>
      <p className="mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      {payload.map(p => p.value > 0 && (
        <div key={p.name} className="flex items-center justify-between gap-3">
          <span className="capitalize" style={{ color: p.fill }}>{p.name}</span>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const VolumeChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3"
           style={{ color: 'var(--text-muted)' }}>
          Gym Volume by Muscle
        </p>
        <p className="text-sm text-center py-6"
           style={{ color: 'var(--text-faint)' }}>
          Log workout sets to see volume data.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Gym Volume by Muscle
        </p>
        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>reps × kg</p>
      </div>
      <p className="text-[10px] mb-4" style={{ color: 'var(--text-faint)' }}>
        Per week — stacked by muscle group
      </p>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border-default)"
            strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="week"
            tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false}
            tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
          <Tooltip content={<CustomTooltip />}
            cursor={{ fill: 'var(--bg-elevated)' }} />
          {MUSCLES.map(m => (
            <Bar key={m} dataKey={m} stackId="vol"
              fill={MUSCLE_COLORS[m]}
              radius={m === 'core' ? [4, 4, 0, 0] : [0, 0, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
        {MUSCLES.map(m => (
          <div key={m} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full flex-shrink-0"
                 style={{ backgroundColor: MUSCLE_COLORS[m] }} />
            <span className="text-[10px] capitalize"
                  style={{ color: 'var(--text-faint)' }}>
              {m}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VolumeChart;