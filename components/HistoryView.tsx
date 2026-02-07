import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Trophy, Calendar, Filter, Dumbbell, BarChart3 } from 'lucide-react';
import { SavedWorkout, TrainingPhase } from '../types';
import { formatVolume, formatDuration, phaseColor, phaseBgColor } from '../utils';

interface HistoryViewProps {
  history: SavedWorkout[];
  onBack: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onBack }) => {
  const [search, setSearch] = useState('');
  const [phaseFilter, setPhaseFilter] = useState<TrainingPhase | ''>('');

  const filtered = useMemo(() => {
    return history.filter(w => {
      if (search && !w.title.toLowerCase().includes(search.toLowerCase()) &&
          !w.archetypeName.toLowerCase().includes(search.toLowerCase())) return false;
      if (phaseFilter && w.phase !== phaseFilter) return false;
      return true;
    });
  }, [history, search, phaseFilter]);

  // Aggregate stats
  const stats = useMemo(() => ({
    total: history.length,
    volume: history.reduce((a, w) => a + w.totalVolume, 0),
    sets: history.reduce((a, w) => a + w.totalSets, 0),
    hours: Math.round(history.reduce((a, w) => a + w.durationMin, 0) / 60),
  }), [history]);

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-red-500" /> Workout History
        </h2>
        <div className="w-16" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
          <p className="text-xl font-black text-white">{stats.total}</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Workouts</p>
        </div>
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
          <p className="text-xl font-black text-red-400">{formatVolume(stats.volume)}</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Total Vol</p>
        </div>
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
          <p className="text-xl font-black text-orange-400">{formatVolume(stats.sets)}</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Total Sets</p>
        </div>
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
          <p className="text-xl font-black text-gray-300">{stats.hours}h</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Hours</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search workouts..."
            className="w-full bg-[#141414] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-red-500 outline-none" />
        </div>
        <select value={phaseFilter} onChange={e => setPhaseFilter(e.target.value as any)}
          className="bg-[#141414] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white outline-none">
          <option value="">All Phases</option>
          {Object.values(TrainingPhase).map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Workout List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Dumbbell className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500">{history.length === 0 ? 'No workouts yet. Generate one!' : 'No matching workouts.'}</p>
          </div>
        ) : (
          filtered.map(w => (
            <div key={w.id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-bold text-white">{w.title}</p>
                  <p className="text-xs text-gray-500">{w.archetypeName} • {w.split}</p>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${phaseBgColor(w.phase)} ${phaseColor(w.phase)}`}>
                  {w.phase}
                </div>
              </div>
              <div className="flex items-center text-xs text-gray-500 space-x-4">
                <span><Calendar className="w-3 h-3 inline mr-1" />{new Date(w.timestamp).toLocaleDateString()}</span>
                <span className="text-red-400 font-medium">{formatVolume(w.totalVolume)} lbs</span>
                <span>{w.totalSets} sets</span>
                <span>{formatDuration(w.durationMin)}</span>
                {w.rating && (
                  <span className="text-amber-400">{'★'.repeat(w.rating)}{'☆'.repeat(5 - w.rating)}</span>
                )}
              </div>
              {/* Exercise summary */}
              <div className="mt-2 flex flex-wrap gap-1">
                {w.exercises.slice(0, 4).map((ex, i) => (
                  <span key={i} className="text-[10px] bg-[#0a0a0a] border border-[#2a2a2a] px-2 py-0.5 rounded text-gray-400">
                    {ex.exerciseName} ({ex.sets.length}s)
                  </span>
                ))}
                {w.exercises.length > 4 && (
                  <span className="text-[10px] text-gray-500">+{w.exercises.length - 4} more</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
