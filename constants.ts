import { Equipment, Exercise, MuscleGroup, MovementPattern } from './types';

// ===== SUPABASE CONFIG =====
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

// ===== EXERCISE LIBRARY =====
// Comprehensive library of barbell & gym exercises

export const EXERCISE_LIBRARY: Exercise[] = [
  // ===== SQUAT PATTERN =====
  { id: 'back_squat', name: 'Back Squat', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.CORE], movementPattern: MovementPattern.SQUAT, isCompound: true, cues: ['Brace core', 'Knees track over toes', 'Hit depth'] },
  { id: 'front_squat', name: 'Front Squat', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.CORE, MuscleGroup.BACK], movementPattern: MovementPattern.SQUAT, isCompound: true, cues: ['Elbows high', 'Upright torso', 'Full depth'] },
  { id: 'goblet_squat', name: 'Goblet Squat', equipment: [Equipment.DUMBBELL, Equipment.KETTLEBELL], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.CORE], movementPattern: MovementPattern.SQUAT, isCompound: true, cues: ['Weight at chest', 'Sit between legs'] },
  { id: 'leg_press', name: 'Leg Press', equipment: [Equipment.MACHINE], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.HAMSTRINGS], movementPattern: MovementPattern.SQUAT, isCompound: true },
  { id: 'ssb_squat', name: 'Safety Bar Squat', equipment: [Equipment.SAFETY_BAR], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.CORE, MuscleGroup.BACK], movementPattern: MovementPattern.SQUAT, isCompound: true },
  { id: 'bulgarian_split', name: 'Bulgarian Split Squat', equipment: [Equipment.DUMBBELL, Equipment.BARBELL], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.CORE], movementPattern: MovementPattern.SQUAT, isCompound: true },
  { id: 'hack_squat', name: 'Hack Squat', equipment: [Equipment.MACHINE], primaryMuscles: [MuscleGroup.QUADS], secondaryMuscles: [MuscleGroup.GLUTES], movementPattern: MovementPattern.SQUAT, isCompound: true },

  // ===== HINGE PATTERN =====
  { id: 'deadlift', name: 'Conventional Deadlift', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.GLUTES, MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.QUADS, MuscleGroup.CORE, MuscleGroup.FOREARMS], movementPattern: MovementPattern.HINGE, isCompound: true, cues: ['Hips back', 'Flat back', 'Drive through floor'] },
  { id: 'sumo_deadlift', name: 'Sumo Deadlift', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.QUADS, MuscleGroup.HAMSTRINGS], secondaryMuscles: [MuscleGroup.BACK, MuscleGroup.CORE], movementPattern: MovementPattern.HINGE, isCompound: true, cues: ['Wide stance', 'Knees out', 'Chest up'] },
  { id: 'trap_bar_deadlift', name: 'Trap Bar Deadlift', equipment: [Equipment.TRAP_BAR], primaryMuscles: [MuscleGroup.QUADS, MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS], secondaryMuscles: [MuscleGroup.BACK, MuscleGroup.CORE], movementPattern: MovementPattern.HINGE, isCompound: true },
  { id: 'rdl', name: 'Romanian Deadlift', equipment: [Equipment.BARBELL, Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.BACK, MuscleGroup.CORE], movementPattern: MovementPattern.HINGE, isCompound: true, cues: ['Soft knees', 'Hinge at hips', 'Feel stretch'] },
  { id: 'good_morning', name: 'Good Morning', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.BACK, MuscleGroup.CORE], movementPattern: MovementPattern.HINGE, isCompound: true },
  { id: 'hip_thrust', name: 'Barbell Hip Thrust', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.GLUTES], secondaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.CORE], movementPattern: MovementPattern.HINGE, isCompound: true, cues: ['Squeeze glutes at top', 'Chin tucked'] },
  { id: 'kb_swing', name: 'Kettlebell Swing', equipment: [Equipment.KETTLEBELL], primaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS], secondaryMuscles: [MuscleGroup.CORE, MuscleGroup.SHOULDERS], movementPattern: MovementPattern.HINGE, isCompound: true },

  // ===== HORIZONTAL PUSH =====
  { id: 'bench_press', name: 'Barbell Bench Press', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.CHEST], secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true, cues: ['Arch back', 'Retract scapulae', 'Touch chest'] },
  { id: 'close_grip_bench', name: 'Close-Grip Bench Press', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.CHEST], secondaryMuscles: [MuscleGroup.SHOULDERS], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true },
  { id: 'incline_bench', name: 'Incline Bench Press', equipment: [Equipment.BARBELL, Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS], secondaryMuscles: [MuscleGroup.TRICEPS], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true },
  { id: 'db_bench', name: 'Dumbbell Bench Press', equipment: [Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.CHEST], secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true },
  { id: 'dip', name: 'Dip', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.CHEST, MuscleGroup.TRICEPS], secondaryMuscles: [MuscleGroup.SHOULDERS], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true },
  { id: 'pushup', name: 'Push-Up', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.CHEST], secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS, MuscleGroup.CORE], movementPattern: MovementPattern.HORIZONTAL_PUSH, isCompound: true },

  // ===== VERTICAL PUSH =====
  { id: 'ohp', name: 'Overhead Press', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.SHOULDERS], secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.CORE], movementPattern: MovementPattern.VERTICAL_PUSH, isCompound: true, cues: ['Brace core', 'Full lockout', 'Head through at top'] },
  { id: 'push_press', name: 'Push Press', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.SHOULDERS], secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.QUADS, MuscleGroup.CORE], movementPattern: MovementPattern.VERTICAL_PUSH, isCompound: true },
  { id: 'db_ohp', name: 'Dumbbell Shoulder Press', equipment: [Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.SHOULDERS], secondaryMuscles: [MuscleGroup.TRICEPS], movementPattern: MovementPattern.VERTICAL_PUSH, isCompound: true },
  { id: 'lateral_raise', name: 'Lateral Raise', equipment: [Equipment.DUMBBELL, Equipment.CABLE], primaryMuscles: [MuscleGroup.SHOULDERS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },

  // ===== HORIZONTAL PULL =====
  { id: 'barbell_row', name: 'Barbell Row', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.FOREARMS], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: true, cues: ['45° torso', 'Pull to navel', 'Squeeze lats'] },
  { id: 'pendlay_row', name: 'Pendlay Row', equipment: [Equipment.BARBELL], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.FOREARMS], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: true },
  { id: 'db_row', name: 'Dumbbell Row', equipment: [Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.FOREARMS], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: true },
  { id: 'cable_row', name: 'Seated Cable Row', equipment: [Equipment.CABLE], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: true },
  { id: 'chest_supported_row', name: 'Chest-Supported Row', equipment: [Equipment.DUMBBELL, Equipment.MACHINE], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: true },
  { id: 'face_pull', name: 'Face Pull', equipment: [Equipment.CABLE, Equipment.BANDS], primaryMuscles: [MuscleGroup.SHOULDERS, MuscleGroup.BACK], secondaryMuscles: [], movementPattern: MovementPattern.HORIZONTAL_PULL, isCompound: false },

  // ===== VERTICAL PULL =====
  { id: 'pullup', name: 'Pull-Up', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.FOREARMS], movementPattern: MovementPattern.VERTICAL_PULL, isCompound: true, cues: ['Full dead hang', 'Chin over bar', 'Control negative'] },
  { id: 'chinup', name: 'Chin-Up', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.BACK, MuscleGroup.BICEPS], secondaryMuscles: [MuscleGroup.FOREARMS], movementPattern: MovementPattern.VERTICAL_PULL, isCompound: true },
  { id: 'lat_pulldown', name: 'Lat Pulldown', equipment: [Equipment.CABLE], primaryMuscles: [MuscleGroup.BACK], secondaryMuscles: [MuscleGroup.BICEPS], movementPattern: MovementPattern.VERTICAL_PULL, isCompound: true },

  // ===== ISOLATION =====
  { id: 'barbell_curl', name: 'Barbell Curl', equipment: [Equipment.BARBELL, Equipment.EZ_BAR], primaryMuscles: [MuscleGroup.BICEPS], secondaryMuscles: [MuscleGroup.FOREARMS], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'db_curl', name: 'Dumbbell Curl', equipment: [Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.BICEPS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'hammer_curl', name: 'Hammer Curl', equipment: [Equipment.DUMBBELL], primaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.FOREARMS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'tricep_pushdown', name: 'Tricep Pushdown', equipment: [Equipment.CABLE], primaryMuscles: [MuscleGroup.TRICEPS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'skull_crusher', name: 'Skull Crusher', equipment: [Equipment.EZ_BAR, Equipment.BARBELL], primaryMuscles: [MuscleGroup.TRICEPS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'leg_curl', name: 'Lying Leg Curl', equipment: [Equipment.MACHINE], primaryMuscles: [MuscleGroup.HAMSTRINGS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'leg_extension', name: 'Leg Extension', equipment: [Equipment.MACHINE], primaryMuscles: [MuscleGroup.QUADS], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'calf_raise', name: 'Standing Calf Raise', equipment: [Equipment.MACHINE, Equipment.BARBELL], primaryMuscles: [MuscleGroup.CALVES], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'cable_fly', name: 'Cable Fly', equipment: [Equipment.CABLE], primaryMuscles: [MuscleGroup.CHEST], secondaryMuscles: [], movementPattern: MovementPattern.ISOLATION, isCompound: false },
  { id: 'shrug', name: 'Barbell Shrug', equipment: [Equipment.BARBELL, Equipment.DUMBBELL, Equipment.TRAP_BAR], primaryMuscles: [MuscleGroup.TRAPS], secondaryMuscles: [MuscleGroup.FOREARMS], movementPattern: MovementPattern.ISOLATION, isCompound: false },

  // ===== CORE =====
  { id: 'plank', name: 'Plank', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.CORE], secondaryMuscles: [], movementPattern: MovementPattern.CORE, isCompound: false },
  { id: 'hanging_leg_raise', name: 'Hanging Leg Raise', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.CORE], secondaryMuscles: [MuscleGroup.FOREARMS], movementPattern: MovementPattern.CORE, isCompound: false },
  { id: 'cable_woodchop', name: 'Cable Woodchop', equipment: [Equipment.CABLE], primaryMuscles: [MuscleGroup.CORE], secondaryMuscles: [], movementPattern: MovementPattern.CORE, isCompound: false },
  { id: 'ab_wheel', name: 'Ab Wheel Rollout', equipment: [Equipment.BODYWEIGHT], primaryMuscles: [MuscleGroup.CORE], secondaryMuscles: [MuscleGroup.SHOULDERS], movementPattern: MovementPattern.CORE, isCompound: false },

  // ===== CARRY =====
  { id: 'farmer_walk', name: "Farmer's Walk", equipment: [Equipment.DUMBBELL, Equipment.TRAP_BAR, Equipment.KETTLEBELL], primaryMuscles: [MuscleGroup.FOREARMS, MuscleGroup.TRAPS, MuscleGroup.CORE], secondaryMuscles: [MuscleGroup.SHOULDERS, MuscleGroup.GLUTES], movementPattern: MovementPattern.CARRY, isCompound: true },
  { id: 'suitcase_carry', name: 'Suitcase Carry', equipment: [Equipment.DUMBBELL, Equipment.KETTLEBELL], primaryMuscles: [MuscleGroup.CORE, MuscleGroup.FOREARMS], secondaryMuscles: [MuscleGroup.TRAPS], movementPattern: MovementPattern.CARRY, isCompound: true },
];

// ===== 1RM FORMULA =====
export const calculate1RM = (weight: number, reps: number): number => {
  if (reps === 1) return weight;
  if (reps <= 0) return 0;
  // Epley formula
  return Math.round(weight * (1 + reps / 30));
};

// ===== DEFAULTS =====
export const DEFAULT_EQUIPMENT: Equipment[] = [
  Equipment.BARBELL, Equipment.DUMBBELL, Equipment.BODYWEIGHT,
];
