// ===== BARBELL ARCHITECT — CORE TYPES =====

// ===== ENUMS =====

export enum Equipment {
  BARBELL = 'Barbell',
  DUMBBELL = 'Dumbbell',
  KETTLEBELL = 'Kettlebell',
  CABLE = 'Cable',
  MACHINE = 'Machine',
  BODYWEIGHT = 'Bodyweight',
  BANDS = 'Bands',
  EZ_BAR = 'EZ Bar',
  TRAP_BAR = 'Trap Bar',
  SAFETY_BAR = 'Safety Squat Bar',
}

export enum MuscleGroup {
  CHEST = 'Chest',
  BACK = 'Back',
  SHOULDERS = 'Shoulders',
  QUADS = 'Quads',
  HAMSTRINGS = 'Hamstrings',
  GLUTES = 'Glutes',
  BICEPS = 'Biceps',
  TRICEPS = 'Triceps',
  CORE = 'Core',
  CALVES = 'Calves',
  FOREARMS = 'Forearms',
  TRAPS = 'Traps',
}

export enum MovementPattern {
  SQUAT = 'Squat',
  HINGE = 'Hinge',
  HORIZONTAL_PUSH = 'Horizontal Push',
  VERTICAL_PUSH = 'Vertical Push',
  HORIZONTAL_PULL = 'Horizontal Pull',
  VERTICAL_PULL = 'Vertical Pull',
  CARRY = 'Carry',
  CORE = 'Core',
  ISOLATION = 'Isolation',
}

export enum TrainingPhase {
  HYPERTROPHY = 'Hypertrophy',
  STRENGTH = 'Strength',
  POWER = 'Power',
  PEAKING = 'Peaking',
  DELOAD = 'Deload',
}

export enum SplitType {
  FULL_BODY = 'Full Body',
  UPPER = 'Upper',
  LOWER = 'Lower',
  PUSH = 'Push',
  PULL = 'Pull',
  LEGS = 'Legs',
}

export enum ExperienceLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export enum ReadinessLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export enum SetType {
  WARMUP = 'Warm-up',
  WORKING = 'Working',
  BACKOFF = 'Back-off',
  AMRAP = 'AMRAP',
  DROP = 'Drop Set',
  REST_PAUSE = 'Rest-Pause',
  CLUSTER = 'Cluster',
}

export enum ArchetypeCategory {
  LINEAR = 'Linear Progression',
  UNDULATING = 'Undulating',
  WAVE = 'Wave Loading',
  VOLUME = 'Volume',
  INTENSITY = 'Intensity',
  POWER = 'Speed & Power',
  HYPERTROPHY = 'Hypertrophy',
  PEAKING = 'Peaking',
  DELOAD = 'Deload',
  SPECIALTY = 'Specialty',
}

// ===== EXERCISE =====

export interface Exercise {
  id: string;
  name: string;
  equipment: Equipment[];
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  movementPattern: MovementPattern;
  isCompound: boolean;
  cues?: string[];
}

// ===== ARCHETYPE =====

export interface ArchetypeStructure {
  order: number;
  role: 'primary' | 'secondary' | 'accessory' | 'finisher';
  movementPattern: MovementPattern | MovementPattern[];
  setScheme: string; // e.g., "5x5", "4x8-12", "3x3,2,1"
  intensityDirective: string; // e.g., "80-85% 1RM", "RPE 7-8"
  restSeconds: number;
  supersetGroup?: string;
  notes?: string;
}

export interface WorkoutArchetype {
  id: string;
  name: string;
  description: string;
  phase: TrainingPhase;
  category: ArchetypeCategory;
  suitableSplits: SplitType[];
  suitableExperience: ExperienceLevel[];
  typicalSetScheme: string;
  intensityRange: { min: number; max: number }; // % of 1RM
  rpeRange: { min: number; max: number };
  restRange: { min: number; max: number }; // seconds
  totalSetsRange: { min: number; max: number };
  progressionModel: string;
  structure: ArchetypeStructure[];
  tags: string[];
}

// ===== WORKOUT GENERATION =====

export interface WorkoutSet {
  setNumber: number;
  setType: SetType;
  targetReps: number | string; // number or "AMRAP"
  targetRPE?: number;
  targetPercent1RM?: number;
  targetWeight?: number;
  restSeconds: number;
  tempo?: string; // e.g., "3010"
  notes?: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutSet[];
  supersetGroup?: string;
  notes?: string;
}

export interface GeneratedWorkout {
  id: string;
  title: string;
  description: string;
  phase: TrainingPhase;
  split: SplitType;
  archetypeId: string;
  archetypeName: string;
  exercises: WorkoutExercise[];
  estimatedDurationMin: number;
  warmupNotes?: string;
  cooldownNotes?: string;
}

// ===== SESSION LOGGING =====

