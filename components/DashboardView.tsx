import React, { useMemo } from 'react';
import {
  Dumbbell, TrendingUp, Calendar, Trophy, Target, Flame,
  ArrowRight, BarChart3,
} from 'lucide-react';
import { SavedWorkout, PersonalRecord, TrainingBlock, TrainingPhase } from '../types';
import { formatVolume, formatDuration, phaseColor, phaseBgColor } from '../utils';

interface DashboardViewProps {
  history: SavedWorkout[];
  personalRecords: PersonalRecord[];
  trainingBlocks: TrainingBlock[];
  onNavigate: (view: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  history, personalRecords, trainingBlocks, onNavigate,
}) => {
  const activeBlock = useMemo(() => trainingBlocks.find(b => b.isActive), [trainingBlocks]);

  // Current phase info
  const currentPhase = useMemo(() => {
    if (!activeBlock) return null;
    const daysSinceStart = Math.floor((Date.now() - activeBlock.startDate) / (1000 * 60 * 60 * 24));
    let weekNumber = Math.floor(daysSinceStart / 7) + 1;
    let accumulatedWeeks = 0;
    for (const phase of activeBlock.phases) {
      accumulatedWeeks += phase.weekCount;
      if (weekNumber <= accumulatedWeeks) {
        return { ...phase, weekInPhase: weekNumber - (accumulatedWeeks - phase.weekCount), overallWeek: weekNumber, totalWeeks: activeBlock.phases.reduce((a, p) => a + p.weekCount, 0) };
      }
    }
    return null;
  }, [activeBlock]);

  // This week stats
  const weekStats = useMemo(() => {
    const startOfWeek = Date.now() - (new Date().getDay() * 86400000);
    const weekWorkouts = history.filter(w => w.timestamp >= startOfWeek);
    return {
      count: weekWorkouts.length,
      volume: weekWorkouts.reduce((a, w) => a + w.totalVolume, 0),
      sets: weekWorkouts.reduce((a, w) => a + w.totalSets, 0),
      minutes: weekWorkouts.reduce((a, w) => a + w.durationMin, 0),
    };
  }, [history]);

  // Recent PRs (last 30 days)
  const recentPRs = useMemo(() => {
    const thirtyDaysAgo = Date.now() - 30 * 86400000;
    return personalRecords.filter(pr => pr.date >= thirtyDaysAgo).slice(0, 5);
  }, [personalRecords]);

  // Streak
  const streak = useMemo(() => {
    if (history.length === 0) return 0;
    let count = 0;
    const today = new Date();
    for (let i = 0; i < 60; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      const hasWorkout = history.some(w => new Date(w.timestamp).toISOString().split('T')[0] === dateStr);
      if (hasWorkout) count++;
      else if (i > 0) break;
    }
    return count;
  }, [history]);

  return (
    <div className="animate-in space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">Dashboard</h2>
          <p className="text-gray-500 text-sm mt-1">Your strength at a glance</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="bg-red-600/20 border border-red-600/30 rounded-lg px-3 py-1.5 flex items-center">
            <Flame className="w-4 h-4 text-red-500 mr-1.5" />
            <span className="text-red-400 font-bold text-sm">{streak} day streak</span>
          </div>
        </div>
      </div>

      {/* Active Block Banner */}
      {activeBlock && currentPhase && (
        <div className={`border rounded-2xl p-4 cursor-pointer hover:opacity-90 transition-opacity ${phaseBgColor(currentPhase.phase)}`}
          onClick={() => onNavigate('training-blocks')}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Active Block</p>
              <p className="text-lg font-bold text-white">{activeBlock.name}</p>
              <p className={`text-sm font-medium ${phaseColor(currentPhase.phase)}`}>
                {currentPhase.phase} Phase — Week {currentPhase.weekInPhase} of {currentPhase.weekCount}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-500" />
          </div>
          <div className="mt-3 h-1.5 bg-black/30 rounded-full overflow-hidden">
            <div className="h-full bg-white/30 rounded-full transition-all" style={{ width: `${((currentPhase as any).overallWeek / (currentPhase as any).totalWeeks) * 100}%` }} />
          </div>
        </div>
      )}

      {!activeBlock && (
        <div className="bg-[#141414] border border-dashed border-[#2a2a2a] rounded-2xl p-6 text-center cursor-pointer hover:border-red-500/30 transition-colors"
          onClick={() => onNavigate('training-blocks')}>
          <Calendar className="w-10 h-10 text-gray-600 mx-auto mb-3" />
          <p className="text-white font-bold">No Active Training Block</p>
          <p className="text-gray-500 text-sm mt-1">Start a periodized program →</p>
        </div>
      )}

      {/* This Week Stats */}
      <div>
        <h3 className="text-xs font-bold text-gray-500 uppercase mb-3">This Week</h3>
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-white">{weekStats.count}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Sessions</p>
          </div>
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-red-400">{formatVolume(weekStats.volume)}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Volume</p>
          </div>
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-orange-400">{weekStats.sets}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Sets</p>
          </div>
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-gray-300">{formatDuration(weekStats.minutes)}</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Time</p>
          </div>
        </div>
      </div>

      {/* Recent PRs */}
      {recentPRs.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase">Recent PRs</h3>
            <button onClick={() => onNavigate('pr-tracker')} className="text-xs text-red-400 hover:text-red-300">View All →</button>
          </div>
          <div className="space-y-2">
            {recentPRs.map(pr => (
              <div key={pr.id} className="bg-[#141414] border border-amber-500/20 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">{pr.exerciseName}</p>
                  <p className="text-xs text-gray-500">{pr.weight} lbs × {pr.reps} rep{pr.reps > 1 ? 's' : ''}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-amber-400">e1RM: {pr.estimated1RM}</p>
                  <p className="text-[10px] text-gray-500">{new Date(pr.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h3 className="text-xs font-bold text-gray-500 uppercase mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => onNavigate('create')}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors">
            <Dumbbell className="w-5 h-5 mr-2" /> Generate Workout
          </button>
          <button onClick={() => onNavigate('history')}
            className="bg-[#141414] border border-[#2a2a2a] hover:border-red-500/30 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors">
            <BarChart3 className="w-5 h-5 mr-2" /> View History
          </button>
          <button onClick={() => onNavigate('pr-tracker')}
            className="bg-[#141414] border border-[#2a2a2a] hover:border-amber-500/30 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors">
            <Trophy className="w-5 h-5 mr-2" /> PR Tracker
          </button>
          <button onClick={() => onNavigate('exercise-library')}
            className="bg-[#141414] border border-[#2a2a2a] hover:border-[#2a2a2a] text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors">
            <Target className="w-5 h-5 mr-2" /> Exercises
          </button>
        </div>
      </div>
    </div>
  );
};
