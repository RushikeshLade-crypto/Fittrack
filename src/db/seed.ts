// Group variants that share equipment, movement cues and tracking.
const rows = `Chest|Triceps, shoulders|Barbell|Bench press,Incline bench press,Decline bench press,Floor press|Plant your feet and set your shoulders. Lower the bar toward your chest. Press evenly to straight arms.
Chest|Triceps, shoulders|Dumbbells|Dumbbell bench press,Incline dumbbell press,Decline dumbbell press,Dumbbell floor press|Hold the weights above your chest. Lower with elbows angled in. Press back up.
Chest|Shoulders|Dumbbells|Dumbbell fly,Incline fly|Lie back with elbows soft. Open your arms to a comfortable stretch. Bring the weights together.
Chest|Shoulders|Cable|Cable crossover,Low cable fly,High cable fly|Stagger your feet between cables. Sweep the handles in an arc in front of you. Return slowly.
Chest|Triceps|Machine|Chest press,Incline machine press|Set handles at chest level. Brace against the pad and press forward. Return under control.
Chest|Triceps, core|Body|Push-up,Wide push-up,Incline push-up,Decline push-up,Knee push-up,Archer push-up|Brace in a straight line with hands planted. Bend your elbows to lower your chest. Push the floor away.
Back|Biceps|Bar|Pull-up,Chin-up,Neutral grip pull-up,Wide grip pull-up|Hang with your shoulders engaged. Pull elbows down until your chin clears the bar. Lower slowly.
Back|Biceps|Barbell|Bent over row,Pendlay row,Underhand row,T-bar row|Hinge at your hips and brace. Pull the bar toward your lower ribs. Extend your arms slowly.
Back|Biceps|Dumbbells|One arm row,Chest supported row,Dumbbell row,Renegade row|Stabilise your torso. Pull the weight toward your hip without twisting. Lower to full reach.
Back|Biceps|Cable|Seated cable row,Wide cable row,Single arm cable row|Sit tall with relaxed knees. Pull the handle toward your ribs. Reach forward slowly.
Back|Biceps|Cable|Lat pulldown,Close grip pulldown,Reverse grip pulldown|Secure your thighs and reach overhead. Draw the bar toward your upper chest. Extend your arms.
Back|Glutes, hamstrings|Barbell|Deadlift,Sumo deadlift,Rack pull|Set the bar over midfoot. Brace and drive through the floor to stand. Hinge to return.
Back|Glutes|Body|Back extension,Superman,Reverse snow angel|Start face down. Lift your torso slightly while keeping your neck neutral. Pause and lower.
Shoulders|Triceps|Dumbbells|Shoulder press,Arnold press,Seated dumbbell press|Start with weights by your shoulders. Brace your ribs and press overhead. Lower gently.
Shoulders|Triceps|Barbell|Overhead press,Push press,Seated military press|Grip just outside shoulder width. Drive the bar overhead with a braced trunk. Return to your shoulders.
Shoulders|Upper back|Dumbbells|Lateral raise,Front raise,Seated lateral raise,Scaption|Stand or sit tall with soft elbows. Raise the weights to shoulder level. Lower without swinging.
Shoulders|Upper back|Cable|Face pull,High rope row|Set the rope high. Draw the ends toward your ears with elbows wide. Return slowly.
Shoulders|Upper back|Dumbbells|Reverse fly,Bent over rear delt raise|Hinge forward and brace. Open your arms wide. Lower with soft elbows.
Shoulders|Forearms|Dumbbells|Dumbbell shrug,Seated shrug|Keep arms straight. Lift shoulders toward your ears. Pause and lower without rolling.
Biceps|Forearms|Dumbbells|Dumbbell curl,Hammer curl,Incline curl,Concentration curl,Zottman curl,Alternating curl,Spider curl|Keep upper arms steady. Bend elbows to lift the weights. Slowly straighten your arms.
Biceps|Forearms|Barbell|Barbell curl,Reverse curl,EZ bar curl,Preacher curl|Set a comfortable grip. Curl without moving your shoulders. Lower under control.
Biceps|Forearms|Cable|Cable curl,Rope hammer curl,Bayesian curl|Set a low pulley. Keep elbows still as you curl the handle. Resist the return.
Triceps|Shoulders|Cable|Triceps pushdown,Rope pushdown,Reverse grip pushdown,Single arm pushdown|Pin elbows to your sides. Press the handle down until arms straighten. Return to a right angle.
Triceps|Shoulders|Dumbbells|Overhead triceps extension,Single arm overhead extension|Hold the load overhead. Bend elbows behind your head. Extend without arching.
Triceps|Shoulders|Barbell|Skull crusher,EZ bar extension|Lie down with the bar above you. Bend elbows toward your forehead. Straighten carefully.
Triceps|Chest|Body|Diamond push-up,Close grip push-up|Place hands close together below your chest. Lower with elbows tucked. Push back up.
Triceps|Chest|Bars|Dip,Triceps dip|Support yourself above the bars. Lower with elbows close to your sides. Press to the top.
Legs|Glutes, core|Barbell|Back squat,Front squat,Box squat,Pause squat,High bar squat,Low bar squat|Brace your trunk with feet planted. Bend knees and hips together. Drive through your whole foot to stand.
Legs|Glutes|Dumbbells|Goblet squat,Dumbbell squat,Dumbbell sumo squat|Hold the load close. Sit down between your hips. Stand with knees tracking over toes.
Legs|Glutes|Dumbbells|Walking lunge,Reverse lunge,Split squat,Bulgarian split squat,Forward lunge|Take a split stance. Lower your back knee toward the floor. Drive up through your front foot.
Legs|Glutes|Machine|Leg press,Hack squat,Single leg press|Set feet firmly on the platform. Bend knees while keeping hips supported. Press without locking knees.
Legs|Quadriceps|Machine|Leg extension,Single leg extension|Place the pad above your ankles. Straighten the knee. Pause and lower slowly.
Legs|Hamstrings|Machine|Seated leg curl,Lying leg curl,Standing leg curl|Place the roller behind your ankle. Curl heels toward your hips. Return slowly.
Legs|Calves|Machine|Standing calf raise,Seated calf raise,Leg press calf raise|Support the balls of your feet. Rise onto your toes. Pause then lower your heels.
Legs|Glutes|Body|Air squat,Jump squat,Prisoner squat,Sumo squat|Stand with feet planted. Lower your hips and keep your chest up. Drive upward and reset softly.
Legs|Glutes|Body|Bodyweight lunge,Alternating reverse lunge,Bodyweight split squat|Place one foot ahead of the other. Lower both knees. Press through your lead foot to rise.
Glutes|Hamstrings|Barbell|Hip thrust,Barbell glute bridge|Pad the bar across your hips. Press through your heels to extend hips. Squeeze and lower.
Glutes|Hamstrings|Barbell|Romanian deadlift,Stiff leg deadlift,Good morning|Keep a soft knee and braced back. Push hips behind you until hamstrings stretch. Stand tall.
Glutes|Hamstrings|Dumbbells|Dumbbell Romanian deadlift,Single leg deadlift|Hold weights close to your legs. Hinge at the hips. Drive hips forward to stand.
Glutes|Core|Body|Glute bridge,Single leg bridge,Frog pump|Lie on your back with knees bent. Lift hips by squeezing glutes. Pause and lower.
Glutes|Core|Body|Donkey kick,Fire hydrant,Quadruped hip extension|Start on all fours. Lift one bent leg without rotating your pelvis. Lower and switch sides.
Glutes|Hamstrings|Cable|Cable kickback,Standing hip abduction|Attach an ankle strap and hold support. Move the leg away from the body. Return slowly.
Core|Hip flexors|Body|Crunch,Bicycle crunch,Reverse crunch,Sit-up,V-up,Toe touch crunch|Lie on your back. Exhale as you bring ribs and pelvis closer. Lower slowly.
Core|Hip flexors|Body|Leg raise,Flutter kick,Scissor kick,Dead bug|Lie face up and brace your abdomen. Extend legs only as far as your back stays stable. Return.
Core|Shoulders|Bar|Hanging knee raise,Hanging leg raise,Toes to bar|Hang without swinging. Curl your pelvis and lift legs. Lower under control.
Core|Shoulders|Hold|Plank,Side plank,High plank,Hollow hold,Reverse plank|Set a stable base. Brace your abdomen and maintain alignment. Breathe steadily throughout the hold.
Core|Obliques|Cable|Cable crunch,Cable woodchop,Pallof press|Take tension on the cable. Brace your hips and move with control against resistance. Slowly reset.
Cardio|Legs|Distance|Running,Walking,Hiking,Trail running,Jogging,Sprinting|Start at an easy pace. Settle into an even stride. Slow to a walk to cool down.
Cardio|Legs|Distance|Cycling,Stationary bike,Mountain biking|Adjust your saddle. Pedal at an even cadence. Ease off resistance to finish.
Cardio|Back, legs|Distance|Rowing|Secure your feet. Push with legs then draw the handle to your ribs. Return arms first.
Cardio|Shoulders|Distance|Swimming|Begin with easy laps. Coordinate strokes with breathing. Finish at an easy pace.
Cardio|Legs|Timed|Jump rope,Jumping jacks,High knees,Butt kicks,Skater hops|Start with light steps. Keep a steady rhythm and land softly. Slow down to finish.
Cardio|Core|Timed|Mountain climbers,Bear crawl|Begin with hands under shoulders. Alternate knees toward your chest. Keep hips steady.
Cardio|Legs|Timed|Stair climbing,Step aerobics|Plant the full foot on each step. Push up and alternate legs. Keep a comfortable pace.
Cardio|Core|Body|Burpee|Squat and plant hands. Step or jump into a plank. Bring feet forward and rise.
Stretching|Hamstrings|Stretch|Seated forward fold,Standing forward fold,Wide leg fold|Soften your knees. Hinge forward until the back of the legs stretches. Breathe and ease out.
Stretching|Glutes|Stretch|Figure four stretch,Reclined pigeon|Lie on your back. Cross one ankle over the opposite thigh. Draw the thigh closer and switch.
Stretching|Hip flexors|Stretch|Kneeling hip flexor stretch,Low lunge stretch|Kneel with one foot forward. Tuck the pelvis slightly and shift forward. Hold then switch.
Stretching|Back|Stretch|Child’s pose,Extended puppy pose|Kneel with hands forward. Sink your chest toward the floor. Breathe into your back.
Stretching|Shoulders|Stretch|Cross body shoulder stretch|Bring one arm across the chest. Support it above the elbow. Hold then change sides.
Stretching|Calves|Stretch|Wall calf stretch|Place hands on a wall. Step one foot back with heel grounded. Lean forward then switch.`
export const library = rows.split('\n').flatMap((line) => {
  const [muscle, secondary, gear, names, instructions] = line.split('|')
  const tracking_type = ['Body', 'Bar', 'Bars'].includes(gear)
    ? 'reps_only'
    : ['Timed', 'Stretch', 'Hold'].includes(gear)
      ? 'duration'
      : gear === 'Distance'
        ? 'distance_duration'
        : 'weight_reps'
  return names
    .split(',')
    .map((name) => ({
      name,
      tracking_type,
      primary_muscle: muscle,
      secondary_muscles: secondary,
      instructions,
      equipment: ['Body', 'Hold', 'Stretch', 'Timed'].includes(gear)
        ? 'Bodyweight'
        : gear === 'Distance'
          ? /cycl|bike/i.test(name)
            ? 'Bicycle'
            : name === 'Rowing'
              ? 'Rower'
              : name === 'Swimming'
                ? 'Pool'
                : 'None'
          : gear,
      category:
        muscle === 'Cardio'
          ? 'cardio'
          : gear === 'Stretch'
            ? 'flexibility'
            : tracking_type === 'weight_reps'
              ? 'strength'
              : 'bodyweight',
    }))
})
export const routines: Record<string, string[]> = {
  Push: [
    'Bench press',
    'Shoulder press',
    'Incline dumbbell press',
    'Lateral raise',
    'Rope pushdown',
  ],
  Pull: ['Deadlift', 'Lat pulldown', 'Seated cable row', 'Face pull', 'Hammer curl'],
  Legs: ['Back squat', 'Romanian deadlift', 'Leg press', 'Seated leg curl', 'Standing calf raise'],
  Upper: ['Bench press', 'One arm row', 'Overhead press', 'Pull-up', 'Dumbbell curl'],
  Lower: ['Front squat', 'Hip thrust', 'Leg extension', 'Lying leg curl', 'Plank'],
  'Full body A': ['Goblet squat', 'Push-up', 'One arm row', 'Glute bridge', 'Plank'],
  'Full body B': [
    'Reverse lunge',
    'Shoulder press',
    'Lat pulldown',
    'Romanian deadlift',
    'Dead bug',
  ],
}
export const plans: Record<string, string[]> = {
  'Push / Pull / Legs · 6 days': ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', ''],
  'Upper / Lower · 4 days': ['Upper', 'Lower', '', 'Upper', 'Lower', '', ''],
  'Full body · 3 days': ['Full body A', '', 'Full body B', '', 'Full body A', '', ''],
}
export function seed(add: (table: string, data: Record<string, string | number | null>) => number) {
  const ex = new Map(library.map((e) => [e.name, add('exercises', e)])),
    tpl = new Map<string, number>()
  for (const [name, list] of Object.entries(routines)) {
    const template_id = add('workout_templates', { name })
    tpl.set(name, template_id)
    list.forEach((n, order_index) =>
      add('template_exercises', {
        template_id,
        exercise_id: ex.get(n)!,
        order_index,
        default_sets: 3,
        default_reps: n === 'Plank' ? null : 8,
        seconds: n === 'Plank' ? 30 : null,
        rest_seconds: 90,
      }),
    )
  }
  for (const [name, list] of Object.entries(plans)) {
    const program_id = add('programs', {
      name,
      description: 'Repeat weekly. Adjust sets and rest in Templates.',
    })
    list.forEach((n, i) =>
      add('program_days', {
        program_id,
        day_of_week: (i + 1) % 7,
        template_id: tpl.get(n) ?? null,
      }),
    )
  }
}
