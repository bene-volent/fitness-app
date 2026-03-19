import { useState } from 'react';
import { addHealthFlag } from '../../db/db';
import { todayStr }      from '../../utils/dateUtils';

const FLAG_TYPES = [
  { value: 'leftArm', label: 'Left Arm', desc: 'Arm fatigue, pain, or weakness'  },
  { value: 'knee',    label: 'Knee',     desc: 'Knee discomfort or instability'   },
  { value: 'general', label: 'General',  desc: 'Any other health note'            },
];

const HealthInput = ({ onAdded }) => {
  const [type,    setType]    = useState('general');
  const [context, setContext] = useState('');
  const [note,    setNote]    = useState('');
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async () => {
    setError('');
    if (!note.trim() && !context.trim()) {
      setError('Please add a note or context before saving.');
      return;
    }
    setSaving(true);
    await addHealthFlag({ type, context: context.trim(), note: note.trim(), date: todayStr() });
    setSaving(false);
    onAdded();
  };

  return (
    <div className="space-y-4">

      <div className="card space-y-1">
        <p className="text-sm font-semibold">Add a Health Note</p>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Manually record any pain, discomfort, or observation. Left arm and knee
          flags from sessions are logged automatically.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest"
           style={{ color: 'var(--text-muted)' }}>
          Flag Type
        </p>
        {FLAG_TYPES.map(({ value, label, desc }) => (
          <button key={value} onClick={() => setType(value)}
                  className="w-full flex items-center gap-3 px-4 py-3
                             rounded-xl border text-left transition-colors"
                  style={type === value
                    ? { backgroundColor: 'var(--accent-subtle)',
                        borderColor:     'var(--accent-border)' }
                    : { backgroundColor: 'var(--bg-surface)',
                        borderColor:     'var(--border-default)' }}>
            <div className="w-4 h-4 rounded-full border-2 flex-shrink-0
                            flex items-center justify-center"
                 style={{
                   borderColor:     type === value ? 'var(--accent)' : 'var(--border-default)',
                   backgroundColor: type === value ? 'var(--accent)' : 'transparent',
                 }}>
              {type === value && (
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium"
                 style={{ color: type === value ? 'var(--accent)' : 'var(--text-primary)' }}>
                {label}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Context (optional)
        </label>
        <input type="text" value={context}
          onChange={e => setContext(e.target.value)}
          placeholder="e.g. Incline Dumbbell Press, Morning run"
          className="input-base" />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Note
        </label>
        <textarea value={note} onChange={e => setNote(e.target.value)}
          placeholder="Describe what happened..."
          rows={3} className="input-base resize-none" />
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button onClick={handleSubmit} disabled={saving} className="btn-primary">
        {saving ? 'Saving...' : 'Save Flag'}
      </button>
    </div>
  );
};

export default HealthInput;