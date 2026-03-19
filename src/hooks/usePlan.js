import { useState, useEffect } from 'react';
import { getSetting } from '../db/db';
import { getTodayContext, getWeekSchedule } from '../utils/planUtils';
import { getWeekNumber, getCycle, planProgress, daysRemaining } from '../utils/dateUtils';

/**
 * usePlan — loads the start date from IndexedDB and derives
 * all plan-level state. Use this in any component that needs
 * to know where the user is in the 16-week programme.
 */
const usePlan = () => {
  const [startDate,    setStartDate]    = useState(null);
  const [todayCtx,     setTodayCtx]     = useState(null);
  const [weekSchedule, setWeekSchedule] = useState(null);
  const [progress,     setProgress]     = useState(0);
  const [daysLeft,     setDaysLeft]     = useState(0);
  const [loading,      setLoading]      = useState(true);

  const load = async () => {
    setLoading(true);
    const sd = await getSetting('startDate');
    if (!sd) {
      setLoading(false);
      return;
    }
    const ctx      = getTodayContext(sd);
    const week     = getWeekNumber(sd);
    const schedule = getWeekSchedule(week);
    const pct      = planProgress(sd);
    const left     = daysRemaining(sd);

    setStartDate(sd);
    setTodayCtx(ctx);
    setWeekSchedule(schedule);
    setProgress(pct);
    setDaysLeft(left);
    setLoading(false);
  };

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      const sd = await getSetting('startDate');
      if (cancelled) return;
      if (!sd) { setLoading(false); return; }

      const ctx      = getTodayContext(sd);
      const week     = getWeekNumber(sd);
      const schedule = getWeekSchedule(week);
      const pct      = planProgress(sd);
      const left     = daysRemaining(sd);

      setStartDate(sd);
      setTodayCtx(ctx);
      setWeekSchedule(schedule);
      setProgress(pct);
      setDaysLeft(left);
      setLoading(false);
    };
    run();
    return () => { cancelled = true; };
  }, []);

  return {
    startDate,
    todayCtx,
    weekSchedule,
    progress,
    daysLeft,
    loading,
    reload: load, // Call after onboarding saves the start date
  };
};

export default usePlan;