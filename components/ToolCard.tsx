
import React from 'react';
import { Link } from 'react-router-dom';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  isFavorite?: boolean;
  onToggleFavorite?: (toolId: string) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, isFavorite = false, onToggleFavorite }) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite?.(tool.id);
  };

  return (
    <Link 
      to={`/tool/${tool.id}`}
      className="group block relative p-1 rounded-[3.5rem] transition-all duration-700 hover:-translate-y-3 active:scale-[0.98] shadow-xl hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)]"
    >
      {/* High-Color Highlighted Background Gradient */}
      <div 
        className="absolute inset-0 opacity-10 group-hover:opacity-100 transition-opacity duration-700 rounded-[3.5rem]"
        style={{ 
          background: `linear-gradient(135deg, ${tool.color}, #7C3AED, #F43F5E)`,
          filter: 'blur(2px)'
        }}
      />
      
      <div className="relative bg-white dark:bg-slate-900 p-12 rounded-[3.4rem] min-h-[320px] flex flex-col justify-between overflow-hidden">
        {/* Dynamic colorful inner glows */}
        <div 
          className="absolute -top-10 -right-10 w-48 h-48 blur-[80px] opacity-0 group-hover:opacity-[0.25] transition-opacity duration-1000"
          style={{ backgroundColor: tool.color }}
        />
        <div 
          className="absolute -bottom-10 -left-10 w-48 h-48 blur-[80px] opacity-0 group-hover:opacity-[0.15] transition-opacity duration-1000"
          style={{ backgroundColor: '#7C3AED' }}
        />

        <div className="flex justify-between items-start relative z-10">
          <div 
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 shadow-2xl relative"
            style={{ backgroundColor: `${tool.color}15`, color: tool.color }}
          >
            {tool.icon}
            <div className="absolute inset-0 bg-white opacity-10 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handleFavoriteClick}
              className={`p-4 rounded-2xl transition-all duration-300 shadow-sm border ${
                isFavorite 
                  ? 'bg-red-50 dark:bg-red-900/20 border-red-200 text-red-500' 
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-300 hover:text-red-400'
              }`}
            >
              <svg className="w-8 h-8" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-300 group-hover:text-blue-600 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-all duration-500 shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="relative z-10 mt-8">
          <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 transition-transform duration-500 group-hover:translate-x-3">
            {tool.name}
          </h3>
          <p className="text-base text-slate-500 dark:text-slate-400 font-bold leading-relaxed line-clamp-3 opacity-80 group-hover:opacity-100 transition-opacity">
            {tool.description}
          </p>
        </div>

        {/* Detailed categorization meta */}
        <div className="relative z-10 mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="w-2.5 h-2.5 rounded-full animate-ping" 
              style={{ backgroundColor: tool.color }} 
            />
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">
              {tool.category}_ACTIVE
            </span>
          </div>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">v2.5</span>
        </div>
      </div>
    </Link>
  );
};

export default ToolCard;
