import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2 text-xs border"
         style={{ backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)' }}>
      <p className="mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <p className="font-bold" style={{ color: 'var(--accent)' }}>
        {payload[0].value} kg
      </p>
    </div>
  );
};

const WeightChart = ({ data }) => {
  if (!data || data.length < 2) {
    return (
      <EmptyCard title="Weight Over Time"
        message="Log at least 2 weight entries to see the chart." />
    );
  }

  const chartData = data.map(d => ({ date: d.date.slice(5), weight: d.weight }));
  const weights   = data.map(d => d.weight);
  const minW      = Math.floor(Math.min(...weights)) - 2;
  const maxW      = Math.ceil(Math.max(...weights))  + 2;
  const startW    = data[0].weight;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Weight Over Time
        </p>
        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
          Start: {startW} kg
        </p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={chartData}
          margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border-default)" strokeDasharray="3 3" />
          <XAxis dataKey="date"
            tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false}
            interval="preserveStartEnd" />
          <YAxis domain={[minW, maxW]}
            tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
            tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={startW} stroke="var(--border-subtle)"
            strokeDasharray="4 4" />
          <Line type="monotone" dataKey="weight"
            stroke="var(--accent)" strokeWidth={2}
            dot={{ fill: 'var(--accent)', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const EmptyCard = ({ title, message }) => (
  <div className="card">
    <p className="text-xs font-semibold uppercase tracking-widest mb-3"
       style={{ color: 'var(--text-muted)' }}>
      {title}
    </p>
    <p className="text-sm text-center py-6" style={{ color: 'var(--text-faint)' }}>
      {message}
    </p>
  </div>
);

export default WeightChart;