
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ToolPage from './pages/ToolPage';
import { useSettings } from './hooks/useSettings';

const App: React.FC = () => {
  const { settings, toggleSound, toggleDarkMode, setLayoutTheme, setCustomSound } = useSettings();

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/tool/:id" 
            element={
              <ToolPage 
                soundEnabled={settings.soundEnabled} 
                layoutTheme={settings.layoutTheme} 
                customSounds={settings.customSounds}
                onSetCustomSound={setCustomSound}
              />
            } 
          />
          <Route 
            path="/settings" 
            element={
              <SettingsPage 
                settings={settings} 
                onToggleSound={toggleSound} 
                onToggleDark={toggleDarkMode} 
                onSetTheme={setLayoutTheme}
              />
            } 
          />
          <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
          <Route path="/terms" element={<LegalPage title="Terms of Service" />} />
          <Route path="/cookies" element={<LegalPage title="Cookie Policy" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

const THEMES = [
  { id: 1, name: 'Modern', icon: '✨' },
  { id: 2, name: 'Glass', icon: '❄️' },
  { id: 3, name: 'Neon', icon: '🌈' },
  { id: 4, name: 'Bento', icon: '🍱' },
  { id: 5, name: 'Floating', icon: '☁️' },
  { id: 6, name: 'Gradient', icon: '🎨' },
  { id: 7, name: 'Minimal', icon: '➖' },
  { id: 8, name: 'Cyber', icon: '📟' },
];

const SettingsPage = ({ settings, onToggleSound, onToggleDark, onSetTheme }: any) => (
  <div className="max-w-4xl mx-auto px-6 py-20">
    <h1 className="text-4xl font-black mb-4 text-slate-900 dark:text-white">Appearance & Behavior</h1>
    <p className="text-slate-500 mb-12">Personalize the visual identity of your tools.</p>
    
    <div className="space-y-12">
      {/* Layout Picker */}
      <div>
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2 dark:text-white">
          <span>🎨</span> Layout Style
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => onSetTheme(t.id)}
              className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${
                settings.layoutTheme === t.id 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200'
              }`}
            >
              <span className="text-3xl">{t.icon}</span>
              <span className="text-xs font-black uppercase tracking-widest text-slate-500">{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={onToggleDark}
          className="p-6 bg-white dark:bg-slate-800 rounded-3xl flex justify-between items-center shadow-sm border border-slate-100 dark:border-slate-700 hover:border-blue-500 transition-all"
        >
          <div className="text-left">
            <div className="font-bold dark:text-white">Dark Mode</div>
            <div className="text-xs text-slate-400">Reduce eye strain at night</div>
          </div>
          <div className={`w-12 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-200'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.darkMode ? 'left-7' : 'left-1'}`} />
          </div>
        </button>
        
        <button 
          onClick={onToggleSound}
          className="p-6 bg-white dark:bg-slate-800 rounded-3xl flex justify-between items-center shadow-sm border border-slate-100 dark:border-slate-700 hover:border-blue-500 transition-all"
        >
          <div className="text-left">
            <div className="font-bold dark:text-white">Sound Effects</div>
            <div className="text-xs text-slate-400">Unique audio for every tool</div>
          </div>
          <div className={`w-12 h-6 rounded-full transition-colors relative ${settings.soundEnabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.soundEnabled ? 'left-7' : 'left-1'}`} />
          </div>
        </button>
      </div>
    </div>
  </div>
);

const LegalPage = ({ title }: { title: string }) => (
  <div className="max-w-2xl mx-auto px-4 py-20">
    <h1 className="text-4xl font-bold mb-8 text-slate-900 dark:text-white">{title}</h1>
    <div className="prose dark:prose-invert">
      <p>This is a placeholder for the {title.toLowerCase()}. TimeTools is committed to user privacy and clear terms.</p>
      <h3>1. Data Collection</h3>
      <p>We do not store your personal timing data on our servers. All data is stored locally in your browser's local storage.</p>
      <h3>2. AI Usage</h3>
      <p>Personalized suggestions are generated using the Google Gemini API. Your prompts are processed securely.</p>
    </div>
  </div>
);

export default App;
