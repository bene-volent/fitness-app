import { useState, useEffect } from 'react';
import { getAllRunSessions } from '../../db/db';
import { formatDate }        from '../../utils/dateUtils';

const RunHistory = () => {
  const [sessions, setSessions] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      const data = await getAllRunSessions();
      if (!cancelled) {
        setSessions(data.reverse());
        setLoading(false);
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, []);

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
          No run sessions logged yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {sessions.map(s => (
        <div key={s.id} className="card space-y-2">

          {/* Row 1 — date + badges */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
                {formatDate(s.date)}
              </p>
              <p className="text-sm font-semibold mt-0.5">
                Week {s.week}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {s.kneeFlag && (
                <span className="text-[10px] font-semibold uppercase tracking-widest
                                 px-2 py-0.5 rounded-full"
                      style={{ color: '#3b82f6',
                               backgroundColor: 'rgba(59,130,246,0.1)',
                               border: '1px solid rgba(59,130,246,0.2)' }}>
                  Knee flag
                </span>
              )}
              {s.completed && (
                <span className="text-[10px] font-semibold uppercase tracking-widest
                                 px-2 py-0.5 rounded-full text-emerald-600
                                 bg-emerald-500/10 border border-emerald-500/20">
                  Done
                </span>
              )}
            </div>
          </div>

          {/* Row 2 — prescription + duration */}
          <div className="flex items-center justify-between rounded-xl px-3 py-2"
               style={{ backgroundColor: 'var(--bg-elevated)' }}>
            <p className="text-xs flex-1 pr-2"
               style={{ color: 'var(--text-secondary)' }}>
              {s.prescription}
            </p>
            {s.durationMin > 0 && (
              <p className="text-sm font-bold flex-shrink-0"
                 style={{ color: 'var(--accent)' }}>
                {s.durationMin} min
              </p>
            )}
          </div>

          {/* Notes */}
          {s.notes ? (
            <p className="text-xs italic px-1"
               style={{ color: 'var(--text-faint)' }}>
              "{s.notes}"
            </p>
          ) : null}

        </div>
      ))}
    </div>
  );
};

export default RunHistory;