// Each entry maps to one week (1–16).
// type: 'walk' | 'intervals' | 'jog' | 'run'
// intervals: array of { phase: 'walk'|'jog', label: string, rounds: number }
//   — used by the interval timer in the Run screen.

export const RUNNING_PLAN = [
  // ── Weeks 1–4 | Foundation Walking ──────────────────────────────────────────
  {
    week: 1,
    phase: 'Weeks 1–4: Foundation Walking',
    type: 'walk',
    label: 'Brisk walk, 20 minutes',
    durationMin: 20,
    intervals: null,
    note: 'Focus on brisk pace. Stretch calves immediately after.',
  },
  {
    week: 2,
    phase: 'Weeks 1–4: Foundation Walking',
    type: 'walk',
    label: 'Brisk walk, 22 minutes',
    durationMin: 22,
    intervals: null,
    note: 'Keep pace consistent. No rushing.',
  },
  {
    week: 3,
    phase: 'Weeks 1–4: Foundation Walking',
    type: 'walk',
    label: 'Brisk walk, 25 minutes',
    durationMin: 25,
    intervals: null,
    note: 'Longest walk so far. Maintain upright posture.',
  },
  {
    week: 4,
    phase: 'Weeks 1–4: Foundation Walking',
    type: 'intervals',
    label: 'Walk 20 min + 4 × Jog 30 sec',
    durationMin: 28,
    intervals: [
      { phase: 'walk',  label: 'Brisk Walk',  durationSec: 1200, rounds: 1 },
      { phase: 'jog',   label: 'Jog',         durationSec: 30,   rounds: 4, walkBetweenSec: 120 },
    ],
    note: 'First jog efforts. Very easy pace. 2-min walk between each jog.',
  },

  // ── Weeks 5–8 | Walk-Jog Intervals ──────────────────────────────────────────
  {
    week: 5,
    phase: 'Weeks 5–8: Walk-Jog Intervals',
    type: 'intervals',
    label: 'Walk 2 min / Jog 30 sec — 6 rounds',
    durationMin: 15,
    intervals: [
      { phase: 'walk', label: 'Walk', durationSec: 120, rounds: 6 },
      { phase: 'jog',  label: 'Jog',  durationSec: 30,  rounds: 6 },
    ],
    roundStructure: { walkSec: 120, jogSec: 30, rounds: 6 },
    note: 'Alternate walk and jog each round.',
  },
  {
    week: 6,
    phase: 'Weeks 5–8: Walk-Jog Intervals',
    type: 'intervals',
    label: 'Walk 2 min / Jog 1 min — 6 rounds',
    durationMin: 18,
    intervals: null,
    roundStructure: { walkSec: 120, jogSec: 60, rounds: 6 },
    note: 'Jog duration doubles from last week.',
  },
  {
    week: 7,
    phase: 'Weeks 5–8: Walk-Jog Intervals',
    type: 'intervals',
    label: 'Walk 1.5 min / Jog 1.5 min — 6 rounds',
    durationMin: 18,
    intervals: null,
    roundStructure: { walkSec: 90, jogSec: 90, rounds: 6 },
    note: 'Equal walk and jog time. Midpoint of the programme.',
  },
  {
    week: 8,
    phase: 'Weeks 5–8: Walk-Jog Intervals',
    type: 'intervals',
    label: 'Walk 1 min / Jog 2 min — 6 rounds',
    durationMin: 18,
    intervals: null,
    roundStructure: { walkSec: 60, jogSec: 120, rounds: 6 },
    note: 'Jog now exceeds walk. Total jog time ~12 minutes.',
  },

  // ── Weeks 9–12 | Extended Jog Blocks ────────────────────────────────────────
  {
    week: 9,
    phase: 'Weeks 9–12: Extended Jog Blocks',
    type: 'intervals',
    label: 'Jog 2 min / Walk 1 min — 5 rounds',
    durationMin: 15,
    intervals: null,
    roundStructure: { jogSec: 120, walkSec: 60, rounds: 5, jogFirst: true },
    note: 'Jog comes first now. Walk is the recovery.',
  },
  {
    week: 10,
    phase: 'Weeks 9–12: Extended Jog Blocks',
    type: 'intervals',
    label: 'Jog 3 min / Walk 1 min — 4 rounds',
    durationMin: 16,
    intervals: null,
    roundStructure: { jogSec: 180, walkSec: 60, rounds: 4, jogFirst: true },
    note: 'Longer jog blocks. Stay at conversational pace.',
  },
  {
    week: 11,
    phase: 'Weeks 9–12: Extended Jog Blocks',
    type: 'intervals',
    label: 'Jog 5 min / Walk 1 min — 3 rounds',
    durationMin: 18,
    intervals: null,
    roundStructure: { jogSec: 300, walkSec: 60, rounds: 3, jogFirst: true },
    note: 'Nearly continuous running. Walk is a short buffer only.',
  },
  {
    week: 12,
    phase: 'Weeks 9–12: Extended Jog Blocks',
    type: 'jog',
    label: 'Jog 8–10 minutes non-stop',
    durationMin: 10,
    intervals: null,
    roundStructure: null,
    note: 'First continuous run. Pace does not matter — just keep moving.',
  },

  // ── Weeks 13–16 | 1 km Build ─────────────────────────────────────────────────
  {
    week: 13,
    phase: 'Weeks 13–16: 1 km Build',
    type: 'run',
    label: 'Run 5 min, walk 2 min, run 5 min',
    durationMin: 12,
    intervals: null,
    roundStructure: { jogSec: 300, walkSec: 120, rounds: 2, jogFirst: true },
    note: 'Two solid run blocks. Walk is a brief reset.',
  },
  {
    week: 14,
    phase: 'Weeks 13–16: 1 km Build',
    type: 'run',
    label: 'Run 8 minutes non-stop',
    durationMin: 8,
    intervals: null,
    roundStructure: null,
    note: 'Continuous run. You are ready for the 1 km attempt next week.',
  },
  {
    week: 15,
    phase: 'Weeks 13–16: 1 km Build',
    type: 'run',
    label: '1 km Attempt',
    durationMin: 12,
    intervals: null,
    roundStructure: null,
    milestone: true,
    note: 'Run at a steady comfortable pace. No stopping. Time yourself.',
  },
  {
    week: 16,
    phase: 'Weeks 13–16: 1 km Build',
    type: 'run',
    label: '1 km Easy Run',
    durationMin: 12,
    intervals: null,
    roundStructure: null,
    milestone: true,
    note: 'Relaxed and comfortable. You have completed the programme.',
  },
];

export const getRunWeek = (week) => {
  return RUNNING_PLAN.find(r => r.week === week) || RUNNING_PLAN[0];
};