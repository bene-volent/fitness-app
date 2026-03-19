import { SCHEDULE, EXERCISES } from '../data/plan';
import { getRunWeek } from '../data/runningPlan';
import {
  getDayNumber,
  getWeekNumber,
  getSchedulePosition,
  getCycle,
} from './dateUtils';

// ─── Today's full plan context ────────────────────────────────────────────────

/**
 * Returns everything the app needs to know about today.
 * @param {string} startDate — ISO date string YYYY-MM-DD
 * @returns {object}
 */
export const getTodayContext = (startDate) => {
  const dayNumber       = getDayNumber(startDate);
  const weekNumber      = getWeekNumber(startDate);
  const schedulePos     = getSchedulePosition(startDate);
  const cycle           = getCycle(startDate);

  if (dayNumber < 1 || schedulePos === null) {
    return { status: 'not_started' };
  }

  if (dayNumber > 112) {
    return { status: 'completed' };
  }

  const scheduleDay     = SCHEDULE[schedulePos];
  const muscle          = scheduleDay.evening; // 'chest' | 'back' | ... | 'rest'
  const morningType     = scheduleDay.morning; // 'run' | 'rest' | 'walk'
  const isRestDay       = muscle === 'rest';
  const isRunMorning    = morningType === 'run';
  const isWalkMorning   = morningType === 'walk';

  // Exercises for today
  const exerciseBlock   = isRestDay
    ? null
    : EXERCISES[muscle]?.[cycle] || null;

  // Running prescription for today's week
  const runPrescription = getRunWeek(weekNumber);

  return {
    status:        'active',
    dayNumber,
    weekNumber,
    cycle,
    schedulePos,
    label:         scheduleDay.label,
    muscle,
    morningType,
    isRestDay,
    isRunMorning,
    isWalkMorning,
    exerciseBlock,   // { label, exercises: [{ name, note }] }
    runPrescription, // from runningPlan.js
  };
};

// ─── Get exercises for any given week + muscle ────────────────────────────────

/**
 * Returns the exercise block for a specific week number and muscle group.
 * Useful for history and analytics screens.
 */
export const getExercisesForWeek = (weekNumber, muscle) => {
  const cycle = ['A', 'B', 'C'][(weekNumber - 1) % 3];
  return EXERCISES[muscle]?.[cycle] || null;
};

// ─── Schedule helpers ─────────────────────────────────────────────────────────

/**
 * Returns the full 7-day schedule block for a given week,
 * with exercise lists and cycle resolved.
 */
export const getWeekSchedule = (weekNumber) => {
  const cycle = ['A', 'B', 'C'][(weekNumber - 1) % 3];
  return SCHEDULE.map((day) => ({
    ...day,
    cycle,
    exerciseBlock: day.evening !== 'rest'
      ? EXERCISES[day.evening]?.[cycle] || null
      : null,
  }));
};

// ─── Muscle label helper ──────────────────────────────────────────────────────

export const muscleLabel = (muscle, cycle) => {
  return EXERCISES[muscle]?.[cycle]?.label || muscle;
};

// ─── Morning session label ────────────────────────────────────────────────────

export const morningLabel = (morningType, weekNumber) => {
  if (morningType === 'rest') return 'Rest morning';
  if (morningType === 'walk') return 'Morning walk — 20–30 min';
  if (morningType === 'run') {
    const rp = getRunWeek(weekNumber);
    return rp ? rp.label : 'Morning run';
  }
  return '';
};