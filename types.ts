
export type ToolCategory = 'Time' | 'Runner' | 'Settings';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  color: string;
  icon: string;
}

export interface Settings {
  darkMode: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  colorIntensity: number; // 0-100
  fontSize: 'small' | 'medium' | 'large';
}

export interface Lap {
  id: number;
  time: number;
  overall: number;
}
