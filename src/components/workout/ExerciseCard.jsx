import { useState } from 'react';
import { addExerciseSet, deleteExerciseSet } from '../../db/db';

const ExerciseCard = ({
  exercise, index, sessionId, existingLogs,
  onSetLogged, onSetDeleted, onLeftArmFlag, sessionCompleted,
}) => {
  const [expanded,  setExpanded]  = useState(false);
  const [reps,      setReps]      = useState('15');
  const [weight,    setWeight]    = useState('');
  const [leftArm,   setLeftArm]   = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [flagged,   setFlagged]   = useState(false);
  const [deleting,  setDeleting]  = useState(null);

  const setCount = existingLogs.length;

  const handleAddSet = async () => {
    const r = parseInt(reps);
    const w = parseFloat(weight);
    if (!reps || isNaN(r) || r < 1) return;
    setSaving(true);
    if (leftArm) {
      await onLeftArmFlag(exercise.name);
      setFlagged(true);
      setTimeout(() => setFlagged(false), 3000);
    }
    await addExerciseSet({
      sessionId, exerciseName: exercise.name,
      setNumber: setCount + 1, reps: r,
      weight: isNaN(w) ? 0 : w, leftArmFlag: leftArm,
    });
    setLeftArm(false);
    setSaving(false);
    onSetLogged();
  };

  const handleDeleteSet = async (id) => {
    setDeleting(id);
    await deleteExerciseSet(id);
    setDeleting(null);
    onSetDeleted();
  };

  return (
    <div className="rounded-2xl overflow-hidden border transition-colors"
         style={{
           backgroundColor: 'var(--bg-surface)',
           borderColor: expanded ? 'var(--accent-border)' : 'var(--border-default)',
         }}>

      {/* Header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
      >
        <span className="w-6 h-6 rounded-full flex items-center justify-center
                         text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: 'var(--bg-elevated)',
                       color: 'var(--text-muted)' }}>
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{exercise.name}</p>
          {exercise.note && (
            <p className="text-xs truncate mt-0.5"
               style={{ color: 'var(--text-faint)' }}>
              {exercise.note}
            </p>
          )}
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
        <div className="px-4 pb-4 space-y-4 pt-3"
             style={{ borderTop: '1px solid var(--border-default)' }}>

          {/* Logged sets */}
          {existingLogs.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-widest mb-2"
                 style={{ color: 'var(--text-faint)' }}>
                Logged sets
              </p>
              {existingLogs.map((log, i) => (
                <div key={log.id}
                     className="flex items-center gap-2 rounded-xl px-3 py-2"
                     style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <span className="text-xs w-10" style={{ color: 'var(--text-faint)' }}>
                    Set {i + 1}
                  </span>
                  <span className="text-sm font-medium flex-1">
                    {log.reps} reps
                    {log.weight > 0 && (
                      <span className="ml-1" style={{ color: 'var(--text-muted)' }}>
                        @ {log.weight} kg
                      </span>
                    )}
                  </span>
                  {log.leftArmFlag && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{ color: '#d97706',
                                   backgroundColor: 'rgba(245,158,11,0.1)' }}>
                      L arm
                    </span>
                  )}
                  {!sessionCompleted && (
                    <button
                      onClick={() => handleDeleteSet(log.id)}
                      disabled={deleting === log.id}
                      className="transition-colors ml-1"
                      style={{ color: 'var(--text-faint)' }}
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none"
                           stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Add set form */}
          {!sessionCompleted && (
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-widest"
                 style={{ color: 'var(--text-faint)' }}>
                Add set
              </p>

              <div className="flex gap-2">
                <div className="flex-1 space-y-1">
                  <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Reps</label>
                  <input type="number" value={reps}
                    onChange={e => setReps(e.target.value)}
                    min="1" max="100" className="input-base" />
                </div>
                <div className="flex-1 space-y-1">
                  <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Weight (kg)</label>
                  <input type="number" value={weight}
                    onChange={e => setWeight(e.target.value)}
                    placeholder="BW" min="0" max="500" className="input-base" />
                </div>
              </div>

              {/* Left arm flag */}
              <button
                onClick={() => setLeftArm(a => !a)}
                className="w-full flex items-center gap-2 px-3 py-2.5
                           rounded-xl border text-sm font-medium transition-colors"
                style={{
                  backgroundColor: leftArm ? 'rgba(245,158,11,0.1)' : 'var(--bg-elevated)',
                  borderColor:     leftArm ? 'rgba(245,158,11,0.4)' : 'var(--border-default)',
                  color:           leftArm ? '#d97706' : 'var(--text-muted)',
                }}
              >
                <div className="w-4 h-4 rounded border-2 flex items-center
                                justify-center flex-shrink-0"
                     style={{
                       borderColor:      leftArm ? '#d97706' : 'var(--border-default)',
                       backgroundColor:  leftArm ? '#d97706' : 'transparent',
                     }}>
                  {leftArm && (
                    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5"
                         fill="none" stroke="#fff" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                            d="M2 6l3 3 5-5" />
                    </svg>
                  )}
                </div>
                Left arm fatigued before target muscle
              </button>

              {flagged && (
                <p className="text-xs" style={{ color: '#d97706' }}>
                  Left arm flag logged to Health record.
                </p>
              )}

              <button
                onClick={handleAddSet}
                disabled={saving}
                className="btn-primary"
              >
                {saving ? 'Saving...' : `Log Set ${setCount + 1}`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExerciseCard;