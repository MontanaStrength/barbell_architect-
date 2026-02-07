import { calculate1RM } from './constants';
import { LoggedExercise, PersonalRecord, Equipment } from './types';

// Calculate estimated 1RM from a logged exercise's best set
export const best1RMFromExercise = (exercise: LoggedExercise): number => {
  let best = 0;
  for (const set of exercise.sets) {
    if (set.weight > 0 && set.reps > 0) {
      const e1rm = calculate1RM(set.weight, set.reps);
      if (e1rm > best) best = e1rm;
    }
  }
  return best;
};

// Total volume for a logged exercise
export const exerciseVolume = (exercise: LoggedExercise): number =>
  exercise.sets.reduce((acc, s) => acc + s.weight * s.reps, 0);

// Format weight display
export const formatWeight = (lbs: number): string => {
  if (lbs === 0) return 'BW';
  return `${lbs} lbs`;
};

// Format duration
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

// Format large numbers
export const formatVolume = (vol: number): string => {
  if (vol >= 1000000) return `${(vol / 1000000).toFixed(1)}M`;
  if (vol >= 1000) return `${(vol / 1000).toFixed(1)}K`;
  return vol.toLocaleString();
};

// Check if a logged set is a PR
export const isSetPR = (
  exerciseId: string,
  weight: number,
  reps: number,
  existingPRs: PersonalRecord[],
): boolean => {
  const exercisePRs = existingPRs.filter(pr => pr.exerciseId === exerciseId);
  if (exercisePRs.length === 0) return true;
  const newE1RM = calculate1RM(weight, reps);
  const bestExisting = Math.max(...exercisePRs.map(pr => pr.estimated1RM));
  return newE1RM > bestExisting;
};

// RPE color
export const rpeColor = (rpe: number): string => {
  if (rpe <= 6) return 'text-green-400';
  if (rpe <= 7.5) return 'text-yellow-400';
  if (rpe <= 8.5) return 'text-orange-400';
  return 'text-red-400';
};

// Phase color
export const phaseColor = (phase: string): string => {
  switch (phase) {
    case 'Hypertrophy': return 'text-blue-400';
    case 'Strength': return 'text-orange-400';
    case 'Power': return 'text-yellow-400';
    case 'Peaking': return 'text-red-400';
    case 'Deload': return 'text-green-400';
    default: return 'text-gray-400';
  }
};

export const phaseBgColor = (phase: string): string => {
  switch (phase) {
    case 'Hypertrophy': return 'bg-blue-500/20 border-blue-500/50';
    case 'Strength': return 'bg-orange-500/20 border-orange-500/50';
    case 'Power': return 'bg-yellow-500/20 border-yellow-500/50';
    case 'Peaking': return 'bg-red-500/20 border-red-500/50';
    case 'Deload': return 'bg-green-500/20 border-green-500/50';
    default: return 'bg-gray-500/20 border-gray-500/50';
  }
};
