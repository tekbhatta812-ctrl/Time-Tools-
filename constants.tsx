
import React from 'react';
import { Tool } from './types';

export const TOOLS: Tool[] = [
  // Time Tools
  { id: 'stopwatch', name: 'Stopwatch', description: 'Precision split and lap timing.', category: 'Time', color: '#2563EB', icon: '⏱️' },
  { id: 'countdown', name: 'Countdown', description: 'Set goals and watch the seconds drop.', category: 'Time', color: '#DC2626', icon: '⏳' },
  { id: 'pomodoro', name: 'Pomodoro', description: 'Focus and rest cycles for productivity.', category: 'Time', color: '#F43F5E', icon: '🍅' },
  { id: 'interval-timer', name: 'Interval Timer', description: 'Custom work/rest intervals.', category: 'Time', color: '#16A34A', icon: '🔄' },
  { id: 'digital-clock', name: 'Digital Clock', description: 'Clean, large display clock.', category: 'Time', color: '#6366F1', icon: '⏰' },
  { id: 'alarm', name: 'Alarm', description: 'Wake up or get notified.', category: 'Time', color: '#EA580C', icon: '🔔' },
  { id: 'world-clock', name: 'World Clock', description: 'Track time across the globe.', category: 'Time', color: '#0EA5E9', icon: '🌐' },
  { id: 'habit-timer', name: 'Habit Timer', description: 'Stay consistent with daily tasks.', category: 'Time', color: '#8B5CF6', icon: '📅' },
  { id: 'focus-timer', name: 'Focus Timer', description: 'Minimalist timer for deep work.', category: 'Time', color: '#06B6D4', icon: '🎯' },
  
  // Runner Tools
  { id: 'sleep-calculator', name: 'Sleep Calculator', description: 'Find the perfect time to wake up.', category: 'Runner', color: '#6D28D9', icon: '🌙' },
  { id: 'run-intervals', name: 'Run Interval Timer', description: 'Specifically for run/walk workouts.', category: 'Runner', color: '#15803D', icon: '🏃' },
  { id: 'recovery-timer', name: 'Recovery Timer', description: 'Track post-run cooldown & healing.', category: 'Runner', color: '#15803D', icon: '🩹' },
  { id: 'weekly-planner', name: 'Weekly Run Planner', description: 'AI-assisted mileage scheduling.', category: 'Runner', color: '#15803D', icon: '🗓️' },
  { id: 'hydration', name: 'Hydration Reminder', description: 'Never forget to refuel.', category: 'Runner', color: '#3B82F6', icon: '💧' },
  { id: 'warmup', name: 'Warmup & Cooldown', description: 'Guided routines for injury prevention.', category: 'Runner', color: '#15803D', icon: '🔥' },
];

export const COLORS = {
  stopwatch: '#2563EB',
  countdown: '#DC2626',
  interval: '#16A34A',
  alarm: '#EA580C',
  sleep: '#6D28D9',
  runner: '#15803D',
};
