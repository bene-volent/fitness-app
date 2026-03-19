import { useState, useEffect } from 'react';
import { getAllHealthFlags } from '../../db/db';
import { formatDate }        from '../../utils/dateUtils';

const FLAG_CONFIG = {
  leftArm: { label: 'Left Arm', color: '#d97706', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', dot: '#d97706' },
  knee:    { label: 'Knee',     color: '#3b82f6', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', dot: '#3b82f6' },
  general: { label: 'General',  color: 'var(--text-muted)', bg: 'var(--bg-elevated)', border: 'var(--border-default)', dot: 'var(--text-muted)' },
};

const FILTERS = ['all', 'leftArm', 'knee', 'general'];

const HealthLog = () => {
  const [flags,   setFlags]   = useState([]);
  const [filter,  setFilter]  = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      const data = await getAllHealthFlags();
      if (!cancelled) { setFlags(data); setLoading(false); }
    };
    fetch();
    return () => { cancelled = true; };
  }, []);

  const filtered = filter === 'all' ? flags : flags.filter(f => f.type === filter);
  const counts   = flags.reduce((acc, f) => { acc[f.type] = (acc[f.type] || 0) + 1; return acc; }, {});

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Summary */}
      <div className="grid grid-cols-3 gap-2">
        {['leftArm', 'knee', 'general'].map(type => {
          const cfg = FLAG_CONFIG[type];
          return (
            <div key={type} className="rounded-2xl p-3 text-center border"
                 style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}>
              <p className="text-xl font-bold" style={{ color: cfg.color }}>
                {counts[type] || 0}
              </p>
              <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {cfg.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="text-xs font-medium px-3 py-1.5 rounded-full
                       border transition-colors"
            style={filter === f
              ? { backgroundColor: 'var(--accent)',
                  borderColor:     'var(--accent)',
                  color:           '#ffffff' }
              : { backgroundColor: 'var(--bg-surface)',
                  borderColor:     'var(--border-default)',
                  color:           'var(--text-muted)' }}
          >
            {f === 'all' ? `All (${flags.length})` : f === 'leftArm' ? 'Left Arm' : f}
          </button>
        ))}
      </div>

      {/* Timeline */}
      {filtered.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-faint)' }}>
            No flags recorded yet.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(flag => {
            const cfg = FLAG_CONFIG[flag.type] || FLAG_CONFIG.general;
            return (
              <div key={flag.id}
                   className="rounded-2xl px-4 py-3.5 flex items-start gap-3 border"
                   style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                     style={{ backgroundColor: cfg.dot }} />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest"
                          style={{ color: cfg.color }}>
                      {cfg.label}
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--text-faint)' }}>
                      {formatDate(flag.date)}
                    </span>
                  </div>
                  {flag.context && (
                    <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                      {flag.context}
                    </p>
                  )}
                  {flag.note && (
                    <p className="text-xs leading-relaxed"
                       style={{ color: 'var(--text-muted)' }}>
                      {flag.note}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HealthLog;