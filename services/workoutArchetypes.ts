// ===== BARBELL ARCHITECT — WORKOUT ARCHETYPES =====
// Starter library: 15 archetypes across all phases.
// User will expand this with custom archetype logic.

import {
  WorkoutArchetype, ArchetypeCategory, TrainingPhase,
  SplitType, ExperienceLevel, MovementPattern,
} from '../types';

export const WORKOUT_ARCHETYPES: WorkoutArchetype[] = [

  // ===== STRENGTH =====

  {
    id: 'five_by_five',
    name: '5×5 Heavy Compound',
    description: 'Classic 5 sets of 5 reps on a primary compound lift at 80–85% 1RM, followed by accessory work. The backbone of linear progression.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.LINEAR,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER, SplitType.LOWER, SplitType.PUSH, SplitType.PULL, SplitType.LEGS],
    suitableExperience: [ExperienceLevel.BEGINNER, ExperienceLevel.INTERMEDIATE],
    typicalSetScheme: '5×5',
    intensityRange: { min: 78, max: 85 },
    rpeRange: { min: 7, max: 8.5 },
    restRange: { min: 180, max: 300 },
    totalSetsRange: { min: 15, max: 22 },
    progressionModel: 'Add 5 lbs per session (upper) or 10 lbs (lower) until stall. Deload 10% and rebuild.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: '5×5', intensityDirective: '80–85% 1RM', restSeconds: 240 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×8', intensityDirective: '70% 1RM', restSeconds: 120 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×10–12', intensityDirective: 'RPE 7', restSeconds: 90 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×12–15', intensityDirective: 'RPE 6–7', restSeconds: 60 },
    ],
    tags: ['beginner-friendly', 'compound-focus', 'strength', 'linear'],
  },

  {
    id: 'five_three_one',
    name: '5/3/1 Main + Accessories',
    description: 'Wendler 5/3/1 protocol: 3 working sets at escalating percentages (65/75/85 → 70/80/90 → 75/85/95), last set AMRAP. Followed by supplemental and accessory work.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.UNDULATING,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '5/3/1 + BBB',
    intensityRange: { min: 65, max: 95 },
    rpeRange: { min: 6, max: 10 },
    restRange: { min: 180, max: 300 },
    totalSetsRange: { min: 16, max: 25 },
    progressionModel: 'Monthly cycle. Add 5 lbs upper / 10 lbs lower per cycle. AMRAP on final set.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: '3 sets (5/3/1)', intensityDirective: 'Week-dependent: 65-75-85 / 70-80-90 / 75-85-95% 1RM, last set AMRAP', restSeconds: 240 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.SQUAT, setScheme: '5×10', intensityDirective: '50–60% 1RM (BBB supplemental)', restSeconds: 90, notes: 'Boring But Big supplemental volume' },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×10–15', intensityDirective: 'RPE 7', restSeconds: 60 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.CORE, setScheme: '3×12–15', intensityDirective: 'RPE 7', restSeconds: 60 },
    ],
    tags: ['intermediate', 'proven', 'strength', '531', 'wendler'],
  },

  {
    id: 'wave_loading',
    name: 'Wave Loading 3/2/1',
    description: 'Ascending waves of 3-2-1 reps with increasing weight. Each wave is heavier than the last via post-activation potentiation. Excellent for peaking strength.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.WAVE,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.PUSH, SplitType.PULL],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '2–3 waves of 3/2/1',
    intensityRange: { min: 82, max: 97 },
    rpeRange: { min: 8, max: 10 },
    restRange: { min: 180, max: 300 },
    totalSetsRange: { min: 12, max: 18 },
    progressionModel: 'Each wave starts heavier than the previous. If you complete wave 3, add 5 lbs next session.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: 'Wave 1: 3@85%, 2@90%, 1@95%', intensityDirective: '85–95% 1RM ascending', restSeconds: 240, notes: 'Wave 1' },
      { order: 2, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: 'Wave 2: 3@87%, 2@92%, 1@97%', intensityDirective: '87–97% 1RM ascending', restSeconds: 240, notes: 'Wave 2 (if feeling strong)' },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×8–10', intensityDirective: 'RPE 7', restSeconds: 90 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×12–15', intensityDirective: 'RPE 6', restSeconds: 60 },
    ],
    tags: ['advanced', 'peaking', 'intensity', 'waves', 'neural'],
  },

  {
    id: 'cluster_sets',
    name: 'Cluster Sets',
    description: 'Break heavy sets into mini-clusters with intra-set rest (15–20s). Allows more reps at higher loads. e.g., 5×(2+2+2) at 87% 1RM.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.INTENSITY,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.FULL_BODY],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '5×(2+2+2)',
    intensityRange: { min: 85, max: 92 },
    rpeRange: { min: 8, max: 9.5 },
    restRange: { min: 15, max: 300 },
    totalSetsRange: { min: 12, max: 20 },
    progressionModel: 'Increase cluster weight by 2.5–5 lbs when all clusters are completed cleanly.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HINGE, setScheme: '5 clusters of (2+2+2)', intensityDirective: '87–90% 1RM, 15s intra-set rest', restSeconds: 240, notes: '15–20s rest between mini-sets within each cluster' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.SQUAT, setScheme: '3×5', intensityDirective: '75% 1RM', restSeconds: 150 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×8–10', intensityDirective: 'RPE 7', restSeconds: 90 },
    ],
    tags: ['advanced', 'strength', 'cluster', 'neural', 'rest-pause-adjacent'],
  },

  // ===== HYPERTROPHY =====

  {
    id: 'straight_sets_hyp',
    name: 'Straight Sets Hypertrophy',
    description: 'Traditional bodybuilding approach: 3–4 sets of 8–12 reps per exercise, multiple exercises per muscle group. Controlled tempo, full range of motion.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.HYPERTROPHY,
    suitableSplits: [SplitType.PUSH, SplitType.PULL, SplitType.LEGS, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.BEGINNER, ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '4×8–12',
    intensityRange: { min: 65, max: 75 },
    rpeRange: { min: 7, max: 9 },
    restRange: { min: 60, max: 120 },
    totalSetsRange: { min: 16, max: 24 },
    progressionModel: 'Double progression: hit top of rep range across all sets, then increase weight 5 lbs.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '4×8–10', intensityDirective: '70–75% 1RM, tempo 3010', restSeconds: 120 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×10–12', intensityDirective: '65–70% 1RM', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '3×12–15', intensityDirective: 'RPE 8', restSeconds: 60 },
      { order: 4, role: 'finisher', movementPattern: MovementPattern.ISOLATION, setScheme: '2×15–20', intensityDirective: 'RPE 8, slow eccentrics', restSeconds: 45 },
    ],
    tags: ['hypertrophy', 'bodybuilding', 'volume', 'beginner-friendly'],
  },

  {
    id: 'gvt',
    name: 'German Volume Training',
    description: '10 sets of 10 reps on a primary compound at 60% 1RM. Brutal volume accumulation for maximum hypertrophy stimulus.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.VOLUME,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.PUSH, SplitType.PULL, SplitType.LEGS],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '10×10',
    intensityRange: { min: 55, max: 65 },
    rpeRange: { min: 6, max: 9 },
    restRange: { min: 60, max: 90 },
    totalSetsRange: { min: 14, max: 18 },
    progressionModel: 'When you complete all 10×10, increase weight by 5 lbs. 90s strict rest.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: '10×10', intensityDirective: '60% 1RM, tempo 4020', restSeconds: 90, notes: 'Strict 90s rest. This is the entire workout focus.' },
      { order: 2, role: 'accessory', movementPattern: MovementPattern.HINGE, setScheme: '3×10–12', intensityDirective: 'RPE 7', restSeconds: 60, supersetGroup: 'A' },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.CORE, setScheme: '3×12–15', intensityDirective: 'RPE 7', restSeconds: 60, supersetGroup: 'A' },
    ],
    tags: ['hypertrophy', 'volume', 'brutal', 'GVT', '10x10'],
  },

  {
    id: 'rest_pause',
    name: 'Rest-Pause Sets',
    description: 'Hit failure, rest 15–20 seconds, continue for 2–3 additional mini-sets. Maximizes motor unit recruitment and metabolic stress in fewer total sets.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.HYPERTROPHY,
    suitableSplits: [SplitType.PUSH, SplitType.PULL, SplitType.LEGS, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '3× rest-pause',
    intensityRange: { min: 70, max: 80 },
    rpeRange: { min: 9, max: 10 },
    restRange: { min: 15, max: 120 },
    totalSetsRange: { min: 12, max: 18 },
    progressionModel: 'Track total reps across rest-pause clusters. When total reps increase by 3+, add weight.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3× rest-pause (8 reps → 15s → 3–4 → 15s → 2–3)', intensityDirective: '75% 1RM to failure + rest-pause extensions', restSeconds: 120 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.ISOLATION, setScheme: '3× rest-pause', intensityDirective: '70% 1RM to failure', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×12–15', intensityDirective: 'RPE 8', restSeconds: 60 },
    ],
    tags: ['hypertrophy', 'intensity-technique', 'rest-pause', 'DC-training'],
  },

  {
    id: 'myo_reps',
    name: 'Myo-Rep Sets',
    description: 'Activation set to near failure (12–20 reps), followed by mini-sets of 3–5 reps with 5–10 second rest. Maximum effective reps in minimum time.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.HYPERTROPHY,
    suitableSplits: [SplitType.PUSH, SplitType.PULL, SplitType.LEGS, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '1 activation + 3–5 mini-sets',
    intensityRange: { min: 55, max: 70 },
    rpeRange: { min: 8, max: 10 },
    restRange: { min: 5, max: 90 },
    totalSetsRange: { min: 10, max: 16 },
    progressionModel: 'When activation set reaches top of rep range, add weight. Track total myo-reps.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.ISOLATION, setScheme: '3 myo-rep sets (15 reps → 5s → 5 → 5s → 5 → 5s → 4)', intensityDirective: 'Activation at RPE 9, mini-sets to failure', restSeconds: 90, notes: '5–10s between mini-sets, 90s between full myo-rep sets' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×10–12', intensityDirective: 'RPE 8', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2 myo-rep sets', intensityDirective: 'RPE 9 activation', restSeconds: 60 },
    ],
    tags: ['hypertrophy', 'time-efficient', 'myo-reps', 'effective-reps'],
  },

  {
    id: 'mechanical_drop',
    name: 'Mechanical Advantage Drop Sets',
    description: 'Perform reps to near failure, then immediately switch to a biomechanically easier variation of the same movement. No weight change, just position change.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.SPECIALTY,
    suitableSplits: [SplitType.PUSH, SplitType.PULL, SplitType.UPPER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '3× triple drop',
    intensityRange: { min: 65, max: 75 },
    rpeRange: { min: 8, max: 10 },
    restRange: { min: 0, max: 120 },
    totalSetsRange: { min: 12, max: 18 },
    progressionModel: 'When total reps in the drop exceed 25, increase starting weight by 5 lbs.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3× mech drop (incline DB → flat DB → decline DB)', intensityDirective: 'Same weight, RPE 9 each position', restSeconds: 120, notes: 'No rest between positions, 2 min between full sets' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.ISOLATION, setScheme: '3×10–12', intensityDirective: 'RPE 8', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×15–20', intensityDirective: 'RPE 7, pump work', restSeconds: 60 },
    ],
    tags: ['hypertrophy', 'mechanical-drop', 'advanced-technique', 'intensity'],
  },

  // ===== POWER =====

  {
    id: 'speed_work',
    name: 'Dynamic Effort / Speed Work',
    description: 'Submaximal weight moved with maximum bar speed. 8–12 sets of 2–3 reps at 50–65% 1RM with short rest. Develops rate of force development.',
    phase: TrainingPhase.POWER,
    category: ArchetypeCategory.POWER,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.FULL_BODY],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '10×2 on the minute',
    intensityRange: { min: 50, max: 65 },
    rpeRange: { min: 5, max: 7 },
    restRange: { min: 45, max: 75 },
    totalSetsRange: { min: 16, max: 24 },
    progressionModel: 'Wave percentages over 3-week micro: 50%, 55%, 60%. Then increase by band tension or 5%.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: '10×2', intensityDirective: '55–65% 1RM, maximum bar speed, EMOM', restSeconds: 60, notes: 'Every rep should be explosive. Stop if bar speed slows.' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HINGE, setScheme: '4×5', intensityDirective: '70% 1RM', restSeconds: 120 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '4×10–12', intensityDirective: 'RPE 7', restSeconds: 60 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.CORE, setScheme: '3×10', intensityDirective: 'RPE 7', restSeconds: 60 },
    ],
    tags: ['power', 'speed', 'dynamic-effort', 'conjugate', 'explosive'],
  },

  // ===== PEAKING =====

  {
    id: 'heavy_singles',
    name: 'Heavy Singles & Doubles',
    description: 'Work up to 1–2 reps at 92–100% 1RM. Low volume, maximum neural drive. For testing or competition prep.',
    phase: TrainingPhase.PEAKING,
    category: ArchetypeCategory.PEAKING,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: 'Work to heavy 1–2',
    intensityRange: { min: 90, max: 100 },
    rpeRange: { min: 9, max: 10 },
    restRange: { min: 240, max: 420 },
    totalSetsRange: { min: 8, max: 14 },
    progressionModel: 'Guided by readiness. Hit opener (90%), second (95%), attempt (100%+). Only attempt PRs when fresh.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: 'Ramp: 3→2→1→1→1', intensityDirective: '70% → 80% → 90% → 95% → 100%+ 1RM', restSeconds: 300, notes: 'Full rest between heavy singles. Prioritize technique.' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×3', intensityDirective: '80% 1RM', restSeconds: 180, notes: 'Keep volume low — save energy for primary' },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×8', intensityDirective: 'RPE 6', restSeconds: 90 },
    ],
    tags: ['peaking', 'max-effort', 'singles', 'competition-prep', 'neural'],
  },

  // ===== DELOAD =====

  {
    id: 'deload_light',
    name: 'Deload — Light Movement',
    description: 'Maintain movement patterns at 50–60% 1RM. Cut volume 40–50%. Focus on technique, blood flow, and recovery.',
    phase: TrainingPhase.DELOAD,
    category: ArchetypeCategory.DELOAD,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER, SplitType.LOWER, SplitType.PUSH, SplitType.PULL, SplitType.LEGS],
    suitableExperience: [ExperienceLevel.BEGINNER, ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '3×5 light',
    intensityRange: { min: 45, max: 60 },
    rpeRange: { min: 4, max: 6 },
    restRange: { min: 60, max: 120 },
    totalSetsRange: { min: 8, max: 14 },
    progressionModel: 'No progression. Maintenance only. Focus on movement quality and recovery.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: '3×5', intensityDirective: '50–60% 1RM, perfect technique', restSeconds: 120 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×5', intensityDirective: '50–60% 1RM', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '2×10', intensityDirective: 'RPE 5', restSeconds: 60 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.CORE, setScheme: '2×10', intensityDirective: 'RPE 5', restSeconds: 60 },
    ],
    tags: ['deload', 'recovery', 'light', 'technique'],
  },

  // ===== MORE STRENGTH =====

  {
    id: 'pyramid',
    name: 'Pyramid Sets',
    description: 'Ascending pyramid: increase weight, decrease reps each set. e.g., 12→10→8→6→4. Optional descending pyramid on the way back down.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.UNDULATING,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.PUSH, SplitType.PULL],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '12/10/8/6/4',
    intensityRange: { min: 60, max: 90 },
    rpeRange: { min: 7, max: 9.5 },
    restRange: { min: 90, max: 240 },
    totalSetsRange: { min: 14, max: 22 },
    progressionModel: 'When top single/double improves, increase all working weights by 5 lbs.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '12 → 10 → 8 → 6 → 4', intensityDirective: '60% → 70% → 75% → 82% → 88% 1RM', restSeconds: 180 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×10–12', intensityDirective: 'RPE 7–8', restSeconds: 90 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '3×12–15', intensityDirective: 'RPE 7', restSeconds: 60 },
    ],
    tags: ['pyramid', 'strength', 'undulating', 'classic'],
  },

  {
    id: 'ramp_to_top',
    name: 'Ramp to Top Set + Back-offs',
    description: 'Progressive warm-up ramp to one heavy top set (RPE 8–9), then drop 10–15% for 3–4 back-off sets. Combines intensity and volume.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.INTENSITY,
    suitableSplits: [SplitType.UPPER, SplitType.LOWER, SplitType.FULL_BODY],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: 'Ramp → top set → back-offs',
    intensityRange: { min: 65, max: 92 },
    rpeRange: { min: 6, max: 9 },
    restRange: { min: 120, max: 300 },
    totalSetsRange: { min: 14, max: 20 },
    progressionModel: 'Increase top set weight when it moves at RPE 8 or below. Back-offs auto-adjust.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.SQUAT, setScheme: 'Ramp: 5@65%, 3@75%, 1×3–5 @88–92% → 3×5 @78–82%', intensityDirective: 'Top set RPE 8.5, back-offs RPE 7', restSeconds: 240 },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HINGE, setScheme: '3×8', intensityDirective: 'RPE 7', restSeconds: 120 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '3×10–12', intensityDirective: 'RPE 7', restSeconds: 60 },
    ],
    tags: ['strength', 'top-set', 'back-off', 'RPE-driven'],
  },

  // ===== MORE HYPERTROPHY =====

  {
    id: 'superset_antagonist',
    name: 'Antagonist Superset',
    description: 'Pair opposing muscle groups (push/pull, quad/ham) with minimal rest between pairs. Doubles work density and saves time.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.HYPERTROPHY,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER],
    suitableExperience: [ExperienceLevel.BEGINNER, ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '4×8–12 supersets',
    intensityRange: { min: 65, max: 75 },
    rpeRange: { min: 7, max: 9 },
    restRange: { min: 30, max: 90 },
    totalSetsRange: { min: 16, max: 24 },
    progressionModel: 'Double progression on each exercise within the pair.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '4×8–10', intensityDirective: '70–75% 1RM', restSeconds: 30, supersetGroup: 'A' },
      { order: 2, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '4×8–10', intensityDirective: '70–75% 1RM', restSeconds: 90, supersetGroup: 'A' },
      { order: 3, role: 'secondary', movementPattern: MovementPattern.VERTICAL_PUSH, setScheme: '3×10–12', intensityDirective: 'RPE 8', restSeconds: 30, supersetGroup: 'B' },
      { order: 4, role: 'secondary', movementPattern: MovementPattern.VERTICAL_PULL, setScheme: '3×10–12', intensityDirective: 'RPE 8', restSeconds: 90, supersetGroup: 'B' },
      { order: 5, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×12–15', intensityDirective: 'RPE 7', restSeconds: 30, supersetGroup: 'C' },
      { order: 6, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '2×12–15', intensityDirective: 'RPE 7', restSeconds: 60, supersetGroup: 'C' },
    ],
    tags: ['hypertrophy', 'superset', 'time-efficient', 'antagonist'],
  },

  {
    id: 'giant_sets',
    name: 'Giant Sets (4-Exercise Circuit)',
    description: '4 exercises for the same muscle group performed back-to-back with no rest between. Maximum metabolic stress and pump.',
    phase: TrainingPhase.HYPERTROPHY,
    category: ArchetypeCategory.VOLUME,
    suitableSplits: [SplitType.PUSH, SplitType.PULL, SplitType.LEGS],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: '3 rounds × 4 exercises',
    intensityRange: { min: 55, max: 70 },
    rpeRange: { min: 8, max: 10 },
    restRange: { min: 0, max: 180 },
    totalSetsRange: { min: 12, max: 20 },
    progressionModel: 'When all target reps completed, increase weight on compound movements by 5 lbs.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×10', intensityDirective: '65% 1RM', restSeconds: 0, supersetGroup: 'A', notes: 'No rest — go straight to next exercise' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.HORIZONTAL_PUSH, setScheme: '3×12', intensityDirective: 'RPE 8', restSeconds: 0, supersetGroup: 'A' },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.ISOLATION, setScheme: '3×15', intensityDirective: 'RPE 8', restSeconds: 0, supersetGroup: 'A' },
      { order: 4, role: 'finisher', movementPattern: MovementPattern.ISOLATION, setScheme: '3×20', intensityDirective: 'RPE 9, pump finisher', restSeconds: 180, supersetGroup: 'A', notes: 'Rest 3 min between full giant set rounds' },
    ],
    tags: ['hypertrophy', 'giant-set', 'metabolic', 'volume', 'pump'],
  },

  {
    id: 'emom_strength',
    name: 'EMOM Strength',
    description: 'Every Minute on the Minute: 1–3 reps of a compound lift at 80–85% with built-in rest. Accumulates volume while maintaining quality.',
    phase: TrainingPhase.STRENGTH,
    category: ArchetypeCategory.SPECIALTY,
    suitableSplits: [SplitType.FULL_BODY, SplitType.UPPER, SplitType.LOWER],
    suitableExperience: [ExperienceLevel.INTERMEDIATE, ExperienceLevel.ADVANCED],
    typicalSetScheme: 'EMOM 10–15 min',
    intensityRange: { min: 78, max: 87 },
    rpeRange: { min: 7, max: 8.5 },
    restRange: { min: 30, max: 45 },
    totalSetsRange: { min: 14, max: 22 },
    progressionModel: 'Extend EMOM duration by 1 min per week, or increase weight by 5 lbs.',
    structure: [
      { order: 1, role: 'primary', movementPattern: MovementPattern.HINGE, setScheme: 'EMOM 12 min: 2 reps', intensityDirective: '82% 1RM, rest remainder of minute', restSeconds: 40, notes: 'Every rep must be crisp. Stop EMOM if bar speed degrades.' },
      { order: 2, role: 'secondary', movementPattern: MovementPattern.VERTICAL_PUSH, setScheme: '4×6', intensityDirective: '75% 1RM', restSeconds: 120 },
      { order: 3, role: 'accessory', movementPattern: MovementPattern.HORIZONTAL_PULL, setScheme: '3×10', intensityDirective: 'RPE 7', restSeconds: 90 },
      { order: 4, role: 'accessory', movementPattern: MovementPattern.CORE, setScheme: '3×12', intensityDirective: 'RPE 7', restSeconds: 60 },
    ],
    tags: ['EMOM', 'strength', 'density', 'time-efficient'],
  },
];

