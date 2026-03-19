import { useState } from 'react';
import RunTracker from '../components/running/RunTracker';
import RunHistory from '../components/running/RunHistory';

const TAB = { today: 'today', history: 'history' };

const RunPage = ({ today }) => {
  const [tab, setTab] = useState(TAB.today);

  return (
    <div className="space-y-4">
      <div className="tab-bar">
        {[
          { key: TAB.today,   label: "Today's Run" },
          { key: TAB.history, label: 'History'     },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`tab-btn ${tab === key ? 'active' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === TAB.today   && <RunTracker today={today} />}
      {tab === TAB.history && <RunHistory />}
    </div>
  );
};

export default RunPage;