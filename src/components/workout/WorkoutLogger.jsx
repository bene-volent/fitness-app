import { useState, useEffect } from 'react';
import { getExerciseLogsBySession, updateSession, addHealthFlag } from '../../db/db';
import { muscleLabel } from '../../utils/planUtils';
import ExerciseCard from './ExerciseCard';

const MUSCLE_COLORS = {
  chest:     '#f43f5e',
  back:      '#10b981',
  shoulders: '#f59e0b',
  legs:      '#3b82f6',
  arms:      '#a78bfa',
  core:      '#06b6d4',
};

const WorkoutLogger = ({ today }) => {
  const { ctx, workoutSession, loading, reload } = today;
  const [logs,         setLogs]         = useState([]);
  const [sessionNotes, setSessionNotes] = useState('');
  const [completing,   setCompleting]   = useState(false);
  const [completed,    setCompleted]    = useState(false);

  useEffect(() => {
    if (!workoutSession) return;
    let cancelled = false;
    const fetch = async () => {
      const data = await getExerciseLogsBySession(workoutSession.id);
      if (!cancelled) {
        setLogs(data);
        setSessionNotes(workoutSession.notes || '');
        setCompleted(workoutSession.completed || false);
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, [workoutSession]);

  const handleSetLogged  = async () => {
    const data = await getExerciseLogsBySession(workoutSession.id);
    setLogs(data);
  };
  const handleSetDeleted = handleSetLogged;

  const handleLeftArmFlag = async (exerciseName) => {
    await addHealthFlag({ type: 'leftArm', context: exerciseName,
      note: 'Left arm fatigued before target muscle.' });
  };

  const handleCompleteSession = async () => {
    if (!workoutSession) return;
    setCompleting(true);
    await updateSession(workoutSession.id, { completed: true, notes: sessionNotes });
    setCompleted(true);
    setCompleting(false);
    reload();
  };

  const handleSaveNotes = async () => {
    if (!workoutSession) return;
    await updateSession(workoutSession.id, { notes: sessionNotes });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  if (!ctx || ctx.isRestDay) {
    return (
      <div className="card p-8 text-center space-y-2">
        <p className="text-lg font-semibold">Rest Day</p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          No evening session today. Recover well.
        </p>
      </div>
    );
  }

  if (!workoutSession || !ctx.exerciseBlock) {
    return (
      <div className="text-sm text-center pt-10" style={{ color: 'var(--text-muted)' }}>
        No session data found.
      </div>
    );
  }

  const { muscle, cycle, weekNumber } = ctx;
  const { exercises, label }          = ctx.exerciseBlock;
  const muscleColor                   = MUSCLE_COLORS[muscle] || 'var(--text-muted)';
  const logsByExercise = logs.reduce((acc, l) => {
    if (!acc[l.exerciseName]) acc[l.exerciseName] = [];
    acc[l.exerciseName].push(l);
    return acc;
  }, {});

  return (
    <div className="space-y-4">

      {/* Session header */}
      <div className="card space-y-1"
           style={{ borderColor: muscleColor + '44' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold"
               style={{ color: 'var(--text-muted)' }}>
              Week {weekNumber} · Cycle {cycle}
            </p>
            <p className="text-lg font-bold mt-0.5">{label}</p>
            <p className="text-xs capitalize mt-0.5"
               style={{ color: muscleColor }}>{muscle}</p>
          </div>
          {completed && (
            <div className="text-xs font-semibold uppercase tracking-widest
                            text-emerald-600 bg-emerald-500/10
                            border border-emerald-500/30 px-3 py-1.5 rounded-full">
              Done
            </div>
          )}
        </div>
      </div>

      {/* Injury reminder */}
      <div className="rounded-xl px-4 py-3 text-xs leading-relaxed"
           style={{ backgroundColor: 'rgba(245,158,11,0.1)',
                    border: '1px solid rgba(245,158,11,0.25)',
                    color: '#d97706' }}>
        <span className="font-semibold">Left arm note:</span> End any set where
        the left arm fatigues before the target muscle. Use the flag on each
        exercise to log it.
      </div>

      {exercises.map((ex, idx) => (
        <ExerciseCard
          key={ex.name}
          exercise={ex}
          index={idx}
          sessionId={workoutSession.id}
          existingLogs={logsByExercise[ex.name] || []}
          onSetLogged={handleSetLogged}
          onSetDeleted={handleSetDeleted}
          onLeftArmFlag={handleLeftArmFlag}
          sessionCompleted={completed}
        />
      ))}

      {/* Notes */}
      <div className="card space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Session Notes
        </p>
        <textarea
          value={sessionNotes}
          onChange={e => setSessionNotes(e.target.value)}
          onBlur={handleSaveNotes}
          placeholder="How did the session feel?"
          rows={3}
          className="input-base resize-none"
        />
      </div>

      {!completed && (
        <button
          onClick={handleCompleteSession}
          disabled={completing || logs.length === 0}
          className="btn-primary"
          style={logs.length === 0
            ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-faint)' }
            : { backgroundColor: '#059669' }}
        >
          {completing ? 'Saving...'
            : logs.length === 0 ? 'Log at least one set to complete'
            : 'Mark Session Complete'}
        </button>
      )}
    </div>
  );
};

export default WorkoutLogger;