// Helper: get archetypes by phase
export const getArchetypesByPhase = (phase: TrainingPhase): WorkoutArchetype[] =>
  WORKOUT_ARCHETYPES.filter(a => a.phase === phase);

// Helper: get archetypes suitable for a split
export const getArchetypesForSplit = (split: SplitType): WorkoutArchetype[] =>
  WORKOUT_ARCHETYPES.filter(a => a.suitableSplits.includes(split));

// Helper: select best archetype given user context
export const selectArchetype = (
  phase: TrainingPhase,
  split: SplitType,
  experience: ExperienceLevel,
  readiness: string,
): WorkoutArchetype | null => {
  const candidates = WORKOUT_ARCHETYPES.filter(a =>
    a.phase === phase &&
    a.suitableSplits.includes(split) &&
    a.suitableExperience.includes(experience)
  );

  if (candidates.length === 0) {
    // Fallback: match phase only
    const fallback = WORKOUT_ARCHETYPES.filter(a => a.phase === phase);
    return fallback[Math.floor(Math.random() * fallback.length)] || null;
  }

  // If low readiness, prefer lower-intensity archetypes
  if (readiness === 'Low') {
    const lowIntensity = candidates.filter(a => a.rpeRange.max <= 8);
    if (lowIntensity.length > 0) return lowIntensity[Math.floor(Math.random() * lowIntensity.length)];
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
};
