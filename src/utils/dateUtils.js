import { CYCLES } from '../data/plan';

// ─── Core day calculation ─────────────────────────────────────────────────────

/**
 * Returns the 1-indexed day number from the start date to today.
 * Day 1 = start date itself.
 */
export const getDayNumber = (startDate) => {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = today - start;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return diffDays + 1; // Day 1 on start date
};

/**
 * Returns the 1-indexed week number (1–16).
 * Clamps to 16 after the plan ends.
 */
export const getWeekNumber = (startDate) => {
  const day = getDayNumber(startDate);
  if (day < 1) return 0; // Before start
  return Math.min(Math.ceil(day / 7), 16);
};

/**
 * Returns the 0-indexed position within the 7-day schedule block.
 * 0 = Chest+Run, 1 = Back, 2 = Shoulders+Run, 3 = Legs, 4 = Arms+Run, 5 = Core+Walk, 6 = Rest
 */
export const getSchedulePosition = (startDate) => {
  const day = getDayNumber(startDate);
  if (day < 1) return null;
  return (day - 1) % 7;
};

/**
 * Returns the cycle letter for the current week — 'A', 'B', or 'C'.
 */
export const getCycle = (startDate) => {
  const week = getWeekNumber(startDate);
  if (week < 1) return null;
  return CYCLES[(week - 1) % 3];
};

/**
 * Returns a formatted date string YYYY-MM-DD for today.
 */
export const todayStr = () => {
  return new Date().toISOString().slice(0, 10);
};

/**
 * Formats a YYYY-MM-DD string to a readable label e.g. "Thu, 19 Mar 2026"
 */
export const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Returns true if the plan has started and not yet ended.
 */
export const isPlanActive = (startDate) => {
  const day = getDayNumber(startDate);
  return day >= 1 && day <= 112; // 16 weeks × 7 days
};

/**
 * Returns how many days remain in the 16-week plan.
 */
export const daysRemaining = (startDate) => {
  const day = getDayNumber(startDate);
  return Math.max(0, 112 - day + 1);
};

/**
 * Returns the overall plan completion percentage (0–100).
 */
export const planProgress = (startDate) => {
  const day = getDayNumber(startDate);
  return Math.min(100, Math.max(0, Math.round(((day - 1) / 112) * 100)));
};