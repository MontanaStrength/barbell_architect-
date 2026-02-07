import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Dumbbell, Filter } from 'lucide-react';
import { Exercise, MovementPattern, MuscleGroup, Equipment } from '../types';
import { EXERCISE_LIBRARY } from '../constants';

interface ExerciseLibraryViewProps {
  onBack: () => void;
}

export const ExerciseLibraryView: React.FC<ExerciseLibraryViewProps> = ({ onBack }) => {
  const [search, setSearch] = useState('');
  const [patternFilter, setPatternFilter] = useState<MovementPattern | ''>('');
  const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | ''>('');

  const filtered = useMemo(() => {
    return EXERCISE_LIBRARY.filter(ex => {
      if (search && !ex.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (patternFilter && ex.movementPattern !== patternFilter) return false;
      if (muscleFilter && !ex.primaryMuscles.includes(muscleFilter) && !ex.secondaryMuscles.includes(muscleFilter)) return false;
      return true;
    });
  }, [search, patternFilter, muscleFilter]);

  // Group by movement pattern
  const grouped = useMemo(() => {
    const map = new Map<string, Exercise[]>();
    for (const ex of filtered) {
      const key = ex.movementPattern;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(ex);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  const patternColors: Record<string, string> = {
    [MovementPattern.SQUAT]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    [MovementPattern.HINGE]: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    [MovementPattern.HORIZONTAL_PUSH]: 'bg-red-500/20 text-red-400 border-red-500/30',
    [MovementPattern.VERTICAL_PUSH]: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    [MovementPattern.HORIZONTAL_PULL]: 'bg-green-500/20 text-green-400 border-green-500/30',
    [MovementPattern.VERTICAL_PULL]: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    [MovementPattern.CARRY]: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    [MovementPattern.CORE]: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    [MovementPattern.ISOLATION]: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  };

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <Dumbbell className="w-5 h-5 mr-2 text-red-500" /> Exercise Library
        </h2>
        <div className="text-xs text-gray-500">{EXERCISE_LIBRARY.length} exercises</div>
      </div>

      {/* Filters */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search exercises..."
            className="w-full bg-[#141414] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-red-500 outline-none" />
        </div>
        <div className="flex space-x-2">
          <select value={patternFilter} onChange={e => setPatternFilter(e.target.value as any)}
            className="flex-1 bg-[#141414] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white outline-none">
            <option value="">All Patterns</option>
            {Object.values(MovementPattern).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <select value={muscleFilter} onChange={e => setMuscleFilter(e.target.value as any)}
            className="flex-1 bg-[#141414] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white outline-none">
            <option value="">All Muscles</option>
            {Object.values(MuscleGroup).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-6">
        {grouped.map(([pattern, exercises]) => (
          <div key={pattern}>
            <div className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-bold mb-3 ${patternColors[pattern] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
              {pattern}
            </div>
            <div className="space-y-1">
              {exercises.map(ex => (
                <div key={ex.id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-white">{ex.name}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {ex.primaryMuscles.map(m => (
                          <span key={m} className="text-[10px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded">{m}</span>
                        ))}
                        {ex.secondaryMuscles.map(m => (
                          <span key={m} className="text-[10px] bg-white/5 text-gray-500 px-1.5 py-0.5 rounded">{m}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {ex.equipment.map(eq => (
                        <span key={eq} className="text-[10px] bg-[#0a0a0a] border border-[#2a2a2a] text-gray-400 px-2 py-0.5 rounded">{eq}</span>
                      ))}
                    </div>
                  </div>
                  {ex.cues && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {ex.cues.map((cue, i) => (
                        <span key={i} className="text-[10px] text-gray-500 italic">💡 {cue}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
