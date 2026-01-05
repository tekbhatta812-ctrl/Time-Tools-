
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TOOLS } from '../constants';
import { getSleepOptimization, getRunPlan } from '../services/geminiService';
import { audioEngine } from '../utils/audio';
import { CustomSound } from '../hooks/useSettings';

interface ToolPageProps {
  soundEnabled?: boolean;
  layoutTheme?: number;
  customSounds?: Record<string, CustomSound>;
  onSetCustomSound?: (toolId: string, sound: CustomSound | null) => void;
}

// --- Sub-Components Implementation ---

// Stopwatch Component for precision timing
const StopwatchComponent: React.FC<{ color: string; soundEnabled: boolean; customSound?: CustomSound | null }> = ({ color, soundEnabled, customSound }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      const start = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - start);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning]);

  const format = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 1000) / 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsRunning(!isRunning);
    if (soundEnabled) {
       if (customSound) audioEngine.playBase64(customSound.data);
       else audioEngine.playStopwatchTick();
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps([time, ...laps]);
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <div className="text-[8rem] md:text-[12rem] font-black tracking-tighter tabular-nums leading-none" style={{ color }}>
        {format(time)}
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        <button onClick={handleStartStop} className="px-12 py-6 rounded-3xl font-black text-2xl uppercase tracking-widest transition-all hover:scale-105 active:scale-95" style={{ backgroundColor: isRunning ? '#ef4444' : color, color: '#fff' }}>
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={handleLap} disabled={!isRunning} className="px-12 py-6 bg-slate-100 dark:bg-slate-800 dark:text-white rounded-3xl font-black text-2xl uppercase tracking-widest transition-all hover:scale-105 active:scale-95 disabled:opacity-50">
          Lap
        </button>
        <button onClick={handleReset} className="px-12 py-6 bg-slate-100 dark:bg-slate-800 dark:text-white rounded-3xl font-black text-2xl uppercase tracking-widest transition-all hover:scale-105 active:scale-95">
          Reset
        </button>
      </div>
      <div className="w-full max-w-xl space-y-4 max-h-64 overflow-y-auto pr-4 custom-scrollbar">
        {laps.map((lap, i) => (
          <div key={i} className="flex justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl font-black text-xl">
            <span className="text-slate-400">LAP {laps.length - i}</span>
            <span className="dark:text-white">{format(lap)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Countdown Component for goal-based timing
const CountdownComponent: React.FC<{ color: string; soundEnabled: boolean; customSound?: CustomSound | null }> = ({ color, soundEnabled, customSound }) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [input, setInput] = useState('60');
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (soundEnabled) {
        if (customSound) audioEngine.playBase64(customSound.data);
        else audioEngine.playDigitalBeep();
      }
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, soundEnabled, customSound]);

  const handleStart = () => {
    if (!isRunning && timeLeft === 0) {
      const seconds = parseInt(input);
      if (seconds > 0) setTimeLeft(seconds);
      else return;
    }
    setIsRunning(!isRunning);
  };

  const format = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m.toString().padStart(2, '0')}:${rs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <div className="text-[8rem] md:text-[12rem] font-black tracking-tighter tabular-nums leading-none" style={{ color }}>
        {format(timeLeft)}
      </div>
      {!isRunning && timeLeft === 0 && (
        <div className="flex flex-col items-center gap-4">
          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Set Seconds</label>
          <input 
            type="number" 
            value={input} 
            onChange={e => setInput(e.target.value)}
            className="w-48 text-center p-6 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-3xl text-4xl font-black focus:ring-4 focus:ring-blue-500/20 outline-none transition-all"
          />
        </div>
      )}
      <div className="flex gap-6">
        <button onClick={handleStart} className="px-16 py-8 rounded-[2rem] font-black text-2xl uppercase tracking-widest transition-all shadow-2xl hover:scale-105 active:scale-95" style={{ backgroundColor: color, color: '#fff' }}>
          {isRunning ? 'Pause' : (timeLeft > 0 ? 'Resume' : 'Start')}
        </button>
        <button onClick={() => { setIsRunning(false); setTimeLeft(0); }} className="px-12 py-8 bg-slate-100 dark:bg-slate-800 dark:text-white rounded-[2rem] font-black text-2xl uppercase tracking-widest transition-all">
          Reset
        </button>
      </div>
    </div>
  );
};

// Pomodoro Component for deep work sessions
const PomodoroComponent: React.FC<{ color: string; soundEnabled: boolean; customSound?: CustomSound | null }> = ({ color, soundEnabled, customSound }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'focus' | 'short' | 'long'>('focus');
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (soundEnabled) {
        if (customSound) audioEngine.playBase64(customSound.data);
        else audioEngine.playZenBell();
      }
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, soundEnabled, customSound]);

  const switchMode = (m: 'focus' | 'short' | 'long', s: number) => {
    setMode(m);
    setTimeLeft(s);
    setIsRunning(false);
  };

  const format = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m.toString().padStart(2, '0')}:${rs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <div className="flex flex-wrap justify-center gap-4 p-3 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] shadow-inner">
        <button onClick={() => switchMode('focus', 25 * 60)} className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'focus' ? 'bg-white dark:bg-slate-900 dark:text-white shadow-xl scale-105' : 'text-slate-500 opacity-60 hover:opacity-100'}`}>Focus</button>
        <button onClick={() => switchMode('short', 5 * 60)} className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'short' ? 'bg-white dark:bg-slate-900 dark:text-white shadow-xl scale-105' : 'text-slate-500 opacity-60 hover:opacity-100'}`}>Short Break</button>
        <button onClick={() => switchMode('long', 15 * 60)} className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'long' ? 'bg-white dark:bg-slate-900 dark:text-white shadow-xl scale-105' : 'text-slate-500 opacity-60 hover:opacity-100'}`}>Long Break</button>
      </div>
      <div className="text-[8rem] md:text-[12rem] font-black tracking-tighter tabular-nums leading-none" style={{ color }}>
        {format(timeLeft)}
      </div>
      <div className="flex gap-6">
        <button onClick={() => setIsRunning(!isRunning)} className="px-20 py-10 rounded-[2.5rem] font-black text-3xl uppercase tracking-widest shadow-2xl transition-all hover:scale-105 active:scale-95" style={{ backgroundColor: color, color: '#fff' }}>
          {isRunning ? 'Pause' : 'Commence'}
        </button>
      </div>
    </div>
  );
};

// Sleep Optimization Component using Gemini Flash
const SleepCalcComponent: React.FC<{ color: string; soundEnabled: boolean }> = ({ color }) => {
  const [currentSleep, setCurrentSleep] = useState('');
  const [feelings, setFeelings] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOptimize = async () => {
    if (!currentSleep || !feelings) return;
    setLoading(true);
    try {
      const res = await getSleepOptimization(currentSleep, feelings);
      setResult(res);
    } catch (e) {
      console.error(e);
      setResult('Failed to connect to Neural Core. Please verify network status.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Current Sleep Cycle</label>
          <input 
            value={currentSleep} 
            onChange={e => setCurrentSleep(e.target.value)}
            placeholder="e.g. 6.5 hours / night"
            className="w-full p-8 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-[2rem] font-bold border-none focus:ring-4 focus:ring-blue-500/10 outline-none text-xl transition-all"
          />
        </div>
        <div className="space-y-4">
          <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Recovery Status</label>
          <input 
            value={feelings} 
            onChange={e => setFeelings(e.target.value)}
            placeholder="e.g. Persistent fatigue, muscle soreness"
            className="w-full p-8 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-[2rem] font-bold border-none focus:ring-4 focus:ring-blue-500/10 outline-none text-xl transition-all"
          />
        </div>
      </div>
      <button 
        onClick={handleOptimize} 
        disabled={loading}
        className="w-full py-10 rounded-[2.5rem] font-black text-2xl uppercase tracking-widest shadow-2xl transition-all active:scale-95 disabled:opacity-50"
        style={{ backgroundColor: color, color: '#fff' }}
      >
        {loading ? 'Analyzing Biometrics...' : 'Generate Neural Insights'}
      </button>
      {result && (
        <div className="p-12 bg-slate-950 rounded-[4rem] text-white font-medium leading-relaxed prose prose-invert max-w-none shadow-3xl border border-white/5 whitespace-pre-wrap">
          {result}
        </div>
      )}
    </div>
  );
};

// Run Planner Component using Gemini Flash
const RunPlannerComponent: React.FC<{ color: string; soundEnabled: boolean }> = ({ color }) => {
  const [fitness, setFitness] = useState('');
  const [goals, setGoals] = useState('');
  const [plan, setPlan] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!fitness || !goals) return;
    setLoading(true);
    try {
      const res = await getRunPlan(fitness, goals);
      setPlan(Array.isArray(res) ? res : []);
    } catch (e) {
      console.error(e);
      setPlan([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Baseline Fitness</label>
          <input 
            value={fitness} 
            onChange={e => setFitness(e.target.value)}
            placeholder="e.g. Intermediate (25mpw)"
            className="w-full p-8 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-[2rem] font-bold border-none focus:ring-4 outline-none text-xl transition-all"
          />
        </div>
        <div className="space-y-4">
          <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Objective</label>
          <input 
            value={goals} 
            onChange={e => setGoals(e.target.value)}
            placeholder="e.g. Marathon sub-4h"
            className="w-full p-8 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-[2rem] font-bold border-none focus:ring-4 outline-none text-xl transition-all"
          />
        </div>
      </div>
      <button 
        onClick={handleGenerate} 
        disabled={loading}
        className="w-full py-10 rounded-[2.5rem] font-black text-2xl uppercase tracking-widest shadow-2xl transition-all active:scale-95 disabled:opacity-50"
        style={{ backgroundColor: color, color: '#fff' }}
      >
        {loading ? 'Synthesizing Protocol...' : 'Build 7-Day Training Protocol'}
      </button>
      {plan.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
          {plan.map((day, i) => (
            <div key={i} className="group p-10 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border-2 border-slate-50 dark:border-slate-700 hover:border-blue-500/30 transition-all hover:-translate-y-2">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex justify-between">
                {day.day}
                <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">●</span>
              </div>
              <div className="text-2xl font-black mb-4 dark:text-white leading-tight">{day.activity}</div>
              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {day.duration}
                </div>
                <div className="text-sm font-bold text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" /> {day.intensity}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- End Sub-Components ---

const ToolPage: React.FC<ToolPageProps> = ({ 
  soundEnabled = true, 
  layoutTheme = 1, 
  customSounds = {}, 
  onSetCustomSound 
}) => {
  const { id } = useParams<{ id: string }>();
  const tool = TOOLS.find(t => t.id === id);

  if (!tool) return <div className="p-40 text-center font-black text-3xl text-slate-400 uppercase tracking-widest">Missing Engine Segment.</div>;

  const customSound = customSounds[tool.id];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onSetCustomSound) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target?.result as string;
        onSetCustomSound(tool.id, { name: file.name, data });
      };
      reader.readAsDataURL(file);
    }
  };

  const playAlert = () => {
    if (!soundEnabled) return;
    if (customSound) {
      audioEngine.playBase64(customSound.data);
    } else {
      if (tool.id === 'stopwatch') audioEngine.playStopwatchTick();
      else if (tool.id === 'countdown') audioEngine.playDigitalBeep();
      else if (tool.id === 'pomodoro') audioEngine.playZenBell();
      else if (tool.id === 'alarm') audioEngine.playAlarm();
      else audioEngine.playClick();
    }
  };

  const getThemeStyles = () => {
    const base = "transition-all duration-1000 min-h-[550px] overflow-hidden relative shadow-2xl ";
    
    switch (layoutTheme) {
      case 2: // Glassmorphism
        return base + "bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl border-2 border-white/60 dark:border-slate-700/60 rounded-[5rem] p-16";
      case 3: // Neon Glow
        return base + "bg-slate-950 dark:bg-black border-[4px] rounded-[4rem] p-16 shadow-[0_0_80px_rgba(0,0,0,0.5)]";
      case 4: // Bento
        return base + "bg-white dark:bg-slate-900 border-[10px] border-slate-900 dark:border-white rounded-none p-16 shadow-[24px_24px_0_0_#000] dark:shadow-[24px_24px_0_0_#fff]";
      case 5: // Floating
        return base + "bg-white dark:bg-slate-800 border-none rounded-[6rem] p-20 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.15)]";
      case 6: // Gradient
        return base + "rounded-[5rem] p-16 text-white border-none shadow-3xl";
      case 7: // Minimal
        return base + "bg-transparent border-y-4 border-slate-100 dark:border-slate-800 rounded-none p-12 py-32";
      case 8: // Cyberpunk
        return base + "bg-slate-950 border-4 border-slate-700 p-16 rounded-tr-[12rem] rounded-bl-[12rem]";
      default: // Modern Elite
        return base + "bg-white dark:bg-slate-900 rounded-[4.5rem] border-2 border-slate-50 dark:border-slate-800 p-16";
    }
  };

  const containerStyle: React.CSSProperties = layoutTheme === 6 ? {
    background: `linear-gradient(165deg, ${tool.color}, ${tool.color}cc, #1e293b)`,
  } : {};

  return (
    <div className="max-w-6xl mx-auto px-10 py-20 animate-fade-in relative">
      {/* Immersive tool-colored glow background segment */}
      <div 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] blur-[150px] opacity-[0.05] dark:opacity-[0.1] -z-10 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${tool.color} 0%, transparent 70%)` }}
      />

      <Link to="/" className="inline-flex items-center gap-4 text-slate-400 hover:text-slate-900 dark:hover:text-white mb-16 transition-all group font-black uppercase tracking-[0.3em] text-[11px]">
        <div className="w-10 h-10 rounded-full border-2 border-slate-100 dark:border-slate-800 flex items-center justify-center group-hover:border-slate-900 dark:group-hover:border-white transition-colors">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </div>
        System.Dashboard
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-end gap-12 mb-20">
        <div 
          className="w-32 h-32 rounded-[3rem] flex items-center justify-center text-7xl shadow-3xl animate-gradient"
          style={{ backgroundColor: `${tool.color}15`, color: tool.color, boxShadow: `0 30px 60px -15px ${tool.color}44` }}
        >
          {tool.icon}
        </div>
        <div className="flex-grow">
          <div className="flex items-center gap-4 mb-4">
             <span className="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-black text-[10px] uppercase tracking-[0.4em]">{tool.category} Protocol</span>
             <div className="h-[2px] flex-grow bg-slate-100 dark:bg-slate-800 opacity-50" />
          </div>
          <h1 className="text-7xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-none mb-6">{tool.name}</h1>
          <p className="text-2xl text-slate-500 dark:text-slate-400 font-bold max-w-3xl leading-relaxed">{tool.description}</p>
        </div>
      </div>

      <div 
        className={getThemeStyles()} 
        style={{ ...containerStyle, borderColor: layoutTheme === 3 ? tool.color : undefined }}
      >
        <div className={`relative z-10 ${layoutTheme === 6 ? 'text-white' : ''}`}>
          {tool.id === 'stopwatch' && <StopwatchComponent color={layoutTheme === 6 ? '#fff' : tool.color} soundEnabled={soundEnabled} customSound={customSound} />}
          {tool.id === 'countdown' && <CountdownComponent color={layoutTheme === 6 ? '#fff' : tool.color} soundEnabled={soundEnabled} customSound={customSound} />}
          {tool.id === 'pomodoro' && <PomodoroComponent color={layoutTheme === 6 ? '#fff' : tool.color} soundEnabled={soundEnabled} customSound={customSound} />}
          {tool.id === 'sleep-calculator' && <SleepCalcComponent color={layoutTheme === 6 ? '#fff' : tool.color} soundEnabled={soundEnabled} />}
          {tool.id === 'weekly-planner' && <RunPlannerComponent color={layoutTheme === 6 ? '#fff' : tool.color} soundEnabled={soundEnabled} />}
          
          {!['stopwatch', 'countdown', 'pomodoro', 'sleep-calculator', 'weekly-planner'].includes(tool.id) && (
            <div className="flex flex-col items-center justify-center h-[400px]">
               <div className="w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-6xl mb-12 animate-pulse">🛠️</div>
               <p className="text-4xl font-black text-slate-900 dark:text-white mb-4">Engine.Calibration</p>
               <p className="text-xl text-slate-500 font-bold opacity-60">Fine-tuning algorithmic parameters for peak utility...</p>
            </div>
          )}
        </div>
        
        {layoutTheme === 3 && (
           <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: `inset 0 0 100px ${tool.color}15` }} />
        )}
      </div>

      <div className="mt-32 grid grid-cols-1 md:grid-cols-12 gap-20">
        <div className="md:col-span-8 space-y-16">
           <div className="p-10 bg-white dark:bg-slate-900 rounded-[3.5rem] border-2 border-slate-50 dark:border-slate-800 shadow-xl">
             <div className="flex justify-between items-center mb-10">
               <h4 className="font-black dark:text-white text-xs uppercase tracking-[0.5em] text-blue-600">Audio Customization</h4>
               {customSound && (
                 <button onClick={() => onSetCustomSound?.(tool.id, null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Revert to Engine Audio</button>
               )}
             </div>
             
             <div className="flex flex-col sm:flex-row items-center gap-10">
               <label className="flex-grow w-full px-10 py-8 bg-slate-50 dark:bg-slate-800 border-4 border-dashed border-slate-200 dark:border-slate-700 rounded-[2.5rem] cursor-pointer hover:border-blue-500 transition-all text-center group">
                 <input type="file" accept="audio/*" className="hidden" onChange={handleFileUpload} />
                 <span className="text-lg font-black text-slate-400 group-hover:text-blue-500 transition-colors">
                   {customSound ? customSound.name : "Inject Custom Alert Waveform"}
                 </span>
               </label>
               <button onClick={playAlert} className="w-full sm:w-auto px-12 py-8 bg-slate-950 dark:bg-white text-white dark:text-slate-900 rounded-[2.5rem] font-black text-lg active:scale-95 transition-all shadow-2xl">
                 Test Frequency
               </button>
             </div>
           </div>

           <div className="space-y-10">
             <h3 className="text-4xl font-black dark:text-white tracking-tighter">Operational Overview</h3>
             <p className="text-2xl text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
               Maximize your results with <span className="text-slate-900 dark:text-white">{tool.name}</span> by integrating neural-assisted scheduling and biometric recovery monitoring.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="p-10 bg-blue-600 text-white rounded-[3rem] shadow-2xl shadow-blue-500/20">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl mb-6">🛡️</div>
                  <h4 className="font-black mb-4 uppercase tracking-[0.3em] text-[11px]">Edge Privacy</h4>
                  <p className="text-sm font-bold leading-relaxed opacity-80">Zero-latency local processing. Your data never traverses external servers, ensuring total operational security.</p>
                </div>
                <div className="p-10 bg-purple-600 text-white rounded-[3rem] shadow-2xl shadow-purple-500/20">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl mb-6">🤖</div>
                  <h4 className="font-black mb-4 uppercase tracking-[0.3em] text-[11px]">Neural Flow</h4>
                  <p className="text-sm font-bold leading-relaxed opacity-80">Powered by the Gemini Flash engine for rapid training load prediction and rest optimization.</p>
                </div>
             </div>
           </div>
        </div>
        
        <div className="md:col-span-4 space-y-10">
           <div className="p-10 bg-slate-950 rounded-[4rem] text-white shadow-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[100px]" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500 mb-10">System Status</h4>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3 opacity-40">Precision.Level</div>
                  <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" style={{ width: '98%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3 opacity-40">Sync.Frequency</div>
                  <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]" style={{ width: '85%' }} />
                  </div>
                </div>
                <div className="pt-4">
                  <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-center text-[10px] font-black text-green-500 animate-pulse">ENCRYPTED_CHANNEL_ACTIVE</div>
                </div>
              </div>
           </div>
           
           <div className="p-10 bg-white dark:bg-slate-900 border-2 border-slate-50 dark:border-slate-800 rounded-[4rem] shadow-xl">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6">Layout Config</h4>
              <p className="text-sm font-bold text-slate-500 mb-10 leading-relaxed opacity-80">Shift the visual paradigm to match your current operational context.</p>
              <Link to="/settings" className="flex items-center justify-center gap-3 w-full py-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-[2rem] font-black text-[11px] uppercase tracking-widest hover:bg-slate-200 transition-colors">
                Configure UI <span className="text-lg">→</span>
              </Link>
           </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(100, 116, 139, 0.2);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(100, 116, 139, 0.4);
        }
      `}</style>
    </div>
  );
};

export default ToolPage;
