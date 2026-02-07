import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Dumbbell, LayoutDashboard, History, Trophy, Calendar,
  BookOpen, Download, Settings, LogOut, Zap, User as UserIcon,
} from 'lucide-react';
import {
  FormData, GeneratedWorkout, SavedWorkout, PersonalRecord,
  TrainingBlock, TrainingPhase, SplitType, ExperienceLevel,
  ReadinessLevel, WorkoutExercise,
} from './types';
import { EXERCISE_LIBRARY, SUPABASE_URL, SUPABASE_ANON_KEY, GEMINI_API_KEY, DEFAULT_EQUIPMENT } from './constants';
import { WORKOUT_ARCHETYPES, selectArchetype } from './services/workoutArchetypes';
import {
  supabase, signIn, signUp, signOut,
  syncWorkoutToCloud, fetchWorkoutsFromCloud,
  syncTrainingBlockToCloud, fetchTrainingBlocksFromCloud, deleteTrainingBlockFromCloud,
  syncPRToCloud, fetchPRsFromCloud,
} from './services/supabaseService';
import { generateWithGemini } from './services/geminiService';
import { generateWorkoutFromServer } from './server/generateWorkout';
import { best1RMFromExercise, exerciseVolume, isSetPR, formatWeight, formatVolume } from './utils';
import { audioManager } from './utils/audioManager';

import { AuthView } from './components/AuthView';
import { LoadingView } from './components/LoadingView';
import { DashboardView } from './components/DashboardView';
import { WorkoutCard } from './components/WorkoutCard';
import { WorkoutSession } from './components/WorkoutSession';
import { WorkoutFormView } from './components/WorkoutFormView';
import { HistoryView } from './components/HistoryView';
import { PRTrackerView } from './components/PRTrackerView';
import { TrainingBlockView } from './components/TrainingBlockView';
import { ExerciseLibraryView } from './components/ExerciseLibraryView';
import { ExportView } from './components/ExportView';

type ViewState = 'auth' | 'loading' | 'dashboard' | 'form' | 'workout' | 'session' | 'history' | 'prs' | 'blocks' | 'exercises' | 'export';

const LOCAL_KEYS = {
  history: 'barbell_history',
  prs: 'barbell_prs',
  blocks: 'barbell_blocks',
  formData: 'barbell_form',
};

const DEFAULT_FORM: FormData = {
  split: SplitType.FULL_BODY,
  phase: TrainingPhase.STRENGTH,
  experience: ExperienceLevel.INTERMEDIATE,
  availableEquipment: [...DEFAULT_EQUIPMENT],
  duration: 60,
  focusMuscles: [],
  readiness: ReadinessLevel.MEDIUM,
};

