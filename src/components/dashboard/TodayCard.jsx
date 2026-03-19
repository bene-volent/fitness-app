import { formatDate, todayStr } from '../../utils/dateUtils';
import { morningLabel, muscleLabel } from '../../utils/planUtils';

const MUSCLE_COLORS = {
  chest:     '#f43f5e',
  back:      '#10b981',
  shoulders: '#f59e0b',
  legs:      '#3b82f6',
  arms:      '#a78bfa',
  core:      '#06b6d4',
  rest:      'var(--text-faint)',
};

const Badge = ({ label, color }) => (
  <span className="text-[11px] font-semibold uppercase tracking-widest
                   px-2.5 py-1 rounded-full"
        style={{ backgroundColor: 'var(--bg-elevated)', color }}>
    {label}
  </span>
);

const StatusDot = ({ done }) => (
  <div className="w-3 h-3 rounded-full flex-shrink-0"
       style={{ backgroundColor: done ? '#10b981' : 'var(--border-default)' }} />
);

const TodayCard = ({ ctx, workoutSession, runSession }) => {
  const {
    weekNumber, cycle, dayNumber,
    muscle, morningType, isRestDay,
    isRunMorning, exerciseBlock,
  } = ctx;

  const muscleColor  = MUSCLE_COLORS[muscle] || 'var(--text-muted)';
  const morningColor = morningType === 'run' ? 'var(--accent)' : morningType === 'walk' ? '#14b8a6' : 'var(--text-faint)';
  const morningLbl   = morningLabel(morningType, weekNumber);
  const muscleLbl    = isRestDay ? 'Rest Day' : muscleLabel(muscle, cycle);
  const workoutDone  = workoutSession?.completed;
  const runDone      = runSession?.completed;

  return (
    <div className="card space-y-4">

      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs tracking-wide" style={{ color: 'var(--text-faint)' }}>
            {formatDate(todayStr())}
          </p>
          <h2 className="text-xl font-bold mt-0.5">
            {isRestDay ? 'Rest Day' : ctx.label}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Day</p>
          <p className="text-2xl font-bold leading-none" style={{ color: 'var(--accent)' }}>
            {dayNumber}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>of 112</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge label={`Week ${weekNumber}`} color="var(--text-secondary)" />
        <Badge label={`Cycle ${cycle}`}     color="var(--text-secondary)" />
        <Badge label={morningType === 'run' ? 'Run morning' : morningType === 'walk' ? 'Walk morning' : 'Rest morning'}
               color={morningColor} />
        {!isRestDay && (
          <Badge label={muscleLbl} color={muscleColor} />
        )}
      </div>

      <div className="space-y-2 pt-1">
        <div className="card-elevated flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest mb-0.5"
               style={{ color: 'var(--text-faint)' }}>
              Morning
            </p>
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{morningLbl}</p>
          </div>
          {isRunMorning && <StatusDot done={runDone} />}
        </div>

        {!isRestDay && (
          <div className="card-elevated flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest mb-0.5"
                 style={{ color: 'var(--text-faint)' }}>
                Evening
              </p>
              <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                {exerciseBlock?.label || muscleLbl}
                {' '}
                <span className="text-xs font-medium capitalize"
                      style={{ color: muscleColor }}>
                  — {muscle}
                </span>
              </p>
            </div>
            <StatusDot done={workoutDone} />
          </div>
        )}
      </div>

    </div>
  );
};

export default TodayCard;