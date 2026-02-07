import React, { useState, useMemo } from 'react';
import {
  ArrowLeft, Calendar, Target, Plus, Trash2, Play, Check,
  Zap, Mountain, Waves, Coffee, Activity,
} from 'lucide-react';
import { TrainingBlock, TrainingBlockPhase, TrainingPhase, PERIODIZATION_TEMPLATES, SavedWorkout } from '../types';
import { phaseBgColor, phaseColor } from '../utils';

interface TrainingBlockViewProps {
  blocks: TrainingBlock[];
  history: SavedWorkout[];
  onBack: () => void;
  onCreateBlock: (block: TrainingBlock) => void;
  onDeleteBlock: (id: string) => void;
  onActivateBlock: (id: string) => void;
}

const PHASE_ICONS: Record<string, React.ReactNode> = {
  [TrainingPhase.HYPERTROPHY]: <Waves className="w-4 h-4" />,
  [TrainingPhase.STRENGTH]: <Mountain className="w-4 h-4" />,
  [TrainingPhase.POWER]: <Zap className="w-4 h-4" />,
  [TrainingPhase.PEAKING]: <Activity className="w-4 h-4" />,
  [TrainingPhase.DELOAD]: <Coffee className="w-4 h-4" />,
};

export const TrainingBlockView: React.FC<TrainingBlockViewProps> = ({
  blocks, history, onBack, onCreateBlock, onDeleteBlock, onActivateBlock,
}) => {
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('linear-8-week');
  const [blockName, setBlockName] = useState('');
  const [goalEvent, setGoalEvent] = useState('');
  const [goalDate, setGoalDate] = useState('');

  const activeBlock = useMemo(() => blocks.find(b => b.isActive), [blocks]);

  const currentPhaseInfo = useMemo(() => {
    if (!activeBlock) return null;
    const daysSinceStart = Math.floor((Date.now() - activeBlock.startDate) / (1000 * 60 * 60 * 24));
    let weekNumber = Math.floor(daysSinceStart / 7) + 1;
    let accumulatedWeeks = 0;
    for (let i = 0; i < activeBlock.phases.length; i++) {
      const phase = activeBlock.phases[i];
      accumulatedWeeks += phase.weekCount;
      if (weekNumber <= accumulatedWeeks) {
        return {
          phase: phase.phase, phaseIndex: i,
          weekInPhase: weekNumber - (accumulatedWeeks - phase.weekCount),
          totalWeeksInPhase: phase.weekCount, description: phase.description,
          overallWeek: weekNumber,
          totalWeeks: activeBlock.phases.reduce((a, p) => a + p.weekCount, 0),
        };
      }
    }
    return { phase: TrainingPhase.DELOAD, phaseIndex: -1, weekInPhase: 0, totalWeeksInPhase: 0, description: 'Block complete! Time to deload and reassess.', overallWeek: weekNumber, totalWeeks: activeBlock.phases.reduce((a, p) => a + p.weekCount, 0) };
  }, [activeBlock]);

  const weeklyProgress = useMemo(() => {
    const startOfWeek = Date.now() - (new Date().getDay() * 86400000);
    const weekWorkouts = history.filter(w => w.timestamp >= startOfWeek);
    return {
      count: weekWorkouts.length,
      volume: weekWorkouts.reduce((a, w) => a + w.totalVolume, 0),
      sets: weekWorkouts.reduce((a, w) => a + w.totalSets, 0),
    };
  }, [history]);

  const handleCreate = () => {
    const template = PERIODIZATION_TEMPLATES[selectedTemplate];
    if (!template) return;
    onCreateBlock({
      id: `block_${Date.now()}`,
      name: blockName || template.name,
      startDate: Date.now(),
      phases: template.phases,
      goalEvent: goalEvent || undefined,
      goalDate: goalDate ? new Date(goalDate).getTime() : undefined,
      isActive: true,
    });
    setShowCreate(false);
    setBlockName('');
    setGoalEvent('');
    setGoalDate('');
  };

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-red-500" /> Training Blocks
        </h2>
        <button onClick={() => setShowCreate(true)}
          className="flex items-center px-3 py-1.5 bg-red-600 text-white font-bold rounded-lg text-sm hover:bg-red-700 transition-colors">
          <Plus className="w-4 h-4 mr-1" /> New
        </button>
      </div>

      {/* Active Block */}
      {activeBlock && currentPhaseInfo && (
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{activeBlock.name}</h3>
              {activeBlock.goalEvent && (
                <p className="text-xs text-gray-500"><Target className="w-3 h-3 inline mr-1" />{activeBlock.goalEvent}</p>
              )}
            </div>
            <div className={`px-3 py-1 rounded-lg border text-sm font-bold ${phaseBgColor(currentPhaseInfo.phase)} ${phaseColor(currentPhaseInfo.phase)}`}>
              {PHASE_ICONS[currentPhaseInfo.phase]}
              <span className="ml-1">{currentPhaseInfo.phase}</span>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Week {currentPhaseInfo.overallWeek} of {currentPhaseInfo.totalWeeks}</span>
              <span>{currentPhaseInfo.weekInPhase}/{currentPhaseInfo.totalWeeksInPhase} in {currentPhaseInfo.phase}</span>
            </div>
            <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden flex">
              {activeBlock.phases.map((phase, i) => {
                const total = activeBlock.phases.reduce((a, p) => a + p.weekCount, 0);
                return (
                  <div key={i} className={`h-full transition-all ${i <= currentPhaseInfo.phaseIndex ? 'bg-red-600' : 'bg-[#2a2a2a]'}`}
                    style={{ width: `${(phase.weekCount / total) * 100}%` }} />
                );
              })}
            </div>
          </div>

          <div className="bg-[#0a0a0a] rounded-xl p-4 mb-4">
            <p className="text-sm text-gray-300">{currentPhaseInfo.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
              <p className="text-xl font-black text-red-400">{weeklyProgress.count}</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Sessions</p>
            </div>
            <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
              <p className="text-xl font-black text-white">{(weeklyProgress.volume / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Volume</p>
            </div>
            <div className="bg-[#0a0a0a] rounded-xl p-3 text-center">
              <p className="text-xl font-black text-orange-400">{weeklyProgress.sets}</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Sets</p>
            </div>
          </div>
        </div>
      )}

      {!activeBlock && (
        <div className="bg-[#141414] border border-dashed border-[#2a2a2a] rounded-2xl p-8 text-center">
          <Calendar className="w-10 h-10 text-gray-600 mx-auto mb-3" />
          <p className="text-white font-bold mb-2">No Active Block</p>
          <p className="text-gray-500 text-sm mb-4">Start a periodized program to optimize your gains.</p>
          <button onClick={() => setShowCreate(true)}
            className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors">
            Start a Block
          </button>
        </div>
      )}

      {/* Past Blocks */}
      {blocks.filter(b => !b.isActive).length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase mb-3">Past Blocks</h3>
          <div className="space-y-2">
            {blocks.filter(b => !b.isActive).map(block => (
              <div key={block.id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{block.name}</p>
                  <p className="text-xs text-gray-500">Started {new Date(block.startDate).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => onActivateBlock(block.id)} className="p-2 text-gray-500 hover:text-red-400 transition-colors"><Play className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteBlock(block.id)} className="p-2 text-gray-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-6">Create Training Block</h3>

            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Template</label>
              <div className="space-y-2">
                {Object.entries(PERIODIZATION_TEMPLATES).map(([key, template]) => (
                  <button key={key} onClick={() => setSelectedTemplate(key)}
                    className={`w-full p-3 rounded-lg border text-left transition-colors ${selectedTemplate === key ? 'border-red-500 bg-red-500/10' : 'border-[#2a2a2a] bg-[#0a0a0a] hover:border-gray-600'}`}>
                    <p className="font-bold text-white">{template.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {template.phases.reduce((a, p) => a + p.weekCount, 0)} weeks • {template.phases.map(p => p.phase).join(' → ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Block Name</label>
              <input type="text" value={blockName} onChange={e => setBlockName(e.target.value)}
                placeholder={PERIODIZATION_TEMPLATES[selectedTemplate]?.name}
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-3 text-white placeholder-gray-600 focus:ring-1 focus:ring-red-500 outline-none" />
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Goal Event</label>
              <input type="text" value={goalEvent} onChange={e => setGoalEvent(e.target.value)}
                placeholder="e.g., Powerlifting Meet, 500 lb Deadlift"
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-3 text-white placeholder-gray-600 focus:ring-1 focus:ring-red-500 outline-none" />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Target Date</label>
              <input type="date" value={goalDate} onChange={e => setGoalDate(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-3 text-white focus:ring-1 focus:ring-red-500 outline-none" />
            </div>

            <div className="flex space-x-3">
              <button onClick={() => setShowCreate(false)}
                className="flex-1 py-3 border border-[#2a2a2a] text-gray-400 font-bold rounded-lg hover:border-gray-500 transition-colors">Cancel</button>
              <button onClick={handleCreate}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center">
                <Check className="w-4 h-4 mr-2" /> Start Block
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
