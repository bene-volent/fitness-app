import { useState, useEffect } from 'react';
import {
  getWeightLog, getAllRunSessions,
  getAllSessions, getExerciseLogsBySession,
} from '../db/db';
import usePlan        from '../hooks/usePlan';
import WeightChart    from '../components/analytics/WeightChart';
import RunChart       from '../components/analytics/RunChart';
import VolumeChart    from '../components/analytics/VolumeChart';
import StatsRow       from '../components/analytics/StatsRow';

const AnalyticsPage = () => {
  const { todayCtx, loading: planLoading } = usePlan();

  const [weightLog,   setWeightLog]   = useState([]);
  const [runSessions, setRunSessions] = useState([]);
  const [volumeData,  setVolumeData]  = useState([]);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      const [wLog, runs, sessions] = await Promise.all([
        getWeightLog(), getAllRunSessions(), getAllSessions(),
      ]);
      const volMap = {};
      for (const s of sessions) {
        const logs = await getExerciseLogsBySession(s.id);
        const vol  = logs.reduce((sum, l) => sum + (l.reps * (l.weight || 0)), 0);
        const key  = `W${s.week}`;
        if (!volMap[key]) volMap[key] = { week: key };
        volMap[key][s.muscle] = (volMap[key][s.muscle] || 0) + vol;
      }
      if (!cancelled) {
        setWeightLog(wLog);
        setRunSessions(runs.filter(r => r.completed));
        setVolumeData(Object.values(volMap));
        setLoading(false);
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, []);

  if (loading || planLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
             style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <StatsRow
        weightLog={weightLog}
        runSessions={runSessions}
        todayCtx={todayCtx}
      />
      <WeightChart data={weightLog}   />
      <RunChart    data={runSessions} />
      <VolumeChart data={volumeData}  />
    </div>
  );
};

export default AnalyticsPage;