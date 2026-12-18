const id = 'id INTEGER PRIMARY KEY AUTOINCREMENT'
const created = 'created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP'
const macros =
  'calories REAL NOT NULL CHECK(calories>=0),protein_g REAL NOT NULL DEFAULT 0 CHECK(protein_g>=0),carbs_g REAL NOT NULL DEFAULT 0 CHECK(carbs_g>=0),fat_g REAL NOT NULL DEFAULT 0 CHECK(fat_g>=0)'
const exercise = 'exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE RESTRICT'
const ordered = 'order_index INTEGER NOT NULL CHECK(order_index>=0)'
const score = (name: string) => name + ' INTEGER NOT NULL CHECK(' + name + ' BETWEEN 1 AND 5)'
export const tables = [
  'user_profile',
  'exercises',
  'workout_templates',
  'template_exercises',
  'programs',
  'program_days',
  'schedule_history',
  'workouts',
  'workout_exercises',
  'sets',
  'body_metrics',
  'progress_photos',
  'goals',
  'goal_entries',
  'food_entries',
  'saved_foods',
  'water_logs',
  'sleep_logs',
  'recovery_logs',
  'reminders',
  'settings',
] as const
export const migrations = [
  `
CREATE TABLE user_profile(id INTEGER PRIMARY KEY CHECK(id=1),name TEXT NOT NULL,gender TEXT,date_of_birth TEXT NOT NULL,height_cm REAL NOT NULL CHECK(height_cm>0),activity_level REAL NOT NULL DEFAULT 1.375,unit_system TEXT NOT NULL CHECK(unit_system IN ('metric','imperial')),theme TEXT NOT NULL DEFAULT 'system' CHECK(theme IN ('system','dark','light')),primary_goal TEXT NOT NULL DEFAULT 'Stay active',weekly_target INTEGER NOT NULL DEFAULT 3 CHECK(weekly_target BETWEEN 1 AND 7),${created});
CREATE TABLE exercises(${id},name TEXT NOT NULL COLLATE NOCASE UNIQUE,category TEXT NOT NULL CHECK(category IN ('strength','cardio','bodyweight','flexibility')),primary_muscle TEXT NOT NULL,secondary_muscles TEXT,equipment TEXT NOT NULL,tracking_type TEXT NOT NULL CHECK(tracking_type IN ('weight_reps','reps_only','duration','distance_duration')),instructions TEXT NOT NULL,is_custom INTEGER NOT NULL DEFAULT 0,is_archived INTEGER NOT NULL DEFAULT 0,is_favorite INTEGER NOT NULL DEFAULT 0,rest_seconds INTEGER CHECK(rest_seconds BETWEEN 0 AND 3600));
CREATE TABLE workout_templates(${id},name TEXT NOT NULL,notes TEXT,${created});
CREATE TABLE template_exercises(${id},template_id INTEGER NOT NULL REFERENCES workout_templates(id) ON DELETE CASCADE,${exercise},${ordered},default_sets INTEGER NOT NULL DEFAULT 3 CHECK(default_sets BETWEEN 1 AND 100),default_reps INTEGER,default_weight_kg REAL,rest_seconds INTEGER,seconds REAL,metres REAL,group_key INTEGER);
CREATE TABLE programs(${id},name TEXT NOT NULL,description TEXT,weeks INTEGER NOT NULL DEFAULT 4 CHECK(weeks>0),is_active INTEGER NOT NULL DEFAULT 0,starts TEXT);
CREATE UNIQUE INDEX one_program ON programs(is_active) WHERE is_active=1;
CREATE TABLE program_days(${id},program_id INTEGER NOT NULL REFERENCES programs(id) ON DELETE CASCADE,day_of_week INTEGER NOT NULL CHECK(day_of_week BETWEEN 0 AND 6),template_id INTEGER REFERENCES workout_templates(id) ON DELETE SET NULL,UNIQUE(program_id,day_of_week));
CREATE TABLE schedule_history(date TEXT PRIMARY KEY NOT NULL,rest_days TEXT NOT NULL);
CREATE TABLE workouts(${id},name TEXT NOT NULL,started_at INTEGER NOT NULL,ended_at INTEGER CHECK(ended_at>=started_at),date TEXT NOT NULL,notes TEXT,template_id INTEGER REFERENCES workout_templates(id) ON DELETE SET NULL,perceived_effort INTEGER CHECK(perceived_effort BETWEEN 1 AND 10));
CREATE UNIQUE INDEX active_session ON workouts((1)) WHERE ended_at IS NULL;
CREATE TABLE workout_exercises(${id},workout_id INTEGER NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,${exercise},${ordered},notes TEXT,group_key INTEGER,rest_seconds INTEGER);
CREATE TABLE sets(${id},workout_exercise_id INTEGER NOT NULL REFERENCES workout_exercises(id) ON DELETE CASCADE,set_number INTEGER NOT NULL CHECK(set_number>0),weight_kg REAL CHECK(weight_kg BETWEEN 0 AND 2000),reps INTEGER CHECK(reps BETWEEN 0 AND 999),duration_seconds INTEGER CHECK(duration_seconds>=0),distance_m REAL CHECK(distance_m>=0),set_type TEXT NOT NULL DEFAULT 'normal' CHECK(set_type IN ('normal','warmup','dropset','failure')),rpe REAL CHECK(rpe BETWEEN 1 AND 10),is_completed INTEGER NOT NULL DEFAULT 0,is_pr INTEGER NOT NULL DEFAULT 0,pr_reason TEXT,completed_at INTEGER);
CREATE TABLE body_metrics(${id},date TEXT NOT NULL,weight_kg REAL CHECK(weight_kg BETWEEN 20 AND 400),body_fat_percent REAL CHECK(body_fat_percent BETWEEN 0 AND 100),waist_cm REAL,chest_cm REAL,hips_cm REAL,thigh_cm REAL,arm_cm REAL,neck_cm REAL,notes TEXT,CHECK(coalesce(weight_kg,body_fat_percent,waist_cm,chest_cm,hips_cm,thigh_cm,arm_cm,neck_cm) IS NOT NULL));
CREATE TABLE progress_photos(${id},date TEXT NOT NULL,uri TEXT NOT NULL UNIQUE,pose TEXT NOT NULL CHECK(pose IN ('front','side','back')),notes TEXT);
CREATE TABLE goals(${id},type TEXT NOT NULL CHECK(type IN ('body_weight','exercise_weight','exercise_reps','distance','frequency','custom')),title TEXT NOT NULL,target_value REAL NOT NULL,start_value REAL NOT NULL,current_value REAL NOT NULL,unit TEXT NOT NULL,exercise_id INTEGER REFERENCES exercises(id),deadline TEXT,status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','achieved','abandoned')),${created},achieved_at TEXT,seen INTEGER DEFAULT 0,CHECK(start_value<>target_value));
CREATE TABLE goal_entries(${id},goal_id INTEGER NOT NULL REFERENCES goals(id) ON DELETE CASCADE,date TEXT NOT NULL,value REAL NOT NULL);
CREATE TABLE food_entries(${id},date TEXT NOT NULL,meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast','lunch','dinner','snack')),name TEXT NOT NULL,${macros},quantity REAL NOT NULL CHECK(quantity>0),serving_unit TEXT NOT NULL);
CREATE TABLE saved_foods(${id},name TEXT NOT NULL,${macros},serving_size REAL NOT NULL CHECK(serving_size>0),serving_unit TEXT NOT NULL,is_favorite INTEGER NOT NULL DEFAULT 0);
CREATE TABLE water_logs(${id},date TEXT NOT NULL,amount_ml REAL NOT NULL CHECK(amount_ml>0),logged_at INTEGER NOT NULL);
CREATE TABLE sleep_logs(${id},date TEXT NOT NULL UNIQUE,sleep_start INTEGER NOT NULL,sleep_end INTEGER NOT NULL CHECK(sleep_end>sleep_start),${score('quality')},notes TEXT);
CREATE TABLE recovery_logs(${id},date TEXT NOT NULL UNIQUE,${['energy_level', 'soreness_level', 'mood', 'stress_level'].map(score).join(',')},notes TEXT);
CREATE TABLE reminders(${id},type TEXT NOT NULL CHECK(type IN ('workout','water','weigh_in','custom')),title TEXT NOT NULL,time TEXT NOT NULL,days_of_week TEXT NOT NULL,is_enabled INTEGER NOT NULL DEFAULT 1,end_time TEXT,interval_hours INTEGER);
CREATE TABLE settings(key TEXT PRIMARY KEY NOT NULL,value TEXT NOT NULL);
`,
  `
${['workouts', 'body_metrics', 'progress_photos', 'water_logs', 'food_entries', 'sleep_logs', 'recovery_logs', 'goal_entries'].map((t) => 'CREATE INDEX ' + t + '_date ON ' + t + '(date);').join('\n')}
CREATE INDEX workout_time ON workouts(started_at);
CREATE INDEX template_use ON workouts(template_id);
CREATE INDEX tpl_members ON template_exercises(template_id,order_index);
CREATE INDEX tpl_ex ON template_exercises(exercise_id);
CREATE INDEX plan_day ON program_days(template_id);
CREATE INDEX session_ex ON workout_exercises(workout_id,order_index);
CREATE INDEX exercise_history ON workout_exercises(exercise_id,workout_id);
CREATE INDEX set_order ON sets(workout_exercise_id,set_number);
CREATE INDEX record_dates ON sets(is_pr,completed_at);
CREATE INDEX goal_ex ON goals(exercise_id);
CREATE INDEX goal_log ON goal_entries(goal_id,date);
CREATE INDEX goal_deadline ON goals(deadline);
CREATE VIEW performances AS SELECT s.*,x.workout_id,x.exercise_id,e.name,e.primary_muscle,e.tracking_type,w.started_at,w.ended_at,w.date,CASE WHEN s.set_type='warmup' THEN 0 ELSE coalesce(s.weight_kg*s.reps,0) END volume FROM sets s JOIN workout_exercises x ON x.id=s.workout_exercise_id JOIN workouts w ON w.id=x.workout_id JOIN exercises e ON e.id=x.exercise_id WHERE s.is_completed=1;
`,
]
export function migrate(
  db: {
    execSync: (sql: string) => void
    getFirstSync: (sql: string) => unknown
    withTransactionSync: (fn: () => void) => void
  },
  seed: () => void,
) {
  const version = (db.getFirstSync('PRAGMA user_version') as { user_version: number }).user_version
  if (version > migrations.length) throw Error('A newer FitTrack version is required.')
  if (version < migrations.length)
    db.withTransactionSync(() => {
      migrations.slice(version).forEach((sql) => db.execSync(sql))
      if (!version) seed()
      db.execSync('PRAGMA user_version=' + migrations.length)
    })
}
