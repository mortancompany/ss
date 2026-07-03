import React from 'react';
import { AppWindow, ExternalLink, AlertTriangle } from 'lucide-react';
import MmmnApp from '../apps/mmmn/App';
import '../apps/mmmn/index.css';

const MortanasJournalPage = () => {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative min-w-0">
      <div className="border-b border-slate-200/70 px-6 py-4 flex items-center justify-between bg-white/70 backdrop-blur-xl z-10 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md shadow-indigo-500/20 flex items-center justify-center text-white">
            <AppWindow className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-slate-800 tracking-tight leading-tight">Mortanas Journal</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
               <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Aktif Uygulama (github.com/mortanproject/mmmn)</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 relative overflow-hidden bg-black">
        <div className="mmmn-app-container h-full w-full">
          <MmmnApp />
        </div>
      </div>
    </div>
  );
};

export default MortanasJournalPage;
