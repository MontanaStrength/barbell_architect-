import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  ArrowLeft, Check, ChevronDown, ChevronUp, Plus, Minus,
  Trophy, Timer, Save, Star, Dumbbell,
} from 'lucide-react';
import { GeneratedWorkout, LoggedExercise, LoggedSet, SavedWorkout, PersonalRecord, SetType } from '../types';
import { best1RMFromExercise, exerciseVolume, formatWeight, isSetPR, rpeColor } from '../utils';
import { calculate1RM } from '../constants';
import { audioManager } from '../utils/audioManager';

interface WorkoutSessionProps {
  workout: GeneratedWorkout;
  personalRecords: PersonalRecord[];
  onComplete: (saved: SavedWorkout, newPRs: PersonalRecord[]) => void;
  onCancel: () => void;
}

export const WorkoutSession: React.FC<WorkoutSessionProps> = ({
  workout, personalRecords, onComplete, onCancel,
}) => {
  const startTime = useRef(Date.now());
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [loggedExercises, setLoggedExercises] = useState<LoggedExercise[]>(
    workout.exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      exerciseName: ex.exerciseName,
      sets: [],
    }))
  );

  // Current set state
  const [weight, setWeight] = useState(0);
  const [reps, setReps] = useState(0);
  const [rpe, setRpe] = useState<number | undefined>(undefined);

  // Rest timer
  const [restSeconds, setRestSeconds] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const restInterval = useRef<NodeJS.Timeout | null>(null);

  const [newPRs, setNewPRs] = useState<PersonalRecord[]>([]);
  const [showComplete, setShowComplete] = useState(false);
  const [rating, setRating] = useState(3);
  const [notes, setNotes] = useState('');

  const currentEx = workout.exercises[currentExIndex];
  const currentLogged = loggedExercises[currentExIndex];
  const currentSetNumber = currentLogged.sets.length + 1;
  const workingSets = currentEx.sets.filter(s => s.setType !== SetType.WARMUP);
  const targetSet = currentEx.sets[currentLogged.sets.length];

  // Pre-fill weight/reps from target
  useEffect(() => {
    if (targetSet) {
      setWeight(targetSet.targetWeight || 0);
      setReps(typeof targetSet.targetReps === 'number' ? targetSet.targetReps : 1);
      setRpe(targetSet.targetRPE);
    }
  }, [currentExIndex, currentLogged.sets.length]);

  const startRest = useCallback((seconds: number) => {
    setRestSeconds(seconds);
    setIsResting(true);
    if (restInterval.current) clearInterval(restInterval.current);
    restInterval.current = setInterval(() => {
      setRestSeconds(prev => {
        if (prev <= 1) {
          clearInterval(restInterval.current!);
          setIsResting(false);
          audioManager.restDone();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const logSet = useCallback(() => {
    if (weight <= 0 || reps <= 0) return;

    const newSet: LoggedSet = {
      setNumber: currentSetNumber,
      weight,
      reps,
      rpe,
      isFailure: rpe !== undefined && rpe >= 10,
    };

    const updatedExercises = [...loggedExercises];
    updatedExercises[currentExIndex] = {
      ...currentLogged,
      sets: [...currentLogged.sets, newSet],
    };

    // Check for PR
    const e1rm = calculate1RM(weight, reps);
    if (isSetPR(currentEx.exerciseId, weight, reps, [...personalRecords, ...newPRs])) {
      audioManager.prAlert();
      const pr: PersonalRecord = {
        id: `pr_${Date.now()}`,
        exerciseId: currentEx.exerciseId,
        exerciseName: currentEx.exerciseName,
        weight,
        reps,
        estimated1RM: e1rm,
        date: Date.now(),
        equipment: 'Barbell' as any,
      };
      setNewPRs(prev => [...prev, pr]);
    } else {
      audioManager.setComplete();
    }

    // Update estimated 1RM
    const best = best1RMFromExercise({ ...updatedExercises[currentExIndex] });
    updatedExercises[currentExIndex].estimated1RM = best;

    setLoggedExercises(updatedExercises);

    // Start rest timer
    if (targetSet) {
      startRest(targetSet.restSeconds);
    }
  }, [weight, reps, rpe, currentExIndex, currentLogged, loggedExercises, currentEx, targetSet, personalRecords, newPRs, startRest]);

  const nextExercise = () => {
    if (currentExIndex < workout.exercises.length - 1) {
      setCurrentExIndex(currentExIndex + 1);
      setIsResting(false);
      if (restInterval.current) clearInterval(restInterval.current);
    } else {
      setShowComplete(true);
    }
  };

  const finishWorkout = () => {
    const durationMin = Math.round((Date.now() - startTime.current) / 60000);
    const totalVolume = loggedExercises.reduce((a, ex) => a + exerciseVolume(ex), 0);
    const totalSets = loggedExercises.reduce((a, ex) => a + ex.sets.length, 0);

    const saved: SavedWorkout = {
      id: `workout_${Date.now()}`,
      title: workout.title,
      archetypeId: workout.archetypeId,
      archetypeName: workout.archetypeName,
      phase: workout.phase,
      split: workout.split,
      timestamp: Date.now(),
      exercises: loggedExercises,
      totalVolume,
      totalSets,
      durationMin,
      notes: notes || undefined,
      rating,
    };

    audioManager.workoutComplete();
    onComplete(saved, newPRs);
  };

  // Completion screen
  if (showComplete) {
    const totalVolume = loggedExercises.reduce((a, ex) => a + exerciseVolume(ex), 0);
    const totalSets = loggedExercises.reduce((a, ex) => a + ex.sets.length, 0);
    const duration = Math.round((Date.now() - startTime.current) / 60000);

    return (
      <div className="animate-in space-y-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-black text-white">Workout Complete!</h2>
          <p className="text-gray-500 mt-1">{workout.title}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 text-center">
            <p className="text-2xl font-black text-red-400">{totalSets}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Sets</p>
          </div>
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 text-center">
            <p className="text-2xl font-black text-white">{(totalVolume / 1000).toFixed(1)}K</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Volume (lbs)</p>
          </div>
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 text-center">
            <p className="text-2xl font-black text-gray-300">{duration}m</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Duration</p>
          </div>
        </div>

        {newPRs.length > 0 && (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <p className="text-xs font-bold text-amber-400 uppercase mb-2">🏆 New PRs!</p>
            {newPRs.map(pr => (
              <div key={pr.id} className="flex items-center justify-between py-1">
                <span className="text-sm text-white">{pr.exerciseName}</span>
                <span className="text-sm text-amber-400 font-bold">{pr.weight} × {pr.reps} (e1RM: {pr.estimated1RM})</span>
              </div>
            ))}
          </div>
        )}

        {/* Rating */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Rate This Workout</label>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} onClick={() => setRating(n)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${n <= rating ? 'bg-red-600 text-white' : 'bg-[#141414] border border-[#2a2a2a] text-gray-500'}`}>
                <Star className="w-5 h-5" fill={n <= rating ? 'white' : 'none'} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Notes (optional)</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-3 text-white text-sm placeholder-gray-600 focus:ring-1 focus:ring-red-500 outline-none"
            placeholder="How did it feel?" rows={3} />
        </div>

        <button onClick={finishWorkout}
          className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center transition-colors">
          <Save className="w-5 h-5 mr-2" /> Save Workout
        </button>
      </div>
    );
  }

  // Active session
  return (
    <div className="animate-in space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Cancel
        </button>
        <div className="text-center">
          <p className="text-xs text-gray-500 uppercase font-bold">Exercise {currentExIndex + 1} of {workout.exercises.length}</p>
        </div>
        <button onClick={() => setShowComplete(true)} className="text-red-400 text-sm font-bold hover:text-red-300">
          Finish
        </button>
      </div>

      {/* Progress */}
      <div className="h-1 bg-[#141414] rounded-full overflow-hidden">
        <div className="h-full bg-red-600 transition-all rounded-full" style={{ width: `${((currentExIndex) / workout.exercises.length) * 100}%` }} />
      </div>

      {/* Current Exercise */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center mr-3">
            <Dumbbell className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{currentEx.exerciseName}</h3>
            <p className="text-xs text-gray-500">
              Set {currentSetNumber} of {currentEx.sets.length}
              {targetSet && ` • Target: ${typeof targetSet.targetReps === 'string' ? targetSet.targetReps : `${targetSet.targetReps} reps`}`}
              {targetSet?.targetPercent1RM && ` @ ${targetSet.targetPercent1RM}%`}
            </p>
          </div>
        </div>

        {/* Rest Timer */}
        {isResting && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-4 text-center">
            <Timer className="w-6 h-6 text-blue-400 mx-auto mb-1" />
            <p className="text-3xl font-black text-blue-400">{Math.floor(restSeconds / 60)}:{(restSeconds % 60).toString().padStart(2, '0')}</p>
            <p className="text-xs text-gray-500">Rest</p>
            <button onClick={() => { setIsResting(false); if (restInterval.current) clearInterval(restInterval.current); }}
              className="mt-2 text-xs text-blue-400 hover:text-blue-300">Skip Rest</button>
          </div>
        )}

        {/* Input Row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Weight (lbs)</label>
            <div className="flex items-center">
              <button onClick={() => setWeight(w => Math.max(0, w - 5))} className="p-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-l-lg text-gray-400 hover:text-white">
                <Minus className="w-3 h-3" />
              </button>
              <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))}
                className="w-full bg-[#0a0a0a] border-y border-[#2a2a2a] py-2 text-center text-white font-bold outline-none" />
              <button onClick={() => setWeight(w => w + 5)} className="p-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-r-lg text-gray-400 hover:text-white">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Reps</label>
            <div className="flex items-center">
              <button onClick={() => setReps(r => Math.max(0, r - 1))} className="p-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-l-lg text-gray-400 hover:text-white">
                <Minus className="w-3 h-3" />
              </button>
              <input type="number" value={reps} onChange={e => setReps(Number(e.target.value))}
                className="w-full bg-[#0a0a0a] border-y border-[#2a2a2a] py-2 text-center text-white font-bold outline-none" />
              <button onClick={() => setReps(r => r + 1)} className="p-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-r-lg text-gray-400 hover:text-white">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">RPE</label>
            <select value={rpe ?? ''} onChange={e => setRpe(e.target.value ? Number(e.target.value) : undefined)}
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg py-2.5 text-center text-white font-bold outline-none">
              <option value="">—</option>
              {[6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Log Set Button */}
        <button onClick={logSet} disabled={weight <= 0 || reps <= 0}
          className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center transition-colors disabled:opacity-40">
          <Check className="w-5 h-5 mr-2" /> Log Set
        </button>
      </div>

      {/* Logged Sets */}
      {currentLogged.sets.length > 0 && (
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Logged Sets</p>
          <div className="space-y-1">
            {currentLogged.sets.map((s, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 px-3 bg-[#0a0a0a] rounded-lg text-sm">
                <span className="text-gray-500 w-8">S{s.setNumber}</span>
                <span className="text-white font-bold">{formatWeight(s.weight)}</span>
                <span className="text-white">× {s.reps}</span>
                {s.rpe && <span className={`font-bold ${rpeColor(s.rpe)}`}>RPE {s.rpe}</span>}
                <span className="text-gray-500 text-xs">e1RM: {calculate1RM(s.weight, s.reps)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exercise Navigation */}
      <div className="flex space-x-3">
        {currentExIndex > 0 && (
          <button onClick={() => setCurrentExIndex(i => i - 1)}
            className="flex-1 py-3 border border-[#2a2a2a] text-gray-400 font-bold rounded-xl hover:border-gray-500 transition-colors">
            Previous
          </button>
        )}
        <button onClick={nextExercise}
          className="flex-1 py-3 bg-[#141414] border border-red-600/30 text-red-400 font-bold rounded-xl hover:bg-red-600/10 transition-colors">
          {currentExIndex < workout.exercises.length - 1 ? 'Next Exercise →' : 'Finish Workout'}
        </button>
      </div>
    </div>
  );
};
