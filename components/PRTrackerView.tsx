import React, { useState, useMemo } from 'react';
import { ArrowLeft, Trophy, TrendingUp, Filter } from 'lucide-react';
import { PersonalRecord } from '../types';
import { formatWeight } from '../utils';
import { EXERCISE_LIBRARY } from '../constants';

interface PRTrackerViewProps {
  personalRecords: PersonalRecord[];
  onBack: () => void;
}

export const PRTrackerView: React.FC<PRTrackerViewProps> = ({ personalRecords, onBack }) => {
  const [filterExercise, setFilterExercise] = useState('');

  // Group PRs by exercise, keep only best e1RM for each
  const prsByExercise = useMemo(() => {
    const map = new Map<string, PersonalRecord>();
    for (const pr of personalRecords) {
      const existing = map.get(pr.exerciseId);
      if (!existing || pr.estimated1RM > existing.estimated1RM) {
        map.set(pr.exerciseId, pr);
      }
    }
    return Array.from(map.values()).sort((a, b) => b.estimated1RM - a.estimated1RM);
  }, [personalRecords]);

  const filteredPRs = useMemo(() => {
    if (!filterExercise) return prsByExercise;
    return prsByExercise.filter(pr => pr.exerciseName.toLowerCase().includes(filterExercise.toLowerCase()));
  }, [prsByExercise, filterExercise]);

  // Big 3 totals
  const big3 = useMemo(() => {
    const squat = prsByExercise.find(pr => pr.exerciseId === 'back_squat');
    const bench = prsByExercise.find(pr => pr.exerciseId === 'bench_press');
    const deadlift = prsByExercise.find(pr => pr.exerciseId === 'deadlift');
    return {
      squat: squat?.estimated1RM || 0,
      bench: bench?.estimated1RM || 0,
      deadlift: deadlift?.estimated1RM || 0,
      total: (squat?.estimated1RM || 0) + (bench?.estimated1RM || 0) + (deadlift?.estimated1RM || 0),
    };
  }, [prsByExercise]);

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <Trophy className="w-5 h-5 mr-2 text-amber-400" /> PR Tracker
        </h2>
        <div className="w-16" />
      </div>

      {/* Big 3 */}
      <div className="bg-[#141414] border border-amber-500/20 rounded-2xl p-5">
        <h3 className="text-xs font-bold text-amber-400 uppercase mb-4">Estimated Big 3 Total</h3>
        <div className="text-center mb-4">
          <p className="text-4xl font-black text-white">{big3.total}<span className="text-lg text-gray-500 ml-2">lbs</span></p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{big3.squat || '—'}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Squat</p>
          </div>
          <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{big3.bench || '—'}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Bench</p>
          </div>
          <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{big3.deadlift || '—'}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Deadlift</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <input type="text" value={filterExercise} onChange={e => setFilterExercise(e.target.value)}
        placeholder="Filter by exercise..."
        className="w-full bg-[#141414] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-amber-500 outline-none" />

      {/* PR List */}
      <div className="space-y-2">
        {filteredPRs.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500">No PRs recorded yet. Complete workouts to track PRs!</p>
          </div>
        ) : (
          filteredPRs.map(pr => (
            <div key={pr.id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">{pr.exerciseName}</p>
                <p className="text-xs text-gray-500">{formatWeight(pr.weight)} × {pr.reps} rep{pr.reps > 1 ? 's' : ''} • {new Date(pr.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-amber-400">{pr.estimated1RM}</p>
                <p className="text-[10px] text-gray-500 uppercase">e1RM</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
