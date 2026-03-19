import { useState } from 'react';
import { logWeight } from '../../db/db';
import { todayStr }  from '../../utils/dateUtils';

const WeightCard = ({ latestWeight, onLogged }) => {
  const [input,   setInput]   = useState('');
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState(false);

  const today         = todayStr();
  const alreadyLogged = latestWeight?.date === today;

  const handleLog = async () => {
    setError('');
    const w = parseFloat(input);
    if (!input || isNaN(w) || w < 30 || w > 300) {
      setError('Enter a valid weight (30–300 kg).');
      return;
    }
    setSaving(true);
    await logWeight(today, w);
    setSuccess(true);
    setInput('');
    setSaving(false);
    onLogged();
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Weight
        </p>
        {latestWeight && (
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
            Last: {latestWeight.weight} kg
            {alreadyLogged && (
              <span className="ml-1.5 text-emerald-500">— logged today</span>
            )}
          </p>
        )}
      </div>

      {alreadyLogged ? (
        <div className="flex items-center gap-3">
          <p className="text-3xl font-bold">
            {latestWeight.weight}
            <span className="text-base font-normal ml-1"
                  style={{ color: 'var(--text-muted)' }}>kg</span>
          </p>
          <div className="text-xs text-emerald-600 bg-emerald-500/10
                          px-2.5 py-1 rounded-full border border-emerald-500/20">
            Today logged
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Log today's weight
          </p>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="number"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={latestWeight ? String(latestWeight.weight) : '120'}
                min="30" max="300"
                className="input-base pr-10"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm"
                    style={{ color: 'var(--text-faint)' }}>
                kg
              </span>
            </div>
            <button
              onClick={handleLog}
              disabled={saving}
              className="px-4 rounded-xl text-sm font-semibold text-white
                         transition-colors"
              style={{ backgroundColor: saving ? 'var(--bg-elevated)' : 'var(--accent)' }}
            >
              {saving ? '...' : success ? 'Saved' : 'Log'}
            </button>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default WeightCard;