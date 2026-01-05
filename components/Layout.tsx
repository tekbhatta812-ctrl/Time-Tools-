
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 relative overflow-x-hidden">
      {/* Immersive Colorful Background Blobs */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-blue-500/10 blur-[150px] animate-pulse rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[50%] h-[50%] bg-purple-500/10 blur-[150px] animate-pulse rounded-full" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] bg-red-500/5 blur-[150px] animate-pulse rounded-full" style={{ animationDelay: '4s' }} />
      </div>

      {/* Header Removed as requested */}

      {/* Main Content Area - Reduced top padding since header is gone */}
      <main className="flex-grow pt-10 relative page-transition">
        {children}
      </main>

      {/* Vibrant Footer */}
      <footer className="relative bg-slate-950 text-white overflow-hidden py-24">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 via-red-500 via-orange-500 to-green-500" />
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl font-black">T</div>
               <span className="text-3xl font-black tracking-tighter">All in one time tools</span>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed font-medium max-w-md">
              The ultimate high-performance utility ecosystem. Synchronized precision across every module.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h5 className="font-black mb-6 text-[10px] uppercase tracking-[0.4em] text-blue-500">Navigation</h5>
              <ul className="space-y-4 text-sm font-bold">
                <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Global Dashboard</Link></li>
                <li><Link to="/settings" className="text-slate-400 hover:text-white transition-colors">Visual Engine</Link></li>
                <li><Link to="/privacy" className="text-slate-400 hover:text-white transition-colors">Data Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-black mb-6 text-[10px] uppercase tracking-[0.4em] text-purple-500">Legal</h5>
              <ul className="space-y-4 text-sm font-bold">
                <li><Link to="/terms" className="text-slate-400 hover:text-white transition-colors">Service Terms</Link></li>
                <li><Link to="/cookies" className="text-slate-400 hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
          <span>© 2025 ALL IN ONE TIME TOOLS. OPTIMIZED FOR EXCELLENCE.</span>
          <div className="flex gap-8">
            <span className="text-green-500">CORE_NOMINAL</span>
            <span className="text-blue-500">V2.5.0_COLOR_REVISION</span>
          </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Layout;
