import { useState, useEffect } from 'react';
import { getSetting }         from '../../db/db';
import { formatDate }         from '../../utils/dateUtils';
import { SCHEDULE, EXERCISES, CYCLES } from '../../data/plan';
import { getRunWeek }         from '../../data/runningPlan';
import PastWorkoutEditor      from './PastWorkoutEditor';
import PastRunEditor          from './PastRunEditor';
import PastWeightEditor       from './PastWeightEditor';

const SECTION = { workout: 'workout', run: 'run', weight: 'weight' };

// Derive plan context for any arbitrary date string
const getContextForDate = (dateStr, startDate) => {
  const start  = new Date(startDate + 'T00:00:00');
  const target = new Date(dateStr   + 'T00:00:00');
  const dayNum = Math.floor((target - start) / (1000 * 60 * 60 * 24)) + 1;
  const weekNum = Math.min(Math.ceil(dayNum / 7), 16);
  const pos     = (dayNum - 1) % 7;
  const cycle   = CYCLES[(weekNum - 1) % 3];
  const day     = SCHEDULE[pos];
  const muscle  = day.evening;

  return {
    dayNumber:       dayNum,
    weekNumber:      weekNum,
    cycle,
    schedulePos:     pos,
    label:           day.label,
    muscle,
    morningType:     day.morning,
    isRestDay:       muscle === 'rest',
    isRunMorning:    day.morning === 'run',
    isWalkMorning:   day.morning === 'walk',
    exerciseBlock:   muscle === 'rest' ? null : EXERCISES[muscle]?.[cycle] || null,
    runPrescription: getRunWeek(weekNum),
  };
};

const PastDayEditor = ({ onClose }) => {
  const [startDate,  setStartDate]  = useState(null);
  const [pickedDate, setPickedDate] = useState('');
  const [dayCtx,     setDayCtx]     = useState(null);
  const [section,    setSection]    = useState(SECTION.workout);
  const [error,      setError]      = useState('');

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const sd = await getSetting('startDate');
      if (!cancelled) setStartDate(sd);
    };
    init();
    return () => { cancelled = true; };
  }, []);

  const handleDateChange = (e) => {
    const d = e.target.value;
    setPickedDate(d);
    setError('');
    setDayCtx(null);
    if (!d || !startDate) return;

    const today  = new Date(); today.setHours(0, 0, 0, 0);
    const picked = new Date(d + 'T00:00:00');
    const start  = new Date(startDate + 'T00:00:00');

    if (picked > today)  { setError('Cannot edit a future date.'); return; }
    if (picked < start)  { setError('Date is before your programme start date.'); return; }

    const ctx = getContextForDate(d, startDate);
    setDayCtx(ctx);
    // Auto-select best section for the day
    if (ctx.isRunMorning)    setSection(SECTION.run);
    else if (!ctx.isRestDay) setSection(SECTION.workout);
    else                     setSection(SECTION.weight);
  };

  if (!startDate) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  const availableSections = dayCtx ? [
    ...(dayCtx.isRunMorning  ? [SECTION.run]    : []),
    ...(!dayCtx.isRestDay    ? [SECTION.workout] : []),
    SECTION.weight,
  ] : [];

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex items-center gap-3">
        {onClose && (
          <button onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center
                             rounded-full transition-colors"
                  style={{ backgroundColor: 'var(--bg-elevated)',
                           color: 'var(--text-muted)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth={2} className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <div>
          <p className="text-sm font-semibold">Edit Past Day</p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Select any day since your programme started
          </p>
        </div>
      </div>

      {/* Date picker */}
      <div className="card space-y-3">
        <label className="text-xs font-semibold uppercase tracking-widest"
               style={{ color: 'var(--text-muted)' }}>
          Select Date
        </label>
        <input type="date" value={pickedDate}
          onChange={handleDateChange}
          min={startDate}
          max={new Date().toISOString().slice(0, 10)}
          className="input-base" />
        {error && <p className="text-xs text-red-500">{error}</p>}
        {dayCtx && (
          <div className="rounded-xl px-3 py-2.5"
               style={{ backgroundColor: 'var(--bg-elevated)' }}>
            <p className="text-sm font-semibold">{formatDate(pickedDate)}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Day {dayCtx.dayNumber} · Week {dayCtx.weekNumber} ·
              Cycle {dayCtx.cycle} · {dayCtx.label}
            </p>
          </div>
        )}
      </div>

      {/* Section tabs */}
      {dayCtx && availableSections.length > 0 && (
        <div className="tab-bar">
          {availableSections.map(s => (
            <button key={s} onClick={() => setSection(s)}
                    className={`tab-btn capitalize ${section === s ? 'active' : ''}`}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Editors */}
      {dayCtx && section === SECTION.workout && !dayCtx.isRestDay && (
        <PastWorkoutEditor date={pickedDate} ctx={dayCtx} />
      )}
      {dayCtx && section === SECTION.run && dayCtx.isRunMorning && (
        <PastRunEditor date={pickedDate} ctx={dayCtx} />
      )}
      {dayCtx && section === SECTION.weight && (
        <PastWeightEditor date={pickedDate} />
      )}

    </div>
  );
};

export default PastDayEditor;