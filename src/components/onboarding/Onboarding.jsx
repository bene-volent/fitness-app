import { useState } from 'react';
import { setSetting, logWeight } from '../../db/db';
import { todayStr, formatDate }  from '../../utils/dateUtils';

const Onboarding = ({ onComplete }) => {
  const [startDate, setStartDate] = useState(todayStr());
  const [weight,    setWeight]    = useState('');
  const [error,     setError]     = useState('');
  const [saving,    setSaving]    = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!startDate) { setError('Please select a start date.'); return; }
    const w = parseFloat(weight);
    if (!weight || isNaN(w) || w < 30 || w > 300) {
      setError('Please enter a valid weight between 30 and 300 kg.');
      return;
    }
    setSaving(true);
    await setSetting('startDate', startDate);
    await setSetting('onboardingComplete', true);
    await logWeight(startDate, w);
    onComplete();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6"
         style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}>

      {/* Header */}
      <div className="mb-10 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          <span className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'var(--text-muted)' }}>
            Conditioned
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Set up your plan</h1>
        <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-muted)' }}>
          Enter your start date and current weight to begin your
          16-week conditioning programme.
        </p>
      </div>

      {/* Form */}
      <div className="w-full max-w-sm space-y-5">

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest"
                 style={{ color: 'var(--text-muted)' }}>
            Programme start date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="input-base"
          />
          {startDate && (
            <p className="text-xs pl-1" style={{ color: 'var(--text-faint)' }}>
              Day 1 — {formatDate(startDate)}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest"
                 style={{ color: 'var(--text-muted)' }}>
            Current weight (kg)
          </label>
          <div className="relative">
            <input
              type="number"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              placeholder="e.g. 120"
              min="30" max="300"
              className="input-base pr-12"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm"
                  style={{ color: 'var(--text-faint)' }}>
              kg
            </span>
          </div>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button onClick={handleSubmit} disabled={saving} className="btn-primary mt-2">
          {saving ? 'Saving...' : 'Begin Programme'}
        </button>
      </div>

      <p className="mt-10 text-xs text-center max-w-xs leading-relaxed"
         style={{ color: 'var(--text-faint)' }}>
        All data is stored locally on your device. Nothing is sent to any server.
      </p>
    </div>
  );
};

export default Onboarding;