export default function App() {
  const [view, setView] = useState<ViewState>('loading');
  const [user, setUser] = useState<any>(null);
  const [history, setHistory] = useState<SavedWorkout[]>([]);
  const [personalRecords, setPersonalRecords] = useState<PersonalRecord[]>([]);
  const [blocks, setBlocks] = useState<TrainingBlock[]>([]);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM);
  const [generatedWorkout, setGeneratedWorkout] = useState<GeneratedWorkout | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  // ─── Load from localStorage on mount ─────────────────────────
  useEffect(() => {
    try {
      const h = localStorage.getItem(LOCAL_KEYS.history);
      if (h) setHistory(JSON.parse(h));
      const p = localStorage.getItem(LOCAL_KEYS.prs);
      if (p) setPersonalRecords(JSON.parse(p));
      const b = localStorage.getItem(LOCAL_KEYS.blocks);
      if (b) setBlocks(JSON.parse(b));
      const f = localStorage.getItem(LOCAL_KEYS.formData);
      if (f) setFormData({ ...DEFAULT_FORM, ...JSON.parse(f) });
    } catch {}
  }, []);

  // ─── Persist to localStorage on change ───────────────────────
  useEffect(() => { localStorage.setItem(LOCAL_KEYS.history, JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem(LOCAL_KEYS.prs, JSON.stringify(personalRecords)); }, [personalRecords]);
  useEffect(() => { localStorage.setItem(LOCAL_KEYS.blocks, JSON.stringify(blocks)); }, [blocks]);
  useEffect(() => { localStorage.setItem(LOCAL_KEYS.formData, JSON.stringify(formData)); }, [formData]);

  // ─── Supabase auth listener ──────────────────────────────────
  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setView('dashboard'); // Run without auth if no Supabase
      return;
    }
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        loadCloudData();
        setView('dashboard');
      } else {
        setUser(null);
        setView('auth');
      }
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(data.session.user);
        loadCloudData();
        setView('dashboard');
      } else {
        setView('auth');
      }
    });
    return () => { listener.subscription.unsubscribe(); };
  }, []);

  const loadCloudData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      if (!userId) return;
      const [cloudWorkouts, cloudBlocks, cloudPRs] = await Promise.all([
        fetchWorkoutsFromCloud(userId), fetchTrainingBlocksFromCloud(userId), fetchPRsFromCloud(userId),
      ]);
      if (cloudWorkouts.length) {
        setHistory(prev => {
          const ids = new Set(prev.map(w => w.id));
          const merged = [...prev, ...cloudWorkouts.filter(w => !ids.has(w.id))];
          merged.sort((a, b) => b.timestamp - a.timestamp);
          return merged;
        });
      }
      if (cloudBlocks.length) {
        setBlocks(prev => {
          const ids = new Set(prev.map(b => b.id));
          return [...prev, ...cloudBlocks.filter(b => !ids.has(b.id))];
        });
      }
      if (cloudPRs.length) {
        setPersonalRecords(prev => {
          const ids = new Set(prev.map(p => p.id));
          return [...prev, ...cloudPRs.filter(p => !ids.has(p.id))];
        });
      }
    } catch (e) { console.error('Cloud load failed:', e); }
  };

  // ─── Active block / current phase ───────────────────────────
  const activeBlock = useMemo(() => blocks.find(b => b.isActive), [blocks]);
  const currentPhase = useMemo(() => {
    if (!activeBlock) return formData.phase;
    const daysSinceStart = Math.floor((Date.now() - activeBlock.startDate) / 86400000);
    let week = Math.floor(daysSinceStart / 7) + 1;
    let acc = 0;
    for (const phase of activeBlock.phases) {
      acc += phase.weekCount;
      if (week <= acc) return phase.phase;
    }
    return TrainingPhase.DELOAD;
  }, [activeBlock, formData.phase]);

  // ─── AI Workout Generation ──────────────────────────────────
  const generateWorkout = useCallback(async () => {
    setIsGenerating(true);
    setError('');
    try {
      const effectivePhase = activeBlock ? currentPhase : formData.phase;
      const archetype = selectArchetype(effectivePhase, formData.split, formData.experience, formData.readiness);
      if (!archetype) throw new Error('No matching archetype found.');

      // Build context for AI
      const relevantExercises = EXERCISE_LIBRARY.filter(ex =>
        ex.equipment.some(eq => formData.availableEquipment.includes(eq))
      );

      // Get recent PRs for context
      const recentPRs = personalRecords.slice(0, 10);

      const prompt = buildWorkoutPrompt(archetype, formData, effectivePhase, relevantExercises, recentPRs);

      let rawResponse: string;
      try {
        rawResponse = await generateWorkoutFromServer(prompt);
      } catch {
        rawResponse = await generateWithGemini(prompt);
      }

      const workout = parseWorkoutResponse(rawResponse, archetype, effectivePhase, formData.split);
      setGeneratedWorkout(workout);
      setView('workout');
    } catch (e: any) {
      console.error('Generation error:', e);
      setError(e.message || 'Failed to generate workout.');
      // Fallback: generate a simple template workout
      const fallback = generateFallbackWorkout(formData, activeBlock ? currentPhase : formData.phase);
      setGeneratedWorkout(fallback);
      setView('workout');
    } finally {
      setIsGenerating(false);
    }
  }, [formData, activeBlock, currentPhase, personalRecords]);

  // ─── Save completed session ─────────────────────────────────
  const saveSession = useCallback((workout: SavedWorkout, newPRs: PersonalRecord[]) => {
    setHistory(prev => [workout, ...prev]);
    if (user) syncWorkoutToCloud(workout, user.id).catch(console.error);

    // Merge PRs from the session
    if (newPRs.length > 0) {
      setPersonalRecords(prev => {
        const updated = [...prev];
        for (const newPR of newPRs) {
          const existingIdx = updated.findIndex(pr => pr.exerciseId === newPR.exerciseId);
          if (existingIdx >= 0 && newPR.estimated1RM > updated[existingIdx].estimated1RM) {
            updated[existingIdx] = newPR;
          } else if (existingIdx < 0) {
            updated.push(newPR);
          }
        }
        return updated;
      });
      for (const pr of newPRs) {
        if (user) syncPRToCloud(pr, user.id).catch(console.error);
      }
    }

    setView('dashboard');
  }, [user]);

  // ─── Training Block handlers ────────────────────────────────
  const handleCreateBlock = useCallback((block: TrainingBlock) => {
    setBlocks(prev => [...prev.map(b => ({ ...b, isActive: false })), block]);
    if (user) syncTrainingBlockToCloud(block, user.id).catch(console.error);
  }, [user]);

  const handleDeleteBlock = useCallback((id: string) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
    if (user) deleteTrainingBlockFromCloud(id, user.id).catch(console.error);
  }, [user]);

  const handleActivateBlock = useCallback((id: string) => {
    setBlocks(prev => prev.map(b => ({ ...b, isActive: b.id === id })));
  }, []);

  // ─── Auth handlers ──────────────────────────────────────────
  const handleAuth = () => {
    // AuthView handles sign-in/up internally; this fires on success.
    // The onAuthStateChange listener will update state.
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setView('auth');
  };

  // ─── Navigation ─────────────────────────────────────────────
  const navItems: { view: ViewState; icon: React.ReactNode; label: string }[] = [
    { view: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Home' },
    { view: 'blocks', icon: <Calendar className="w-5 h-5" />, label: 'Blocks' },
    { view: 'form', icon: <Zap className="w-5 h-5" />, label: 'Build' },
    { view: 'history', icon: <History className="w-5 h-5" />, label: 'History' },
    { view: 'prs', icon: <Trophy className="w-5 h-5" />, label: 'PRs' },
  ];

  // ─── Render ─────────────────────────────────────────────────
  if (view === 'loading') return <LoadingView />;
  if (view === 'auth') return <AuthView onAuth={handleAuth} />;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Header */}
      <header className="bg-[#0f0f0f] border-b border-[#1a1a1a] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Dumbbell className="w-6 h-6 text-red-500 mr-2" />
          <h1 className="text-lg font-black tracking-tight">BARBELL<span className="text-red-500">ARCHITECT</span></h1>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => setView('exercises')} className="p-2 text-gray-500 hover:text-white transition-colors">
            <BookOpen className="w-5 h-5" />
          </button>
          <button onClick={() => setView('export')} className="p-2 text-gray-500 hover:text-white transition-colors">
            <Download className="w-5 h-5" />
          </button>
          {user && (
            <button onClick={handleSignOut} className="p-2 text-gray-500 hover:text-red-400 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 max-w-2xl mx-auto w-full">
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
            <button onClick={() => setError('')} className="ml-2 underline">Dismiss</button>
          </div>
        )}

        {view === 'dashboard' && (
          <DashboardView
            history={history}
            personalRecords={personalRecords}
            trainingBlocks={blocks}
            onNavigate={setView as any}
          />
        )}
        {view === 'form' && (
          <WorkoutFormView
            formData={formData}
            onFormChange={setFormData}
            onGenerate={generateWorkout}
            isGenerating={isGenerating}
            onBack={() => setView('dashboard')}
          />
        )}
        {view === 'workout' && generatedWorkout && (
          <WorkoutCard
            workout={generatedWorkout}
            onRegenerate={generateWorkout}
            onStartSession={() => setView('session')}
          />
        )}
        {view === 'session' && generatedWorkout && (
          <WorkoutSession
            workout={generatedWorkout}
            personalRecords={personalRecords}
            onComplete={saveSession}
            onCancel={() => setView('workout')}
          />
        )}
        {view === 'history' && (
          <HistoryView history={history} onBack={() => setView('dashboard')} />
        )}
        {view === 'prs' && (
          <PRTrackerView personalRecords={personalRecords} onBack={() => setView('dashboard')} />
        )}
        {view === 'blocks' && (
          <TrainingBlockView
            blocks={blocks}
            history={history}
            onBack={() => setView('dashboard')}
            onCreateBlock={handleCreateBlock}
            onDeleteBlock={handleDeleteBlock}
            onActivateBlock={handleActivateBlock}
          />
        )}
        {view === 'exercises' && (
          <ExerciseLibraryView onBack={() => setView('dashboard')} />
        )}
        {view === 'export' && (
          <ExportView history={history} personalRecords={personalRecords} onBack={() => setView('dashboard')} />
        )}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0f0f0f] border-t border-[#1a1a1a] px-4 py-2 flex justify-around z-40">
        {navItems.map(item => (
          <button key={item.view} onClick={() => setView(item.view)}
            className={`flex flex-col items-center py-1 px-3 transition-colors ${
              view === item.view ? 'text-red-500' : 'text-gray-600 hover:text-gray-400'
            }`}>
            {item.icon}
            <span className="text-[10px] font-bold mt-0.5">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ─── Prompt Builder ───────────────────────────────────────────────
function buildWorkoutPrompt(
  archetype: any, form: FormData, phase: TrainingPhase,
  exercises: any[], recentPRs: PersonalRecord[],
): string {
  const prContext = recentPRs.length > 0
    ? `\nUser's recent PRs:\n${recentPRs.map(pr => `- ${pr.exerciseName}: ${pr.weight}lbs x ${pr.reps} (e1RM: ${pr.estimated1RM}lbs)`).join('\n')}`
    : '\nNo recorded PRs yet — use moderate weights.';

  return `You are a strength coach AI. Generate a barbell strength training workout.

ARCHETYPE: ${archetype.name}
Description: ${archetype.description}
Typical scheme: ${archetype.typicalSetScheme}
Intensity range: ${archetype.intensityRange.min}-${archetype.intensityRange.max}% 1RM
RPE range: ${archetype.rpeRange.min}-${archetype.rpeRange.max}
Rest: ${archetype.restRange.min}-${archetype.restRange.max}s

USER PROFILE:
- Split: ${form.split}
- Phase: ${phase}
- Experience: ${form.experience}
- Duration: ${form.duration} minutes
- Readiness: ${form.readiness}
- Equipment: ${form.availableEquipment.join(', ')}
${form.focusMuscles.length > 0 ? `- Focus muscles: ${form.focusMuscles.join(', ')}` : ''}
${prContext}

STRUCTURE TEMPLATE:
${archetype.structure.map((s: any) => `${s.order}. ${s.role.toUpperCase()} — ${Array.isArray(s.movementPattern) ? s.movementPattern.join('/') : s.movementPattern} — ${s.setScheme} — ${s.intensityDirective} — Rest: ${s.restSeconds}s${s.supersetGroup ? ` [Superset ${s.supersetGroup}]` : ''}${s.notes ? ` (${s.notes})` : ''}`).join('\n')}

AVAILABLE EXERCISES:
${exercises.map(ex => `${ex.id}: ${ex.name} [${ex.movementPattern}] (${ex.primaryMuscles.join(', ')})`).join('\n')}

${form.readiness === 'Low' ? 'IMPORTANT: Reduce intensity by 10% and volume by 20%. Focus on movement quality.' : ''}
${form.readiness === 'High' ? 'User is feeling great. Can push intensity slightly above prescribed range.' : ''}

Return a JSON object (no markdown, just raw JSON):
{
  "title": "descriptive workout title",
  "description": "brief description of the session",
  "exercises": [
    {
      "exerciseId": "id from library",
      "exerciseName": "Exercise Name",
      "supersetGroup": "A" or null,
      "notes": "optional coaching cue",
      "sets": [
        {
          "setNumber": 1,
          "setType": "Working",
          "targetReps": 5,
          "targetRPE": 8,
          "targetPercent1RM": 80,
          "restSeconds": 180,
          "tempo": "controlled" or "explosive" or null,
          "notes": null
        }
      ]
    }
  ],
  "estimatedDurationMin": ${form.duration},
  "warmupNotes": "warmup guidance",
  "cooldownNotes": "cooldown guidance"
}`;
}

// ─── Response Parser ──────────────────────────────────────────────
function parseWorkoutResponse(
  raw: string, archetype: any, phase: TrainingPhase, split: SplitType,
): GeneratedWorkout {
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Could not parse AI response.');
  const parsed = JSON.parse(jsonMatch[0]);
  return {
    id: `workout_${Date.now()}`,
    title: parsed.title || `${archetype.name} ${split}`,
    description: parsed.description || archetype.description,
    phase,
    split,
    archetypeId: archetype.id,
    archetypeName: archetype.name,
    exercises: (parsed.exercises || []).map((ex: any) => ({
      exerciseId: ex.exerciseId || ex.exerciseName?.toLowerCase().replace(/\s+/g, '_'),
      exerciseName: ex.exerciseName,
      supersetGroup: ex.supersetGroup || undefined,
      notes: ex.notes || undefined,
      sets: (ex.sets || []).map((s: any, i: number) => ({
        setNumber: s.setNumber || i + 1,
        setType: s.setType || 'Working',
        targetReps: s.targetReps || 5,
        targetRPE: s.targetRPE || undefined,
        targetPercent1RM: s.targetPercent1RM || undefined,
        targetWeight: s.targetWeight || undefined,
        restSeconds: s.restSeconds || 120,
        tempo: s.tempo || undefined,
        notes: s.notes || undefined,
      })),
    })),
    estimatedDurationMin: parsed.estimatedDurationMin || 60,
    warmupNotes: parsed.warmupNotes,
    cooldownNotes: parsed.cooldownNotes,
  };
}

// ─── Fallback Generator ──────────────────────────────────────────
function generateFallbackWorkout(form: FormData, phase: TrainingPhase): GeneratedWorkout {
  const archetype = selectArchetype(phase, form.split, form.experience, form.readiness) || WORKOUT_ARCHETYPES[0];
  const available = EXERCISE_LIBRARY.filter(ex =>
    ex.equipment.some(eq => form.availableEquipment.includes(eq))
  );

  // Group exercises by movement pattern
  const byPattern = new Map<string, typeof available>();
  for (const ex of available) {
    if (!byPattern.has(ex.movementPattern)) byPattern.set(ex.movementPattern, []);
    byPattern.get(ex.movementPattern)!.push(ex);
  }

  const exercises: WorkoutExercise[] = archetype.structure.map((slot, i) => {
    const patterns = Array.isArray(slot.movementPattern) ? slot.movementPattern : [slot.movementPattern];
    let exercise = null;
    for (const pat of patterns) {
      const candidates = byPattern.get(pat);
      if (candidates?.length) {
        exercise = candidates[Math.floor(Math.random() * candidates.length)];
        break;
      }
    }
    if (!exercise) exercise = available[Math.floor(Math.random() * available.length)];

    const repsMatch = slot.setScheme.match(/(\d+)[x×](\d+)/);
    const sets = repsMatch ? Number(repsMatch[1]) : 4;
    const reps = repsMatch ? Number(repsMatch[2]) : 8;

    return {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      supersetGroup: slot.supersetGroup,
      notes: slot.notes,
      sets: Array.from({ length: sets }, (_, j) => ({
        setNumber: j + 1,
        setType: j === 0 && slot.role === 'primary' ? 'Working' as any : 'Working' as any,
        targetReps: reps,
        targetRPE: (archetype.rpeRange.min + archetype.rpeRange.max) / 2,
        targetPercent1RM: Math.round((archetype.intensityRange.min + archetype.intensityRange.max) / 2),
        restSeconds: slot.restSeconds,
      })),
    };
  });

  return {
    id: `workout_${Date.now()}`,
    title: `${archetype.name} — ${form.split}`,
    description: archetype.description,
    phase,
    split: form.split,
    archetypeId: archetype.id,
    archetypeName: archetype.name,
    exercises,
    estimatedDurationMin: form.duration,
    warmupNotes: '5 min general warmup. 2-3 progressive warmup sets on the first compound movement.',
    cooldownNotes: 'Static stretching for worked muscle groups. Foam roll if needed.',
  };
}