export interface LoggedSet {
  setNumber: number;
  weight: number;
  reps: number;
  rpe?: number;
  isFailure: boolean;
  notes?: string;
}

export interface LoggedExercise {
  exerciseId: string;
  exerciseName: string;
  sets: LoggedSet[];
  estimated1RM?: number;
}

export interface SavedWorkout {
  id: string;
  title: string;
  archetypeId: string;
  archetypeName: string;
  phase: TrainingPhase;
  split: SplitType;
  timestamp: number;
  exercises: LoggedExercise[];
  totalVolume: number; // weight × reps summed
  totalSets: number;
  durationMin: number;
  notes?: string;
  rating?: number; // 1–5
}

// ===== PR TRACKING =====

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  weight: number;
  reps: number;
  estimated1RM: number;
  date: number;
  equipment: Equipment;
}

// ===== TRAINING BLOCKS =====

export interface TrainingBlockPhase {
  phase: TrainingPhase;
  weekCount: number;
  intensityFocus: string;
  volumeFocus: string;
  primaryArchetypes: string[];
  description: string;
}

export interface TrainingBlock {
  id: string;
  name: string;
  startDate: number;
  phases: TrainingBlockPhase[];
  goalEvent?: string;
  goalDate?: number;
  isActive: boolean;
}

export const PERIODIZATION_TEMPLATES: Record<string, Omit<TrainingBlock, 'id' | 'startDate' | 'isActive'>> = {
  'linear-8-week': {
    name: '8-Week Linear Strength',
    phases: [
      { phase: TrainingPhase.HYPERTROPHY, weekCount: 3, intensityFocus: 'moderate', volumeFocus: 'high', primaryArchetypes: ['straight_sets_hyp', 'gvt', 'myo_reps'], description: 'Build muscle with high volume, moderate intensity (65–75% 1RM).' },
      { phase: TrainingPhase.STRENGTH, weekCount: 3, intensityFocus: 'high', volumeFocus: 'moderate', primaryArchetypes: ['five_by_five', 'wave_loading', 'cluster_sets'], description: 'Increase loads (80–90% 1RM), lower reps, build strength.' },
      { phase: TrainingPhase.PEAKING, weekCount: 1, intensityFocus: 'very-high', volumeFocus: 'low', primaryArchetypes: ['heavy_singles', 'wave_loading'], description: 'Test maxes — low volume, heavy singles and doubles.' },
      { phase: TrainingPhase.DELOAD, weekCount: 1, intensityFocus: 'low', volumeFocus: 'low', primaryArchetypes: ['deload_light'], description: 'Active recovery at 50–60% loads.' },
    ],
  },
  'powerbuilding-6-week': {
    name: '6-Week Powerbuilding',
    phases: [
      { phase: TrainingPhase.HYPERTROPHY, weekCount: 2, intensityFocus: 'moderate', volumeFocus: 'high', primaryArchetypes: ['straight_sets_hyp', 'rest_pause', 'myo_reps'], description: 'Accumulation: high reps, moderate weight.' },
      { phase: TrainingPhase.STRENGTH, weekCount: 2, intensityFocus: 'high', volumeFocus: 'moderate', primaryArchetypes: ['five_three_one', 'wave_loading', 'cluster_sets'], description: 'Transmutation: increase intensity, keep accessories.' },
      { phase: TrainingPhase.PEAKING, weekCount: 1, intensityFocus: 'very-high', volumeFocus: 'low', primaryArchetypes: ['heavy_singles'], description: 'Realization: heavy openers, competition practice.' },
      { phase: TrainingPhase.DELOAD, weekCount: 1, intensityFocus: 'low', volumeFocus: 'low', primaryArchetypes: ['deload_light'], description: 'Supercompensation. Light movement only.' },
    ],
  },
  'hypertrophy-4-week': {
    name: '4-Week Hypertrophy Blast',
    phases: [
      { phase: TrainingPhase.HYPERTROPHY, weekCount: 3, intensityFocus: 'moderate', volumeFocus: 'very-high', primaryArchetypes: ['gvt', 'straight_sets_hyp', 'rest_pause', 'myo_reps'], description: 'Maximum hypertrophy stimulus across all muscle groups.' },
      { phase: TrainingPhase.DELOAD, weekCount: 1, intensityFocus: 'low', volumeFocus: 'low', primaryArchetypes: ['deload_light'], description: 'Recovery and growth. Cut volume 50%.' },
    ],
  },
};

// ===== FORM DATA =====

export interface FormData {
  split: SplitType;
  phase: TrainingPhase;
  experience: ExperienceLevel;
  availableEquipment: Equipment[];
  duration: number;
  focusMuscles: MuscleGroup[];
  readiness: ReadinessLevel;
}

// ===== FEEDBACK =====

export interface FeedbackData {
  difficulty: number; // 1–10
  enjoyment: number;
  notes?: string;
}
