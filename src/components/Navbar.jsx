// src/components/Navbar.jsx
import React from 'react';
import { Compass, ShieldCheck, Bookmark, Sparkles, CloudSun } from 'lucide-react';

export default function Navbar({ savedTripsCount, onOpenMyTrips, onOpenChat, activeTrip }) {
  return (
    <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-amber-500/20 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Compass className="w-6 h-6 text-slate-950 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-serif">AERO-TRIP</span>
              <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full font-bold border border-amber-500/30">AI 2.0</span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-wider font-mono">FULL-STACK TRAVEL ENGINE</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Security Indicator */}
          <div className="hidden md:flex items-center space-x-1.5 bg-emerald-950/50 text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-[11px]">Backend AI Secured</span>
          </div>

          {/* AI Chat Button */}
          {activeTrip && (
            <button
              onClick={onOpenChat}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs sm:text-sm font-semibold px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>AI Assistant</span>
            </button>
          )}

          {/* My Saved Trips Button */}
          <button
            onClick={onOpenMyTrips}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl transition-all shadow-md shadow-amber-500/20 active:scale-95"
          >
            <Bookmark className="w-4 h-4 fill-slate-950" />
            <span className="hidden xs:inline">My Trips</span>
            <span className="bg-slate-950 text-amber-400 text-xs font-mono font-extrabold w-5 h-5 rounded-full flex items-center justify-center ml-0.5">
              {savedTripsCount}
            </span>
          </button>

        </div>
      </div>
    </nav>
  );
}
