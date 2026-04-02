// ─── Schedule positions (0-indexed, repeats every 7 days) ────────────────────
// 0 = Run + Chest
// 1 = Rest + Back
// 2 = Run + Shoulders
// 3 = Rest + Legs
// 4 = Run + Arms
// 5 = Walk + Core
// 6 = Full Rest

export const SCHEDULE = [
  { position: 0, morning: 'run',  evening: 'chest',     label: 'Chest Day'     },
  { position: 1, morning: 'rest', evening: 'back',      label: 'Back Day'      },
  { position: 2, morning: 'run',  evening: 'shoulders', label: 'Shoulders Day' },
  { position: 3, morning: 'walk', evening: 'core',      label: 'Core Day'      },
  { position: 4, morning: 'run',  evening: 'arms',      label: 'Arms Day'      },
  { position: 5, morning: 'rest', evening: 'legs',      label: 'Legs Day'      },
  { position: 6, morning: 'rest', evening: 'rest',      label: 'Rest Day'      },
];

// ─── Cycles (A / B / C repeat every 3 weeks) ─────────────────────────────────
export const CYCLES = ['A', 'B', 'C'];

// ─── Exercises ────────────────────────────────────────────────────────────────

export const EXERCISES = {
  chest: {
    A: {
      label: 'Upper Chest',
      exercises: [
        { name: 'Incline Machine Press',      note: 'Start here — guided, protects left arm' },
        { name: 'Low Cable Fly',              note: 'Constant tension, no joint strain' },
        { name: 'Incline Dumbbell Press',     note: 'Light-moderate, control the descent' },
        { name: 'Incline Dumbbell Fly',       note: 'Stretch focus, very light' },
        { name: 'Incline Push-Up',            note: 'Bodyweight — use as fatigue gauge' },
        { name: 'High Cable Press',           note: 'Can go unilateral if needed' },
      ],
    },
    B: {
      label: 'Middle Chest',
      exercises: [
        { name: 'Machine Chest Press',        note: 'Start here — not barbell' },
        { name: 'Pec Deck',                   note: 'Isolation, no load on wrists' },
        { name: 'Cable Fly Mid',              note: 'Cable keeps tension, joint-friendly' },
        { name: 'Dumbbell Press',             note: 'Moderate weight, controlled' },
        { name: 'Push-Up',                    note: 'Bodyweight gauge' },
        { name: 'Cable Crossover Low-to-Mid', note: 'Finisher, light' },
      ],
    },
    C: {
      label: 'Lower Chest',
      exercises: [
        { name: 'Decline Machine Press',      note: 'Machine first' },
        { name: 'High Cable Fly',             note: 'Safe stretch' },
        { name: 'Decline Dumbbell Press',     note: 'Light, controlled' },
        { name: 'Cable Press Angled',         note: 'Consistent load' },
        { name: 'Dips',                       note: 'Bodyweight only — no added weight' },
        { name: 'Push-Up Feet Elevated',      note: 'Bodyweight finisher' },
      ],
    },
  },

  back: {
    A: {
      label: 'Width',
      exercises: [
        { name: 'Wide-Grip Pulldown',         note: 'Establish range of motion' },
        { name: 'Neutral-Grip Pulldown',      note: 'Easier on left forearm supination' },
        { name: 'Single-Arm Pulldown',        note: 'Unilateral — independent loading per side' },
        { name: 'Straight-Arm Pulldown',      note: 'Lat isolation, minimal arm involvement' },
        { name: 'Lat Pullover',               note: 'Stretch and activation' },
        { name: 'Assisted Pull-Up',           note: 'Negative if needed' },
      ],
    },
    B: {
      label: 'Thickness',
      exercises: [
        { name: 'Chest-Supported Row',        note: 'Removes lower back and knee strain' },
        { name: 'Machine Row',                note: 'Bilateral, controlled' },
        { name: 'Seated Cable Row',           note: 'Mid-back focus' },
        { name: 'Single-Arm Dumbbell Row',    note: 'Left side lighter if needed' },
        { name: 'T-Bar Row',                  note: 'Moderate weight' },
        { name: 'Barbell Row',                note: 'Only if left arm is not fatiguing — last' },
      ],
    },
    C: {
      label: 'Traps and Lower Back',
      exercises: [
        { name: 'Back Extension',             note: 'Bodyweight or very light' },
        { name: 'Good Morning',               note: 'Light bar only, hinge pattern' },
        { name: 'Face Pull',                  note: 'Rope — rear delt and trap' },
        { name: 'Dumbbell Shrugs',            note: 'Dumbbell preferred over barbell' },
        { name: 'Rack Pull',                  note: 'Limited ROM — safer for ACL and lower back' },
        { name: 'Conventional Deadlift',      note: 'Moderate weight — skip if any knee pain' },
      ],
    },
  },

  shoulders: {
    A: {
      label: 'Front Delts',
      exercises: [
        { name: 'Smith Machine Press',        note: 'Guided path — easier on left arm stability' },
        { name: 'Cable Front Raise',          note: 'Constant tension, controllable' },
        { name: 'Dumbbell Front Raise',       note: 'Light, both arms' },
        { name: 'Plate Raise',                note: 'Bilateral, even load' },
        { name: 'Arnold Press',               note: 'Moderate weight — watch left arm fatigue' },
        { name: 'Seated Dumbbell Press',      note: 'Substituted for barbell press' },
      ],
    },
    B: {
      label: 'Lateral Delts',
      exercises: [
        { name: 'Machine Lateral Raise',      note: 'Fixed path, no balance strain on left' },
        { name: 'Cable Lateral Raise',        note: 'Unilateral — left and right separately' },
        { name: 'One-Arm Lateral Raise',      note: 'Unilateral control' },
        { name: 'Lean-Away Lateral Raise',    note: 'Stretch at bottom' },
        { name: 'Dumbbell Upright Row',       note: 'Light — watch wrist angle' },
        { name: 'Standing Lateral Raise',     note: 'Bilateral finisher' },
      ],
    },
    C: {
      label: 'Rear Delts',
      exercises: [
        { name: 'Reverse Pec Deck',           note: 'Machine, no wrist load' },
        { name: 'Face Pull',                  note: 'Rope — rotator cuff health' },
        { name: 'Rear Cable Fly',             note: 'Cable, light' },
        { name: 'Bent-Over Lateral Raise',    note: 'Dumbbell, light and controlled' },
        { name: 'Rear Delt Row',              note: 'Wide grip, elbows flared' },
        { name: 'Band Pull-Apart',            note: 'If bands available' },
      ],
    },
  },

  legs: {
    A: {
      label: 'Quads',
      exercises: [
        { name: 'Leg Extension',              note: 'Stop at ~80% range — do NOT lock out' },
        { name: 'Goblet Squat',               note: 'Bodyweight or light dumbbell' },
        { name: 'Leg Press',                  note: 'Moderate, feet mid-high, 90° max depth' },
        { name: 'Hack Squat',                 note: 'Machine — guided and controlled' },
        { name: 'Bodyweight Squat',           note: 'Light bar only — form focus' },
        { name: 'Reverse Lunge',              note: 'Less knee stress than forward lunge' },
      ],
    },
    B: {
      label: 'Hamstrings',
      exercises: [
        { name: 'Lying Leg Curl',             note: 'Prone — no knee instability risk' },
        { name: 'Seated Leg Curl',            note: 'ACL-safe option' },
        { name: 'Romanian Deadlift',          note: 'Hip hinge — not knee dominant' },
        { name: 'Good Morning',               note: 'Light, hip hinge' },
        { name: 'Nordic Curl',                note: 'Bodyweight, partial range if needed' },
        { name: 'Cable Hamstring Curl',       note: 'Standing, unilateral option' },
      ],
    },
    C: {
      label: 'Glutes and Calves',
      exercises: [
        { name: 'Glute Bridge',               note: 'Bodyweight or light plate' },
        { name: 'Hip Thrust',                 note: 'Use pad, moderate weight' },
        { name: 'Step-Up',                    note: 'Low box, slow and controlled — no jumping' },
        { name: 'Standing Calf Raise',        note: 'Machine or bodyweight' },
        { name: 'Seated Calf Raise',          note: 'Slow and controlled' },
        { name: 'Single-Leg Calf Raise',      note: 'Or donkey calf variation' },
      ],
    },
  },

  arms: {
    A: {
      label: 'Long Head and Tricep',
      exercises: [
        { name: 'Incline Dumbbell Curl',      note: 'Long head stretch — light, good for recovering arm' },
        { name: 'EZ Bar Close-Grip Curl',     note: 'Easier on healing radius than straight bar' },
        { name: 'Hammer Curl',                note: 'Neutral grip — safe for radial fracture recovery' },
        { name: 'Overhead Tricep Extension',  note: 'Dumbbell, single arm if needed' },
        { name: 'Close-Grip Press',           note: 'Light only — monitor left arm closely' },
        { name: 'EZ Bar Skull Crusher',       note: 'Light — stop if forearm or wrist discomfort' },
      ],
    },
    B: {
      label: 'Short Head and Lateral Head',
      exercises: [
        { name: 'Preacher Curl',              note: 'Supported — no stabilisation from left arm' },
        { name: 'Cable Curl',                 note: 'Constant tension, controllable' },
        { name: 'Concentration Curl',         note: 'Unilateral — lighter on the left' },
        { name: 'Rope Pushdown',              note: 'Very joint friendly' },
        { name: 'Reverse Pushdown',           note: 'Forearm and lateral head' },
        { name: 'Bench Dips',                 note: 'Bodyweight — monitor left wrist angle' },
      ],
    },
    C: {
      label: 'Brachialis and Medial Tricep',
      exercises: [
        { name: 'Reverse Curl',               note: 'EZ bar — trains brachialis' },
        { name: 'Cross-Body Hammer Curl',     note: 'Brachialis focus' },
        { name: 'Wrist Curl',                 note: 'Forearm rehab — post-fracture strength' },
        { name: 'Overhead Cable Extension',   note: 'Single rope, light' },
        { name: 'Dumbbell Kickback',          note: 'Isolation, light' },
        { name: 'Single-Arm Pushdown',        note: 'Unilateral — independent left/right' },
      ],
    },
  },

  core: {
    A: {
      label: 'Core and Conditioning',
      exercises: [
        { name: 'Plank',                      note: '30–45 sec, build toward 60 sec' },
        { name: 'Leg Raise',                  note: '12–15 reps' },
        { name: 'Russian Twist',              note: '20 reps, bodyweight or light plate' },
        { name: 'Farmer Walk',                note: '20–30 metres, upright posture' },
        { name: 'Kettlebell Swing',           note: '12 reps — hip hinge, no knee cave' },
        { name: 'Mountain Climber',           note: '20 reps, slow and deliberate' },
      ],
    },
    B: {
      label: 'Core and Conditioning',
      exercises: [
        { name: 'Plank',                      note: '30–45 sec, build toward 60 sec' },
        { name: 'Leg Raise',                  note: '12–15 reps' },
        { name: 'Russian Twist',              note: '20 reps, bodyweight or light plate' },
        { name: 'Farmer Walk',                note: '20–30 metres, upright posture' },
        { name: 'Kettlebell Swing',           note: '12 reps — hip hinge, no knee cave' },
        { name: 'Mountain Climber',           note: '20 reps, slow and deliberate' },
      ],
    },
    C: {
      label: 'Core and Conditioning',
      exercises: [
        { name: 'Plank',                      note: '30–45 sec, build toward 60 sec' },
        { name: 'Leg Raise',                  note: '12–15 reps' },
        { name: 'Russian Twist',              note: '20 reps, bodyweight or light plate' },
        { name: 'Farmer Walk',                note: '20–30 metres, upright posture' },
        { name: 'Kettlebell Swing',           note: '12 reps — hip hinge, no knee cave' },
        { name: 'Mountain Climber',           note: '20 reps, slow and deliberate' },
      ],
    },
  },
};
