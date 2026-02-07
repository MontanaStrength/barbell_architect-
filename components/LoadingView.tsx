import React from 'react';
import { Dumbbell, Loader2 } from 'lucide-react';

export const LoadingView: React.FC<{ message?: string }> = ({ message }) => (
  <div className="min-h-screen flex flex-col items-center justify-center">
    <div className="relative mb-6">
      <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-600/30 flex items-center justify-center">
        <Dumbbell className="w-8 h-8 text-red-500" />
      </div>
      <Loader2 className="absolute -bottom-1 -right-1 w-6 h-6 text-red-500 animate-spin" />
    </div>
    <h2 className="text-xl font-bold text-white mb-2">Building Your Workout</h2>
    <p className="text-gray-500 text-sm">{message || 'AI is designing your program...'}</p>
    <div className="mt-6 flex space-x-1.5">
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} className="w-2 h-2 rounded-full bg-red-500/60 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </div>
  </div>
);
