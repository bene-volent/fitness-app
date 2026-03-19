import { useState } from 'react';
import HealthLog   from '../components/health/HealthLog';
import HealthInput from '../components/health/HealthInput';
import WeightCard  from '../components/dashboard/WeightCard';

const TAB = { log: 'log', add: 'add' };

const HealthPage = ({ today }) => {
  const [tab,     setTab]     = useState(TAB.log);
  const [refresh, setRefresh] = useState(0);

  const handleAdded = () => {
    setRefresh(r => r + 1);
    setTab(TAB.log);
  };

  return (
    <div className="space-y-4">

      {/* Quick weight log */}
      {today && (
        <WeightCard
          latestWeight={today.latestWeight}
          onLogged={today.reload}
        />
      )}

      {/* Tab bar */}
      <div className="tab-bar">
        {[
          { key: TAB.log, label: 'Flag Timeline' },
          { key: TAB.add, label: 'Add Note'      },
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

      {tab === TAB.log
        ? <HealthLog key={refresh} />
        : <HealthInput onAdded={handleAdded} />
      }

    </div>
  );
};

export default HealthPage;