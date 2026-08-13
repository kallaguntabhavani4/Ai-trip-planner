// src/components/MyTripsDrawer.jsx
import React from 'react';
import { X, Bookmark, Trash2, Calendar, DollarSign, MapPin, ChevronRight, PlusCircle, Compass } from 'lucide-react';

export default function MyTripsDrawer({ isOpen, onClose, savedTrips, onLoadTrip, onDeleteTrip, onNewTrip }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md animate-fade-in">
      
      <div className="w-full max-w-md bg-slate-900 border-l border-amber-500/30 h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <div className="flex items-center space-x-2">
              <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
              <h2 className="text-xl font-bold text-white font-serif">Saved Trips Library</h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* New Trip Quick Action */}
          <button
            onClick={() => { onNewTrip(); onClose(); }}
            className="w-full mb-6 p-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center space-x-2 transition-all"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>CREATE NEW AI TRIP</span>
          </button>

          {/* List of Saved Trips */}
          {savedTrips.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3 bg-slate-950/50 rounded-2xl border border-slate-800">
              <Compass className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-sm font-bold text-slate-300">No Saved Trips Yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Generate an AI trip itinerary and click "SAVE TRIP" to store it securely in your database.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedTrips.map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-4 transition-all space-y-3 group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        <h3 className="text-base font-extrabold text-white uppercase font-serif tracking-tight">
                          {t.destination}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        Saved: {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : 'Recent'}
                      </p>
                    </div>

                    <button
                      onClick={() => onDeleteTrip(t.id)}
                      className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-950/50 transition-all"
                      title="Delete Trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">DURATION</span>
                      <span className="text-amber-300 font-bold">{t.daysCount || (t.itinerary?.length || 3)} Days</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">BUDGET</span>
                      <span className="text-emerald-400 font-bold">₹{(t.budget || 0).toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => { onLoadTrip(t); onClose(); }}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all group-hover:bg-amber-500 group-hover:text-slate-950"
                  >
                    <span>OPEN TRIP ITINERARY</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-[10px] text-slate-500 font-mono">PERSISTENT DB STORAGE ACTIVE</p>
        </div>

      </div>

    </div>
  );
}
