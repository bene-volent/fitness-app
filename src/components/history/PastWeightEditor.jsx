import { useState, useEffect } from 'react';
import { db, logWeight } from '../../db/db';

const PastWeightEditor = ({ date }) => {
  const [current, setCurrent] = useState(null);
  const [input,   setInput]   = useState('');
  const [saving,  setSaving]  = useState(false);
  const [saved,   setSaved]   = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const existing = await db.weightLog.where('date').equals(date).first();
      if (!cancelled) {
        if (existing) {
          setCurrent(existing.weight);
          setInput(String(existing.weight));
        } else {
          setCurrent(null);
          setInput('');
        }
        setSaved(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [date]);

  const handleSave = async () => {
    setError('');
    const w = parseFloat(input);
    if (!input || isNaN(w) || w < 30 || w > 300) {
      setError('Enter a valid weight between 30 and 300 kg.');
      return;
    }
    setSaving(true);
    await logWeight(date, w);
    setCurrent(w);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="card space-y-4">
      <div>
        <p className="text-sm font-semibold">Weight Log</p>
        {current !== null && (
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Currently logged: <span className="font-semibold">{current} kg</span>
          </p>
        )}
        {current === null && (
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
            No weight logged for this date yet.
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Weight (kg)
        </label>
        <div className="relative">
          <input type="number" value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. 119.5"
            min="30" max="300" className="input-base pr-10" />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm"
                style={{ color: 'var(--text-faint)' }}>
            kg
          </span>
        </div>
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button onClick={handleSave} disabled={saving}
              className="btn-primary"
              style={saved ? { backgroundColor: '#059669' } : {}}>
        {saving ? 'Saving...' : saved ? 'Saved' : current !== null ? 'Update Weight' : 'Save Weight'}
      </button>
    </div>
  );
};

export default PastWeightEditor;