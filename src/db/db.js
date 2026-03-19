import Dexie from 'dexie';

export const db = new Dexie('FitnessApp');

db.version(1).stores({
  settings:        'key',
  weightLog:       '++id, date',
  workoutSessions: '++id, date, week, cycle, muscle',
  exerciseLogs:    '++id, sessionId, exerciseName',
  runSessions:     '++id, date, week',
  healthFlags:     '++id, date, type',
});

// ─── Settings helpers ────────────────────────────────────────────────────────

export const getSetting = async (key) => {
  const row = await db.settings.get(key);
  return row ? row.value : null;
};

export const setSetting = async (key, value) => {
  await db.settings.put({ key, value });
};

// ─── Weight helpers ───────────────────────────────────────────────────────────

export const logWeight = async (date, weight) => {
  const existing = await db.weightLog.where('date').equals(date).first();
  if (existing) {
    await db.weightLog.update(existing.id, { weight });
  } else {
    await db.weightLog.add({ date, weight });
  }
};

export const getWeightLog = async () => {
  return await db.weightLog.orderBy('date').toArray();
};

// ─── Workout session helpers ──────────────────────────────────────────────────

export const createWorkoutSession = async (session) => {
  return await db.workoutSessions.add(session);
};

export const getSessionByDate = async (date) => {
  return await db.workoutSessions.where('date').equals(date).first();
};

export const updateSession = async (id, changes) => {
  await db.workoutSessions.update(id, changes);
};

export const getAllSessions = async () => {
  return await db.workoutSessions.orderBy('date').toArray();
};

// ─── Exercise log helpers ─────────────────────────────────────────────────────

export const addExerciseSet = async (entry) => {
  return await db.exerciseLogs.add({
    ...entry,
    timestamp: new Date().toISOString(),
  });
};

export const getExerciseLogsBySession = async (sessionId) => {
  return await db.exerciseLogs.where('sessionId').equals(sessionId).toArray();
};

export const deleteExerciseSet = async (id) => {
  await db.exerciseLogs.delete(id);
};

// ─── Run session helpers ──────────────────────────────────────────────────────

export const createRunSession = async (session) => {
  return await db.runSessions.add(session);
};

export const getRunSessionByDate = async (date) => {
  return await db.runSessions.where('date').equals(date).first();
};

export const updateRunSession = async (id, changes) => {
  await db.runSessions.update(id, changes);
};

export const getAllRunSessions = async () => {
  return await db.runSessions.orderBy('date').toArray();
};

// ─── Health flag helpers ──────────────────────────────────────────────────────

export const addHealthFlag = async (flag) => {
  return await db.healthFlags.add({
    ...flag,
    date: flag.date || new Date().toISOString().slice(0, 10),
  });
};

export const getAllHealthFlags = async () => {
  return await db.healthFlags.orderBy('date').reverse().toArray();
};