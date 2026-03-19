import { useState, useEffect, useRef } from 'react';

const IntervalTimer = ({ prescription, onClose }) => {
  const rs = prescription.roundStructure;
  const isSimple = !rs;

  const [running,      setRunning]      = useState(false);
  const [elapsed,      setElapsed]      = useState(0);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [phase,        setPhase]        = useState(rs?.jogFirst ? 'jog' : 'walk');
  const [done,         setDone]         = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && !done) {
      intervalRef.current = setInterval(() => {
        setElapsed(e => e + 1);
        setTotalElapsed(e => e + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, done]);

  const toggleRunning = () => setRunning(r => !r);

  const handleNextPhase = () => {
    if (!rs || done) return;
    const { rounds, jogFirst } = rs;
    if (phase === 'jog') {
      if (currentRound >= rounds) { setDone(true); setRunning(false); return; }
      setPhase('walk'); setElapsed(0);
    } else {
      const nextRound = jogFirst ? currentRound + 1 : currentRound;
      if (nextRound > rounds) { setDone(true); setRunning(false); return; }
      setCurrentRound(nextRound); setPhase('jog'); setElapsed(0);
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isJogPhase   = phase === 'jog';
  const targetSec    = !rs ? null : isJogPhase ? rs.jogSec : rs.walkSec;
  const phaseProgress = targetSec ? Math.min(elapsed / targetSec, 1) : null;
  const totalRounds  = rs?.rounds || 1;

  const R   = 80;
  const C   = 2 * Math.PI * R;
  const arc = phaseProgress !== null ? C * (1 - phaseProgress) : 0;

  const accentColor = isJogPhase ? 'var(--accent)' : '#14b8a6';
  const accentText  = isJogPhase ? 'var(--accent)' : '#14b8a6';

  if (done) {
    return (
      <div className="card p-8 text-center space-y-4">
        <p className="text-2xl font-bold text-emerald-600">Session Complete</p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Total time: {formatTime(totalElapsed)}
        </p>
        <button onClick={onClose} className="btn-primary"
                style={{ backgroundColor: 'var(--bg-elevated)',
                         color: 'var(--text-primary)' }}>
          Back to Run Log
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="card flex items-center justify-between py-3">
        <div>
          <p className="text-xs uppercase tracking-widest"
             style={{ color: 'var(--text-faint)' }}>
            {prescription.phase}
          </p>
          <p className="text-sm font-semibold">{prescription.label}</p>
        </div>
        <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth={2} className="w-5 h-5">
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Timer ring */}
      <div className="card flex flex-col items-center gap-5"
           style={rs ? {
             backgroundColor: isJogPhase
               ? 'var(--accent-subtle)' : 'rgba(20,184,166,0.08)',
             borderColor: isJogPhase
               ? 'var(--accent-border)' : 'rgba(20,184,166,0.3)',
           } : {}}>

        {rs && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest
                             px-3 py-1 rounded-full border"
                  style={{ color: accentText,
                           backgroundColor: isJogPhase
                             ? 'var(--accent-subtle)' : 'rgba(20,184,166,0.1)',
                           borderColor: accentColor + '66' }}>
              {isJogPhase ? 'Jog' : 'Walk'}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-faint)' }}>
              Round {currentRound} of {totalRounds}
            </span>
          </div>
        )}

        {/* SVG ring */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90"
               viewBox="0 0 200 200">
            <circle cx="100" cy="100" r={R} fill="none"
                    stroke="var(--bg-elevated)" strokeWidth="10" />
            {phaseProgress !== null && (
              <circle cx="100" cy="100" r={R} fill="none"
                      stroke={accentColor} strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={C} strokeDashoffset={arc}
                      style={{ transition: 'stroke-dashoffset 0.5s linear' }} />
            )}
          </svg>
          <div className="text-center z-10">
            <p className="text-4xl font-bold tabular-nums"
               style={{ color: accentText }}>
              {formatTime(elapsed)}
            </p>
            {targetSec && (
              <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>
                of {formatTime(targetSec)}
              </p>
            )}
          </div>
        </div>

        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
          Total: {formatTime(totalElapsed)}
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={toggleRunning}
                className="flex items-center justify-center gap-2 font-semibold
                           text-sm rounded-xl py-3.5 transition-colors"
                style={running
                  ? { backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)' }
                  : { backgroundColor: 'var(--accent)', color: '#fff' }}>
          {running ? (
            <><svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
            </svg>Pause</>
          ) : (
            <><svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M8 5v14l11-7z" />
            </svg>{totalElapsed === 0 ? 'Start' : 'Resume'}</>
          )}
        </button>

        {rs ? (
          <button onClick={handleNextPhase}
                  className="flex items-center justify-center gap-2 font-semibold
                             text-sm rounded-xl py-3.5 transition-colors text-white"
                  style={{ backgroundColor: isJogPhase ? '#14b8a6' : 'var(--accent)' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zM16 6h2v12h-2z" />
            </svg>
            {isJogPhase ? 'Switch to Walk' : 'Switch to Jog'}
          </button>
        ) : (
          <button onClick={() => { setDone(true); setRunning(false); }}
                  className="flex items-center justify-center gap-2 text-white
                             font-semibold text-sm rounded-xl py-3.5 transition-colors"
                  style={{ backgroundColor: '#059669' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth={2.5} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Finish Run
          </button>
        )}
      </div>

      {rs && (
        <p className="text-xs text-center" style={{ color: 'var(--text-faint)' }}>
          Tap "Switch" manually when you change pace. Timer counts up within each phase.
        </p>
      )}
    </div>
  );
};

export default IntervalTimer;