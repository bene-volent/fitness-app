import { useState } from 'react';
import { db } from '../../db/db';

// ── Data helpers ──────────────────────────────────────────────────────────────

const exportData = async () => {
  const [settings, weightLog, workoutSessions, exerciseLogs, runSessions, healthFlags] =
    await Promise.all([
      db.settings.toArray(),
      db.weightLog.toArray(),
      db.workoutSessions.toArray(),
      db.exerciseLogs.toArray(),
      db.runSessions.toArray(),
      db.healthFlags.toArray(),
    ]);
  const payload = {
    exportedAt: new Date().toISOString(), version: 1,
    settings, weightLog, workoutSessions, exerciseLogs, runSessions, healthFlags,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `conditioned-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

const importData = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data.version || !data.settings) { reject(new Error('Invalid backup file.')); return; }
      await Promise.all([
        db.settings.clear(), db.weightLog.clear(), db.workoutSessions.clear(),
        db.exerciseLogs.clear(), db.runSessions.clear(), db.healthFlags.clear(),
      ]);
      if (data.settings.length)       await db.settings.bulkAdd(data.settings);
      if (data.weightLog.length)       await db.weightLog.bulkAdd(data.weightLog);
      if (data.workoutSessions.length) await db.workoutSessions.bulkAdd(data.workoutSessions);
      if (data.exerciseLogs.length)    await db.exerciseLogs.bulkAdd(data.exerciseLogs);
      if (data.runSessions.length)     await db.runSessions.bulkAdd(data.runSessions);
      if (data.healthFlags.length)     await db.healthFlags.bulkAdd(data.healthFlags);
      resolve();
    } catch (err) { reject(err); }
  };
  reader.onerror = () => reject(new Error('Could not read file.'));
  reader.readAsText(file);
});

const deleteAllData = async () => {
  await Promise.all([
    db.settings.clear(), db.weightLog.clear(), db.workoutSessions.clear(),
    db.exerciseLogs.clear(), db.runSessions.clear(), db.healthFlags.clear(),
  ]);
};

// ── Component ─────────────────────────────────────────────────────────────────

const SettingsDrawer = ({ open, onClose, darkMode, onToggleDark }) => {
  const [exporting,     setExporting]     = useState(false);
  const [importing,     setImporting]     = useState(false);
  const [importError,   setImportError]   = useState('');
  const [importDone,    setImportDone]    = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting,      setDeleting]      = useState(false);

  const handleExport = async () => {
    setExporting(true);
    await exportData();
    setExporting(false);
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    setImporting(true);
    try {
      await importData(file);
      setImportDone(true);
      setTimeout(() => { setImportDone(false); window.location.reload(); }, 1500);
    } catch (err) {
      setImportError(err.message || 'Import failed.');
    }
    setImporting(false);
    e.target.value = '';
  };

  const handleDelete = async () => {
    setDeleting(true);
    await deleteAllData();
    setDeleting(false);
    setConfirmDelete(false);
    window.location.reload();
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50"
        style={{ backgroundColor: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 max-w-lg mx-auto
                   rounded-t-3xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border:          '1px solid var(--border-default)',
          borderBottom:    'none',
          boxShadow:       '0 -8px 40px rgba(0,0,0,0.18)',
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-10 h-1 rounded-full"
               style={{ backgroundColor: 'var(--border-default)' }} />
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto"
             style={{ maxHeight: '82vh',
                      paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 2rem)' }}>
          <div className="px-5 pt-1 space-y-6 pb-2">

            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold">Settings</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
                  Conditioned · 16-week plan
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full
                           transition-colors"
                style={{ backgroundColor: 'var(--bg-elevated)',
                         color: 'var(--text-muted)' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth={2} strokeLinecap="round" className="w-4 h-4">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* ── Appearance ── */}
            <Section title="Appearance" icon="🎨">
              <SettingRow
                label="Dark Mode"
                description={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                onClick={onToggleDark}
                right={<Toggle on={darkMode} />}
              />
            </Section>

            {/* ── Data ── */}
            <Section title="Data Management" icon="💾">
              <SettingRow
                label="Export Backup"
                description="Download all your data as a JSON file"
                onClick={handleExport}
                loading={exporting}
                right={
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs
                                  font-semibold"
                       style={{ backgroundColor: 'var(--accent-subtle)',
                                color: 'var(--accent)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                         className="w-3.5 h-3.5">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Export
                  </div>
                }
              />
              <Divider />
              <label className="block cursor-pointer">
                <SettingRow
                  label="Import Backup"
                  description="Restore from a previously exported JSON file"
                  loading={importing}
                  done={importDone}
                  doneLabel="Imported — reloading..."
                  asLabel
                  right={
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs
                                    font-semibold"
                         style={{ backgroundColor: 'var(--accent-subtle)',
                                  color: 'var(--accent)' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                           strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                           className="w-3.5 h-3.5">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                        <polyline points="7 10 12 5 17 10" />
                        <line x1="12" y1="5" x2="12" y2="15" />
                      </svg>
                      Import
                    </div>
                  }
                />
                <input type="file" accept=".json" className="hidden"
                       onChange={handleImportFile} />
              </label>
              {importError && (
                <p className="text-xs text-red-500 px-4 pb-3">{importError}</p>
              )}
            </Section>

            {/* ── Danger ── */}
            <Section title="Danger Zone" icon="⚠️">
              {!confirmDelete ? (
                <SettingRow
                  label="Delete All Data"
                  description="Permanently removes all logs, sessions and settings"
                  onClick={() => setConfirmDelete(true)}
                  danger
                  right={
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                                    text-xs font-semibold"
                         style={{ backgroundColor: 'rgba(239,68,68,0.1)',
                                  color: '#ef4444' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                           strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                           className="w-3.5 h-3.5">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                      </svg>
                      Delete
                    </div>
                  }
                />
              ) : (
                <div className="p-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center
                                    flex-shrink-0 text-lg"
                         style={{ backgroundColor: 'rgba(239,68,68,0.1)' }}>
                      ⚠️
                    </div>
                    <div>
                      <p className="text-sm font-bold" style={{ color: '#ef4444' }}>
                        This cannot be undone
                      </p>
                      <p className="text-xs mt-1 leading-relaxed"
                         style={{ color: 'var(--text-muted)' }}>
                        All workout logs, run sessions, weight entries and settings
                        will be permanently deleted. Export a backup first if you
                        want to keep your data.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setConfirmDelete(false)}
                      className="flex-1 py-2.5 rounded-xl text-sm font-semibold
                                 transition-colors"
                      style={{ backgroundColor: 'var(--bg-elevated)',
                               color: 'var(--text-primary)' }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="flex-1 py-2.5 rounded-xl text-sm font-semibold
                                 text-white transition-colors"
                      style={{ backgroundColor: '#ef4444' }}
                    >
                      {deleting ? 'Deleting...' : 'Yes, delete all'}
                    </button>
                  </div>
                </div>
              )}
            </Section>

            {/* Footer */}
            <p className="text-center text-xs pb-2"
               style={{ color: 'var(--text-faint)' }}>
              All data is stored locally on this device.
            </p>

          </div>
        </div>
      </div>
    </>
  );
};

// ── Sub-components ────────────────────────────────────────────────────────────

const Section = ({ title, icon, children }) => (
  <div className="space-y-2">
    <div className="flex items-center gap-2 px-1">
      <span className="text-sm">{icon}</span>
      <p className="text-xs font-bold uppercase tracking-widest"
         style={{ color: 'var(--text-faint)' }}>
        {title}
      </p>
    </div>
    <div className="rounded-2xl overflow-hidden"
         style={{ backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)' }}>
      {children}
    </div>
  </div>
);

const Divider = () => (
  <div className="mx-4" style={{ height: '1px',
                                  backgroundColor: 'var(--border-default)' }} />
);

const SettingRow = ({
  label, description, onClick, right,
  loading, done, doneLabel, danger, asLabel,
}) => {
  const Tag = asLabel ? 'div' : 'button';
  return (
    <Tag
      onClick={asLabel ? undefined : onClick}
      className="w-full flex items-center gap-4 px-4 py-4 text-left
                 transition-colors"
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold leading-tight"
           style={{ color: danger ? '#ef4444' : 'var(--text-primary)' }}>
          {done ? doneLabel : loading ? 'Please wait...' : label}
        </p>
        {description && !done && !loading && (
          <p className="text-xs mt-0.5 leading-snug"
             style={{ color: 'var(--text-faint)' }}>
            {description}
          </p>
        )}
      </div>
      {!loading && !done && right}
      {loading && (
        <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      )}
      {done && (
        <svg viewBox="0 0 24 24" fill="none" stroke="#10b981"
             strokeWidth={2.5} strokeLinecap="round" className="w-5 h-5">
          <path d="M5 13l4 4L19 7" />
        </svg>
      )}
    </Tag>
  );
};

const Toggle = ({ on }) => (
  <div className="w-12 h-6 rounded-full relative transition-all duration-200 flex-shrink-0"
       style={{ backgroundColor: on ? 'var(--accent)' : 'var(--border-default)' }}>
    <div className="absolute top-0.5 bottom-0.5 aspect-square rounded-full
                    transition-all duration-200"
         style={{
           backgroundColor: '#ffffff',
           left: on ? 'calc(100% - 1.25rem - 2px)' : '2px',
           boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
         }} />
  </div>
);

export default SettingsDrawer;