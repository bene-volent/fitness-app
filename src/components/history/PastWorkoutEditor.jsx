import { useState, useEffect } from 'react';
import {
  getSessionByDate, createWorkoutSession,
  getExerciseLogsBySession, addExerciseSet,
  deleteExerciseSet, updateSession,
} from '../../db/db';

const MUSCLE_COLORS = {
  chest: '#f43f5e', back: '#10b981', shoulders: '#f59e0b',
  legs:  '#3b82f6', arms: '#a78bfa', core:      '#06b6d4',
};

const PastWorkoutEditor = ({ date, ctx }) => {
  const [session,  setSession]  = useState(null);
  const [logs,     setLogs]     = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [notes,    setNotes]    = useState('');
  const [saving,   setSaving]   = useState(false);

  const { muscle, cycle, weekNumber, exerciseBlock } = ctx;
  const muscleColor = MUSCLE_COLORS[muscle] || 'var(--text-muted)';

  const loadSession = async () => {
    setLoading(true);
    let s = await getSessionByDate(date);
    if (!s) {
      const id = await createWorkoutSession({
        date, week: weekNumber, cycle, muscle,
        completed: false, notes: '',
      });
      s = { id, date, week: weekNumber, cycle, muscle, completed: false, notes: '' };
    }
    const l = await getExerciseLogsBySession(s.id);
    setSession(s);
    setLogs(l);
    setNotes(s.notes || '');
    setLoading(false);
  };

  useEffect(() => {
    let cancelled = false;
    loadSession().catch(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [date]);

  const refreshLogs = async () => {
    if (!session) return;
    const l = await getExerciseLogsBySession(session.id);
    setLogs(l);
  };

  const handleSaveNotes = async () => {
    if (!session) return;
    await updateSession(session.id, { notes });
  };

  const handleMarkComplete = async () => {
    if (!session) return;
    setSaving(true);
    await updateSession(session.id, { completed: true, notes });
    setSession(s => ({ ...s, completed: true }));
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  const byExercise = logs.reduce((acc, l) => {
    if (!acc[l.exerciseName]) acc[l.exerciseName] = [];
    acc[l.exerciseName].push(l);
    return acc;
  }, {});

  return (
    <div className="space-y-3">

      {/* Header */}
      <div className="card" style={{ borderColor: muscleColor + '44' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
              Week {weekNumber} · Cycle {cycle}
            </p>
            <p className="text-base font-bold mt-0.5">
              {exerciseBlock?.label}
            </p>
            <p className="text-xs capitalize mt-0.5"
               style={{ color: muscleColor }}>{muscle}</p>
          </div>
          {session?.completed && (
            <span className="text-xs font-semibold uppercase tracking-widest
                             text-emerald-600 bg-emerald-500/10
                             border border-emerald-500/30 px-2.5 py-1 rounded-full">
              Done
            </span>
          )}
        </div>
      </div>

      {/* Exercise list */}
      {exerciseBlock?.exercises.map((ex, idx) => {
        const exLogs = byExercise[ex.name] || [];
        return (
          <PastExerciseRow
            key={ex.name}
            exercise={ex}
            index={idx}
            sessionId={session?.id}
            existingLogs={exLogs}
            onChanged={refreshLogs}
            sessionCompleted={session?.completed}
          />
        );
      })}

      {/* Notes */}
      <div className="card space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Session Notes
        </p>
        <textarea value={notes} onChange={e => setNotes(e.target.value)}
          onBlur={handleSaveNotes}
          placeholder="How did this session go?"
          rows={2} className="input-base resize-none" />
      </div>

      {!session?.completed && (
        <button onClick={handleMarkComplete} disabled={saving || logs.length === 0}
                className="btn-primary"
                style={logs.length === 0
                  ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-faint)' }
                  : { backgroundColor: '#059669' }}>
          {saving ? 'Saving...' : logs.length === 0
            ? 'Log at least one set to complete' : 'Mark Session Complete'}
        </button>
      )}

    </div>
  );
};

// ── Inline exercise row for past editing ─────────────────────────────────────
const PastExerciseRow = ({
  exercise, index, sessionId, existingLogs,
  onChanged, sessionCompleted,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [reps,     setReps]     = useState('15');
  const [weight,   setWeight]   = useState('');
  const [saving,   setSaving]   = useState(false);
  const [deleting, setDeleting] = useState(null);

  const setCount = existingLogs.length;

  const handleAdd = async () => {
    const r = parseInt(reps);
    const w = parseFloat(weight);
    if (!reps || isNaN(r) || r < 1) return;
    setSaving(true);
    await addExerciseSet({
      sessionId, exerciseName: exercise.name,
      setNumber: setCount + 1, reps: r,
      weight: isNaN(w) ? 0 : w, leftArmFlag: false,
    });
    setSaving(false);
    onChanged();
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    await deleteExerciseSet(id);
    setDeleting(null);
    onChanged();
  };

  return (
    <div className="rounded-2xl overflow-hidden border transition-colors"
         style={{
           backgroundColor: 'var(--bg-surface)',
           borderColor: expanded ? 'var(--accent-border)' : 'var(--border-default)',
         }}>
      <button onClick={() => setExpanded(e => !e)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left">
        <span className="w-5 h-5 rounded-full flex items-center justify-center
                         text-[10px] font-bold flex-shrink-0"
              style={{ backgroundColor: 'var(--bg-elevated)',
                       color: 'var(--text-muted)' }}>
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{exercise.name}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {setCount > 0 && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ color: 'var(--accent)',
                           backgroundColor: 'var(--accent-subtle)' }}>
              {setCount} {setCount === 1 ? 'set' : 'sets'}
            </span>
          )}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
               className={`w-4 h-4 transition-transform duration-200
                           ${expanded ? 'rotate-180' : ''}`}
               style={{ color: 'var(--text-faint)' }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-3 pt-2 space-y-3"
             style={{ borderTop: '1px solid var(--border-default)' }}>

          {/* Existing sets */}
          {existingLogs.map((log, i) => (
            <div key={log.id} className="flex items-center gap-2 rounded-xl px-3 py-2"
                 style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <span className="text-xs w-10" style={{ color: 'var(--text-faint)' }}>
                Set {i + 1}
              </span>
              <span className="text-sm flex-1">
                {log.reps} reps
                {log.weight > 0 && (
                  <span className="ml-1" style={{ color: 'var(--text-muted)' }}>
                    @ {log.weight} kg
                  </span>
                )}
              </span>
              {!sessionCompleted && (
                <button onClick={() => handleDelete(log.id)}
                        disabled={deleting === log.id}
                        style={{ color: 'var(--text-faint)' }}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none"
                       stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}

          {/* Add set */}
          {(
            <div className="flex gap-2 items-end">
              <div className="flex-1 space-y-1">
                <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Reps</label>
                <input type="number" value={reps}
                  onChange={e => setReps(e.target.value)}
                  min="1" max="100" className="input-base" />
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Weight (kg)
                </label>
                <input type="number" value={weight}
                  onChange={e => setWeight(e.target.value)}
                  placeholder="BW" min="0" max="500" className="input-base" />
              </div>
              <button onClick={handleAdd} disabled={saving}
                      className="px-4 py-2.5 rounded-xl text-sm font-semibold
                                 text-white transition-colors mb-0"
                      style={{ backgroundColor: 'var(--accent)' }}>
                {saving ? '...' : `+Set`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PastWorkoutEditor;