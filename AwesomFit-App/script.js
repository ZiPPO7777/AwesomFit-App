// FitTrack App JavaScript - Enhanced with Exercise Detail Pages

class FitTrackApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentExercise = null;
        this.isDarkMode = false;
        this.timers = { workout: null, stopwatch: null, rest: null };
        this.timeStates = {
            workout: { remaining: 300, isRunning: false, original: 300 }, // 5 minutes default
            stopwatch: { elapsed: 0, isRunning: false, laps: [] },
            rest: { remaining: 90, isRunning: false, original: 90 }
        };
        
        // Enhanced workout tracking
        this.workoutTracking = {
            currentReps: 0,
            totalSets: 0,
            totalReps: 0,
            caloriesPerMinute: 6, // Base calorie burn rate
            targetWorkoutTime: 45 * 60 // 45 minutes in seconds
        };
        
        this.workoutPlans = [
            { id: 1, name: "Upper Body Plan", category: "strength", difficulty: "intermediate", duration: 45, calories: 320, exercises: 7, description: "Complete upper body strength training focusing on chest, back, shoulders, and arms" },
            { id: 2, name: "Lower Body Plan", category: "strength", difficulty: "intermediate", duration: 50, calories: 380, exercises: 6, description: "Comprehensive lower body workout targeting legs, glutes, and calves" },
            { id: 3, name: "Push Day Plan", category: "strength", difficulty: "intermediate", duration: 45, calories: 350, exercises: 6, description: "Push movements focusing on chest, shoulders, and triceps" },
            { id: 4, name: "Pull Day Plan", category: "strength", difficulty: "intermediate", duration: 45, calories: 340, exercises: 6, description: "Pull movements targeting back, biceps, and rear shoulders" },
            { id: 5, name: "Full Body Beginner Plan", category: "beginner", difficulty: "beginner", duration: 35, calories: 250, exercises: 7, description: "Perfect introduction to full body strength training for beginners" }
        ];

        this.exercises = [
            // Chest Exercises
            { id: 1, name: "Push-ups", muscle: "chest", secondaryMuscles: "Shoulders, Triceps", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Classic bodyweight exercise for chest, shoulders, and triceps", instructions: ["Start in a high plank position with hands slightly wider than shoulders", "Lower your body until chest nearly touches the floor", "Push back up to starting position", "Keep your body in a straight line throughout"], tips: ["Keep your core engaged throughout the movement", "Don't let your hips sag or pike up", "Breathe out as you push up, breathe in as you lower", "Focus on controlled movement rather than speed"], mistakes: ["Allowing hips to sag or pike up", "Not going through full range of motion", "Placing hands too wide or too narrow", "Moving too quickly without control"], variations: ["Knee Push-ups: Perform on knees for easier version", "Incline Push-ups: Hands on elevated surface", "Diamond Push-ups: Hands form diamond shape", "Wide-grip Push-ups: Hands wider than shoulders"] },
            { id: 15, name: "Incline Push-ups", muscle: "chest", secondaryMuscles: "Shoulders, Triceps", equipment: "Elevated surface (bench, step)", difficulty: "Beginner", description: "Easier variation of push-ups performed on an incline", instructions: ["Place hands on elevated surface shoulder-width apart", "Walk feet back to create angle with body", "Lower chest toward the surface", "Push back up to starting position"], tips: ["Higher the surface, easier the exercise", "Keep body in straight line from head to heels", "Control the movement both up and down", "Progress to lower surfaces as you get stronger"], mistakes: ["Placing hands too high making exercise too easy", "Allowing hips to sag", "Not going through full range of motion", "Moving too quickly"], variations: ["Decline Push-ups: Feet elevated instead", "Single-arm Incline: One arm at a time", "Wide-grip Incline: Hands wider apart", "Diamond Incline: Hands in diamond shape"] },
            { id: 16, name: "Decline Push-ups", muscle: "chest", secondaryMuscles: "Shoulders, Triceps", equipment: "Elevated surface for feet", difficulty: "Advanced", description: "Advanced push-up variation with feet elevated", instructions: ["Place feet on elevated surface, hands on ground", "Maintain straight body line", "Lower chest toward floor", "Push back up with control"], tips: ["Start with lower elevation and progress higher", "Engage core to maintain body alignment", "Focus on upper chest activation", "Control the descent for maximum benefit"], mistakes: ["Feet placed too high for skill level", "Allowing back to arch or sag", "Not achieving full range of motion", "Rushing through the movement"], variations: ["Single-leg Decline: One foot on surface", "Wide-grip Decline: Hands wider than shoulders", "Pike Push-ups: Hips raised high", "Handstand Push-ups: Against wall (advanced)"] },
            { id: 17, name: "Bench Press", muscle: "chest", secondaryMuscles: "Shoulders, Triceps", equipment: "Barbell, bench", difficulty: "Intermediate", description: "Classic compound chest exercise using barbell", instructions: ["Lie on bench with feet flat on floor", "Grip barbell slightly wider than shoulders", "Lower bar to chest with control", "Press bar back up to starting position"], tips: ["Keep shoulder blades retracted and down", "Touch chest lightly, don't bounce", "Drive through feet for stability", "Control the weight both up and down"], mistakes: ["Bouncing bar off chest", "Lifting feet off the floor", "Arching back excessively", "Gripping bar too wide or narrow"], variations: ["Incline Bench Press: Bench at 30-45 degree angle", "Decline Bench Press: Bench angled downward", "Dumbbell Bench Press: Using dumbbells", "Close-grip Bench Press: Narrow grip for triceps"] },
            { id: 53, name: "Incline Bench Press", muscle: "chest", secondaryMuscles: "Shoulders, Triceps", equipment: "Barbell, incline bench", difficulty: "Intermediate", description: "Upper chest focused pressing exercise", instructions: ["Set bench to 30-45 degree incline", "Lie on bench with feet flat on floor", "Grip barbell slightly wider than shoulders", "Lower bar to upper chest area", "Press bar back up to starting position"], tips: ["Focus on upper chest contraction", "Don't use too steep an incline", "Keep shoulder blades retracted", "Control the weight throughout"], mistakes: ["Using too steep an incline", "Bouncing bar off chest", "Lifting feet off floor", "Not hitting upper chest area"], variations: ["Dumbbell Incline Press: Using dumbbells", "Smith Machine Incline: Using Smith machine", "Close-grip Incline: Narrow grip variation", "Incline Dumbbell Press: One arm at a time"] },
            { id: 18, name: "Dumbbell Flyes", muscle: "chest", secondaryMuscles: "Front Delts", equipment: "Dumbbells, bench", difficulty: "Intermediate", description: "Isolation exercise for chest using dumbbells", instructions: ["Lie on bench holding dumbbells above chest", "Lower weights in wide arc with slight bend in elbows", "Feel stretch in chest at bottom", "Bring weights back together above chest"], tips: ["Keep slight bend in elbows throughout", "Focus on feeling stretch in chest", "Use lighter weight than pressing exercises", "Control the negative portion"], mistakes: ["Using too much weight", "Bending elbows too much (becomes a press)", "Going too low and straining shoulders", "Not controlling the weight"], variations: ["Incline Dumbbell Flyes: On incline bench", "Decline Dumbbell Flyes: On decline bench", "Cable Flyes: Using cable machine", "Pec Deck Flyes: Using machine"] },
            { id: 19, name: "Cable Crossover", muscle: "chest", secondaryMuscles: "Front Delts", equipment: "Cable machine", difficulty: "Intermediate", description: "Cable isolation exercise for chest development", instructions: ["Stand between cable towers with handles high", "Step forward slightly with one foot", "Bring handles together in arc motion", "Return to starting position with control"], tips: ["Keep slight forward lean", "Focus on squeezing chest at peak contraction", "Maintain constant tension throughout", "Adjust cable height for different angles"], mistakes: ["Using too much weight", "Not maintaining proper posture", "Allowing shoulders to round forward", "Rushing through the movement"], variations: ["Low Cable Crossover: Cables set low", "Mid Cable Crossover: Cables at chest height", "Single-arm Cable Flye: One arm at a time", "Cable Pullovers: Overhead cable movement"] },
            { id: 2, name: "Chest Dips", muscle: "chest", secondaryMuscles: "Triceps, Shoulders", equipment: "Parallel bars or dip station", difficulty: "Intermediate", description: "Compound movement targeting lower chest and triceps", instructions: ["Grip parallel bars and support your body weight", "Lean slightly forward to target chest", "Lower your body until shoulders are below elbows", "Push back up to starting position"], tips: ["Lean forward to emphasize chest activation", "Keep elbows slightly flared out", "Control the descent to avoid injury", "Don't go too low if you feel shoulder discomfort"], mistakes: ["Going too deep and straining shoulders", "Staying too upright (targets triceps more)", "Swinging or using momentum", "Not maintaining proper grip"], variations: ["Assisted Dips: Use resistance band or machine", "Weighted Dips: Add weight with belt or vest", "Ring Dips: Use gymnastic rings for instability", "Bench Dips: Use bench or chair for support"] },
            // Back Exercises
            { id: 3, name: "Pull-ups", muscle: "back", secondaryMuscles: "Biceps, Rear Delts", equipment: "Pull-up bar", difficulty: "Intermediate", description: "King of upper body pulling exercises for back development", instructions: ["Hang from pull-up bar with overhand grip", "Pull your body up until chin clears the bar", "Lower yourself with control to full arm extension", "Repeat for desired repetitions"], tips: ["Engage your lats by pulling shoulder blades down", "Think about pulling elbows to your sides", "Avoid swinging or using momentum", "Full range of motion is key"], mistakes: ["Not going through full range of motion", "Using momentum or swinging", "Gripping bar too wide or too narrow", "Not engaging the correct muscles"], variations: ["Assisted Pull-ups: Use resistance band or machine", "Chin-ups: Underhand grip", "Wide-grip Pull-ups: Hands wider than shoulders", "Weighted Pull-ups: Add weight with belt or vest"] },
            { id: 20, name: "Chin-ups", muscle: "back", secondaryMuscles: "Biceps, Rear Delts", equipment: "Pull-up bar", difficulty: "Intermediate", description: "Underhand grip variation focusing on biceps and lats", instructions: ["Hang from bar with underhand (supinated) grip", "Pull body up until chin clears bar", "Lower with control to full extension", "Maintain proper form throughout"], tips: ["Underhand grip allows more bicep involvement", "Focus on pulling elbows down and back", "Keep core engaged throughout movement", "Control both up and down phases"], mistakes: ["Swinging or using momentum", "Not achieving full range of motion", "Gripping bar too narrow", "Allowing shoulders to shrug up"], variations: ["Neutral Grip Chin-ups: Palms facing each other", "Commando Pull-ups: Alternating sides of bar", "L-sit Chin-ups: Legs held horizontal", "Archer Chin-ups: Pulling to one side"] },
            { id: 21, name: "Lat Pulldown", muscle: "back", secondaryMuscles: "Biceps, Rear Delts", equipment: "Lat pulldown machine", difficulty: "Beginner", description: "Machine exercise targeting latissimus dorsi muscles", instructions: ["Sit at lat pulldown machine with thighs secured", "Grip bar wider than shoulder width", "Pull bar down to upper chest", "Return to starting position with control"], tips: ["Lean back slightly for better angle", "Focus on pulling with your back, not arms", "Squeeze shoulder blades together at bottom", "Don't pull bar behind neck"], mistakes: ["Pulling bar behind neck", "Using too much momentum", "Not controlling the weight up", "Leaning too far back"], variations: ["Close-grip Lat Pulldown: Narrow grip", "Reverse-grip Lat Pulldown: Underhand grip", "Single-arm Lat Pulldown: One arm at a time", "Wide-grip Lat Pulldown: Extra wide grip"] },
            { id: 22, name: "Bent Over Rows", muscle: "back", secondaryMuscles: "Biceps, Rear Delts, Rhomboids", equipment: "Barbell or dumbbells", difficulty: "Intermediate", description: "Compound pulling exercise for back thickness", instructions: ["Hinge at hips with slight knee bend", "Hold barbell with overhand grip", "Pull bar to lower chest/upper abdomen", "Lower with control to starting position"], tips: ["Keep back straight and core engaged", "Pull elbows close to body", "Squeeze shoulder blades together", "Don't round your back"], mistakes: ["Rounding the back", "Standing too upright", "Pulling bar too high or low", "Using momentum to lift weight"], variations: ["Dumbbell Rows: Using dumbbells", "Single-arm Dumbbell Row: One arm at a time", "T-Bar Row: Using T-bar", "Chest-supported Row: Using bench for support"] },
            { id: 4, name: "Deadlifts", muscle: "back", secondaryMuscles: "Glutes, Hamstrings, Traps", equipment: "Barbell or dumbbells", difficulty: "Advanced", description: "Compound movement targeting posterior chain muscles", instructions: ["Stand with feet hip-width apart, barbell over mid-foot", "Hinge at hips and bend knees to grip the bar", "Keep chest up and back straight", "Drive through heels to stand up straight"], tips: ["Keep the bar close to your body throughout", "Engage your lats to protect your back", "Don't round your back at any point", "Focus on hip hinge movement pattern"], mistakes: ["Rounding the back during the lift", "Bar drifting away from the body", "Not engaging the core properly", "Hyperextending at the top"], variations: ["Romanian Deadlifts: Focus on hip hinge", "Sumo Deadlifts: Wide stance, narrow grip", "Single-leg Deadlifts: One leg at a time", "Trap Bar Deadlifts: Use trap/hex bar"] },
            { id: 23, name: "Seated Cable Row", muscle: "back", secondaryMuscles: "Biceps, Rear Delts, Rhomboids", equipment: "Cable machine with seated row attachment", difficulty: "Beginner", description: "Seated rowing exercise using cable machine", instructions: ["Sit at cable row station with feet on platform", "Grip handle with both hands", "Pull handle to lower chest/upper abdomen", "Return to starting position with control"], tips: ["Keep back straight throughout movement", "Squeeze shoulder blades together", "Don't lean too far forward or back", "Focus on pulling with your back muscles"], mistakes: ["Rounding back at start position", "Leaning too far back when pulling", "Using momentum instead of muscle", "Not achieving full range of motion"], variations: ["Wide-grip Cable Row: Using wide grip attachment", "Single-arm Cable Row: One arm at a time", "Reverse-grip Cable Row: Underhand grip", "High Cable Row: Cable set high"] },
            { id: 24, name: "T-Bar Row", muscle: "back", secondaryMuscles: "Biceps, Rear Delts, Rhomboids", equipment: "T-Bar or landmine setup", difficulty: "Intermediate", description: "Rowing variation using T-bar for back development", instructions: ["Straddle T-bar with feet shoulder-width apart", "Hinge at hips and grip handles", "Pull weight up to lower chest", "Lower with control to starting position"], tips: ["Keep chest up and back straight", "Pull elbows close to your sides", "Squeeze shoulder blades at top", "Don't round your back"], mistakes: ["Rounding the back", "Standing too upright", "Using legs to assist too much", "Not controlling the negative"], variations: ["Chest-supported T-Bar Row: Using angled bench", "Single-arm T-Bar Row: One arm at a time", "Wide-grip T-Bar Row: Wider hand position", "Meadows Row: Single arm landmine row"] },
            // Leg Exercises
            { id: 5, name: "Squats", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "None (Bodyweight) or Barbell", difficulty: "Beginner", description: "Fundamental lower body exercise targeting quads, glutes, and hamstrings", instructions: ["Stand with feet shoulder-width apart", "Lower your body by bending knees and pushing hips back", "Go down until thighs are parallel to floor", "Push through heels to return to standing"], tips: ["Keep your chest up and core engaged", "Don't let knees cave inward", "Go as low as your mobility allows", "Weight should be on heels, not toes"], mistakes: ["Knees caving inward", "Not going deep enough", "Leaning too far forward", "Rising on toes during the movement"], variations: ["Goblet Squats: Hold weight at chest", "Jump Squats: Add explosive jump", "Bulgarian Split Squats: Rear foot elevated", "Front Squats: Barbell held at shoulders"] },
            { id: 29, name: "Barbell Squats", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "Barbell, squat rack", difficulty: "Intermediate", description: "Classic barbell back squat for leg development", instructions: ["Position barbell on upper back/traps", "Step back from rack with feet shoulder-width apart", "Lower by bending hips and knees", "Drive through heels to return to standing"], tips: ["Keep chest up and back straight", "Descend by pushing hips back first", "Keep knees tracking over toes", "Drive through whole foot, emphasis on heels"], mistakes: ["Allowing knees to cave inward", "Leaning too far forward", "Not reaching proper depth", "Losing back tightness"], variations: ["Front Squats: Bar on front of shoulders", "High Bar Squats: Bar on upper traps", "Low Bar Squats: Bar on rear delts", "Box Squats: Squatting to a box"] },
            { id: 30, name: "Goblet Squats", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "Dumbbell or kettlebell", difficulty: "Beginner", description: "Beginner-friendly squat holding weight at chest", instructions: ["Hold dumbbell or kettlebell at chest level", "Stand with feet shoulder-width apart", "Lower by bending hips and knees", "Return to standing position"], tips: ["Keep weight close to chest", "Use the weight to help balance", "Focus on sitting back into squat", "Keep chest up throughout movement"], mistakes: ["Holding weight too far from body", "Not going deep enough", "Allowing knees to cave in", "Leaning too far forward"], variations: ["Single-arm Goblet Squat: One arm holding weight", "Goblet Squat Pulse: Small pulses at bottom", "Goblet Squat to Press: Add overhead press", "Sumo Goblet Squat: Wide stance"] },
            { id: 6, name: "Lunges", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "None (Bodyweight) or dumbbells", difficulty: "Beginner", description: "Unilateral leg exercise for strength and balance", instructions: ["Step forward with one leg", "Lower hips until both knees are bent at 90 degrees", "Front knee should be directly above ankle", "Push back to starting position and repeat"], tips: ["Keep torso upright throughout movement", "Don't let front knee go past toes", "Step far enough forward for proper form", "Engage core for stability"], mistakes: ["Taking too small a step", "Leaning forward excessively", "Allowing knee to drift inward", "Not lowering deep enough"], variations: ["Reverse Lunges: Step backward instead", "Walking Lunges: Alternate legs moving forward", "Side Lunges: Step to the side", "Curtsy Lunges: Step back and across"] },
            { id: 31, name: "Reverse Lunges", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "None (Bodyweight) or dumbbells", difficulty: "Beginner", description: "Backward stepping lunge variation", instructions: ["Step backward with one leg", "Lower hips until both knees bend to 90 degrees", "Push through front heel to return to start", "Repeat on same leg or alternate"], tips: ["Keep most weight on front leg", "Control the descent", "Keep torso upright", "Push through front heel to return"], mistakes: ["Stepping back too far or not far enough", "Allowing front knee to drift forward", "Not lowering deep enough", "Losing balance"], variations: ["Walking Reverse Lunges: Alternate legs", "Elevated Reverse Lunges: Front foot on platform", "Weighted Reverse Lunges: Hold dumbbells", "Jumping Reverse Lunges: Add explosive jump"] },
            { id: 32, name: "Walking Lunges", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "None (Bodyweight) or dumbbells", difficulty: "Intermediate", description: "Dynamic lunge variation moving forward", instructions: ["Step forward into lunge position", "Lower until both knees are at 90 degrees", "Push through front heel and step forward with back leg", "Continue alternating legs while moving forward"], tips: ["Maintain consistent stride length", "Keep torso upright throughout", "Control each step and landing", "Engage core for stability"], mistakes: ["Taking inconsistent steps", "Rushing through the movement", "Not controlling the descent", "Allowing knees to cave inward"], variations: ["Reverse Walking Lunges: Walking backward", "Lateral Walking Lunges: Side to side", "Clock Lunges: Lunging in different directions", "Weighted Walking Lunges: Hold dumbbells"] },
            { id: 33, name: "Leg Press", muscle: "legs", secondaryMuscles: "Glutes", equipment: "Leg press machine", difficulty: "Beginner", description: "Machine exercise for leg development", instructions: ["Sit in leg press machine with back flat", "Place feet on platform shoulder-width apart", "Lower weight by bending knees to 90 degrees", "Press weight back up through heels"], tips: ["Keep knees tracking over toes", "Don't let knees cave inward", "Control both the descent and ascent", "Don't lock knees at top"], mistakes: ["Going too deep and rounding back", "Placing feet too high or low on platform", "Locking knees aggressively at top", "Using partial range of motion"], variations: ["Single-leg Press: One leg at a time", "High Foot Position: Feet higher on platform", "Low Foot Position: Feet lower on platform", "Wide Stance Press: Feet wider apart"] },
            { id: 34, name: "Step-ups", muscle: "legs", secondaryMuscles: "Glutes, Core", equipment: "Step, bench, or platform", difficulty: "Beginner", description: "Unilateral exercise using step or platform", instructions: ["Stand in front of step or bench", "Step up with one foot completely on platform", "Drive through heel to stand up on platform", "Step down with control and repeat"], tips: ["Use a platform that puts thigh parallel when foot is up", "Drive through heel, not toes", "Control the step down", "Keep torso upright"], mistakes: ["Using platform that's too high", "Pushing off back foot to assist", "Not controlling the descent", "Leaning forward excessively"], variations: ["Lateral Step-ups: Stepping to the side", "Weighted Step-ups: Hold dumbbells", "Step-up to Knee Drive: Add knee lift at top", "Alternating Step-ups: Alternate legs each rep"] },
            { id: 35, name: "Romanian Deadlifts", muscle: "legs", secondaryMuscles: "Glutes, Hamstrings, Back", equipment: "Barbell or dumbbells", difficulty: "Intermediate", description: "Hip hinge movement targeting hamstrings and glutes", instructions: ["Hold barbell with overhand grip at hip level", "Keep slight bend in knees throughout", "Hinge at hips and lower weight toward floor", "Drive hips forward to return to standing"], tips: ["Focus on hip hinge, not knee bend", "Keep bar close to body throughout", "Feel stretch in hamstrings", "Keep back straight and chest up"], mistakes: ["Squatting down instead of hinging at hips", "Allowing bar to drift away from body", "Rounding the back", "Going too low without proper mobility"], variations: ["Single-leg Romanian Deadlifts: One leg at a time", "Dumbbell Romanian Deadlifts: Using dumbbells", "Stiff-leg Deadlifts: Less knee bend", "Deficit Romanian Deadlifts: Standing on platform"] },
            // Arms Exercises
            { id: 7, name: "Bicep Curls", muscle: "arms", secondaryMuscles: "Forearms", equipment: "Dumbbells or barbell", difficulty: "Beginner", description: "Isolation exercise for bicep development", instructions: ["Stand with dumbbells at your sides", "Keep elbows close to your body", "Curl weights up towards shoulders", "Lower with control to starting position"], tips: ["Don't swing the weights or use momentum", "Focus on controlled movement both up and down", "Squeeze biceps at the top of the movement", "Keep wrists straight and strong"], mistakes: ["Using momentum to lift the weight", "Allowing elbows to drift forward", "Not controlling the lowering phase", "Using weight that's too heavy"], variations: ["Hammer Curls: Neutral grip with thumbs up", "Concentration Curls: Seated, elbow on thigh", "Cable Curls: Use cable machine", "21s: 7 partial reps bottom, 7 top, 7 full"] },
            { id: 25, name: "Hammer Curls", muscle: "arms", secondaryMuscles: "Forearms, Brachialis", equipment: "Dumbbells", difficulty: "Beginner", description: "Neutral grip bicep exercise targeting brachialis", instructions: ["Hold dumbbells with neutral grip (thumbs up)", "Keep elbows close to sides", "Curl weights up maintaining neutral grip", "Lower with control to starting position"], tips: ["Keep thumbs pointing up throughout", "Focus on squeezing biceps and forearms", "Don't swing or use momentum", "Control both concentric and eccentric phases"], mistakes: ["Rotating wrists during movement", "Using momentum to lift weight", "Allowing elbows to flare out", "Not controlling the descent"], variations: ["Cross-body Hammer Curls: Curl across body", "Rope Hammer Curls: Using cable and rope", "Single-arm Hammer Curls: One arm at a time", "Seated Hammer Curls: Performed seated"] },
            { id: 54, name: "Barbell Curls", muscle: "arms", secondaryMuscles: "Forearms", equipment: "Barbell", difficulty: "Beginner", description: "Classic bicep exercise using barbell", instructions: ["Stand with feet shoulder-width apart", "Hold barbell with underhand grip", "Keep elbows close to sides", "Curl bar up towards chest", "Lower with control to starting position"], tips: ["Don't swing or use momentum", "Focus on bicep contraction", "Keep wrists straight and strong", "Control the negative portion"], mistakes: ["Using momentum to lift weight", "Allowing elbows to drift forward", "Not controlling the lowering phase", "Using weight that's too heavy"], variations: ["Close-grip Barbell Curls: Narrow grip", "Wide-grip Barbell Curls: Wide grip", "Reverse Barbell Curls: Overhand grip", "21s: 7 partial reps bottom, 7 top, 7 full"] },
            { id: 26, name: "Concentration Curls", muscle: "arms", secondaryMuscles: "Forearms", equipment: "Dumbbell, bench", difficulty: "Beginner", description: "Isolated bicep exercise performed seated", instructions: ["Sit on bench with legs spread", "Rest elbow against inner thigh", "Curl dumbbell up towards shoulder", "Lower with control to starting position"], tips: ["Really focus on the bicep contraction", "Don't use momentum or body movement", "Keep wrist straight and strong", "Squeeze at the top of the movement"], mistakes: ["Using body momentum to lift weight", "Not supporting arm properly", "Rushing through the movement", "Using weight that's too heavy"], variations: ["Standing Concentration Curls: Performed standing", "Cable Concentration Curls: Using cable", "Preacher Curls: Using preacher bench", "Spider Curls: On incline bench"] },
            { id: 8, name: "Tricep Dips", muscle: "arms", secondaryMuscles: "Chest, Shoulders", equipment: "Bench or chair", difficulty: "Intermediate", description: "Bodyweight exercise targeting triceps", instructions: ["Sit on edge of bench with hands gripping edge", "Slide forward off the bench", "Lower body by bending elbows", "Push back up to starting position"], tips: ["Keep elbows pointing straight back", "Don't go too low to avoid shoulder strain", "Keep feet flat on floor for stability", "Engage core throughout movement"], mistakes: ["Going too deep and straining shoulders", "Allowing elbows to flare out", "Using legs to assist too much", "Moving too quickly"], variations: ["Feet Elevated Dips: Feet on another bench", "Single-leg Dips: One foot off ground", "Weighted Dips: Add weight on lap", "Assisted Dips: Use resistance band"] },
            { id: 27, name: "Tricep Pushdowns", muscle: "arms", secondaryMuscles: "Forearms", equipment: "Cable machine with rope or bar", difficulty: "Beginner", description: "Isolation exercise for triceps using cable machine", instructions: ["Stand at cable machine with rope or bar attachment", "Keep elbows close to sides", "Push weight down by extending arms", "Return to starting position with control"], tips: ["Keep elbows stationary at your sides", "Focus on tricep contraction", "Don't lean forward or use body weight", "Control both the down and up phases"], mistakes: ["Allowing elbows to flare out", "Using momentum or body weight", "Not achieving full extension", "Leaning forward during movement"], variations: ["Rope Pushdowns: Using rope attachment", "Straight Bar Pushdowns: Using straight bar", "Single-arm Pushdowns: One arm at a time", "Reverse-grip Pushdowns: Underhand grip"] },
            { id: 28, name: "Overhead Tricep Extension", muscle: "arms", secondaryMuscles: "Shoulders, Core", equipment: "Dumbbell or barbell", difficulty: "Intermediate", description: "Overhead tricep exercise for long head development", instructions: ["Hold weight overhead with both hands", "Lower weight behind head by bending elbows", "Keep elbows pointing forward", "Extend arms back to starting position"], tips: ["Keep elbows close together and pointing forward", "Don't let elbows flare out to sides", "Control the weight throughout movement", "Feel stretch in triceps at bottom"], mistakes: ["Allowing elbows to flare out wide", "Using too much weight", "Not controlling the descent", "Arching back excessively"], variations: ["Seated Overhead Extension: Performed seated", "Single-arm Overhead Extension: One arm at a time", "Cable Overhead Extension: Using cable machine", "French Press: Lying down variation"] },
            // Shoulder Exercises
            { id: 9, name: "Shoulder Press", muscle: "shoulders", secondaryMuscles: "Triceps, Upper Chest", equipment: "Dumbbells or barbell", difficulty: "Intermediate", description: "Overhead pressing movement for shoulder development", instructions: ["Hold dumbbells at shoulder height", "Press weights straight up overhead", "Lower with control to shoulder level", "Keep core engaged throughout"], tips: ["Don't arch your back excessively", "Press straight up, not forward", "Control the negative portion of the lift", "Keep wrists straight and strong"], mistakes: ["Pressing forward instead of straight up", "Arching back excessively", "Not controlling the descent", "Using too much weight"], variations: ["Arnold Press: Rotate palms during press", "Pike Push-ups: Bodyweight shoulder press", "Single-arm Press: One arm at a time", "Behind-neck Press: Press behind head (advanced)"] },
            { id: 42, name: "Lateral Raises", muscle: "shoulders", secondaryMuscles: "Upper Traps", equipment: "Dumbbells", difficulty: "Beginner", description: "Isolation exercise for side deltoids", instructions: ["Stand with dumbbells at your sides", "Raise arms out to sides until parallel with floor", "Pause briefly at the top", "Lower with control to starting position"], tips: ["Use lighter weight and focus on form", "Don't swing or use momentum", "Keep slight bend in elbows", "Lead with pinkies, not thumbs"], mistakes: ["Using too much weight", "Swinging weights up with momentum", "Raising arms too high", "Not controlling the descent"], variations: ["Front Raises: Raise arms forward", "Rear Delt Flyes: Bent over, arms back", "Cable Lateral Raises: Use cable machine", "Single-arm Lateral Raises: One arm at a time"] },
            { id: 55, name: "Overhead Shoulder Press", muscle: "shoulders", secondaryMuscles: "Triceps, Upper Chest", equipment: "Dumbbells or barbell", difficulty: "Intermediate", description: "Overhead pressing movement for shoulder development", instructions: ["Hold weights at shoulder height", "Press weights straight up overhead", "Lower with control to shoulder level", "Keep core engaged throughout"], tips: ["Don't arch your back excessively", "Press straight up, not forward", "Control the negative portion of the lift", "Keep wrists straight and strong"], mistakes: ["Pressing forward instead of straight up", "Arching back excessively", "Not controlling the descent", "Using too much weight"], variations: ["Military Press: Standing with barbell", "Seated Shoulder Press: Performed seated", "Single-arm Press: One arm at a time", "Pike Push-ups: Bodyweight variation"] },
            { id: 56, name: "Face Pulls", muscle: "shoulders", secondaryMuscles: "Rear Delts, Rhomboids", equipment: "Cable machine with rope", difficulty: "Beginner", description: "Rear deltoid and upper back exercise", instructions: ["Set cable at face height with rope attachment", "Grab rope with overhand grip", "Pull rope towards face, separating hands", "Squeeze shoulder blades together", "Return to starting position with control"], tips: ["Focus on pulling elbows back", "Separate hands at the end", "Keep shoulders down", "Squeeze rear delts and rhomboids"], mistakes: ["Pulling too low or too high", "Not separating hands", "Using too much weight", "Not squeezing shoulder blades"], variations: ["Band Face Pulls: Using resistance band", "Reverse Pec Deck: Using machine", "Bent Over Reverse Flyes: With dumbbells", "Prone Y-Raises: Lying face down"] },
            { id: 43, name: "Front Raises", muscle: "shoulders", secondaryMuscles: "Upper Chest", equipment: "Dumbbells or barbell", difficulty: "Beginner", description: "Front deltoid isolation exercise", instructions: ["Stand with weights at front of thighs", "Raise weights forward to shoulder height", "Keep arms straight with slight bend in elbows", "Lower with control to starting position"], tips: ["Don't swing or use momentum", "Keep core engaged", "Raise only to shoulder height", "Control both up and down phases"], mistakes: ["Using momentum to lift weight", "Raising weights too high", "Arching back during movement", "Not controlling the descent"], variations: ["Alternating Front Raises: One arm at a time", "Plate Front Raises: Using weight plate", "Cable Front Raises: Using cable machine", "Barbell Front Raises: Using barbell"] },
            { id: 44, name: "Shrugs", muscle: "shoulders", secondaryMuscles: "Upper Traps, Neck", equipment: "Dumbbells or barbell", difficulty: "Beginner", description: "Upper trap exercise using shrugging motion", instructions: ["Hold weights at sides or in front", "Lift shoulders straight up toward ears", "Squeeze traps at the top", "Lower shoulders with control"], tips: ["Don't roll shoulders forward or back", "Lift straight up, not forward", "Squeeze traps at top of movement", "Control the negative portion"], mistakes: ["Rolling shoulders in circles", "Using too much weight", "Not squeezing at the top", "Lifting shoulders forward"], variations: ["Barbell Shrugs: Using barbell", "Cable Shrugs: Using cable machine", "Behind-the-back Shrugs: Bar behind body", "Single-arm Shrugs: One arm at a time"] },
            // Core/Abs Exercises
            { id: 11, name: "Planks", muscle: "abs", secondaryMuscles: "Shoulders, Glutes", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Isometric core strengthening exercise", instructions: ["Start in a push-up position on forearms", "Keep body in straight line from head to heels", "Hold position while breathing normally", "Don't let hips sag or pike up"], tips: ["Engage your entire core, not just abs", "Breathe steadily throughout the hold", "Start with shorter holds and build up", "Focus on quality over duration"], mistakes: ["Allowing hips to sag", "Piking hips up too high", "Holding breath during exercise", "Not engaging glutes and core"], variations: ["High Plank: On hands instead of forearms", "Side Planks: On side, supporting with one arm", "Plank Up-downs: Move between forearm and high plank", "Single-arm Planks: Lift one arm off ground"] },
            { id: 36, name: "Side Planks", muscle: "abs", secondaryMuscles: "Obliques, Shoulders", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Lateral plank for oblique strengthening", instructions: ["Lie on side with forearm on ground", "Stack feet and lift hips off ground", "Create straight line from head to feet", "Hold position while breathing normally"], tips: ["Keep hips up and aligned", "Don't let hips sag down", "Engage obliques throughout hold", "Keep shoulders stacked"], mistakes: ["Allowing hips to drop", "Rolling forward or backward", "Not maintaining straight body line", "Holding breath"], variations: ["High Side Plank: On hand instead of forearm", "Side Plank with Leg Lift: Lift top leg", "Side Plank Rotations: Reach under body", "Modified Side Plank: On knees"] },
            { id: 37, name: "Reverse Planks", muscle: "abs", secondaryMuscles: "Glutes, Hamstrings", equipment: "None (Bodyweight)", difficulty: "Intermediate", description: "Plank performed face up for posterior chain", instructions: ["Sit with legs extended, hands behind body", "Lift hips up creating straight line", "Keep arms straight and shoulders over wrists", "Hold position while breathing normally"], tips: ["Squeeze glutes to maintain hip height", "Keep legs straight and together", "Don't let hips sag down", "Engage entire posterior chain"], mistakes: ["Allowing hips to drop", "Bending knees", "Not engaging glutes", "Holding breath"], variations: ["Single-leg Reverse Plank: One leg lifted", "Reverse Plank Leg Lifts: Alternate lifting legs", "Bridge Hold: Knees bent variation", "Reverse Plank on Forearms: On elbows"] },
            { id: 12, name: "Crunches", muscle: "abs", secondaryMuscles: "Hip Flexors", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Basic abdominal exercise targeting rectus abdominis", instructions: ["Lie on back with knees bent, feet flat", "Place hands behind head or crossed on chest", "Lift shoulders off ground by contracting abs", "Lower back down with control"], tips: ["Don't pull on your neck with hands", "Focus on lifting shoulders, not sitting up", "Exhale as you crunch up", "Keep lower back pressed to floor"], mistakes: ["Pulling on neck with hands", "Sitting up too far", "Moving too quickly", "Not engaging core properly"], variations: ["Bicycle Crunches: Alternate elbow to knee", "Reverse Crunches: Lift hips toward chest", "Russian Twists: Rotate side to side", "Dead Bug: Opposite arm and leg extensions"] },
            { id: 38, name: "Russian Twists", muscle: "abs", secondaryMuscles: "Obliques", equipment: "None (Bodyweight) or weight", difficulty: "Beginner", description: "Rotational exercise for obliques and core", instructions: ["Sit with knees bent, feet slightly off ground", "Lean back to 45-degree angle", "Rotate torso side to side", "Keep chest up and core engaged"], tips: ["Keep feet off ground for added challenge", "Control the rotation", "Don't just move arms, rotate from core", "Maintain balance throughout"], mistakes: ["Moving too quickly", "Only moving arms, not torso", "Slouching or rounding back", "Touching feet to ground for support"], variations: ["Weighted Russian Twists: Hold weight or medicine ball", "Russian Twists with feet down: Easier variation", "Bicycle Russian Twists: Add pedaling motion", "Russian Twist to Press: Add overhead press"] },
            { id: 39, name: "Leg Raises", muscle: "abs", secondaryMuscles: "Hip Flexors", equipment: "None (Bodyweight)", difficulty: "Intermediate", description: "Lower abdominal exercise raising legs", instructions: ["Lie on back with hands by sides or under lower back", "Keep legs straight or slightly bent", "Lift legs up to 90 degrees", "Lower legs with control without touching ground"], tips: ["Keep lower back pressed to floor", "Control the descent of legs", "Don't let feet touch ground between reps", "Exhale as you lift legs"], mistakes: ["Arching lower back", "Dropping legs too quickly", "Using momentum instead of muscle", "Letting feet touch ground"], variations: ["Bent Knee Leg Raises: Knees bent throughout", "Single Leg Raises: One leg at a time", "Hanging Leg Raises: Hanging from bar", "Reverse Crunches: Similar but lifting hips"] },
            { id: 40, name: "Bicycle Crunches", muscle: "abs", secondaryMuscles: "Obliques", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Dynamic crunch with rotation", instructions: ["Lie on back with hands behind head", "Lift shoulders off ground", "Bring one knee to chest while rotating opposite elbow toward it", "Alternate sides in pedaling motion"], tips: ["Focus on bringing elbow to knee", "Keep shoulders off ground throughout", "Control the movement", "Don't pull on neck"], mistakes: ["Moving too quickly", "Pulling on neck with hands", "Not rotating torso enough", "Letting shoulders touch ground"], variations: ["Slow Bicycle Crunches: Slower tempo", "High Bicycle Crunches: Legs higher up", "Weighted Bicycle Crunches: Hold weight", "Single Side Bicycle: Focus on one side"] },
            { id: 41, name: "Mountain Climbers", muscle: "abs", secondaryMuscles: "Shoulders, Legs", equipment: "None (Bodyweight)", difficulty: "Intermediate", description: "Dynamic core exercise with cardio element", instructions: ["Start in high plank position", "Drive one knee toward chest", "Quickly switch legs in running motion", "Maintain plank position throughout"], tips: ["Keep hips level", "Land lightly on feet", "Maintain strong plank position", "Breathe consistently"], mistakes: ["Allowing hips to pike up", "Bouncing hips up and down", "Going too fast and losing form", "Not engaging core"], variations: ["Slow Mountain Climbers: Controlled tempo", "Cross-body Mountain Climbers: Knee to opposite elbow", "Mountain Climber to Push-up: Add push-up", "Single Leg Mountain Climbers: One leg at a time"] },
            // Glutes Exercises
            { id: 13, name: "Glute Bridges", muscle: "glutes", secondaryMuscles: "Hamstrings, Core", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Hip extension exercise targeting glutes", instructions: ["Lie on back with knees bent, feet flat", "Squeeze glutes and lift hips off ground", "Create straight line from knees to shoulders", "Lower hips back down with control"], tips: ["Squeeze glutes at the top of movement", "Don't hyperextend your back", "Drive through heels, not toes", "Keep core engaged throughout"], mistakes: ["Arching back too much", "Not squeezing glutes at top", "Pushing through toes instead of heels", "Not going through full range of motion"], variations: ["Single-leg Glute Bridges: One leg at a time", "Hip Thrusts: Back elevated on bench", "Weighted Glute Bridges: Add weight on hips", "Glute Bridge Hold: Hold position at top"] },
            { id: 57, name: "Hip Thrusts", muscle: "glutes", secondaryMuscles: "Hamstrings, Core", equipment: "Bench", difficulty: "Intermediate", description: "Advanced glute exercise with back elevated", instructions: ["Sit with upper back against bench", "Place feet flat on floor, knees bent", "Drive through heels to lift hips up", "Squeeze glutes at the top", "Lower hips with control"], tips: ["Keep chin tucked", "Drive through heels", "Squeeze glutes hard at top", "Keep core engaged"], mistakes: ["Hyperextending the back", "Not driving through heels", "Not squeezing glutes", "Moving too quickly"], variations: ["Single-leg Hip Thrusts: One leg at a time", "Weighted Hip Thrusts: Add barbell or weight", "Banded Hip Thrusts: Add resistance band", "Pause Hip Thrusts: Hold at top"] },
            { id: 46, name: "Donkey Kicks", muscle: "glutes", secondaryMuscles: "Hamstrings, Core", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Quadruped glute exercise", instructions: ["Start on hands and knees", "Keep one knee bent and lift heel toward ceiling", "Squeeze glute at top of movement", "Lower with control and repeat"], tips: ["Keep hips level throughout", "Focus on squeezing glute", "Don't arch back excessively", "Control the movement"], mistakes: ["Arching back too much", "Not keeping hips level", "Using momentum", "Not squeezing glute"], variations: ["Straight Leg Donkey Kicks: Leg straight", "Pulsing Donkey Kicks: Small pulses at top", "Weighted Donkey Kicks: Add ankle weights", "Resistance Band Donkey Kicks: Add band"] },
            { id: 47, name: "Fire Hydrants", muscle: "glutes", secondaryMuscles: "Hip Abductors, Core", equipment: "None (Bodyweight)", difficulty: "Beginner", description: "Lateral leg lift targeting glute medius", instructions: ["Start on hands and knees", "Keep knee bent and lift leg out to side", "Lift until thigh is parallel to floor", "Lower with control and repeat"], tips: ["Keep hips level and facing down", "Don't rotate hips up", "Focus on glute medius contraction", "Control the movement"], mistakes: ["Rotating hips upward", "Lifting leg too high", "Not keeping knee bent", "Using momentum"], variations: ["Fire Hydrant Circles: Small circles with leg", "Pulsing Fire Hydrants: Pulses at top", "Weighted Fire Hydrants: Add ankle weights", "Resistance Band Fire Hydrants: Add band"] },
            { id: 48, name: "Bulgarian Split Squats", muscle: "glutes", secondaryMuscles: "Quads, Hamstrings", equipment: "Bench or elevated surface", difficulty: "Intermediate", description: "Single-leg squat with rear foot elevated", instructions: ["Stand 2-3 feet in front of bench", "Place top of one foot on bench behind you", "Lower into lunge position", "Push through front heel to return to start"], tips: ["Keep most weight on front leg", "Don't lean too far forward", "Control the descent", "Drive through front heel"], mistakes: ["Putting too much weight on back foot", "Leaning forward excessively", "Not going deep enough", "Allowing knee to cave inward"], variations: ["Weighted Bulgarian Split Squats: Hold dumbbells", "Jumping Bulgarian Split Squats: Add explosive jump", "Deficit Bulgarian Split Squats: Front foot on platform", "Pause Bulgarian Split Squats: Pause at bottom"] },
            
            // Calves Exercises
            { id: 14, name: "Calf Raises", muscle: "calves", secondaryMuscles: "Stabilizer muscles", equipment: "None (Bodyweight) or dumbbells", difficulty: "Beginner", description: "Isolation exercise for calf muscle development", instructions: ["Stand with feet hip-width apart", "Rise up onto toes by contracting calves", "Hold briefly at the top", "Lower back down with control"], tips: ["Go through full range of motion", "Don't bounce at the bottom", "Focus on squeezing calves at top", "Keep body straight and balanced"], mistakes: ["Bouncing at the bottom", "Not going through full range", "Leaning forward or backward", "Moving too quickly"], variations: ["Single-leg Calf Raises: One leg at a time", "Seated Calf Raises: Seated with weight on thighs", "Donkey Calf Raises: Bent over position", "Jump Rope: Dynamic calf exercise"] },
            { id: 58, name: "Standing Calf Raises", muscle: "calves", secondaryMuscles: "Stabilizer muscles", equipment: "None (Bodyweight) or dumbbells", difficulty: "Beginner", description: "Standing variation of calf raises for calf development", instructions: ["Stand with feet hip-width apart", "Rise up onto balls of feet", "Contract calves and hold at top", "Lower heels with control"], tips: ["Use full range of motion", "Pause at the top", "Control the descent", "Keep body upright"], mistakes: ["Bouncing at bottom", "Not using full range", "Leaning forward or back", "Going too fast"], variations: ["Single-leg Standing Calf Raises: One leg", "Weighted Standing Calf Raises: Hold weights", "Calf Raise Machine: Using machine", "Elevated Calf Raises: On step or platform"] },
            { id: 50, name: "Seated Calf Raises", muscle: "calves", secondaryMuscles: "Soleus", equipment: "Seated calf raise machine or weight", difficulty: "Beginner", description: "Seated calf exercise targeting soleus muscle", instructions: ["Sit with weight on knees or use machine", "Place balls of feet on platform", "Raise heels as high as possible", "Lower with control for full stretch"], tips: ["Keep knees at 90-degree angle", "Focus on full range of motion", "Squeeze calves at top", "Control the negative"], mistakes: ["Not using full range of motion", "Bouncing weight", "Going too fast", "Not squeezing at top"], variations: ["Single-leg Seated Calf Raises: One leg at a time", "Plate-loaded Seated Calf Raises: Using plates", "Machine Seated Calf Raises: Using machine", "Pause Seated Calf Raises: Hold at top"] },
            { id: 51, name: "Jump Rope", muscle: "calves", secondaryMuscles: "Shoulders, Core, Legs", equipment: "Jump rope", difficulty: "Beginner", description: "Dynamic calf exercise with cardio benefits", instructions: ["Hold rope handles at hip level", "Jump with both feet together", "Land lightly on balls of feet", "Maintain steady rhythm"], tips: ["Stay on balls of feet", "Keep jumps low and quick", "Maintain upright posture", "Start with shorter sessions"], mistakes: ["Jumping too high", "Landing on heels", "Holding arms too wide", "Going too fast initially"], variations: ["Single-leg Jump Rope: One foot at a time", "Double Under Jump Rope: Rope passes twice per jump", "High Knees Jump Rope: Bring knees up", "Boxer Step Jump Rope: Shift weight side to side"] },
            { id: 52, name: "Box Jumps", muscle: "calves", secondaryMuscles: "Quads, Glutes, Core", equipment: "Sturdy box or platform", difficulty: "Intermediate", description: "Explosive jumping exercise for power development", instructions: ["Stand facing sturdy box or platform", "Jump up onto box landing softly", "Stand fully upright on box", "Step or jump down with control"], tips: ["Start with lower box height", "Land softly on balls of feet", "Fully extend hips at top", "Focus on landing mechanics"], mistakes: ["Using box that's too high", "Landing hard", "Not fully extending at top", "Jumping down instead of stepping"], variations: ["Single-leg Box Jumps: One leg at a time", "Lateral Box Jumps: Jumping to the side", "Depth Jumps: Step off box and jump immediately", "Box Jump Burpees: Add burpee before jump"] }
        ];

        this.dailyTips = [
            "Stay hydrated! Aim for at least 8 glasses of water throughout the day.",
            "Warm up before every workout to prevent injury and improve performance.",
            "Focus on proper form over heavy weights - quality beats quantity.",
            "Get adequate sleep (7-9 hours) for optimal recovery and muscle growth.",
            "Listen to your body - rest days are just as important as workout days."
        ];

        // Define which exercises belong to each workout plan
        this.workoutPlanExercises = {
            // 1. Upper Body Plan: Push-Ups, Bench Press, Pull-Ups, Seated Cable Row, Shoulder Press, Bicep Curls, Tricep Dips
            1: [1, 17, 3, 23, 9, 7, 8],
            
            // 2. Lower Body Plan: Squats, Lunges, Romanian Deadlifts, Hip Thrusts, Bulgarian Split Squats, Standing Calf Raises
            2: [5, 6, 35, 57, 48, 58],
            
            // 3. Push Day Plan: Incline Bench Press, Dumbbell Flyes, Overhead Shoulder Press, Lateral Raises, Tricep Dips, Cable Crossover
            3: [53, 18, 55, 42, 8, 19],
            
            // 4. Pull Day Plan: Deadlifts, Lat Pulldown, Bent Over Rows, Barbell Curls, Face Pulls, Pull-Ups
            4: [4, 21, 22, 54, 56, 3],
            
            // 5. Full Body Beginner Plan: Push-Ups, Squats, Pull-Ups, Shoulder Press, Plank, Standing Calf Raises, Hip Thrusts
            5: [1, 5, 3, 9, 11, 58, 57]
        };

        // Default exercise settings
        this.defaultExerciseSettings = {
            sets: 3,
            reps: 12,
            restTime: 60, // seconds
            holdTime: 30  // for planks and isometric exercises
        };

        // Current workout session data
        this.currentWorkoutSession = {
            workoutId: null,
            exercises: [],
            currentExerciseIndex: 0,
            exerciseSettings: {},
            startTime: null,
            isActive: false
        };

        this.userData = this.loadUserData();
        
        // Initialize timer state with debugging
        console.log('Initial timer state:', this.timeStates.workout);
        
        // Try to restore any active workout session (silently)
        this.loadCurrentWorkoutSession();
        
        this.init();
    }

    init() {
        console.log('FitTrack app initializing...');
        this.setupEventListeners();
        this.setupTheme();
        this.loadDashboard();
        this.generateWorkoutPlans();
        this.generateExercises();
        
        // Setup timers with delay to ensure DOM is ready
        setTimeout(() => {
            console.log('Setting up timers after DOM ready...');
            this.setupTimers();
            
            // Setup timer tabs
            document.querySelectorAll('.timer-tabs .tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    const timerType = tab.getAttribute('data-timer');
                    this.switchTimer(timerType);
                });
            });
        }, 500);
        
        this.setupCalculators();
        this.updateDailyTip();
        
        // Initialize alarm timer display
        setTimeout(() => {
            console.log('Initializing simple timer display...');
            this.updateTimerDisplay();
        }, 600);
        
        // Initialize custom modal system
        this.initializeCustomModals();
        
        // Set up workout button listeners after all content is generated
        setTimeout(() => {
            this.setupWorkoutButtonListeners();
        }, 100);
    }

    setupEventListeners() {
        // Clean up existing event listeners first
        this.cleanupEventListeners();
        
        // Navigation event listeners
        document.querySelectorAll('.nav-link, .action-card').forEach(link => {
            // Create bound function for this instance
            this.handleNavClick = (e) => {
                e.preventDefault();
                const section = e.currentTarget.getAttribute('data-section');
                console.log('Navigation clicked, section:', section);
                if (section) this.showSection(section);
            };
            
            link.addEventListener('click', this.handleNavClick);
        });

        // Mobile navigation toggle
        const mobileToggle = document.getElementById('mobileMenuToggle');
        const mobileNav = document.getElementById('mobileNav');
        if (mobileToggle && mobileNav) {
            // Add new event listener
            this.handleMobileToggle = () => {
                console.log('Mobile menu toggle clicked');
                mobileNav.classList.toggle('hidden');
            };
            mobileToggle.addEventListener('click', this.handleMobileToggle);
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            if (this.handleThemeToggle) {
                themeToggle.removeEventListener('click', this.handleThemeToggle);
            }
            this.handleThemeToggle = () => this.toggleTheme();
            themeToggle.addEventListener('click', this.handleThemeToggle);
        }

        // Add clear progress button listener
        const clearProgressBtn = document.getElementById('clearProgressBtn');
        if (clearProgressBtn) {
            clearProgressBtn.addEventListener('click', () => this.clearProgress());
        }

        document.querySelectorAll('.filter-tabs .tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const filter = tab.getAttribute('data-filter');
                this.filterWorkouts(filter);
                this.setActiveTab(tab.parentElement, tab);
            });
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const muscle = btn.getAttribute('data-muscle');
                this.filterExercises(muscle);
                this.setActiveFilter(btn.parentElement, btn);
            });
        });

        document.getElementById('exerciseSearch')?.addEventListener('input', (e) => this.searchExercises(e.target.value));
        
        // Back to exercises button
        document.getElementById('backToExercises')?.addEventListener('click', () => {
            console.log('Back to exercises button clicked');
            this.showSection('exercises');
        });
        
        // Today's workout start button
        document.querySelector('#todaysWorkout .btn-primary')?.addEventListener('click', () => {
            // Start the first workout plan as default
            console.log('Today\'s workout button clicked');
            this.startWorkout(1);
        });
        
        // Set up workout button listeners (for buttons that exist on page load)
        this.setupWorkoutButtonListeners();
        
        // Add a global click handler as backup
        document.addEventListener('click', (e) => {
            if (e.target.matches('button[data-workout-id]')) {
                const workoutId = parseInt(e.target.getAttribute('data-workout-id'));
                console.log('Global click handler - Starting workout ID:', workoutId);
                this.startWorkout(workoutId);
            }
        });
        
        // Debug: Log user data structure
        console.log('User data structure:', this.userData);
        console.log('Session data exists:', !!this.userData.sessionData);
    }

    setupWorkoutButtonListeners() {
        // Remove existing listeners first to prevent duplicates
        document.querySelectorAll('[data-workout-id]').forEach(button => {
            // Clone the button to remove all event listeners
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
        });
        
        // Add event listeners for all workout buttons
        document.querySelectorAll('[data-workout-id]').forEach(button => {
            button.addEventListener('click', (e) => {
                console.log('Workout button clicked:', e.target);
                const workoutId = parseInt(e.target.getAttribute('data-workout-id'));
                console.log('Starting workout ID:', workoutId);
                this.startWorkout(workoutId);
            });
        });
        
        console.log('Added event listeners to', document.querySelectorAll('[data-workout-id]').length, 'workout buttons');
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('fittrack-theme');
        if (savedTheme === 'dark') this.enableDarkMode();
    }

    toggleTheme() {
        this.isDarkMode ? this.disableDarkMode() : this.enableDarkMode();
    }

    enableDarkMode() {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
        this.isDarkMode = true;
        localStorage.setItem('fittrack-theme', 'dark');
    }

    disableDarkMode() {
        document.documentElement.removeAttribute('data-theme');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-moon"></i>';
        this.isDarkMode = false;
        localStorage.setItem('fittrack-theme', 'light');
    }

    showSection(sectionId) {
        console.log('showSection called with:', sectionId);
        
        // If navigating to workouts and there's an active session, ask if user wants to resume
        if (sectionId === 'workouts' && this.currentWorkoutSession.isActive && 
            this.currentWorkoutSession.workoutId && this.currentWorkoutSession.exercises && 
            this.currentWorkoutSession.exercises.length > 0) {
            console.log('Active workout detected:', this.currentWorkoutSession.workoutName);
            this.showConfirmation(
                'Resume Active Workout?',
                `You have an active workout: ${this.currentWorkoutSession.workoutName}\n\nWould you like to resume it?`,
                () => {
                    // Resume workout
                    this.showWorkoutExerciseList();
                },
                'info'
            );
            return;
        }
        
        // Remove workout-active section if navigating away from it
        if (sectionId !== 'workout-active') {
            const workoutActiveSection = document.getElementById('workout-active');
            if (workoutActiveSection) {
                console.log('Removing workout-active section');
                workoutActiveSection.remove();
            }
        }
        
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Showing section:', sectionId);
        } else {
            console.error('Section not found:', sectionId);
        }
        
        // Update navigation highlights
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        document.querySelectorAll(`[data-section="${sectionId}"]`).forEach(link => {
            link.classList.add('active');
        });
        
        this.currentSection = sectionId;
        
        // Close mobile nav if it's open
        const mobileNav = document.getElementById('mobileNav');
        if (mobileNav && !mobileNav.classList.contains('hidden')) {
            mobileNav.classList.add('hidden');
        }
    }

    loadDashboard() {
        const elements = ['totalWorkouts', 'weekStreak', 'weekWorkouts', 'monthWorkouts', 'totalCalories'];
        elements.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.textContent = this.userData[id] || 0;
        });
        
        // Load progress section data
        this.loadProgressData();
    }
    
    loadProgressData() {
        // Load recent workouts
        this.loadRecentWorkouts();
    }
    
    
    loadRecentWorkouts() {
        const workoutHistory = document.getElementById('workoutHistory');
        if (!workoutHistory) return;
        
        const recentWorkouts = this.userData.workoutHistory || [];
        
        if (recentWorkouts.length === 0) {
            // Check if progress was manually cleared
            if (this.userData.progressCleared) {
                // Show empty state for cleared progress
                workoutHistory.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-broom"></i>
                        <p>Progress cleared successfully</p>
                        <p>Complete your first workout to start building your history again!</p>
                    </div>
                `;
            } else {
                // Show sample data for new users
                const sampleWorkouts = [
                    {
                        name: "Upper Body Plan",
                        duration: 45,
                        calories: 320,
                        dateTime: new Date(Date.now() - 86400000).toISOString(), // Yesterday
                        category: "strength"
                    },
                    {
                        name: "Lower Body Plan",
                        duration: 50,
                        calories: 380,
                        dateTime: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
                        category: "strength"
                    },
                    {
                        name: "Pull Day Plan",
                        duration: 45,
                        calories: 340,
                        dateTime: new Date(Date.now() - 3 * 86400000).toISOString(), // 3 days ago
                        category: "strength"
                    }
                ];
                
                workoutHistory.innerHTML = sampleWorkouts.map(workout => this.createWorkoutEntryHTML(workout)).join('');
            }
        } else {
            workoutHistory.innerHTML = recentWorkouts.slice(0, 10).map(workout => this.createWorkoutEntryHTML(workout)).join('');
        }
    }
    
    createWorkoutEntryHTML(workout) {
        // Handle different date formats more robustly
        let formattedDate;
        try {
            let date;
            if (workout.dateTime) {
                date = new Date(workout.dateTime);
            } else if (workout.date) {
                // Try to parse the date, handling both ISO strings and locale strings
                date = new Date(workout.date);
            } else {
                date = new Date();
            }
            
            // Check if date is valid
            if (isNaN(date.getTime())) {
                formattedDate = 'Recent';
            } else {
                formattedDate = date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
            }
        } catch (error) {
            formattedDate = 'Recent';
        }
        
        // Provide fallback values for missing data
        const workoutName = workout.name || 'Unknown Workout';
        const workoutCalories = workout.calories || 0;
        const workoutCategory = workout.category || 'general';
        
        return `
            <div class="workout-entry">
                <div class="workout-info">
                    <div class="workout-name">${workoutName}</div>
                    <div class="workout-details">
                        <span><i class="fas fa-fire"></i> ${workoutCalories} cal</span>
                        <span><i class="fas fa-tag"></i> ${workoutCategory}</span>
                    </div>
                </div>
                <div class="workout-date">${formattedDate}</div>
            </div>
        `;
    }
    
    clearProgress() {
        // First confirmation using custom modal
        this.showConfirmation(
            'Clear All Progress?',
            '⚠️ Are you sure you want to clear ALL progress data?\n\nThis action cannot be undone and will delete:\n• All workout history\n• Progress statistics\n• Personal records\n• Weekly/monthly data',
            () => {
                // Second confirmation
                this.showConfirmation(
                    'FINAL WARNING!',
                    '🚨 This will permanently delete ALL your fitness progress data.\n\nAre you absolutely sure you want to continue?',
                    () => {
                        this.executeProgressClear();
                    },
                    'danger'
                );
            }
        );
    }
    
    executeProgressClear() {
        try {
            // Reset all progress-related data
            this.userData = {
                ...this.userData,
                totalWorkouts: 0,
                weekStreak: 0,
                weekWorkouts: 0,
                monthWorkouts: 0,
                totalCalories: 0,
                workoutHistory: [],
                exerciseProgress: {},
                weeklyProgress: [],
                monthlyProgress: [],
                personalRecords: {},
                achievementsUnlocked: [],
                totalWorkoutTime: 0,
                streakHistory: [],
                lastWorkoutDate: null,
                progressCleared: true // Flag to indicate progress was manually cleared
            };
            
            // Save the reset data
            this.saveUserData();
            
            // Reload dashboard and progress data
            this.loadDashboard();
            
            // Show success notification
            this.showNotification('✅ All progress data has been cleared successfully!', 'success');
            
            console.log('Progress data cleared successfully');
        } catch (error) {
            console.error('Error clearing progress data:', error);
            this.showNotification('❌ Error clearing progress data. Please try again.', 'error');
        }
    }
    
    // Custom Modal and Notification System for Android App
    initializeCustomModals() {
        // Initialize confirmation modal
        const confirmationModal = document.getElementById('confirmationModal');
        const confirmationCancel = document.getElementById('confirmationCancel');
        const confirmationConfirm = document.getElementById('confirmationConfirm');
        
        if (confirmationCancel) {
            confirmationCancel.addEventListener('click', () => {
                this.hideConfirmation();
            });
        }
        
        // Initialize alert modal
        const alertModal = document.getElementById('alertModal');
        const alertOk = document.getElementById('alertOk');
        
        if (alertOk) {
            alertOk.addEventListener('click', () => {
                this.hideAlert();
            });
        }
        
        // Close modals when clicking overlay
        if (confirmationModal) {
            confirmationModal.addEventListener('click', (e) => {
                if (e.target === confirmationModal) {
                    this.hideConfirmation();
                }
            });
        }
        
        if (alertModal) {
            alertModal.addEventListener('click', (e) => {
                if (e.target === alertModal) {
                    this.hideAlert();
                }
            });
        }
    }
    
    showConfirmation(title, message, onConfirm, type = 'warning', confirmText = 'Confirm', onSecondary = null, secondaryText = 'Cancel') {
        const modal = document.getElementById('confirmationModal');
        const titleEl = document.getElementById('confirmationTitle');
        const messageEl = document.getElementById('confirmationMessage');
        const confirmBtn = document.getElementById('confirmationConfirm');
        const cancelBtn = document.getElementById('confirmationCancel');
        
        if (titleEl) titleEl.textContent = title;
        if (messageEl) {
            // Handle line breaks in message
            messageEl.innerHTML = message.replace(/\n/g, '<br>');
        }
        
        // Update button texts
        if (confirmBtn) {
            confirmBtn.textContent = confirmText;
            confirmBtn.className = `modal-btn confirm-btn ${type === 'danger' ? 'danger' : ''}`;
            
            // Remove existing event listeners
            const newConfirmBtn = confirmBtn.cloneNode(true);
            confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
            
            // Add new event listener
            newConfirmBtn.addEventListener('click', () => {
                this.hideConfirmation();
                if (onConfirm) onConfirm();
            });
        }
        
        if (cancelBtn) {
            cancelBtn.textContent = secondaryText;
            
            // Remove existing event listeners
            const newCancelBtn = cancelBtn.cloneNode(true);
            cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
            
            // Add new event listener
            newCancelBtn.addEventListener('click', () => {
                this.hideConfirmation();
                if (onSecondary) {
                    onSecondary();
                } else {
                    // Default cancel behavior - just close
                }
            });
        }
        
        if (modal) {
            modal.classList.add('show');
        }
    }
    
    hideConfirmation() {
        const modal = document.getElementById('confirmationModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
    
    showAlert(title, message, onOk) {
        const modal = document.getElementById('alertModal');
        const titleEl = document.getElementById('alertTitle');
        const messageEl = document.getElementById('alertMessage');
        const okBtn = document.getElementById('alertOk');
        
        if (titleEl) titleEl.textContent = title;
        if (messageEl) {
            messageEl.innerHTML = message.replace(/\n/g, '<br>');
        }
        
        if (okBtn) {
            // Remove existing event listeners
            const newOkBtn = okBtn.cloneNode(true);
            okBtn.parentNode.replaceChild(newOkBtn, okBtn);
            
            // Add new event listener
            newOkBtn.addEventListener('click', () => {
                this.hideAlert();
                if (onOk) onOk();
            });
        }
        
        if (modal) {
            modal.classList.add('show');
        }
    }
    
    hideAlert() {
        const modal = document.getElementById('alertModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }

    generateWorkoutPlans() {
        const workoutGrid = document.getElementById('workoutGrid');
        if (!workoutGrid) return;
        workoutGrid.innerHTML = this.workoutPlans.map(workout => `
            <div class="workout-card" data-category="${workout.category}">
                <div class="workout-header">
                    <h4>${workout.name}</h4>
                    <span class="difficulty ${workout.difficulty}">${workout.difficulty}</span>
                </div>
                <p class="workout-description">${workout.description}</p>
                <div class="workout-details">
                    <span><i class="fas fa-clock"></i> ${workout.duration} min</span>
                    <span><i class="fas fa-fire"></i> ${workout.calories} cal</span>
                    <span><i class="fas fa-dumbbell"></i> ${workout.exercises} exercises</span>
                </div>
                <button class="btn-primary" data-workout-id="${workout.id}">Start Workout</button>
            </div>
        `).join('');
        
        // Add event listeners for start workout buttons
        this.setupWorkoutButtonListeners();
    }

    generateExercises() {
        const exerciseGrid = document.getElementById('exerciseGrid');
        if (!exerciseGrid) return;
        exerciseGrid.innerHTML = this.exercises.map(exercise => `
            <div class="exercise-card" data-muscle="${exercise.muscle}" data-exercise-id="${exercise.id}">
                <div class="exercise-image">
                    ${this.getExerciseImageHTML(exercise.id, exercise.name)}
                </div>
                <div class="exercise-content">
                    <span class="exercise-muscle">${exercise.muscle}</span>
                    <h4>${exercise.name}</h4>
                    <p class="exercise-description">${exercise.description}</p>
                </div>
            </div>
        `).join('');
        
        // Add event listeners for exercise cards
        document.querySelectorAll('[data-exercise-id]').forEach(card => {
            card.addEventListener('click', (e) => {
                const exerciseId = parseInt(e.currentTarget.getAttribute('data-exercise-id'));
                this.showExerciseDetailPage(exerciseId);
            });
        });
    }
    
    getExerciseImageHTML(exerciseId, exerciseName) {
        // Descriptive image naming system
        // Images should be placed in: images/exercises/
        // Naming convention: descriptive names (e.g., pushups.jpg, squats.jpg)
        const imageMap = {
            // Chest Exercises
            1: 'pushups.jpg',           // Push-ups
            15: 'incline-pushups.jpg',  // Incline Push-ups
            16: 'decline-pushups.jpg',  // Decline Push-ups
            17: 'bench-press.jpg',      // Bench Press
            53: 'incline-bench-press.jpg', // Incline Bench Press
            18: 'dumbbell-flyes.jpg',   // Dumbbell Flyes
            19: 'cable-crossover.jpg',  // Cable Crossover
            2: 'chest-dips.jpg',        // Chest Dips
            
            // Back Exercises
            3: 'pullups.jpg',           // Pull-ups
            20: 'chinups.jpg',          // Chin-ups
            21: 'lat-pulldown.jpg',     // Lat Pulldown
            22: 'bent-over-rows.jpg',   // Bent Over Rows
            4: 'deadlifts.jpg',         // Deadlifts
            23: 'seated-cable-row.jpg', // Seated Cable Row
            24: 'tbar-row.jpg',         // T-Bar Row
            
            // Leg Exercises
            5: 'squats.jpg',            // Squats
            29: 'barbell-squats.jpg',   // Barbell Squats
            30: 'goblet-squats.jpg',    // Goblet Squats
            6: 'lunges.jpg',            // Lunges
            31: 'reverse-lunges.jpg',   // Reverse Lunges
            32: 'walking-lunges.jpg',   // Walking Lunges
            33: 'leg-press.jpg',        // Leg Press
            34: 'step-ups.jpg',         // Step-ups
            35: 'romanian-deadlifts.jpg', // Romanian Deadlifts
            
            // Arms Exercises
            7: 'bicep-curls.jpg',       // Bicep Curls
            25: 'hammer-curls.jpg',     // Hammer Curls
            54: 'barbell-curls.jpg',    // Barbell Curls
            26: 'concentration-curls.jpg', // Concentration Curls
            8: 'tricep-dips.jpg',       // Tricep Dips
            27: 'tricep-pushdowns.jpg', // Tricep Pushdowns
            28: 'overhead-tricep-extension.jpg', // Overhead Tricep Extension
            
            // Shoulder Exercises
            9: 'shoulder-press.jpg',    // Shoulder Press
            42: 'lateral-raises.jpg',   // Lateral Raises
            55: 'overhead-shoulder-press.jpg', // Overhead Shoulder Press
            56: 'face-pulls.jpg',       // Face Pulls
            43: 'front-raises.jpg',     // Front Raises
            44: 'shrugs.jpg',           // Shrugs
            
            // Core/Abs Exercises
            11: 'planks.jpg',           // Planks
            36: 'side-planks.jpg',      // Side Planks
            37: 'reverse-planks.jpg',   // Reverse Planks
            12: 'crunches.jpg',         // Crunches
            38: 'russian-twists.jpg',   // Russian Twists
            39: 'leg-raises.jpg',       // Leg Raises
            40: 'bicycle-crunches.jpg', // Bicycle Crunches
            41: 'mountain-climbers.jpg', // Mountain Climbers
            
            // Glutes Exercises
            13: 'glute-bridges.jpg',    // Glute Bridges
            57: 'hip-thrusts.jpg',      // Hip Thrusts
            46: 'donkey-kicks.jpg',     // Donkey Kicks
            47: 'fire-hydrants.jpg',    // Fire Hydrants
            48: 'bulgarian-split-squats.jpg', // Bulgarian Split Squats
            
            // Calves Exercises
            14: 'calf-raises.jpg',      // Calf Raises
            58: 'standing-calf-raises.jpg', // Standing Calf Raises
            50: 'seated-calf-raises.jpg', // Seated Calf Raises
            51: 'jump-rope.jpg',        // Jump Rope
            52: 'box-jumps.jpg'         // Box Jumps
        };
        
        const imageFileName = imageMap[exerciseId] || `exercise-${exerciseId}.jpg`;
        const imagePath = `images/exercises/${imageFileName}`;
        
        return `
            <img src="${imagePath}" 
                 alt="${exerciseName}" 
                 class="exercise-preview-image"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
            <div class="exercise-placeholder" style="display: none;">
                <i class="fas fa-dumbbell"></i>
                <span class="placeholder-text">No Image Available</span>
            </div>
        `;
    }

    showExerciseDetailPage(exerciseId) {
        const exercise = this.exercises.find(e => e.id === exerciseId);
        if (!exercise) return;

        this.currentExercise = exercise;

        // Update the detail page content
        document.getElementById('exerciseDetailTitle').textContent = exercise.name;
        document.querySelector('.exercise-primary-muscle').textContent = exercise.muscle.charAt(0).toUpperCase() + exercise.muscle.slice(1);
        document.querySelector('.exercise-secondary-muscles').textContent = exercise.secondaryMuscles || 'None';
        document.querySelector('.exercise-equipment').textContent = exercise.equipment || 'None';
        document.querySelector('.exercise-difficulty').textContent = exercise.difficulty || 'Beginner';

        // Instructions
        const instructionsHtml = exercise.instructions.map(instruction => `<li>${instruction}</li>`).join('');
        document.getElementById('exerciseDetailInstructions').innerHTML = `<ol>${instructionsHtml}</ol>`;

        // Tips
        const tipsHtml = exercise.tips.map(tip => `<li>${tip}</li>`).join('');
        document.getElementById('exerciseDetailTips').innerHTML = `<ul>${tipsHtml}</ul>`;

        // Mistakes
        const mistakesHtml = exercise.mistakes.map(mistake => `<li>${mistake}</li>`).join('');
        document.getElementById('exerciseDetailMistakes').innerHTML = `<ul>${mistakesHtml}</ul>`;

        // Variations
        const variationsHtml = exercise.variations.map(variation => `<li>${variation}</li>`).join('');
        document.getElementById('exerciseDetailVariations').innerHTML = `<ul>${variationsHtml}</ul>`;

        // Update back button based on whether we're in a workout or not
        const backBtn = document.getElementById('backToExercises');
        if (backBtn) {
            // Remove existing listeners
            backBtn.removeEventListener('click', this.handleBackToExercises);
            
            // Check if we're currently in a workout
            if (this.currentWorkoutSession.isActive) {
                // We're in a workout, so go back to workout page
                this.handleBackToExercises = () => {
                    this.showWorkoutExerciseList();
                };
                backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Workout';
            } else {
                // We're not in a workout, go back to exercises
                this.handleBackToExercises = () => {
                    this.showSection('exercises');
                };
                backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Exercises';
            }
            
            backBtn.addEventListener('click', this.handleBackToExercises);
        }

        // Show the exercise detail page
        this.showSection('exercise-detail');
    }

    // Keep the old modal function for compatibility
    showExerciseDetails(exerciseId) {
        this.showExerciseDetailPage(exerciseId);
    }

    filterWorkouts(category) {
        document.querySelectorAll('.workout-card').forEach(card => {
            card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'block' : 'none';
        });
        
        // Re-setup workout button listeners after filtering
        setTimeout(() => {
            this.setupWorkoutButtonListeners();
        }, 50);
    }

    filterExercises(muscle) {
        document.querySelectorAll('.exercise-card').forEach(card => {
            card.style.display = (muscle === 'all' || card.getAttribute('data-muscle') === muscle) ? 'block' : 'none';
        });
    }

    searchExercises(query) {
        const searchTerm = query.toLowerCase();
        document.querySelectorAll('.exercise-card').forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const desc = card.querySelector('.exercise-description').textContent.toLowerCase();
            card.style.display = (name.includes(searchTerm) || desc.includes(searchTerm)) ? 'block' : 'none';
        });
    }

    setActiveTab(container, activeTab) {
        container.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
        activeTab.classList.add('active');
    }

    setActiveFilter(container, activeFilter) {
        container.querySelectorAll('.filter-btn, .preset-btn, .preset-time-btn').forEach(btn => btn.classList.remove('active'));
        activeFilter.classList.add('active');
    }

    startWorkout(workoutId) {
        console.log('startWorkout called with ID:', workoutId);
        const workout = this.workoutPlans.find(w => w.id === workoutId);
        if (!workout) {
            console.error('Workout not found with ID:', workoutId);
            this.showNotification('❌ Workout not found', 'error');
            return;
        }
        
        console.log('Starting workout:', workout.name);

        // Get exercises for this workout plan
        const exerciseIds = this.workoutPlanExercises[workoutId];
        if (!exerciseIds || exerciseIds.length === 0) {
            this.showNotification('❌ No exercises found for this workout plan', 'error');
            return;
        }

        const workoutExercises = exerciseIds.map(id => this.exercises.find(e => e.id === id)).filter(Boolean);
        
        if (workoutExercises.length === 0) {
            this.showNotification('❌ No valid exercises found for this workout', 'error');
            return;
        }
        
        // Set up current workout session
        this.currentWorkoutSession = {
            workoutId: workoutId,
            workoutName: workout.name,
            exercises: workoutExercises,
            currentExerciseIndex: 0,
            exerciseSettings: {},
            startTime: new Date(),
            isActive: true,
            totalCalories: workout.calories,
            totalDuration: workout.duration
        };

        // Initialize exercise settings with defaults
        workoutExercises.forEach(exercise => {
            this.currentWorkoutSession.exerciseSettings[exercise.id] = {
                sets: this.defaultExerciseSettings.sets,
                reps: this.defaultExerciseSettings.reps,
                restTime: this.defaultExerciseSettings.restTime,
                holdTime: this.defaultExerciseSettings.holdTime,
                currentSet: 0,
                currentReps: 0,
                completed: false
            };
        });
        
        // Calculate calories per exercise
        this.currentWorkoutSession.caloriesPerExercise = Math.round(workout.totalCalories / workoutExercises.length);
        
        // Save the workout session to localStorage
        this.saveCurrentWorkoutSession();

        // Show workout exercise list
        this.showWorkoutExerciseList();
    }

    showWorkoutExerciseList() {
        const workout = this.currentWorkoutSession;
        if (!workout || !workout.exercises) {
            this.showNotification('❌ No workout data available', 'error');
            return;
        }

        // Hide all existing sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Create workout section if it doesn't exist
        let workoutSection = document.getElementById('workout-active');
        if (!workoutSection) {
            workoutSection = document.createElement('section');
            workoutSection.id = 'workout-active';
            workoutSection.className = 'section';
            document.querySelector('.main-content').appendChild(workoutSection);
        }

        // Create the workout page content
        const workoutPageHTML = `
            <div class="workout-page">
                <div class="workout-page-header">
                    <button class="back-to-workouts-btn" id="backToWorkouts">
                        <i class="fas fa-arrow-left"></i>
                        <span>Back to Workouts</span>
                    </button>
                    <div class="workout-title-section">
                        <h1 class="workout-page-title">${workout.workoutName}</h1>
                        <div class="workout-page-stats">
                            <div class="stat-item">
                                <i class="fas fa-dumbbell"></i>
                                <span>${workout.exercises.length} exercises</span>
                            </div>
                            <div class="stat-item">
                                <i class="fas fa-clock"></i>
                                <span>${workout.totalDuration} min</span>
                            </div>
                            <div class="stat-item">
                                <i class="fas fa-fire"></i>
                                <span>${workout.totalCalories} cal</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="workout-progress-bar">
                    <div class="progress-info">
                        <span class="progress-text">Progress: ${workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length}/${workout.exercises.length} exercises completed</span>
                        <span class="progress-percentage">${Math.round((workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length / workout.exercises.length) * 100)}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length / workout.exercises.length) * 100}%"></div>
                    </div>
                </div>
                
                <div class="exercise-grid">
                    ${workout.exercises.map((exercise, index) => {
                        const settings = workout.exerciseSettings[exercise.id];
                        const isCompleted = settings.completed;
                        return `
                            <div class="exercise-card-workout ${isCompleted ? 'completed' : ''}" data-exercise-index="${index}">
                                <div class="exercise-card-header">
                                    <div class="exercise-number-badge ${isCompleted ? 'completed' : ''}">
                                        ${isCompleted ? '<i class="fas fa-check"></i>' : (index + 1)}
                                    </div>
                                    <div class="exercise-muscle-tag">
                                        ${exercise.muscle.charAt(0).toUpperCase() + exercise.muscle.slice(1)}
                                    </div>
                                </div>
                                
                                <div class="exercise-card-content">
                                    <h3 class="exercise-name">${exercise.name}</h3>
                                    <p class="exercise-description">${exercise.description}</p>
                                </div>
                                
                                <div class="exercise-settings-grid">
                                    <div class="setting-item">
                                        <label>Sets</label>
                                        <input type="number" class="sets-input" value="${settings.sets}" min="1" max="20" data-exercise-id="${exercise.id}">
                                    </div>
                                    <div class="setting-item">
                                        <label>Reps</label>
                                        <input type="number" class="reps-input" value="${settings.reps}" min="1" max="100" data-exercise-id="${exercise.id}">
                                    </div>
                                    <div class="setting-item">
                                        <label>Rest (sec)</label>
                                        <input type="number" class="rest-input" value="${settings.restTime}" min="10" max="300" data-exercise-id="${exercise.id}">
                                    </div>
                                </div>
                                
                                <div class="exercise-card-actions">
                                    <button class="btn-outline view-exercise-btn" data-exercise-id="${exercise.id}">
                                        <i class="fas fa-info-circle"></i>
                                        <span>Details</span>
                                    </button>
                                    <button class="btn-toggle-complete ${isCompleted ? 'completed' : ''}" data-exercise-index="${index}">
                                        <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i>
                                        <span>${isCompleted ? 'Completed' : 'Complete Exercise'}</span>
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <div class="workout-completion-section">
                    <div class="calorie-progress-section">
                        <h4>Calorie Progress</h4>
                        <div class="calorie-bar">
                            <div class="calorie-info">
                                <span>Completed: <span id="completedCalories">${(workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length * Math.round(workout.totalCalories / workout.exercises.length))}</span> cal</span>
                                <span>Total: ${workout.totalCalories} cal</span>
                            </div>
                            <div class="calorie-progress-bar">
                                <div class="calorie-progress-fill" style="width: ${(workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length / workout.exercises.length) * 100}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="completion-stats">
                        <div class="stat-card">
                            <div class="stat-number" id="completedCount">${workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length}</div>
                            <div class="stat-label">Completed</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number" id="remainingCount">${workout.exercises.length - workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length}</div>
                            <div class="stat-label">Remaining</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number" id="totalCaloriesDisplay">${workout.totalCalories}</div>
                            <div class="stat-label">Total Calories</div>
                        </div>
                    </div>
                    
                    <button class="btn-success complete-workout-btn" id="completeWorkoutBtn" ${workout.exercises.every(e => workout.exerciseSettings[e.id].completed) ? '' : 'disabled'}>
                        <i class="fas fa-trophy"></i>
                        <span>Complete Workout</span>
                    </button>
                </div>
            </div>
        `;

        // Set the content and show the section
        workoutSection.innerHTML = workoutPageHTML;
        workoutSection.classList.add('active');
        
        // Update the navigation state
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        
        // Add event listeners for the workout page
        this.setupWorkoutPageListeners();
    }

    cleanupEventListeners() {
        // Clean up existing navigation event listeners
        if (this.handleNavClick) {
            document.querySelectorAll('.nav-link, .action-card').forEach(link => {
                link.removeEventListener('click', this.handleNavClick);
            });
        }
        
        if (this.handleMobileToggle) {
            const mobileToggle = document.getElementById('mobileMenuToggle');
            if (mobileToggle) {
                mobileToggle.removeEventListener('click', this.handleMobileToggle);
            }
        }
    }

    setupWorkoutPageListeners() {
        // Back to workouts button
        const backToWorkoutsBtn = document.getElementById('backToWorkouts');
        if (backToWorkoutsBtn) {
            // Remove existing listeners
            const newBtn = backToWorkoutsBtn.cloneNode(true);
            backToWorkoutsBtn.parentNode.replaceChild(newBtn, backToWorkoutsBtn);
            
            // Add new listener
            newBtn.addEventListener('click', () => {
                console.log('Back to workouts button clicked');
                this.showConfirmation(
                    'Leave Workout?',
                    'What would you like to do with your current workout?\n\n• Save Progress: Your progress will be saved and you can resume later\n• Abandon Workout: All progress will be lost',
                    () => {
                        // Save and exit
                        this.exitWorkoutAndGoToWorkouts();
                    },
                    'warning',
                    'Save Progress',
                    () => {
                        // Abandon workout
                        this.abandonWorkout();
                    },
                    'Abandon Workout'
                );
            });
        }

        // Settings inputs
        document.querySelectorAll('.sets-input, .reps-input, .rest-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const exerciseId = parseInt(e.target.getAttribute('data-exercise-id'));
                const inputType = e.target.className.split('-')[0]; // sets, reps, or rest
                const value = parseInt(e.target.value);
                
                if (this.currentWorkoutSession.exerciseSettings[exerciseId]) {
                    if (inputType === 'sets') {
                        this.currentWorkoutSession.exerciseSettings[exerciseId].sets = value;
                    } else if (inputType === 'reps') {
                        this.currentWorkoutSession.exerciseSettings[exerciseId].reps = value;
                    } else if (inputType === 'rest') {
                        this.currentWorkoutSession.exerciseSettings[exerciseId].restTime = value;
                    }
                    
                    // Save changes immediately
                    this.saveCurrentWorkoutSession();
                }
            });
        });

        // View exercise details
        document.querySelectorAll('.view-exercise-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseId = parseInt(e.target.closest('.view-exercise-btn').getAttribute('data-exercise-id'));
                // Navigate to exercise detail page
                this.showExerciseDetailPage(exerciseId);
            });
        });

        // Toggle complete exercise
        document.querySelectorAll('.btn-toggle-complete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseIndex = parseInt(e.target.closest('.btn-toggle-complete').getAttribute('data-exercise-index'));
                this.toggleExerciseCompletion(exerciseIndex);
            });
        });

        // Complete workout
        document.querySelector('.complete-workout-btn')?.addEventListener('click', () => {
            this.completeWorkout();
        });
    }
    
    exitWorkoutAndGoToWorkouts() {
        // Save the current workout session to localStorage for later resume
        this.saveCurrentWorkoutSession();
        
        // Temporarily disable the active workout check
        this.currentWorkoutSession.isActive = false;
        
        // Navigate to workouts section without triggering resume dialog
        this.showSection('workouts');
        
        // Restore the active state (workout is saved in localStorage)
        this.currentWorkoutSession.isActive = true;
        
        // Show confirmation that workout was saved
        this.showNotification('💾 Workout progress saved! You can resume it later.', 'success');
    }
    
    abandonWorkout() {
        // Completely clear the workout session
        this.currentWorkoutSession = {
            workoutId: null,
            workoutName: null,
            exercises: [],
            currentExerciseIndex: 0,
            exerciseSettings: {},
            startTime: null,
            isActive: false,
            totalCalories: 0
        };
        
        // Clear from localStorage
        this.clearCurrentWorkoutSession();
        
        // Navigate to workouts section
        this.showSection('workouts');
        
        // Show confirmation that workout was abandoned
        this.showNotification('🗑️ Workout abandoned. All progress has been cleared.', 'info');
    }

    toggleExerciseCompletion(exerciseIndex) {
        if (!this.currentWorkoutSession.exercises[exerciseIndex]) return;
        
        const exercise = this.currentWorkoutSession.exercises[exerciseIndex];
        const settings = this.currentWorkoutSession.exerciseSettings[exercise.id];
        const caloriesPerExercise = Math.round(this.currentWorkoutSession.totalCalories / this.currentWorkoutSession.exercises.length);
        
        // Toggle completion status
        const wasCompleted = settings.completed;
        settings.completed = !settings.completed;
        
        // Update calories in real-time
        if (settings.completed && !wasCompleted) {
            // Exercise just completed - add calories
            this.userData.totalCalories = (this.userData.totalCalories || 0) + caloriesPerExercise;
        } else if (!settings.completed && wasCompleted) {
            // Exercise uncompleted - remove calories
            this.userData.totalCalories = Math.max(0, (this.userData.totalCalories || 0) - caloriesPerExercise);
        }
        
        // Save user data and workout session
        this.saveUserData();
        this.saveCurrentWorkoutSession();
        
        // Update the exercise card display
        this.updateExerciseCard(exerciseIndex, settings.completed);
        
        // Update completion stats
        this.updateCompletionStats();
        
        // Update dashboard to reflect calorie changes
        this.loadDashboard();
        
        // Show notification
        if (settings.completed) {
            this.showNotification(`✅ ${exercise.name} completed! +${caloriesPerExercise} calories`, 'success');
        } else {
            this.showNotification(`↩️ ${exercise.name} uncompleted. -${caloriesPerExercise} calories`, 'info');
        }
    }

    updateExerciseCard(exerciseIndex, isCompleted) {
        const exerciseCard = document.querySelector(`[data-exercise-index="${exerciseIndex}"]`);
        if (!exerciseCard) return;
        
        const parentCard = exerciseCard.closest('.exercise-card-workout');
        const completeButton = exerciseCard;
        const icon = completeButton.querySelector('i');
        const text = completeButton.querySelector('span');
        const exerciseNumber = parentCard.querySelector('.exercise-number-badge');
        
        if (isCompleted) {
            parentCard.classList.add('completed');
            completeButton.classList.add('completed');
            exerciseNumber.classList.add('completed');
            exerciseNumber.innerHTML = '<i class="fas fa-check"></i>';
            icon.className = 'fas fa-check-circle';
            text.textContent = 'Completed';
        } else {
            parentCard.classList.remove('completed');
            completeButton.classList.remove('completed');
            exerciseNumber.classList.remove('completed');
            exerciseNumber.textContent = exerciseIndex + 1;
            icon.className = 'fas fa-circle';
            text.textContent = 'Complete Exercise';
        }
    }

    updateCompletionStats() {
        const workout = this.currentWorkoutSession;
        if (!workout || !workout.exercises) return;
        
        const completedCount = workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length;
        const remainingCount = workout.exercises.length - completedCount;
        const caloriesPerExercise = Math.round(workout.totalCalories / workout.exercises.length);
        const completedCalories = completedCount * caloriesPerExercise;
        
        // Update completion stats
        const completedElement = document.getElementById('completedCount');
        const remainingElement = document.getElementById('remainingCount');
        const completedCaloriesElement = document.getElementById('completedCalories');
        const completeWorkoutBtn = document.getElementById('completeWorkoutBtn');
        
        if (completedElement) completedElement.textContent = completedCount;
        if (remainingElement) remainingElement.textContent = remainingCount;
        if (completedCaloriesElement) completedCaloriesElement.textContent = completedCalories;
        
        // Update progress bar
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const progressPercentage = (completedCount / workout.exercises.length) * 100;
            progressFill.style.width = `${progressPercentage}%`;
        }
        
        // Update calorie progress bar
        const calorieProgressFill = document.querySelector('.calorie-progress-fill');
        if (calorieProgressFill) {
            const calorieProgressPercentage = (completedCount / workout.exercises.length) * 100;
            calorieProgressFill.style.width = `${calorieProgressPercentage}%`;
        }
        
        // Update progress text
        const progressText = document.querySelector('.progress-text');
        const progressPercentage = document.querySelector('.progress-percentage');
        if (progressText) {
            progressText.textContent = `Progress: ${completedCount}/${workout.exercises.length} exercises completed`;
        }
        if (progressPercentage) {
            const percentage = Math.round((completedCount / workout.exercises.length) * 100);
            progressPercentage.textContent = `${percentage}%`;
        }
        
        // Enable/disable complete workout button
        if (completeWorkoutBtn) {
            if (completedCount === workout.exercises.length) {
                completeWorkoutBtn.disabled = false;
                completeWorkoutBtn.classList.remove('disabled');
            } else {
                completeWorkoutBtn.disabled = true;
                completeWorkoutBtn.classList.add('disabled');
            }
        }
    }

    saveCurrentWorkoutSession() {
        if (this.currentWorkoutSession.isActive) {
            // Save current workout session to localStorage
            localStorage.setItem('fittrack-current-workout', JSON.stringify(this.currentWorkoutSession));
            console.log('Workout session saved to localStorage');
        }
    }

    loadCurrentWorkoutSession() {
        const savedSession = localStorage.getItem('fittrack-current-workout');
        if (savedSession) {
            try {
                const session = JSON.parse(savedSession);
                console.log('Checking saved session:', session);
                
                // Only restore if it's still active and from recent time
                if (session.isActive && session.startTime && session.workoutId && session.exercises && session.exercises.length > 0) {
                    const sessionAge = new Date() - new Date(session.startTime);
                    // Only restore sessions from last 24 hours
                    if (sessionAge < 24 * 60 * 60 * 1000) {
                        this.currentWorkoutSession = session;
                        console.log('Valid workout session loaded from localStorage');
                        return true;
                    } else {
                        console.log('Session too old, clearing it');
                        this.clearCurrentWorkoutSession();
                    }
                } else {
                    console.log('Invalid session data, clearing it');
                    this.clearCurrentWorkoutSession();
                }
            } catch (error) {
                console.error('Error loading workout session:', error);
                this.clearCurrentWorkoutSession();
            }
        }
        
        // Ensure we have a clean session if nothing valid was loaded
        this.currentWorkoutSession = {
            workoutId: null,
            exercises: [],
            currentExerciseIndex: 0,
            exerciseSettings: {},
            startTime: null,
            isActive: false
        };
        
        return false;
    }

    clearCurrentWorkoutSession() {
        localStorage.removeItem('fittrack-current-workout');
        console.log('Workout session cleared from localStorage');
    }

    closeWorkoutModal() {
        const modal = document.getElementById('workoutModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }

    completeWorkout() {
        const workout = this.currentWorkoutSession;
        
        // Calculate completed calories based on completed exercises
        const completedExercises = workout.exercises.filter(e => workout.exerciseSettings[e.id].completed).length;
        const caloriesPerExercise = Math.round(workout.totalCalories / workout.exercises.length);
        const totalCompletedCalories = completedExercises * caloriesPerExercise;
        
        // Update user data with workout completion
        this.userData.totalWorkouts = (this.userData.totalWorkouts || 0) + 1;
        this.userData.weekWorkouts = (this.userData.weekWorkouts || 0) + 1;
        this.userData.monthWorkouts = (this.userData.monthWorkouts || 0) + 1;
        // Note: calories are already added per exercise in toggleExerciseCompletion
        
        // Calculate actual duration
        const actualDuration = Math.floor((new Date() - workout.startTime) / 60000); // in minutes
        
        // Update weekly progress with daily breakdown
        this.updateWeeklyProgressData(workout, totalCompletedCalories);
        
        // Add to workout history
        if (!this.userData.workoutHistory) this.userData.workoutHistory = [];
        
        // Get the workout plan details to include category
        const workoutPlan = this.workoutPlans.find(plan => plan.id === workout.workoutId);
        const workoutCategory = workoutPlan ? workoutPlan.category : 'general';
        
        this.userData.workoutHistory.unshift({
            id: Date.now(),
            name: workout.workoutName,
            date: new Date().toLocaleDateString(),
            dateTime: new Date().toISOString(),
            duration: actualDuration,
            calories: totalCompletedCalories,
            exercises: workout.exercises.length,
            completed: true,
            completedExercises: completedExercises,
            category: workoutCategory
        });
        
        // Reset the progressCleared flag since user now has workout history
        if (this.userData.progressCleared) {
            this.userData.progressCleared = false;
        }
        
        // Save data
        this.saveUserData();
        this.loadDashboard();
        
        // Reset current workout session
        this.currentWorkoutSession = {
            workoutId: null,
            workoutName: null,
            exercises: [],
            currentExerciseIndex: 0,
            exerciseSettings: {},
            startTime: null,
            isActive: false,
            totalCalories: 0
        };
        
        // Clear the saved workout session from localStorage
        this.clearCurrentWorkoutSession();
        
        // Show completion notification and navigate
        this.showNotification(`🎉 Workout completed! You burned ${totalCompletedCalories} calories!`, 'success', 6000);
        this.showSection('progress');
    }
    
    updateWeeklyProgressData(workout, totalCompletedCalories) {
        const today = new Date();
        const currentWeek = this.getWeekNumber(today);
        const currentYear = today.getFullYear();
        const dayOfWeek = (today.getDay() + 6) % 7; // Monday = 0, Sunday = 6
        
        // Initialize weekly progress if needed
        if (!this.userData.weeklyProgress) this.userData.weeklyProgress = [];
        
        // Find or create current week data
        let weekData = this.userData.weeklyProgress.find(w => w.week === currentWeek && w.year === currentYear);
        if (!weekData) {
            weekData = {
                week: currentWeek,
                year: currentYear,
                workouts: 0,
                calories: 0,
                minutes: 0,
                dailyBreakdown: {}
            };
            this.userData.weeklyProgress.push(weekData);
        }
        
        // Update week totals
        weekData.workouts += 1;
        weekData.calories += totalCompletedCalories;
        weekData.minutes += Math.floor((new Date() - workout.startTime) / 60000);
        
        // Update daily breakdown
        if (!weekData.dailyBreakdown[dayOfWeek]) {
            weekData.dailyBreakdown[dayOfWeek] = { workouts: 0, calories: 0, minutes: 0 };
        }
        weekData.dailyBreakdown[dayOfWeek].workouts += 1;
        weekData.dailyBreakdown[dayOfWeek].calories += totalCompletedCalories;
        weekData.dailyBreakdown[dayOfWeek].minutes += Math.floor((new Date() - workout.startTime) / 60000);
        
        // Keep only last 12 weeks
        this.userData.weeklyProgress = this.userData.weeklyProgress.slice(-12);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    showExerciseDetails(exerciseId) {
        const exercise = this.exercises.find(e => e.id === exerciseId);
        if (!exercise) return;

        document.getElementById('exerciseModalTitle').textContent = exercise.name;
        document.getElementById('exerciseMuscle').textContent = exercise.muscle.toUpperCase();
        document.getElementById('exerciseInstructions').innerHTML = `<ol>${exercise.instructions.map(i => `<li>${i}</li>`).join('')}</ol>`;
        document.getElementById('exerciseTips').innerHTML = `<ul>${exercise.tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
        this.showModal('exerciseModal');
    }

    showNotification(message, type = 'info', duration = 4000) {
        const container = document.getElementById('notificationContainer');
        if (!container) {
            console.error('Notification container not found');
            return;
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `custom-notification ${type}`;
        
        // Create notification content
        const content = document.createElement('div');
        content.className = 'notification-content';
        
        const icon = document.createElement('div');
        icon.className = 'notification-icon';
        
        // Set icon based on type
        let iconHTML = '';
        switch (type) {
            case 'success':
                iconHTML = '<i class="fas fa-check-circle"></i>';
                break;
            case 'error':
                iconHTML = '<i class="fas fa-exclamation-circle"></i>';
                break;
            case 'warning':
                iconHTML = '<i class="fas fa-exclamation-triangle"></i>';
                break;
            default:
                iconHTML = '<i class="fas fa-info-circle"></i>';
        }
        icon.innerHTML = iconHTML;
        
        const text = document.createElement('div');
        text.className = 'notification-text';
        text.textContent = message;
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'notification-close';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });
        
        content.appendChild(icon);
        content.appendChild(text);
        notification.appendChild(content);
        notification.appendChild(closeBtn);
        
        // Add to container
        container.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto remove after duration
        if (duration > 0) {
            setTimeout(() => {
                this.removeNotification(notification);
            }, duration);
        }
        
        return notification;
    }
    
    removeNotification(notification) {
        if (notification && notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }

    updateDailyTip() {
        const today = new Date().getDate();
        const tipIndex = today % this.dailyTips.length;
        document.getElementById('dailyTipText').textContent = this.dailyTips[tipIndex];
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('show');
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('show');
    }

    setupTimers() {
        console.log('Setting up clean timer functionality...');
        
        // Simple timer state
        this.simpleTimer = {
            minutes: 5,
            seconds: 0,
            totalSeconds: 300,
            remainingSeconds: 300,
            isRunning: false,
            interval: null
        };
        
        // Setup event listeners with timeout to ensure DOM is ready
        setTimeout(() => {
            this.setupTimerEventListeners();
            this.updateTimerDisplay();
        }, 100);
    }
    
    setupTimerEventListeners() {
        console.log('Setting up timer event listeners...');
        
        // Timer control buttons
        const startBtn = document.getElementById('timerStart');
        const pauseBtn = document.getElementById('timerPause');
        const resetBtn = document.getElementById('timerReset');
        const minutesInput = document.getElementById('timerMinutes');
        const secondsInput = document.getElementById('timerSeconds');
        const presetBtns = document.querySelectorAll('.preset-compact');
        
        console.log('Found elements:', {
            startBtn: !!startBtn,
            pauseBtn: !!pauseBtn,
            resetBtn: !!resetBtn,
            minutesInput: !!minutesInput,
            secondsInput: !!secondsInput,
            presetBtns: presetBtns.length
        });
        
        // Start button
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                console.log('Start button clicked');
                this.startTimer();
            });
        }
        
        // Pause button
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => {
                console.log('Pause button clicked');
                this.pauseTimer();
            });
        }
        
        // Reset button
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                console.log('Reset button clicked');
                this.resetTimer();
            });
        }
        
        // Time inputs
        if (minutesInput) {
            minutesInput.addEventListener('input', () => {
                this.updateTimeFromInputs();
            });
        }
        
        if (secondsInput) {
            secondsInput.addEventListener('input', () => {
                this.updateTimeFromInputs();
            });
        }
        
        // Preset buttons
        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const minutes = parseInt(btn.getAttribute('data-minutes')) || 0;
                const seconds = parseInt(btn.getAttribute('data-seconds')) || 0;
                this.setTimerTime(minutes, seconds);
                
                // Update active preset
                presetBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        
        // Setup other timer tabs (simple implementations)
        this.setupOtherTimers();
        
        console.log('Timer event listeners setup complete');
    }
    
    startTimer() {
        if (!this.simpleTimer.isRunning && this.simpleTimer.remainingSeconds > 0) {
            this.simpleTimer.isRunning = true;
            console.log('Starting timer with', this.simpleTimer.remainingSeconds, 'seconds');
            
            this.simpleTimer.interval = setInterval(() => {
                this.simpleTimer.remainingSeconds--;
                this.updateTimerDisplay();
                
                if (this.simpleTimer.remainingSeconds <= 0) {
                    this.timerFinished();
                }
            }, 1000);
        }
    }
    
    pauseTimer() {
        this.simpleTimer.isRunning = false;
        if (this.simpleTimer.interval) {
            clearInterval(this.simpleTimer.interval);
            this.simpleTimer.interval = null;
        }
        console.log('Timer paused');
    }
    
    resetTimer() {
        this.pauseTimer();
        this.simpleTimer.remainingSeconds = this.simpleTimer.totalSeconds;
        this.updateTimerDisplay();
        console.log('Timer reset');
    }
    
    setTimerTime(minutes, seconds) {
        this.simpleTimer.minutes = minutes;
        this.simpleTimer.seconds = seconds;
        this.simpleTimer.totalSeconds = (minutes * 60) + seconds;
        this.simpleTimer.remainingSeconds = this.simpleTimer.totalSeconds;
        
        // Update input fields
        const minutesInput = document.getElementById('timerMinutes');
        const secondsInput = document.getElementById('timerSeconds');
        if (minutesInput) minutesInput.value = minutes;
        if (secondsInput) secondsInput.value = seconds;
        
        this.updateTimerDisplay();
        console.log('Timer time set to', minutes, 'minutes and', seconds, 'seconds');
    }
    
    updateTimeFromInputs() {
        const minutesInput = document.getElementById('timerMinutes');
        const secondsInput = document.getElementById('timerSeconds');
        
        if (minutesInput && secondsInput) {
            const minutes = Math.max(0, Math.min(59, parseInt(minutesInput.value) || 0));
            const seconds = Math.max(0, Math.min(59, parseInt(secondsInput.value) || 0));
            
            this.setTimerTime(minutes, seconds);
        }
    }
    
    updateTimerDisplay() {
        const timeDisplay = document.getElementById('workoutTime');
        if (timeDisplay) {
            const minutes = Math.floor(this.simpleTimer.remainingSeconds / 60);
            const seconds = this.simpleTimer.remainingSeconds % 60;
            timeDisplay.textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        // Update status
        const statusElement = document.querySelector('.timer-status');
        if (statusElement) {
            if (this.simpleTimer.isRunning) {
                statusElement.textContent = 'Running';
            } else if (this.simpleTimer.remainingSeconds === 0) {
                statusElement.textContent = 'Finished';
            } else {
                statusElement.textContent = 'Ready';
            }
        }
    }
    
    timerFinished() {
        this.pauseTimer();
        console.log('Timer finished!');
        
        // Show notification
        this.showNotification('⏰ Timer finished! Time\'s up! 🎉', 'success');
        
        // Try to play sound
        this.playTimerSound();
    }
    
    playTimerSound() {
        try {
            // Create a simple beep sound
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 1);
        } catch (error) {
            console.log('Could not play timer sound:', error);
        }
    }
    
    setupOtherTimers() {
        // Keep existing stopwatch and rest timer functionality
        document.getElementById('stopwatchStart')?.addEventListener('click', () => this.startStopwatch());
        document.getElementById('stopwatchPause')?.addEventListener('click', () => this.pauseStopwatch());
        document.getElementById('stopwatchReset')?.addEventListener('click', () => this.resetStopwatch());
        document.getElementById('stopwatchLap')?.addEventListener('click', () => this.addLap());
        
        document.getElementById('restStart')?.addEventListener('click', () => this.startRestTimer());
        document.getElementById('restPause')?.addEventListener('click', () => this.pauseRestTimer());
        document.getElementById('restReset')?.addEventListener('click', () => this.resetRestTimer());
    }

    switchTimer(timerType) {
        console.log('Switching to timer:', timerType);
        document.querySelectorAll('.timer-container').forEach(container => container.classList.remove('active'));
        const containerId = timerType === 'workout' ? 'workoutTimer' : timerType === 'rest' ? 'restTimer' : 'stopwatch';
        document.getElementById(containerId)?.classList.add('active');
        
        // Update tab active state
        document.querySelectorAll('.timer-tabs .tab').forEach(tab => tab.classList.remove('active'));
        document.querySelector(`[data-timer="${timerType}"]`)?.classList.add('active');
    }

    // Legacy functions kept for compatibility but no longer used in alarm timer
    addSet() {
        // This function is no longer used in the alarm timer
        console.log('addSet function called but not used in alarm timer mode');
    }
    
    adjustReps(change) {
        // This function is no longer used in the alarm timer
        console.log('adjustReps function called but not used in alarm timer mode');
    }
    
    addLap() {
        if (this.timeStates.stopwatch.isRunning || this.timeStates.stopwatch.elapsed > 0) {
            const lapTime = this.timeStates.stopwatch.elapsed;
            this.timeStates.stopwatch.laps.push(lapTime);
            this.updateLapDisplay();
        }
    }
    
    updateLapDisplay() {
        const lapList = document.getElementById('lapTimes');
        if (!lapList) return;
        
        lapList.innerHTML = this.timeStates.stopwatch.laps.map((lapTime, index) => {
            const hours = Math.floor(lapTime / 3600);
            const minutes = Math.floor((lapTime % 3600) / 60);
            const seconds = lapTime % 60;
            const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            return `
                <div class="lap-item">
                    <span class="lap-number">Lap ${index + 1}</span>
                    <span class="lap-time">${timeStr}</span>
                </div>
            `;
        }).join('');
    }



    startStopwatch() {
        if (!this.timeStates.stopwatch.isRunning) {
            this.timeStates.stopwatch.isRunning = true;
            this.timers.stopwatch = setInterval(() => {
                this.timeStates.stopwatch.elapsed++;
                this.updateStopwatchDisplay();
            }, 1000);
        }
    }

    pauseStopwatch() {
        this.timeStates.stopwatch.isRunning = false;
        if (this.timers.stopwatch) {
            clearInterval(this.timers.stopwatch);
            this.timers.stopwatch = null;
        }
    }

    resetStopwatch() {
        this.pauseStopwatch();
        this.timeStates.stopwatch.elapsed = 0;
        this.timeStates.stopwatch.laps = [];
        this.updateStopwatchDisplay();
        this.updateLapDisplay();
    }

    updateStopwatchDisplay() {
        const hours = Math.floor(this.timeStates.stopwatch.elapsed / 3600);
        const minutes = Math.floor((this.timeStates.stopwatch.elapsed % 3600) / 60);
        const seconds = this.timeStates.stopwatch.elapsed % 60;
        const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('stopwatchTime').textContent = display;
    }

    setRestTime(seconds) {
        this.timeStates.rest.remaining = seconds;
        this.timeStates.rest.original = seconds;
        this.updateRestDisplay();
    }

    startRestTimer() {
        if (!this.timeStates.rest.isRunning && this.timeStates.rest.remaining > 0) {
            this.timeStates.rest.isRunning = true;
            this.timers.rest = setInterval(() => {
                this.timeStates.rest.remaining--;
                this.updateRestDisplay();
                if (this.timeStates.rest.remaining <= 0) {
                    this.pauseRestTimer();
                    // Rest timer completed with enhanced notification
                    this.showNotification('Rest time is over! Time to get back to work! 🔥', 'warning');
                }
            }, 1000);
        }
    }

    pauseRestTimer() {
        this.timeStates.rest.isRunning = false;
        if (this.timers.rest) {
            clearInterval(this.timers.rest);
            this.timers.rest = null;
        }
    }

    resetRestTimer() {
        this.pauseRestTimer();
        this.timeStates.rest.remaining = this.timeStates.rest.original;
        this.updateRestDisplay();
    }

    updateRestDisplay() {
        const minutes = Math.floor(this.timeStates.rest.remaining / 60);
        const seconds = this.timeStates.rest.remaining % 60;
        const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('restTime').textContent = display;
        
        // Update progress bar instead of circular progress
        const progress = this.timeStates.rest.remaining / this.timeStates.rest.original;
        const progressBar = document.getElementById('restProgressBar');
        if (progressBar) {
            progressBar.style.width = `${Math.max(0, progress * 100)}%`;
        }
    }

    setupCalculators() {
        document.querySelectorAll('.calc-tabs .calc-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const calcType = tab.getAttribute('data-calc');
                this.switchCalculator(calcType);
                this.setActiveCalcTab(tab.parentElement, tab);
            });
        });

        document.getElementById('calculateBMI')?.addEventListener('click', () => this.calculateBMI());
        document.getElementById('calculateCalories')?.addEventListener('click', () => this.calculateCalories());
        document.getElementById('calculateBodyFat')?.addEventListener('click', () => this.calculateBodyFat());

        document.getElementById('bfGender')?.addEventListener('change', (e) => {
            const hipGroup = document.getElementById('hipGroup');
            if (hipGroup) hipGroup.style.display = e.target.value === 'female' ? 'block' : 'none';
        });
    }
    
    setActiveCalcTab(container, activeTab) {
        container.querySelectorAll('.calc-tab').forEach(tab => tab.classList.remove('active'));
        activeTab.classList.add('active');
    }

    switchCalculator(calcType) {
        document.querySelectorAll('.calculator-container').forEach(container => container.classList.remove('active'));
        
        // Handle different naming conventions
        let containerId;
        switch(calcType) {
            case 'bmi':
                containerId = 'bmiCalculator';
                break;
            case 'calories':
                containerId = 'calorieCalculator';
                break;
            case 'body-fat':
                containerId = 'bodyFatCalculator';
                break;
            default:
                containerId = calcType + 'Calculator';
        }
        
        const container = document.getElementById(containerId);
        if (container) {
            container.classList.add('active');
        } else {
            console.error(`Calculator container not found: ${containerId}`);
        }
    }

    calculateBMI() {
        const height = parseFloat(document.getElementById('height').value);
        const weight = parseFloat(document.getElementById('weight').value);
        if (!height || !weight) {
            this.showAlert('Invalid Input', 'Please enter valid height and weight values.');
            return;
        }

        const bmi = weight / Math.pow(height / 100, 2);
        let category, advice, statusClass;

        if (bmi < 18.5) {
            category = 'Underweight';
            advice = 'Consider consulting a healthcare provider for guidance on healthy weight gain.';
            statusClass = 'warning';
        } else if (bmi < 25) {
            category = 'Normal weight';
            advice = 'Great! Maintain your healthy lifestyle with balanced diet and regular exercise.';
            statusClass = 'normal';
        } else if (bmi < 30) {
            category = 'Overweight';
            advice = 'Consider increasing physical activity and maintaining a balanced diet.';
            statusClass = 'warning';
        } else {
            category = 'Obese';
            advice = 'Consult a healthcare provider for guidance on a safe weight management plan.';
            statusClass = 'danger';
        }

        const resultElement = document.getElementById('bmiResult');
        resultElement.innerHTML = `
            <h4><i class="fas fa-chart-line"></i> Your BMI Results</h4>
            <div class="result-summary">
                <div class="result-item">
                    <span class="result-value">${bmi.toFixed(1)}</span>
                    <span class="result-label">BMI Score</span>
                </div>
                <div class="result-item">
                    <span class="result-status ${statusClass}">${category}</span>
                    <span class="result-label">Category</span>
                </div>
            </div>
            <div class="result-description">
                <p><strong>Recommendation:</strong> ${advice}</p>
                <p><em>Note: BMI is a screening tool and may not reflect body fat distribution. Consult with healthcare professionals for personalized advice.</em></p>
            </div>
        `;
        resultElement.classList.add('show');
    }

    calculateCalories() {
        const age = parseFloat(document.getElementById('age').value);
        const height = parseFloat(document.getElementById('calHeight').value);
        const weight = parseFloat(document.getElementById('calWeight').value);
        const gender = document.getElementById('gender').value;
        const activity = parseFloat(document.getElementById('activity').value);

        if (!age || !height || !weight) {
            this.showAlert('Missing Information', 'Please fill in all required fields (age, height, weight).');
            return;
        }

        let bmr = gender === 'male' 
            ? 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
            : 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);

        const dailyCalories = Math.round(bmr * activity);
        const weightLoss = dailyCalories - 500;
        const weightGain = dailyCalories + 500;
        
        let activityLevel;
        if (activity <= 1.2) activityLevel = 'Sedentary';
        else if (activity <= 1.375) activityLevel = 'Lightly Active';
        else if (activity <= 1.55) activityLevel = 'Moderately Active';
        else if (activity <= 1.725) activityLevel = 'Very Active';
        else activityLevel = 'Extremely Active';

        const resultElement = document.getElementById('calorieResult');
        resultElement.innerHTML = `
            <h4><i class="fas fa-fire"></i> Your Daily Calorie Requirements</h4>
            <div class="result-summary">
                <div class="result-item">
                    <span class="result-value">${Math.round(bmr)}</span>
                    <span class="result-label">BMR Calories</span>
                </div>
                <div class="result-item">
                    <span class="result-value">${dailyCalories}</span>
                    <span class="result-label">Maintenance</span>
                </div>
                <div class="result-item">
                    <span class="result-value">${weightLoss}</span>
                    <span class="result-label">Weight Loss</span>
                </div>
                <div class="result-item">
                    <span class="result-value">${weightGain}</span>
                    <span class="result-label">Weight Gain</span>
                </div>
            </div>
            <div class="result-description">
                <p><strong>Activity Level:</strong> ${activityLevel}</p>
                <p><strong>For Weight Loss:</strong> Create a 500-calorie deficit (${weightLoss} calories/day) to lose approximately 1 lb per week.</p>
                <p><strong>For Weight Gain:</strong> Create a 500-calorie surplus (${weightGain} calories/day) to gain approximately 1 lb per week.</p>
                <p><em>Note: These are estimates. Individual needs may vary based on metabolism, body composition, and other factors.</em></p>
            </div>
        `;
        resultElement.classList.add('show');
    }

    calculateBodyFat() {
        const gender = document.getElementById('bfGender').value;
        const height = parseFloat(document.getElementById('bfHeight').value);
        const waist = parseFloat(document.getElementById('waist').value);
        const neck = parseFloat(document.getElementById('neck').value);
        const hip = gender === 'female' ? parseFloat(document.getElementById('hip').value) : 0;

        if (!height || !waist || !neck || (gender === 'female' && !hip)) {
            this.showAlert('Missing Measurements', 'Please fill in all required measurements.');
            return;
        }

        let bodyFat = gender === 'male' 
            ? 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450
            : 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;

        let category, advice, statusClass;
        
        if (gender === 'male') {
            if (bodyFat < 6) {
                category = 'Essential Fat';
                advice = 'This is below essential fat levels. Consider consulting a healthcare provider.';
                statusClass = 'danger';
            } else if (bodyFat < 14) {
                category = 'Athletes';
                advice = 'Excellent! You have an athletic body fat percentage.';
                statusClass = 'normal';
            } else if (bodyFat < 18) {
                category = 'Fitness';
                advice = 'Great! You\'re in the fitness range for body fat.';
                statusClass = 'normal';
            } else if (bodyFat < 25) {
                category = 'Average';
                advice = 'You\'re in the average range. Consider regular exercise to improve.';
                statusClass = 'warning';
            } else {
                category = 'Above Average';
                advice = 'Consider a structured fitness plan with diet and exercise.';
                statusClass = 'warning';
            }
        } else {
            if (bodyFat < 10) {
                category = 'Essential Fat';
                advice = 'This is below essential fat levels. Consider consulting a healthcare provider.';
                statusClass = 'danger';
            } else if (bodyFat < 21) {
                category = 'Athletes';
                advice = 'Excellent! You have an athletic body fat percentage.';
                statusClass = 'normal';
            } else if (bodyFat < 25) {
                category = 'Fitness';
                advice = 'Great! You\'re in the fitness range for body fat.';
                statusClass = 'normal';
            } else if (bodyFat < 32) {
                category = 'Average';
                advice = 'You\'re in the average range. Consider regular exercise to improve.';
                statusClass = 'warning';
            } else {
                category = 'Above Average';
                advice = 'Consider a structured fitness plan with diet and exercise.';
                statusClass = 'warning';
            }
        }

        const resultElement = document.getElementById('bodyFatResult');
        resultElement.innerHTML = `
            <h4><i class="fas fa-chart-pie"></i> Your Body Fat Analysis</h4>
            <div class="result-summary">
                <div class="result-item">
                    <span class="result-value">${bodyFat.toFixed(1)}%</span>
                    <span class="result-label">Body Fat</span>
                </div>
                <div class="result-item">
                    <span class="result-status ${statusClass}">${category}</span>
                    <span class="result-label">Category</span>
                </div>
            </div>
            <div class="result-description">
                <p><strong>Assessment:</strong> ${advice}</p>
                <p><strong>Method:</strong> US Navy Body Fat Formula</p>
                <p><em>Note: This calculation provides an estimate. For the most accurate body composition analysis, consider DEXA scan or other professional methods.</em></p>
            </div>
        `;
        resultElement.classList.add('show');
    }

    loadUserData() {
        const savedData = localStorage.getItem('fittrack-userdata');
        const defaultData = {
            // Basic Stats
            totalWorkouts: 0, 
            weekStreak: 0, 
            weekWorkouts: 0, 
            monthWorkouts: 0, 
            totalCalories: 0, 
            
            // Workout History & Detailed Tracking
            workoutHistory: [],
            exerciseProgress: {}, // Track individual exercise progress
            weeklyProgress: [], // Track weekly progress data
            monthlyProgress: [], // Track monthly progress data
            personalRecords: {}, // Track personal bests
            
            // User Preferences & Settings
            preferredWorkoutTypes: [],
            fitnessGoals: [],
            currentWeight: null,
            targetWeight: null,
            height: null,
            age: null,
            
            // Achievement & Milestone Tracking
            achievementsUnlocked: [],
            totalWorkoutTime: 0, // in seconds
            streakHistory: [],
            milestones: {
                firstWorkout: null,
                workouts10: null,
                workouts50: null,
                workouts100: null,
                hours10: null,
                hours50: null,
                hours100: null
            },
            
            // Timer & Session Data
            sessionData: {
                currentWorkout: null,
                workoutStartTime: null,
                exercisesCompleted: [],
                restTimerUsage: 0,
                totalRestTime: 0
            },
            
            // Date Tracking
            lastWorkoutDate: null,
            firstAppUse: new Date().toISOString(),
            lastAppUse: new Date().toISOString()
        };
        
        if (!savedData) {
            return defaultData;
        }
        
        try {
            const userData = JSON.parse(savedData);
            
            // Merge with default data to ensure all properties exist
            const mergedData = { ...defaultData };
            
            // Copy over existing properties
            Object.keys(userData).forEach(key => {
                if (typeof userData[key] === 'object' && userData[key] !== null && !Array.isArray(userData[key])) {
                    // For nested objects, merge them
                    mergedData[key] = { ...defaultData[key], ...userData[key] };
                } else {
                    // For primitives and arrays, use the saved value
                    mergedData[key] = userData[key];
                }
            });
            
            return mergedData;
        } catch (error) {
            console.error('Error parsing user data:', error);
            return defaultData;
        }
    }

    saveUserData() {
        // Update last app use timestamp
        this.userData.lastAppUse = new Date().toISOString();
        
        // Save to localStorage with error handling
        try {
            localStorage.setItem('fittrack-userdata', JSON.stringify(this.userData));
            
            // Also save a backup with timestamp
            const backupKey = `fittrack-backup-${new Date().toISOString().split('T')[0]}`;
            localStorage.setItem(backupKey, JSON.stringify(this.userData));
            
            // Keep only last 7 days of backups
            this.cleanupOldBackups();
        } catch (error) {
            console.error('Failed to save user data:', error);
            this.showNotification('Save Error: Failed to save progress. Please try again.', 'error');
        }
    }
    
    resetUserData() {
        console.log('Resetting user data...');
        localStorage.removeItem('fittrack-userdata');
        this.userData = this.loadUserData();
        this.loadDashboard();
        this.showNotification('User data has been reset.', 'info');
    }
}



// Achievement system removed - checkAchievements function no longer needed

FitTrackApp.prototype.updateProgressTracking = function() {
    const today = new Date();
    const currentWeek = this.getWeekNumber(today);
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Ensure sessionData exists
    if (!this.userData.sessionData) {
        this.userData.sessionData = {
            currentWorkout: null,
            workoutStartTime: null,
            exercisesCompleted: [],
            restTimerUsage: 0,
            totalRestTime: 0
        };
    }
    
    // Update weekly progress
    if (!this.userData.weeklyProgress) this.userData.weeklyProgress = [];
    let weekData = this.userData.weeklyProgress.find(w => w.week === currentWeek && w.year === currentYear);
    if (!weekData) {
        weekData = {
            week: currentWeek,
            year: currentYear,
            workouts: 0,
            calories: 0,
            minutes: 0,
            categories: {}
        };
        this.userData.weeklyProgress.push(weekData);
    }
    weekData.workouts += 1;
    weekData.calories += this.userData.sessionData.currentWorkout?.calories || 0;
    weekData.minutes += this.userData.sessionData.currentWorkout?.duration || 0;
    
    const category = this.userData.sessionData.currentWorkout?.category || 'other';
    weekData.categories[category] = (weekData.categories[category] || 0) + 1;
    
    // Update monthly progress
    if (!this.userData.monthlyProgress) this.userData.monthlyProgress = [];
    let monthData = this.userData.monthlyProgress.find(m => m.month === currentMonth && m.year === currentYear);
    if (!monthData) {
        monthData = {
            month: currentMonth,
            year: currentYear,
            workouts: 0,
            calories: 0,
            minutes: 0,
            categories: {}
        };
        this.userData.monthlyProgress.push(monthData);
    }
    monthData.workouts += 1;
    monthData.calories += this.userData.sessionData.currentWorkout?.calories || 0;
    monthData.minutes += this.userData.sessionData.currentWorkout?.duration || 0;
    monthData.categories[category] = (monthData.categories[category] || 0) + 1;
    
    // Keep only last 12 weeks and months
    this.userData.weeklyProgress = this.userData.weeklyProgress.slice(-12);
    this.userData.monthlyProgress = this.userData.monthlyProgress.slice(-12);
};

FitTrackApp.prototype.getWeekNumber = function(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};

FitTrackApp.prototype.cleanupOldBackups = function() {
    try {
        const keys = Object.keys(localStorage);
        const backupKeys = keys.filter(key => key.startsWith('fittrack-backup-'));
        
        if (backupKeys.length > 7) {
            backupKeys.sort();
            const keysToRemove = backupKeys.slice(0, backupKeys.length - 7);
            keysToRemove.forEach(key => localStorage.removeItem(key));
        }
    } catch (error) {
        console.error('Failed to cleanup old backups:', error);
    }
};

FitTrackApp.prototype.showAchievement = function(title, message, icon = '🏆') {
    // Achievement system removed - could implement simple notifications instead
    console.log(`Achievement: ${title} - ${message}`);
};



// Initialize the app when the script is loaded
if (typeof window !== 'undefined') {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            const fitTrack = new FitTrackApp();
            window.fitTrack = fitTrack;
            console.log('FitTrack app initialized successfully');
            
            // Add global reset function for debugging
            window.resetFitTrackData = () => {
                fitTrack.resetUserData();
                console.log('FitTrack data reset. Refresh the page to see changes.');
            };
        });
    } else {
        const fitTrack = new FitTrackApp();
        window.fitTrack = fitTrack;
        console.log('FitTrack app initialized successfully');
        
        // Add global reset function for debugging
        window.resetFitTrackData = () => {
            fitTrack.resetUserData();
            console.log('FitTrack data reset. Refresh the page to see changes.');
        };
    }
}