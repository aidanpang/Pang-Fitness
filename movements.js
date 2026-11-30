// =====================================================================
//  MOVEMENT LIBRARY
//  Extra movements you can swap into, or add to, a day's session from
//  the app (the ⇄ button on an exercise, or "+ Add Movement").
//  Each movement looks like:
//    { name: "KB swing", focus: "Power", sets: "4-5", reps: "3-5",
//      cue: "One short coaching cue.", equipment: "Kettlebell" },
//  - "focus" must match one of the focus names below.
//  - "sets" can be a range like "4-5". When you add a movement to a
//    session, the app uses the first number for the sets you tap off.
//  - Keep the commas, quote marks and brackets exactly like the examples.
// =====================================================================

window.MOVEMENTS = {
  // The focus picker shows these in this order. "rest" is used when a
  // movement from this focus is added to a session.
  focuses: [
    { name: "Power", rest: "2-3 min" },
    { name: "Paddle & Pull", rest: "60-90 sec" },
    { name: "Legs & Balance", rest: "60-90 sec" },
    { name: "Rotation & Core", rest: "60-90 sec" },
    { name: "Shoulder Health", rest: "60 sec" },
    { name: "Conditioning", rest: "as written" },
    { name: "Knees & Ankles (ATG)", rest: "60-90 sec" },
  ],

  list: [
    // ---------- Power: 4-5 x 3-5 ----------
    { name: "KB swing", focus: "Power", sets: "4-5", reps: "3-5", cue: "Snap the hips forward; the bell floats up and your arms just guide it.", equipment: "Kettlebell" },
    { name: "KB snatch", focus: "Power", sets: "4-5", reps: "3-5/side", cue: "Punch your hand through at the top so the bell rolls over softly, not onto your wrist.", equipment: "Kettlebell" },
    { name: "DB jump squat (light)", focus: "Power", sets: "4-5", reps: "3-5", cue: "Light dumbbells, quick quarter-squat dip, jump tall, land soft.", equipment: "Light dumbbells" },
    { name: "Broad jump", focus: "Power", sets: "4-5", reps: "3-5", cue: "Swing the arms, jump out not up, and stick the landing.", equipment: "None" },
    { name: "Explosive push-up", focus: "Power", sets: "4-5", reps: "3-5", cue: "Push hard enough that your hands leave the floor; land with soft elbows.", equipment: "None" },
    { name: "DB push press", focus: "Power", sets: "4-5", reps: "3-5", cue: "Quick shallow dip, then drive with the legs to straight arms overhead.", equipment: "Dumbbells" },

    // ---------- Paddle & Pull: 3-4 x 4-6 ----------
    { name: "Pull-up", focus: "Paddle & Pull", sets: "3-4", reps: "4-6", cue: "From a dead hang, drive your elbows down to your ribs until your chin clears the bar.", equipment: "Pull-up bar" },
    { name: "Chin-up", focus: "Paddle & Pull", sets: "3-4", reps: "4-6", cue: "Palms facing you, chest up to the bar, straight arms at the bottom.", equipment: "Pull-up bar" },
    { name: "Single-arm DB row", focus: "Paddle & Pull", sets: "3-4", reps: "4-6/side", cue: "Pull your elbow back toward your hip without twisting your body.", equipment: "Dumbbell, bench" },
    { name: "Renegade row", focus: "Paddle & Pull", sets: "3-4", reps: "4-6/side", cue: "Feet wide and hips square to the floor while you row.", equipment: "Dumbbells" },
    { name: "Scap pull-up", focus: "Paddle & Pull", sets: "3-4", reps: "4-6", cue: "Arms stay straight: pull your shoulders down away from your ears, then relax.", equipment: "Pull-up bar" },
    { name: "DB pullover", focus: "Paddle & Pull", sets: "3-4", reps: "4-6", cue: "Ribs down, elbows soft; lower behind your head, then pull back over your chest.", equipment: "Dumbbell, bench" },

    // ---------- Legs & Balance: 3 x 5-6 each side ----------
    { name: "Bulgarian split squat", focus: "Legs & Balance", sets: "3", reps: "5-6/leg", cue: "Back foot on the bench, drop straight down, front leg does the work.", equipment: "Dumbbells, bench" },
    { name: "Single-leg RDL", focus: "Legs & Balance", sets: "3", reps: "5-6/leg", cue: "Hips level, back leg in a straight line with your body.", equipment: "Dumbbell or kettlebell" },
    { name: "Cossack squat", focus: "Legs & Balance", sets: "3", reps: "5-6/side", cue: "Sit deep into one hip with the other leg straight, heel down.", equipment: "Bodyweight or kettlebell" },
    { name: "Lateral lunge", focus: "Legs & Balance", sets: "3", reps: "5-6/side", cue: "Big step to the side, sit back into that hip, push back to the middle.", equipment: "Dumbbell or kettlebell" },
    { name: "Step-up", focus: "Legs & Balance", sets: "3", reps: "5-6/leg", cue: "Whole foot on the box and drive through the top leg; don't push off the bottom one.", equipment: "Box, dumbbells" },
    { name: "KB goblet squat", focus: "Legs & Balance", sets: "3", reps: "5-6", cue: "Hold the bell tight to your chest and sit down between your heels.", equipment: "Kettlebell" },

    // ---------- Rotation & Core: 3 x 5-8 ----------
    { name: "Turkish get-up", focus: "Rotation & Core", sets: "3", reps: "2/side", cue: "Arm locked, eyes on the bell, every step slow.", equipment: "Kettlebell" },
    { name: "KB halo", focus: "Rotation & Core", sets: "3", reps: "5-8 each way", cue: "Ribs down and glutes tight; circle the bell close to your head.", equipment: "Kettlebell" },
    { name: "DB woodchop", focus: "Rotation & Core", sets: "3", reps: "5-8/side", cue: "Turn from the hips and pivot the back foot; arms stay long.", equipment: "Dumbbell" },
    { name: "Hanging knee raise / toes-to-bar", focus: "Rotation & Core", sets: "3", reps: "5-8", cue: "Curl your hips up toward the bar and lower slowly, no swinging.", equipment: "Pull-up bar" },
    { name: "Farmer or suitcase carry", focus: "Rotation & Core", sets: "3", reps: "30m", cue: "Stand tall and walk with short, quick steps; on a one-hand carry, don't lean.", equipment: "Heavy dumbbells or kettlebells" },
    { name: "Dead bug", focus: "Rotation & Core", sets: "3", reps: "5-8/side", cue: "Keep your lower back pressed into the floor the whole time.", equipment: "None" },
    { name: "KB windmill", focus: "Rotation & Core", sets: "3", reps: "5-8/side", cue: "Eyes on the bell overhead; push your hip out and fold sideways.", equipment: "Kettlebell" },

    // ---------- Shoulder Health: 2-3 x 8-10, light ----------
    { name: "Dead hang", focus: "Shoulder Health", sets: "2-3", reps: "20-30s", cue: "Relax into the hang with your shoulders gently switched on.", equipment: "Pull-up bar" },
    { name: "KB bottoms-up press", focus: "Shoulder Health", sets: "2-3", reps: "8-10/side", cue: "Light bell held upside down; squeeze the handle hard and press slowly.", equipment: "Light kettlebell" },
    { name: "DB Y-T-W raise", focus: "Shoulder Health", sets: "2-3", reps: "8-10", cue: "Chest on an incline bench, very light weights, thumbs up, squeeze the shoulder blades.", equipment: "Light dumbbells, bench" },
    { name: "Band external rotations or face pulls", focus: "Shoulder Health", sets: "2-3", reps: "15", cue: "Light band, elbows high on face pulls or pinned to your side on rotations; slow and controlled.", equipment: "Band" },
    { name: "Side-lying DB external rotation", focus: "Shoulder Health", sets: "2-3", reps: "8-10/side", cue: "Elbow pinned to your side; rotate the weight up slowly.", equipment: "Light dumbbell" },

    // ---------- Conditioning: 8-10 rounds ----------
    { name: "Spin bike sprints", focus: "Conditioning", sets: "8-10", reps: "20s on / 40s off", cue: "All-out for 20 seconds, then easy spinning for 40.", equipment: "Spin bike" },
    { name: "KB swing EMOM", focus: "Conditioning", sets: "8-10", reps: "swings every minute", cue: "Start each minute with a set of crisp swings; rest for the rest of the minute.", equipment: "Kettlebell" },

    // ---------- Knees & Ankles (ATG, "Knees Over Toes"): build up slowly, no pain ----------
    // "how" (optional) adds full How to do it notes for the ⓘ button, same shape as program.js.
    { name: "Backwards walk / sled drag", focus: "Knees & Ankles (ATG)", sets: "3", reps: "1-2 min", cue: "Short steps on the balls of your feet, knees bent, pushing through the front of your thighs.", equipment: "Treadmill, sled, or open ground", how: {
      setup: "Treadmill: low speed, hold the rails, face away from the front. Sled: hold the straps at your waist and face the sled. No equipment: walk backwards on flat, clear ground or up a gentle slope.",
      steps: [
        "Walk backwards with short steps, staying on the balls of your feet.",
        "Keep your knees bent so you feel the front of your thighs working.",
        "Keep a steady pace for the whole time. Add speed, slope or sled weight over the weeks.",
      ],
      avoid: ["Big steps or locking your knees straight.", "Walking backwards anywhere you can trip. Clear the space first."],
      demo: ["backwards sled drag", "backwards treadmill walk"],
    } },
    { name: "Tibialis raise", focus: "Knees & Ankles (ATG)", sets: "3", reps: "15-20", cue: "Back against a wall, heels out in front, lift your toes as high as you can.", equipment: "Wall (tib bar optional)", how: {
      setup: "Lean your back against a wall with your heels about a foot out in front of you, legs straight. Further from the wall is harder.",
      steps: [
        "Lift your toes up toward your shins as high as you can, heels staying on the floor.",
        "Lower slowly. That's one rep.",
        "Go until the front of your shins burns.",
      ],
      avoid: ["Bending your knees to cheat the reps.", "Dropping your toes fast. Lower under control."],
      demo: ["tibialis raise wall"],
    } },
    { name: "Patrick step", focus: "Knees & Ankles (ATG)", sets: "3", reps: "10-15/leg", cue: "Stand on a low step on one leg; bend that knee forward past your toes to touch the other heel to the floor.", equipment: "Low step or weight plate", how: {
      setup: "Stand on a low step on one leg, with the other leg straight and hanging just in front of the step. Hold something for balance.",
      steps: [
        "Bend your standing knee so it travels forward over your toes, and slowly lower until the heel of your free leg touches the floor in front.",
        "Push back up to straight. That's one rep.",
        "Do all reps, then switch legs. Use a higher step as it gets easy.",
      ],
      avoid: ["Your standing heel lifting.", "Pain at the front of the knee. Use a lower step and go slower."],
      demo: ["patrick step knees over toes"],
    } },
    { name: "ATG split squat", focus: "Knees & Ankles (ATG)", sets: "3", reps: "5-6/leg", cue: "Long stride; front knee travels well past the toes, back leg nearly straight. Start with the front foot raised.", equipment: "Step or bench (optional), dumbbells later", how: {
      setup: "Take a long split stance. Start with your front foot raised on a step and hands on something for support; lower the step as you improve.",
      steps: [
        "Slide forward so your front knee travels well past your toes, until the back of your front thigh covers your calf.",
        "Keep your back leg as straight as you comfortably can, so you feel a stretch at the front of that hip.",
        "Push back up through your front foot. Do all reps, then switch legs.",
      ],
      avoid: ["Rushing to full depth. It takes weeks to build up to.", "Your front heel lifting."],
      demo: ["atg split squat"],
    } },
    { name: "Nordic hamstring curl (assisted)", focus: "Knees & Ankles (ATG)", sets: "3", reps: "3-5", cue: "Knees on a pad, heels hooked; lower forward slowly as far as you can control, catch yourself, push back up.", equipment: "Pad, something to hook your heels under", how: {
      setup: "Kneel on a pad with your heels hooked under something heavy (a loaded bar, a couch, or a partner holding them). Body straight from knees to head.",
      steps: [
        "Slowly lean forward, keeping your hips straight, as far as you can control with your hamstrings.",
        "Catch yourself with your hands, then push off lightly and pull back up with your hamstrings.",
        "A band from above around your chest makes it easier while you build up.",
      ],
      avoid: ["Bending at the hips to make it easier.", "Doing these the day before you surf. They make hamstrings very sore at first."],
      demo: ["assisted nordic hamstring curl"],
    } },
    { name: "Reverse Nordic", focus: "Knees & Ankles (ATG)", sets: "3", reps: "6-8", cue: "Kneel tall, then lean back in one straight line from knees to head, only as far as is comfortable.", equipment: "Pad", how: {
      setup: "Kneel tall on a pad, knees hip-width apart, glutes squeezed.",
      steps: [
        "Lean back slowly, keeping a straight line from your knees to your head.",
        "Go only as far as you can control, then use your thighs to come back up.",
        "Go a little further each week.",
      ],
      avoid: ["Bending at the hips or arching your back.", "Any sharp pain in the knee. Go less far."],
      demo: ["reverse nordic"],
    } },
    { name: "Calf raise (slow, full range)", focus: "Knees & Ankles (ATG)", sets: "3", reps: "10-15", cue: "Balls of your feet on a step: all the way down, all the way up, pause at the top.", equipment: "Step", how: {
      setup: "Stand with the balls of your feet on the edge of a step, holding something for balance.",
      steps: [
        "Lower your heels slowly as far as they go.",
        "Rise up as high as you can and pause for a second at the top.",
        "Keep your knees straight. One leg at a time once both legs is easy.",
      ],
      avoid: ["Bouncing at the bottom.", "Cutting the range short."],
      demo: ["calf raise full range of motion"],
    } },
  ],
};
