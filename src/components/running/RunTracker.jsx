import { useState, useEffect } from 'react';
import {
  createRunSession, updateRunSession,
  getRunSessionByDate, addHealthFlag,
} from '../../db/db';
import { todayStr } from '../../utils/dateUtils';
import IntervalTimer from './IntervalTimer';

const RunTracker = ({ today }) => {
  const { ctx, loading, reload } = today;
  const [runSession, setRunSession] = useState(null);
  const [sessionId,  setSessionId]  = useState(null);
  const [notes,      setNotes]      = useState('');
  const [kneeFlag,   setKneeFlag]   = useState(false);
  const [duration,   setDuration]   = useState('');
  const [saving,     setSaving]     = useState(false);
  const [showTimer,  setShowTimer]  = useState(false);
  const [completed,  setCompleted]  = useState(false);
  const [fetched,    setFetched]    = useState(false);

  const todayDate = todayStr();

  useEffect(() => {
    if (!ctx) return;
    let cancelled = false;
    const fetch = async () => {
      const existing = await getRunSessionByDate(todayDate);
      if (cancelled) return;
      if (existing) {
        setRunSession(existing); setSessionId(existing.id);
        setNotes(existing.notes || '');
        setKneeFlag(existing.kneeFlag || false);
        setDuration(existing.durationMin ? String(existing.durationMin) : '');
        setCompleted(existing.completed || false);
      }
      setFetched(true);
    };
    fetch();
    return () => { cancelled = true; };
  }, [ctx]);

  const handleStartSession = async () => {
    if (sessionId) { setShowTimer(true); return; }
    const rp = ctx.runPrescription;
    const id = await createRunSession({
      date: todayDate, week: ctx.weekNumber, phase: rp.phase,
      prescription: rp.label, durationMin: 0,
      completed: false, kneeFlag: false, notes: '',
    });
    setSessionId(id);
    setShowTimer(true);
  };

  const handleCompleteSession = async () => {
    const dur = parseFloat(duration);
    if (!sessionId) return;
    setSaving(true);
    await updateRunSession(sessionId, {
      completed: true, durationMin: isNaN(dur) ? 0 : dur, kneeFlag, notes,
    });
    if (kneeFlag) {
      await addHealthFlag({
        type: 'knee',
        context: `Week ${ctx.weekNumber} run — ${ctx.runPrescription.label}`,
        note: 'Knee discomfort noted during run session.',
        date: todayDate,
      });
    }
    setCompleted(true);
    setSaving(false);
    reload();
  };

  const handleSaveNotes = async () => {
    if (!sessionId) return;
    await updateRunSession(sessionId, { notes, kneeFlag });
  };

  if (loading || !fetched) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  if (!ctx || !ctx.isRunMorning) {
    return (
      <div className="card p-8 text-center space-y-2">
        <p className="text-lg font-semibold">
          {ctx?.isWalkMorning ? 'Walk Morning' : 'No Run Today'}
        </p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {ctx?.isWalkMorning
            ? 'Head out for a 20–30 minute brisk walk.'
            : 'Rest morning. No running scheduled today.'}
        </p>
      </div>
    );
  }

  const rp = ctx.runPrescription;

  if (showTimer) {
    return <IntervalTimer prescription={rp} onClose={() => setShowTimer(false)} />;
  }

  return (
    <div className="space-y-4">

      {/* Prescription card */}
      <div className="card space-y-3"
           style={rp.milestone
             ? { backgroundColor: 'var(--accent-subtle)',
                 borderColor: 'var(--accent-border)' }
             : {}}>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest font-semibold"
               style={{ color: 'var(--text-muted)' }}>
              Week {ctx.weekNumber} · {rp.phase}
            </p>
            <p className="text-xl font-bold">{rp.label}</p>
            {rp.milestone && (
              <span className="inline-block text-xs font-semibold uppercase
                               tracking-widest px-2.5 py-1 rounded-full"
                    style={{ color: 'var(--accent)',
                             backgroundColor: 'var(--accent-subtle)',
                             border: '1px solid var(--accent-border)' }}>
                Milestone
              </span>
            )}
          </div>
          <div className="text-right">
            <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Est.</p>
            <p className="text-2xl font-bold leading-none"
               style={{ color: 'var(--accent)' }}>
              {rp.durationMin}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-faint)' }}>min</p>
          </div>
        </div>
        {rp.note && (
          <p className="text-sm leading-relaxed pt-3"
             style={{ borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)' }}>
            {rp.note}
          </p>
        )}
      </div>

      {/* ACL reminder */}
      <div className="rounded-xl px-4 py-3 text-xs leading-relaxed"
           style={{ backgroundColor: 'rgba(59,130,246,0.1)',
                    border: '1px solid rgba(59,130,246,0.2)',
                    color: '#3b82f6' }}>
        <span className="font-semibold">Knee note:</span> Stop immediately if
        sharp or clicking pain occurs. Muscle fatigue and breathlessness are
        expected — joint pain is not.
      </div>

      {/* Timer button */}
      {rp.roundStructure && !completed && (
        <button onClick={handleStartSession} className="btn-primary flex items-center
                                                        justify-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth={2} className="w-5 h-5">
            <circle cx="12" cy="12" r="10" />
            <path strokeLinecap="round" d="M12 6v6l4 2" />
          </svg>
          {sessionId ? 'Resume Interval Timer' : 'Start Interval Timer'}
        </button>
      )}

      {/* Log form */}
      {!completed && (
        <div className="card space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest"
             style={{ color: 'var(--text-muted)' }}>
            Log Session
          </p>

          <div className="space-y-1">
            <label className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Total duration (minutes)
            </label>
            <input type="number" value={duration}
              onChange={e => setDuration(e.target.value)}
              placeholder={String(rp.durationMin)}
              min="1" max="120" className="input-base" />
          </div>

          {/* Knee flag */}
          <button
            onClick={() => setKneeFlag(f => !f)}
            className="w-full flex items-center gap-2 px-3 py-2.5
                       rounded-xl border text-sm font-medium transition-colors"
            style={{
              backgroundColor: kneeFlag ? 'rgba(59,130,246,0.1)' : 'var(--bg-elevated)',
              borderColor:     kneeFlag ? 'rgba(59,130,246,0.4)' : 'var(--border-default)',
              color:           kneeFlag ? '#3b82f6' : 'var(--text-muted)',
            }}
          >
            <div className="w-4 h-4 rounded border-2 flex items-center
                            justify-center flex-shrink-0"
                 style={{
                   borderColor:     kneeFlag ? '#3b82f6' : 'var(--border-default)',
                   backgroundColor: kneeFlag ? '#3b82f6' : 'transparent',
                 }}>
              {kneeFlag && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5"
                     fill="none" stroke="#fff" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                        d="M2 6l3 3 5-5" />
                </svg>
              )}
            </div>
            Knee discomfort noted during session
          </button>

          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            onBlur={handleSaveNotes}
            placeholder="How did it feel? Pace, energy, any issues..."
            rows={2} className="input-base resize-none" />

          <button onClick={handleCompleteSession}
            disabled={saving || !duration}
            className="btn-primary"
            style={!duration
              ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-faint)' }
              : { backgroundColor: '#059669' }}>
            {saving ? 'Saving...' : 'Mark Run Complete'}
          </button>
        </div>
      )}

      {completed && (
        <div className="card text-center space-y-1"
             style={{ backgroundColor: 'rgba(5,150,105,0.1)',
                      borderColor: 'rgba(5,150,105,0.3)' }}>
          <p className="text-lg font-bold text-emerald-600">Session Complete</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {duration} min logged.
            {kneeFlag && <span className="text-blue-500 ml-1">Knee flag recorded.</span>}
          </p>
          {notes && (
            <p className="text-xs italic pt-1"
               style={{ color: 'var(--text-faint)' }}>"{notes}"</p>
          )}
        </div>
      )}
    </div>
  );
};

export default RunTracker;  