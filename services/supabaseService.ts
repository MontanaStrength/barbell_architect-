import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../constants';
import { SavedWorkout, TrainingBlock, PersonalRecord } from '../types';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== AUTH =====

export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// ===== WORKOUTS =====

export const syncWorkoutToCloud = async (workout: SavedWorkout, userId: string) => {
  const { data, error } = await supabase
    .from('strength_workouts')
    .upsert({
      id: workout.id,
      user_id: userId,
      title: workout.title,
      archetype_id: workout.archetypeId,
      archetype_name: workout.archetypeName,
      phase: workout.phase,
      split: workout.split,
      timestamp: workout.timestamp,
      exercises: workout.exercises,
      total_volume: workout.totalVolume,
      total_sets: workout.totalSets,
      duration_min: workout.durationMin,
      notes: workout.notes ?? null,
      rating: workout.rating ?? null,
    });
  if (error) { console.error('Supabase workout sync error:', error); throw error; }
  return data;
};

export const fetchWorkoutsFromCloud = async (userId: string): Promise<SavedWorkout[]> => {
  const { data, error } = await supabase
    .from('strength_workouts')
    .select('*')
    .eq('user_id', userId)
    .order('timestamp', { ascending: false });
  if (error) { console.error('Supabase workout fetch error:', error); throw error; }
  return (data || []).map(row => ({
    id: row.id,
    title: row.title,
    archetypeId: row.archetype_id,
    archetypeName: row.archetype_name,
    phase: row.phase,
    split: row.split,
    timestamp: row.timestamp,
    exercises: row.exercises,
    totalVolume: row.total_volume,
    totalSets: row.total_sets,
    durationMin: row.duration_min,
    notes: row.notes ?? undefined,
    rating: row.rating ?? undefined,
  }));
};

export const deleteWorkoutFromCloud = async (id: string, userId: string) => {
  const { error } = await supabase.from('strength_workouts').delete().eq('id', id).eq('user_id', userId);
  if (error) { console.error('Supabase workout delete error:', error); throw error; }
};

// ===== TRAINING BLOCKS =====

export const syncTrainingBlockToCloud = async (block: TrainingBlock, userId: string) => {
  const { data, error } = await supabase
    .from('strength_training_blocks')
    .upsert({
      id: block.id,
      user_id: userId,
      name: block.name,
      start_date: block.startDate,
      phases: block.phases,
      goal_event: block.goalEvent ?? null,
      goal_date: block.goalDate ?? null,
      is_active: block.isActive,
    });
  if (error) { console.error('Supabase block sync error:', error); throw error; }
  return data;
};

export const fetchTrainingBlocksFromCloud = async (userId: string): Promise<TrainingBlock[]> => {
  const { data, error } = await supabase
    .from('strength_training_blocks')
    .select('*')
    .eq('user_id', userId)
    .order('start_date', { ascending: false });
  if (error) { console.error('Supabase block fetch error:', error); throw error; }
  return (data || []).map(row => ({
    id: row.id,
    name: row.name,
    startDate: row.start_date,
    phases: row.phases,
    goalEvent: row.goal_event ?? undefined,
    goalDate: row.goal_date ?? undefined,
    isActive: row.is_active,
  }));
};

export const deleteTrainingBlockFromCloud = async (id: string, userId: string) => {
  const { error } = await supabase.from('strength_training_blocks').delete().eq('id', id).eq('user_id', userId);
  if (error) { console.error('Supabase block delete error:', error); throw error; }
};

// ===== PERSONAL RECORDS =====

export const syncPRToCloud = async (pr: PersonalRecord, userId: string) => {
  const { data, error } = await supabase
    .from('personal_records')
    .upsert({
      id: pr.id,
      user_id: userId,
      exercise_id: pr.exerciseId,
      exercise_name: pr.exerciseName,
      weight: pr.weight,
      reps: pr.reps,
      estimated_1rm: pr.estimated1RM,
      date: pr.date,
      equipment: pr.equipment,
    });
  if (error) { console.error('Supabase PR sync error:', error); throw error; }
  return data;
};

export const fetchPRsFromCloud = async (userId: string): Promise<PersonalRecord[]> => {
  const { data, error } = await supabase
    .from('personal_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });
  if (error) { console.error('Supabase PR fetch error:', error); throw error; }
  return (data || []).map(row => ({
    id: row.id,
    exerciseId: row.exercise_id,
    exerciseName: row.exercise_name,
    weight: row.weight,
    reps: row.reps,
    estimated1RM: row.estimated_1rm,
    date: row.date,
    equipment: row.equipment,
  }));
};

export const deletePRFromCloud = async (id: string, userId: string) => {
  const { error } = await supabase.from('personal_records').delete().eq('id', id).eq('user_id', userId);
  if (error) { console.error('Supabase PR delete error:', error); throw error; }
};
