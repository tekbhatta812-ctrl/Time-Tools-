
import { useState, useEffect } from 'react';

export interface CustomSound {
  name: string;
  data: string; // base64 string
}

export interface AppSettings {
  soundEnabled: boolean;
  darkMode: boolean;
  layoutTheme: number; // 1-8
  customSounds: Record<string, CustomSound>; // toolId -> sound
  favorites: string[]; // list of tool IDs
}

export const useSettings = () => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('timetools-settings');
    const defaultSettings: AppSettings = { 
      soundEnabled: true, 
      darkMode: false,
      layoutTheme: 1,
      customSounds: {},
      favorites: []
    };
    if (!saved) return defaultSettings;
    try {
      const parsed = JSON.parse(saved);
      return { ...defaultSettings, ...parsed };
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem('timetools-settings', JSON.stringify(settings));
    
    // Manage dark mode class
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply global layout theme attribute for CSS targeting
    document.documentElement.setAttribute('data-layout-theme', settings.layoutTheme.toString());
  }, [settings]);

  const toggleSound = () => setSettings(s => ({ ...s, soundEnabled: !s.soundEnabled }));
  const toggleDarkMode = () => setSettings(s => ({ ...s, darkMode: !s.darkMode }));
  const setLayoutTheme = (theme: number) => setSettings(s => ({ ...s, layoutTheme: theme }));
  
  const toggleFavorite = (toolId: string) => {
    setSettings(s => ({
      ...s,
      favorites: s.favorites.includes(toolId)
        ? s.favorites.filter(id => id !== toolId)
        : [...s.favorites, toolId]
    }));
  };

  const setCustomSound = (toolId: string, sound: CustomSound | null) => {
    setSettings(s => {
      const nextSounds = { ...s.customSounds };
      if (sound) {
        nextSounds[toolId] = sound;
      } else {
        delete nextSounds[toolId];
      }
      return { ...s, customSounds: nextSounds };
    });
  };

  return { settings, toggleSound, toggleDarkMode, setLayoutTheme, setCustomSound, toggleFavorite };
};
