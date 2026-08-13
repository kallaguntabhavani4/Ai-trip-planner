// src/components/TicketItinerary.jsx
import React, { useState } from 'react';
import { Plane, MapPin, Sun, Sunrise, Sunset, Clock, Bookmark, RefreshCw, MessageSquare, Check, Sparkles, Navigation, Layers, ChevronDown, ChevronUp } from 'lucide-react';

export default function TicketItinerary({ trip, onSave, isSaving, isSaved, onReplan, onOpenChat }) {
  const [activeDayTab, setActiveDayTab] = useState(1);
  const [copied, setCopied] = useState(false);

  if (!trip || !trip.itinerary || trip.itinerary.length === 0) return null;

  const currentDayData = trip.itinerary.find(d => d.day === activeDayTab) || trip.itinerary[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Boarding Pass Ticket Container */}
      <div className="ticket-container">
        
        {/* Ticket Top Airline Banner */}
        <div className="ticket-header p-5 sm:p-7 text-white">
          <div className="ticket-cutout-left" />
          <div className="ticket-cutout-right" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            
            {/* Left Airport / Destination Info */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              <div>
                <p className="text-[10px] text-amber-400 font-mono tracking-widest uppercase font-bold">BOARDING PASS / ITINERARY</p>
                <div className="flex items-center space-x-2 sm:space-x-3 mt-1">
                  <span className="text-2xl sm:text-4xl font-extrabold font-serif tracking-tight text-white uppercase">
                    {trip.destination}
                  </span>
                  <Plane className="w-5 h-5 sm:w-7 sm:h-7 text-amber-400 transform rotate-45 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Right Flight Meta Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono">
              <div className="bg-slate-950/70 px-3 py-1.5 rounded-lg border border-amber-500/30">
                <span className="text-slate-400 block text-[9px]">DURATION</span>
                <span className="text-amber-400 font-bold">{trip.daysCount} DAYS / {trip.daysCount - 1} NIGHTS</span>
              </div>

              <div className="bg-slate-950/70 px-3 py-1.5 rounded-lg border border-amber-500/30">
                <span className="text-slate-400 block text-[9px]">CLASS</span>
                <span className="text-emerald-400 font-bold">AI OPTIMIZED</span>
              </div>

              <div className="bg-slate-950/70 px-3 py-1.5 rounded-lg border border-amber-500/30">
                <span className="text-slate-400 block text-[9px]">TRAVELLERS</span>
                <span className="text-white font-bold">{trip.travellers} PAX</span>
              </div>
            </div>

          </div>

          {/* Interests Badges */}
          <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-700/50">
            <span className="text-[11px] text-slate-400 font-mono self-center mr-1">TAGS:</span>
            {trip.interests && trip.interests.map((int, idx) => (
              <span key={idx} className="bg-amber-500/10 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-500/20">
                #{int}
              </span>
            ))}
          </div>

          {/* Fake Barcode Graphic Strip */}
          <div className="mt-4 pt-3 flex items-center justify-between opacity-80">
            <div className="barcode-strip w-48 sm:w-64" />
            <span className="text-[10px] font-mono text-slate-400 tracking-wider hidden sm:inline">SERIAL: {trip.id || 'AGY-TRIP-2026'}</span>
          </div>

        </div>

        {/* Ticket Body Content */}
        <div className="p-5 sm:p-8 space-y-6">
          
          {/* Smart Location Grouping Explanation Banner */}
          <div className="bg-slate-950/80 border border-amber-500/30 rounded-xl p-4 flex items-start space-x-3">
            <Navigation className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                Smart Geographic Optimization Applied
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                {trip.optimization_notes && trip.optimization_notes.length > 0
                  ? trip.optimization_notes[0]
                  : "Activities were logically grouped by location and distance to minimize transit time and reduce travel expenditure."}
              </p>
            </div>
          </div>

          {/* Day Selection Tabs */}
          <div>
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
              {trip.itinerary.map((d) => (
                <button
                  key={d.day}
                  onClick={() => setActiveDayTab(d.day)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all border ${
                    activeDayTab === d.day
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20 font-extrabold'
                      : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  Day {d.day}
                </button>
              ))}
            </div>
          </div>

          {/* Active Day Itinerary Details */}
          {currentDayData && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
              
              {/* Day Theme Title */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">DAY {currentDayData.day} SCHEDULE</span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white font-serif mt-0.5">{currentDayData.theme}</h3>
                </div>
              </div>

              {/* Timeline Cards: Morning, Afternoon, Evening */}
              <div className="space-y-4 relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-800">
                
                {/* Morning Activity */}
                <div className="relative pl-10">
                  <div className="absolute left-2 top-1.5 w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-sm">
                    <Sunrise className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-1.5 hover:border-amber-500/30 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>MORNING (08:30 AM - 12:00 PM)</span>
                      </span>
                      {currentDayData.morning?.location && (
                        <span className="text-[11px] text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800 flex items-center space-x-1 font-mono">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          <span>{currentDayData.morning.location}</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white">{currentDayData.morning?.activity || "Morning Sightseeing"}</h4>
                    {currentDayData.morning?.note && (
                      <p className="text-xs text-slate-400 italic">💡 {currentDayData.morning.note}</p>
                    )}
                  </div>
                </div>

                {/* Afternoon Activity */}
                <div className="relative pl-10">
                  <div className="absolute left-2 top-1.5 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-sm">
                    <Sun className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-1.5 hover:border-blue-500/30 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>AFTERNOON (12:30 PM - 04:30 PM)</span>
                      </span>
                      {currentDayData.afternoon?.location && (
                        <span className="text-[11px] text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800 flex items-center space-x-1 font-mono">
                          <MapPin className="w-3 h-3 text-blue-400" />
                          <span>{currentDayData.afternoon.location}</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white">{currentDayData.afternoon?.activity || "Afternoon Exploration & Dining"}</h4>
                    {currentDayData.afternoon?.note && (
                      <p className="text-xs text-slate-400 italic">💡 {currentDayData.afternoon.note}</p>
                    )}
                  </div>
                </div>

                {/* Evening Activity */}
                <div className="relative pl-10">
                  <div className="absolute left-2 top-1.5 w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-sm">
                    <Sunset className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-1.5 hover:border-purple-500/30 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>EVENING & NIGHT (05:00 PM ONWARDS)</span>
                      </span>
                      {currentDayData.evening?.location && (
                        <span className="text-[11px] text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800 flex items-center space-x-1 font-mono">
                          <MapPin className="w-3 h-3 text-purple-400" />
                          <span>{currentDayData.evening.location}</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white">{currentDayData.evening?.activity || "Sunset & Dinner Evening"}</h4>
                    {currentDayData.evening?.note && (
                      <p className="text-xs text-slate-400 italic">💡 {currentDayData.evening.note}</p>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* Packing Suggestions Checklist Pills */}
          {trip.packing_suggestions && trip.packing_suggestions.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-2.5">
                🧳 Smart Packing Checklist
              </h4>
              <div className="flex flex-wrap gap-2">
                {trip.packing_suggestions.map((item, idx) => (
                  <span key={idx} className="bg-slate-900 text-slate-300 border border-slate-700 text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5 font-medium">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Travel Tips Callout */}
          {trip.tips && trip.tips.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
              <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                💡 Local Expert Tips
              </h4>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                {trip.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              
              {/* Save Trip Button */}
              <button
                onClick={onSave}
                disabled={isSaving || isSaved}
                className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md ${
                  isSaved
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 cursor-default'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/20 active:scale-95'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-300' : 'fill-slate-950'}`} />
                <span>{isSaved ? 'TRIP SAVED TO DB' : isSaving ? 'SAVING...' : 'SAVE TRIP'}</span>
              </button>

              {/* Replan Button */}
              <button
                onClick={onReplan}
                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-95"
              >
                <RefreshCw className="w-4 h-4 text-amber-400" />
                <span>REPLAN TRIP</span>
              </button>

            </div>

            {/* Ask AI Assistant Floating Action */}
            <button
              onClick={onOpenChat}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>ASK AI ASSISTANT</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
