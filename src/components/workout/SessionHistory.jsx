import { useState, useEffect } from 'react';
import { getAllSessions, getExerciseLogsBySession } from '../../db/db';
import { formatDate } from '../../utils/dateUtils';

const MUSCLE_COLORS = {
  chest:     '#f43f5e', back:  '#10b981', shoulders: '#f59e0b',
  legs:      '#3b82f6', arms:  '#a78bfa', core:      '#06b6d4',
};

const SessionHistory = () => {
  const [sessions,  setSessions]  = useState([]);
  const [expanded,  setExpanded]  = useState(null);
  const [logsCache, setLogsCache] = useState({});
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      const data = await getAllSessions();
      if (!cancelled) { setSessions(data.reverse()); setLoading(false); }
    };
    fetch();
    return () => { cancelled = true; };
  }, []);

  const handleExpand = async (session) => {
    if (expanded === session.id) { setExpanded(null); return; }
    setExpanded(session.id);
    if (!logsCache[session.id]) {
      const logs = await getExerciseLogsBySession(session.id);
      setLogsCache(c => ({ ...c, [session.id]: logs }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          No sessions logged yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {sessions.map(s => {
        const isOpen = expanded === s.id;
        const logs   = logsCache[s.id] || [];
        const color  = MUSCLE_COLORS[s.muscle] || 'var(--text-muted)';
        const byExercise = logs.reduce((acc, l) => {
          if (!acc[l.exerciseName]) acc[l.exerciseName] = [];
          acc[l.exerciseName].push(l);
          return acc;
        }, {});

        return (
          <div key={s.id}
               className="rounded-2xl overflow-hidden border transition-colors"
               style={{
                 backgroundColor: 'var(--bg-surface)',
                 borderColor: isOpen ? 'var(--border-subtle)' : 'var(--border-default)',
               }}>
            <button
              onClick={() => handleExpand(s)}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold capitalize"
                        style={{ color }}>
                    {s.muscle}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-faint)' }}>
                    Week {s.week} · Cycle {s.cycle}
                  </span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {formatDate(s.date)}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {s.completed && (
                  <span className="text-[10px] font-semibold uppercase tracking-widest
                                   text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    Done
                  </span>
                )}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                     className={`w-4 h-4 transition-transform duration-200
                                 ${isOpen ? 'rotate-180' : ''}`}
                     style={{ color: 'var(--text-faint)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </button>

            {isOpen && (
              <div className="px-4 pb-4 pt-3 space-y-3"
                   style={{ borderTop: '1px solid var(--border-default)' }}>
                {logs.length === 0 ? (
                  <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
                    No sets logged.
                  </p>
                ) : (
                  Object.entries(byExercise).map(([name, sets]) => (
                    <div key={name} className="space-y-1">
                      <p className="text-xs font-semibold"
                         style={{ color: 'var(--text-secondary)' }}>
                        {name}
                      </p>
                      {sets.map((set, i) => (
                        <div key={set.id} className="flex items-center gap-2 text-sm pl-2">
                          <span className="w-10 text-xs"
                                style={{ color: 'var(--text-faint)' }}>
                            Set {i + 1}
                          </span>
                          <span>{set.reps} reps</span>
                          {set.weight > 0 && (
                            <span style={{ color: 'var(--text-muted)' }}>
                              @ {set.weight} kg
                            </span>
                          )}
                          {set.leftArmFlag && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full"
                                  style={{ color: '#d97706',
                                           backgroundColor: 'rgba(245,158,11,0.1)' }}>
                              L arm
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))
                )}
                {s.notes && (
                  <p className="text-xs italic pt-1"
                     style={{ color: 'var(--text-muted)' }}>
                    "{s.notes}"
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SessionHistory;