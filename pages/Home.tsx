
import React from 'react';
import { TOOLS } from '../constants';
import ToolCard from '../components/ToolCard';
import { useSettings } from '../hooks/useSettings';

const Home: React.FC = () => {
  const { settings, toggleFavorite } = useSettings();
  const timeTools = TOOLS.filter(t => t.category === 'Time');
  const runnerTools = TOOLS.filter(t => t.category === 'Runner');
  const favoriteTools = TOOLS.filter(t => settings.favorites.includes(t.id));

  return (
    <div className="pb-40">
      {/* High-Impact Colorful Hero Section */}
      <section className="pt-20 pb-20 px-6 max-w-[1400px] mx-auto relative text-center flex flex-col items-center">
        <div className="animate-fade-in mb-6">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white dark:bg-slate-900 shadow-2xl border-2 border-slate-100 dark:border-slate-800 mb-8">
            <div className="flex -space-x-2">
              <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse" />
              <div className="w-4 h-4 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <span className="text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-[0.5em]">Global Utility Engine Active</span>
          </div>
        </div>
        
        <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-[0.8] mb-12">
          <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent pb-4">
            All in one
          </span>
          <span className="text-slate-900 dark:text-white">time tools</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-4xl font-semibold tracking-tight leading-relaxed">
          The unified digital cockpit for precision timing, bio-recovery, and high-stakes performance monitoring. 
          Hardware-accelerated and neural-assisted for absolute accuracy.
        </p>
      </section>

      <div className="space-y-32">
        {/* Favorites Section - Only visible if there are favorites */}
        {favoriteTools.length > 0 && (
          <section className="relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div className="animate-fade-in">
                <div className="flex items-center gap-4 mb-3">
                   <div className="w-12 h-1 bg-gradient-to-r from-red-600 to-pink-500 rounded-full" />
                   <span className="text-red-600 font-black text-xs uppercase tracking-[0.5em]">Priority Queue</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Your Favorites</h2>
              </div>
            </div>
            
            <div className="relative group">
              <div className="flex overflow-x-auto no-scrollbar gap-8 px-10 md:px-20 pb-12 pt-4 scroll-smooth">
                {favoriteTools.map((tool) => (
                  <div key={tool.id} className="w-[360px] md:w-[440px] flex-shrink-0 transition-transform duration-500 hover:scale-[1.03]">
                    <ToolCard 
                      tool={tool} 
                      isFavorite={true} 
                      onToggleFavorite={toggleFavorite}
                    />
                  </div>
                ))}
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
            </div>
          </section>
        )}

        {/* Module Line 01 */}
        <section className="relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div className="animate-fade-in">
              <div className="flex items-center gap-4 mb-3">
                 <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
                 <span className="text-blue-600 font-black text-xs uppercase tracking-[0.5em]">Logistics Line</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Time Utilities</h2>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">System Capacity</div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <div key={i} className="w-6 h-1 bg-blue-500/20 rounded-full" style={{ backgroundColor: i < 4 ? '#2563EB' : undefined }} />)}
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="flex overflow-x-auto no-scrollbar gap-8 px-10 md:px-20 pb-12 pt-4 scroll-smooth">
              {timeTools.map((tool) => (
                <div key={tool.id} className="w-[360px] md:w-[440px] flex-shrink-0 transition-transform duration-500 hover:scale-[1.03]">
                  <ToolCard 
                    tool={tool} 
                    isFavorite={settings.favorites.includes(tool.id)} 
                    onToggleFavorite={toggleFavorite}
                  />
                </div>
              ))}
            </div>
            {/* Colorful Edge Glows */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
          </div>
        </section>

        {/* Module Line 02 */}
        <section className="relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div className="animate-fade-in">
              <div className="flex items-center gap-4 mb-3">
                 <div className="w-12 h-1 bg-gradient-to-r from-green-600 to-emerald-400 rounded-full" />
                 <span className="text-green-600 font-black text-xs uppercase tracking-[0.5em]">Athletic Line</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Performance Hub</h2>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Recovery Sync</div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <div key={i} className="w-6 h-1 bg-green-500/20 rounded-full" style={{ backgroundColor: i < 5 ? '#16A34A' : undefined }} />)}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="flex overflow-x-auto no-scrollbar gap-8 px-10 md:px-20 pb-12 pt-4 scroll-smooth">
              {runnerTools.map((tool) => (
                <div key={tool.id} className="w-[360px] md:w-[440px] flex-shrink-0 transition-transform duration-500 hover:scale-[1.03]">
                  <ToolCard 
                    tool={tool} 
                    isFavorite={settings.favorites.includes(tool.id)} 
                    onToggleFavorite={toggleFavorite}
                  />
                </div>
              ))}
            </div>
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fcfdfe] dark:from-[#020617] to-transparent z-10 pointer-events-none" />
          </div>
        </section>

        {/* Core Integration CTA */}
        <div className="max-w-[1400px] mx-auto px-10">
          <div className="relative p-1 rounded-[4rem] bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 overflow-hidden group shadow-2xl">
            <div className="relative bg-slate-900 dark:bg-black rounded-[3.9rem] p-16 md:p-24 overflow-hidden">
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] -translate-y-1/2 translate-x-1/2" />
               <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
                 <div className="text-center lg:text-left">
                   <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none">
                     Neural Core <br />
                     <span className="text-blue-500">Live Feedback</span>
                   </h2>
                   <p className="text-xl text-slate-400 max-w-xl font-medium mb-12">
                     Our tools utilize Gemini 3 Pro to analyze your performance data in real-time, offering instant recovery advice and training adjustments.
                   </p>
                   <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                     {['AI Scheduling', 'Biometrics', 'Prediction'].map(t => (
                       <span key={t} className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-white">{t}</span>
                     ))}
                   </div>
                 </div>
                 <div className="shrink-0">
                   <div className="w-56 h-56 rounded-[3.5rem] bg-white flex items-center justify-center text-7xl shadow-[0_0_100px_rgba(255,255,255,0.1)] hover:rotate-12 transition-transform duration-700">
                     🚀
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Home;
