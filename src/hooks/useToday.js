import { useState, useEffect } from 'react';
import {
  getSessionByDate,
  createWorkoutSession,
  getExerciseLogsBySession,
  getRunSessionByDate,
  getSetting,
  getWeightLog,
} from '../db/db';
import { getTodayContext } from '../utils/planUtils';
import { todayStr } from '../utils/dateUtils';

/**
 * useToday — manages all data for the current day.
 * Loads or creates today's workout session, run session,
 * and the latest weight entry. Used primarily by the
 * Dashboard and Workout/Run pages.
 */
const useToday = () => {
  const [ctx,            setCtx]            = useState(null);
  const [workoutSession, setWorkoutSession] = useState(null);
  const [exerciseLogs,   setExerciseLogs]   = useState([]);
  const [runSession,     setRunSession]     = useState(null);
  const [latestWeight,   setLatestWeight]   = useState(null);
  const [loading,        setLoading]        = useState(true);

  const today = todayStr();

  const load = async () => {
    setLoading(true);

    const startDate = await getSetting('startDate');
    if (!startDate) {
      setLoading(false);
      return;
    }

    // Derive today's plan context
    const todayCtx = getTodayContext(startDate);
    setCtx(todayCtx);

    // Load or create workout session (skip on rest day)
    if (todayCtx.status === 'active' && !todayCtx.isRestDay) {
      let session = await getSessionByDate(today);
      if (!session) {
        const id = await createWorkoutSession({
          date:      today,
          week:      todayCtx.weekNumber,
          cycle:     todayCtx.cycle,
          muscle:    todayCtx.muscle,
          completed: false,
          notes:     '',
        });
        session = { id, date: today, week: todayCtx.weekNumber, cycle: todayCtx.cycle, muscle: todayCtx.muscle, completed: false, notes: '' };
      }
      setWorkoutSession(session);

      const logs = await getExerciseLogsBySession(session.id);
      setExerciseLogs(logs);
    }

    // Load run session if it's a run morning
    if (todayCtx.status === 'active' && todayCtx.isRunMorning) {
      const runSess = await getRunSessionByDate(today);
      setRunSession(runSess || null);
    }

    // Latest weight entry
    const weightLog = await getWeightLog();
    if (weightLog.length > 0) {
      setLatestWeight(weightLog[weightLog.length - 1]);
    }

    setLoading(false);
  };

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      await load();
    };
    run();
    return () => { cancelled = true; };
  }, []);

  return {
    ctx,
    workoutSession,
    exerciseLogs,
    runSession,
    latestWeight,
    loading,
    reload: load,
  };
};

export default useToday;