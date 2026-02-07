import React, { useState } from 'react';
import {
  ArrowLeft, Zap, Clock, Dumbbell, Target, User, Heart,
  ChevronDown, ChevronUp, Settings,
} from 'lucide-react';
import {
  FormData, SplitType, TrainingPhase, ExperienceLevel,
  Equipment, MuscleGroup, ReadinessLevel,
} from '../types';
import { DEFAULT_EQUIPMENT } from '../constants';

interface WorkoutFormViewProps {
  formData: FormData;
  onFormChange: (data: FormData) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  onBack: () => void;
}

export const WorkoutFormView: React.FC<WorkoutFormViewProps> = ({
  formData, onFormChange, onGenerate, isGenerating, onBack,
}) => {
  const [showEquipment, setShowEquipment] = useState(false);
  const [showMuscles, setShowMuscles] = useState(false);

  const update = (patch: Partial<FormData>) => onFormChange({ ...formData, ...patch });

  const toggleEquipment = (eq: Equipment) => {
    const set = new Set(formData.availableEquipment);
    set.has(eq) ? set.delete(eq) : set.add(eq);
    update({ availableEquipment: Array.from(set) });
  };

  const toggleMuscle = (m: MuscleGroup) => {
    const set = new Set(formData.focusMuscles);
    set.has(m) ? set.delete(m) : set.add(m);
    update({ focusMuscles: Array.from(set) });
  };

  const readinessColors: Record<ReadinessLevel, string> = {
    [ReadinessLevel.LOW]: 'border-red-500 text-red-400',
    [ReadinessLevel.MEDIUM]: 'border-amber-500 text-amber-400',
    [ReadinessLevel.HIGH]: 'border-green-500 text-green-400',
  };

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <Settings className="w-5 h-5 mr-2 text-red-500" /> Build Workout
        </h2>
        <div className="w-16" />
      </div>

      {/* Split Type */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
          <Dumbbell className="w-3 h-3 inline mr-1" /> Split
        </label>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(SplitType).map(split => (
            <button key={split} onClick={() => update({ split })}
              className={`p-2.5 rounded-lg border text-sm font-medium transition-colors ${
                formData.split === split ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-[#2a2a2a] text-gray-400 hover:border-gray-500'
              }`}>{split}</button>
          ))}
        </div>
      </div>

      {/* Training Phase */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
          <Target className="w-3 h-3 inline mr-1" /> Phase
        </label>
        <div className="grid grid-cols-5 gap-2">
          {Object.values(TrainingPhase).map(phase => {
            const colors: Record<string, string> = {
              [TrainingPhase.HYPERTROPHY]: 'border-purple-500 bg-purple-500/10 text-purple-400',
              [TrainingPhase.STRENGTH]: 'border-blue-500 bg-blue-500/10 text-blue-400',
              [TrainingPhase.POWER]: 'border-amber-500 bg-amber-500/10 text-amber-400',
              [TrainingPhase.PEAKING]: 'border-red-500 bg-red-500/10 text-red-400',
              [TrainingPhase.DELOAD]: 'border-green-500 bg-green-500/10 text-green-400',
            };
            return (
              <button key={phase} onClick={() => update({ phase })}
                className={`p-2 rounded-lg border text-xs font-bold transition-colors ${
                  formData.phase === phase ? colors[phase] : 'border-[#2a2a2a] text-gray-500 hover:border-gray-500'
                }`}>{phase}</button>
            );
          })}
        </div>
      </div>

      {/* Experience */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
          <User className="w-3 h-3 inline mr-1" /> Experience
        </label>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(ExperienceLevel).map(exp => (
            <button key={exp} onClick={() => update({ experience: exp })}
              className={`p-2.5 rounded-lg border text-sm font-medium transition-colors ${
                formData.experience === exp ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-[#2a2a2a] text-gray-400 hover:border-gray-500'
              }`}>{exp}</button>
          ))}
        </div>
      </div>

      {/* Session Duration */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
          <Clock className="w-3 h-3 inline mr-1" /> Duration: {formData.duration} min
        </label>
        <input type="range" min={30} max={120} step={5} value={formData.duration}
          onChange={e => update({ duration: Number(e.target.value) })}
          className="w-full accent-red-600" />
        <div className="flex justify-between text-[10px] text-gray-600 mt-1">
          <span>30 min</span><span>60 min</span><span>90 min</span><span>120 min</span>
        </div>
      </div>

      {/* Readiness */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
          <Heart className="w-3 h-3 inline mr-1" /> Readiness
        </label>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(ReadinessLevel).map(r => (
            <button key={r} onClick={() => update({ readiness: r })}
              className={`p-2.5 rounded-lg border text-sm font-bold transition-colors ${
                formData.readiness === r ? readinessColors[r] + ' bg-opacity-10' : 'border-[#2a2a2a] text-gray-500 hover:border-gray-500'
              }`}>{r}</button>
          ))}
        </div>
      </div>

      {/* Equipment */}
      <div>
        <button onClick={() => setShowEquipment(!showEquipment)}
          className="flex items-center justify-between w-full text-xs font-bold text-gray-500 uppercase">
          <span>Equipment ({formData.availableEquipment.length})</span>
          {showEquipment ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showEquipment && (
          <div className="flex flex-wrap gap-2 mt-3">
            {Object.values(Equipment).map(eq => (
              <button key={eq} onClick={() => toggleEquipment(eq)}
                className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                  formData.availableEquipment.includes(eq) ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-[#2a2a2a] text-gray-500'
                }`}>{eq}</button>
            ))}
          </div>
        )}
      </div>

      {/* Focus Muscles */}
      <div>
        <button onClick={() => setShowMuscles(!showMuscles)}
          className="flex items-center justify-between w-full text-xs font-bold text-gray-500 uppercase">
          <span>Focus Muscles ({formData.focusMuscles.length})</span>
          {showMuscles ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showMuscles && (
          <div className="flex flex-wrap gap-2 mt-3">
            {Object.values(MuscleGroup).map(m => (
              <button key={m} onClick={() => toggleMuscle(m)}
                className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                  formData.focusMuscles.includes(m) ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-[#2a2a2a] text-gray-500'
                }`}>{m}</button>
            ))}
          </div>
        )}
      </div>

      {/* Generate */}
      <button onClick={onGenerate} disabled={isGenerating}
        className="w-full py-4 bg-red-600 text-white font-black rounded-xl text-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center">
        {isGenerating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
            Generating...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5 mr-2" />
            Generate Workout
          </>
        )}
      </button>
    </div>
  );
};
