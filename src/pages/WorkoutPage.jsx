import { useState } from 'react';
import WorkoutLogger   from '../components/workout/WorkoutLogger';
import SessionHistory  from '../components/workout/SessionHistory';
import PastDayEditor   from '../components/history/PastDayEditor';

const TAB = { logger: 'logger', history: 'history', edit: 'edit' };

const WorkoutPage = ({ today }) => {
  const [tab, setTab] = useState(TAB.logger);

  return (
    <div className="space-y-4">
      <div className="tab-bar">
        {[
          { key: TAB.logger,  label: "Today"   },
          { key: TAB.history, label: 'History' },
          { key: TAB.edit,    label: 'Edit Day' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setTab(key)}
                  className={`tab-btn ${tab === key ? 'active' : ''}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === TAB.logger  && <WorkoutLogger today={today} />}
      {tab === TAB.history && <SessionHistory />}
      {tab === TAB.edit    && <PastDayEditor />}
    </div>
  );
};

export default WorkoutPage;