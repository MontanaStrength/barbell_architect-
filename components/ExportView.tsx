import React from 'react';
import { ArrowLeft, Download, FileJson, FileText } from 'lucide-react';
import { SavedWorkout, PersonalRecord } from '../types';

interface ExportViewProps {
  history: SavedWorkout[];
  personalRecords: PersonalRecord[];
  onBack: () => void;
}

export const ExportView: React.FC<ExportViewProps> = ({ history, personalRecords, onBack }) => {
  const exportJSON = () => {
    const data = { workouts: history, personalRecords, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `barbell-architect-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const rows = [['Date', 'Workout', 'Archetype', 'Phase', 'Split', 'Exercise', 'Set', 'Weight', 'Reps', 'RPE', 'e1RM'].join(',')];
    for (const w of history) {
      for (const ex of w.exercises) {
        for (const s of ex.sets) {
          rows.push([
            new Date(w.timestamp).toLocaleDateString(),
            w.title, w.archetypeName, w.phase, w.split,
            ex.exerciseName, s.setNumber, s.weight, s.reps,
            s.rpe ?? '', ex.estimated1RM ?? '',
          ].join(','));
        }
      }
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `barbell-architect-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-in slide-in-from-right-4 space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-gray-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h2 className="text-xl font-bold text-white flex items-center">
          <Download className="w-5 h-5 mr-2 text-red-500" /> Export Data
        </h2>
        <div className="w-16" />
      </div>

      <div className="space-y-3">
        <button onClick={exportJSON}
          className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl p-5 flex items-center hover:border-red-500/30 transition-colors">
          <FileJson className="w-8 h-8 text-blue-400 mr-4" />
          <div className="text-left">
            <p className="text-white font-bold">Export as JSON</p>
            <p className="text-gray-500 text-sm">Full data including all workout details and PRs</p>
          </div>
        </button>
        <button onClick={exportCSV}
          className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl p-5 flex items-center hover:border-red-500/30 transition-colors">
          <FileText className="w-8 h-8 text-green-400 mr-4" />
          <div className="text-left">
            <p className="text-white font-bold">Export as CSV</p>
            <p className="text-gray-500 text-sm">Set-by-set log, compatible with Excel / Google Sheets</p>
          </div>
        </button>
      </div>

      <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
        <p className="text-xs text-gray-500">
          <strong className="text-gray-400">Data includes:</strong> {history.length} workouts, {personalRecords.length} PRs,{' '}
          {history.reduce((a, w) => a + w.exercises.reduce((b, ex) => b + ex.sets.length, 0), 0)} total logged sets.
        </p>
      </div>
    </div>
  );
};
