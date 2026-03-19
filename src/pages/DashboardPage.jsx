import useToday from '../hooks/useToday';
import usePlan  from '../hooks/usePlan';
import TodayCard       from '../components/dashboard/TodayCard';
import WeightCard      from '../components/dashboard/WeightCard';
import PlanProgressCard from '../components/dashboard/PlanProgressCard';
import WeekScheduleCard from '../components/dashboard/WeekScheduleCard';

const DashboardPage = () => {
  const { ctx, workoutSession, runSession, latestWeight, loading: todayLoading, reload } = useToday();
  const { todayCtx, weekSchedule, progress, daysLeft, loading: planLoading } = usePlan();

  if (todayLoading || planLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent
                        rounded-full animate-spin" />
      </div>
    );
  }

  if (!ctx || ctx.status === 'not_started') {
    return (
      <div className="text-neutral-500 text-sm text-center pt-20">
        Programme has not started yet.
      </div>
    );
  }

  if (ctx.status === 'completed') {
    return (
      <div className="text-center pt-20 space-y-2">
        <p className="text-2xl font-bold text-indigo-400">Programme Complete</p>
        <p className="text-neutral-400 text-sm">16 weeks done. Well done.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <TodayCard
        ctx={ctx}
        workoutSession={workoutSession}
        runSession={runSession}
      />
      <WeightCard
        latestWeight={latestWeight}
        onLogged={reload}
      />
      <PlanProgressCard
        progress={progress}
        daysLeft={daysLeft}
        weekNumber={ctx.weekNumber}
        cycle={ctx.cycle}
      />
      <WeekScheduleCard
        schedule={weekSchedule}
        currentPos={ctx.schedulePos}
      />
    </div>
  );
};

export default DashboardPage;