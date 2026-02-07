import React from 'react';
import {
  Dumbbell, Clock, Target, Layers, Play, ChevronDown, ChevronUp,
} from 'lucide-react';
import { GeneratedWorkout, SetType } from '../types';
import { phaseColor, phaseBgColor, formatWeight } from '../utils';

interface WorkoutCardProps {
  workout: GeneratedWorkout;
  onStartSession: () => void;
  onRegenerate: () => void;
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout, onStartSession, onRegenerate }) => {
  const [expanded, setExpanded] = React.useState<string | null>(null);

  return (
    <div className="animate-in slide-in-from-bottom-4 space-y-4">
      {/* Header */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div className={`px-3 py-1 rounded-lg border text-xs font-bold ${phaseBgColor(workout.phase)} ${phaseColor(workout.phase)}`}>
            {workout.phase}
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <Clock className="w-4 h-4 mr-1" /> ~{workout.estimatedDurationMin} min
          </div>
        </div>
        <h2 className="text-xl font-black text-white mb-1">{workout.title}</h2>
        <p className="text-gray-400 text-sm mb-3">{workout.description}</p>
        <div className="flex items-center text-xs text-gray-500">
          <Layers className="w-3.5 h-3.5 mr-1" />
          <span className="mr-3">{workout.archetypeName}</span>
          <Target className="w-3.5 h-3.5 mr-1" />
          <span>{workout.split}</span>
        </div>
      </div>

      {/* Warm-up Notes */}
      {workout.warmupNotes && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
          <p className="text-xs font-bold text-amber-400 uppercase mb-1">Warm-Up</p>
          <p className="text-sm text-gray-300">{workout.warmupNotes}</p>
        </div>
      )}

      {/* Exercise List */}
      <div className="space-y-2">
        {workout.exercises.map((ex, i) => {
          const isOpen = expanded === ex.exerciseId;
          const workingSets = ex.sets.filter(s => s.setType !== SetType.WARMUP);
          const setSummary = workingSets.length > 0
            ? `${workingSets.length}×${typeof workingSets[0].targetReps === 'number' ? workingSets[0].targetReps : workingSets[0].targetReps}`
            : '';

          return (
            <div key={`${ex.exerciseId}-${i}`} className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : ex.exerciseId)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-lg bg-red-600/20 flex items-center justify-center mr-3">
                    <span className="text-xs font-bold text-red-400">{ex.supersetGroup || (i + 1)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{ex.exerciseName}</p>
                    <p className="text-xs text-gray-500">{setSummary}{ex.notes ? ` • ${ex.notes}` : ''}</p>
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </button>
              {isOpen && (
                <div className="px-4 pb-4 space-y-1">
                  {ex.sets.map((set, si) => (
                    <div key={si} className={`flex items-center justify-between py-1.5 px-3 rounded-lg text-xs ${set.setType === SetType.WARMUP ? 'bg-white/5 text-gray-500' : 'bg-[#0a0a0a] text-white'}`}>
                      <span className="w-8">{set.setType === SetType.WARMUP ? 'W' : `S${set.setNumber}`}</span>
                      <span className="flex-1 text-center">
                        {typeof set.targetReps === 'string' ? set.targetReps : `${set.targetReps} reps`}
                      </span>
                      {set.targetPercent1RM && <span className="text-gray-400 mx-2">{set.targetPercent1RM}%</span>}
                      {set.targetWeight && <span className="text-gray-300 mx-2">{formatWeight(set.targetWeight)}</span>}
                      {set.targetRPE && <span className="text-orange-400 mx-2">RPE {set.targetRPE}</span>}
                      <span className="text-gray-500 w-12 text-right">{set.restSeconds}s</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Cooldown Notes */}
      {workout.cooldownNotes && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
          <p className="text-xs font-bold text-blue-400 uppercase mb-1">Cool-Down</p>
          <p className="text-sm text-gray-300">{workout.cooldownNotes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-3">
        <button onClick={onRegenerate}
          className="flex-1 py-3 border border-[#2a2a2a] text-gray-400 font-bold rounded-xl hover:border-gray-500 transition-colors">
          Regenerate
        </button>
        <button onClick={onStartSession}
          className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center transition-colors">
          <Play className="w-5 h-5 mr-2" /> Start Session
        </button>
      </div>
    </div>
  );
};
