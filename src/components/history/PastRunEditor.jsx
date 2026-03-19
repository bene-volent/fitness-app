import { useState, useEffect } from 'react';
import {
  getRunSessionByDate, createRunSession, updateRunSession,
} from '../../db/db';

const PastRunEditor = ({ date, ctx }) => {
  const [sessionId, setSessionId] = useState(null);
  const [duration,  setDuration]  = useState('');
  const [kneeFlag,  setKneeFlag]  = useState(false);
  const [notes,     setNotes]     = useState('');
  const [completed, setCompleted] = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [loading,   setLoading]   = useState(true);
  const [saved,     setSaved]     = useState(false);

  const rp = ctx.runPrescription;

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const existing = await getRunSessionByDate(date);
      if (!cancelled) {
        if (existing) {
          setSessionId(existing.id);
          setDuration(existing.durationMin ? String(existing.durationMin) : '');
          setKneeFlag(existing.kneeFlag || false);
          setNotes(existing.notes || '');
          setCompleted(existing.completed || false);
        }
        setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [date]);

  const handleSave = async () => {
    const dur = parseFloat(duration);
    setSaving(true);

    if (sessionId) {
      await updateRunSession(sessionId, {
        completed: true,
        durationMin: isNaN(dur) ? 0 : dur,
        kneeFlag, notes,
      });
    } else {
      const id = await createRunSession({
        date, week: ctx.weekNumber, phase: rp.phase,
        prescription: rp.label,
        durationMin: isNaN(dur) ? 0 : dur,
        completed: true, kneeFlag, notes,
      });
      setSessionId(id);
    }

    setCompleted(true);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-24">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  return (
    <div className="card space-y-4">

      {/* Prescription */}
      <div className="rounded-xl px-3 py-2.5"
           style={{ backgroundColor: 'var(--bg-elevated)' }}>
        <p className="text-xs uppercase tracking-widest font-semibold"
           style={{ color: 'var(--text-muted)' }}>
          Week {ctx.weekNumber} prescription
        </p>
        <p className="text-sm font-semibold mt-0.5">{rp?.label}</p>
        {rp?.note && (
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            {rp.note}
          </p>
        )}
      </div>

      {/* Duration */}
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Duration (minutes)
        </label>
        <input type="number" value={duration}
          onChange={e => setDuration(e.target.value)}
          placeholder={String(rp?.durationMin || '')}
          min="1" max="120" className="input-base" />
      </div>

      {/* Knee flag */}
      <button onClick={() => setKneeFlag(f => !f)}
              className="w-full flex items-center gap-2 px-3 py-2.5
                         rounded-xl border text-sm font-medium transition-colors"
              style={{
                backgroundColor: kneeFlag ? 'rgba(59,130,246,0.1)' : 'var(--bg-elevated)',
                borderColor:     kneeFlag ? 'rgba(59,130,246,0.4)' : 'var(--border-default)',
                color:           kneeFlag ? '#3b82f6' : 'var(--text-muted)',
              }}>
        <div className="w-4 h-4 rounded border-2 flex items-center
                        justify-center flex-shrink-0"
             style={{
               borderColor:     kneeFlag ? '#3b82f6' : 'var(--border-default)',
               backgroundColor: kneeFlag ? '#3b82f6' : 'transparent',
             }}>
          {kneeFlag && (
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none"
                 stroke="#fff" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
            </svg>
          )}
        </div>
        Knee discomfort during this session
      </button>

      {/* Notes */}
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Notes
        </label>
        <textarea value={notes} onChange={e => setNotes(e.target.value)}
          placeholder="How did it go?"
          rows={2} className="input-base resize-none" />
      </div>

      {/* Save */}
      <button onClick={handleSave}
              disabled={saving || !duration}
              className="btn-primary"
              style={!duration
                ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-faint)' }
                : saved
                  ? { backgroundColor: '#059669' }
                  : {}}>
        {saving ? 'Saving...' : saved ? 'Saved' : completed ? 'Update Run' : 'Save Run'}
      </button>

    </div>
  );
};

export default PastRunEditor;