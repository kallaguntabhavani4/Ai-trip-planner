// src/components/ReplanModal.jsx
import React, { useState } from 'react';
import { X, RefreshCw, DollarSign, Calendar, Heart, Sparkles } from 'lucide-react';

const AVAILABLE_INTERESTS = [
  'Beaches', 'Food', 'Adventure', 'Culture', 'Nightlife', 
  'Shopping', 'Relaxation', 'Nature', 'Photography'
];

export default function ReplanModal({ isOpen, onClose, originalTrip, onReplanSubmit, isReplanning }) {
  if (!isOpen || !originalTrip) return null;

  const [days, setDays] = useState(originalTrip.daysCount || 3);
  const [budget, setBudget] = useState(originalTrip.budget || 12000);
  const [interests, setInterests] = useState(originalTrip.interests || ['Beaches', 'Food']);
  const [customNote, setCustomNote] = useState('');

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      if (interests.length === 1) return;
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onReplanSubmit({
      days: parseInt(days),
      budget: parseInt(budget),
      interests,
      customNote: customNote.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      
      <div className="w-full max-w-xl bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isReplanning}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <RefreshCw className="w-4 h-4 animate-spin-slow" />
            <span>DYNAMIC REPLANNING ENGINE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-serif">
            Replan Trip for {originalTrip.destination}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Modify budget, days, or travel preferences. Claude AI will recalculate and optimize your day schedule.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Days & Budget Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>New Duration (Days)</span>
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                disabled={isReplanning}
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <DollarSign className="w-4 h-4 text-amber-400" />
                <span>New Budget (INR ₹)</span>
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                disabled={isReplanning}
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none"
              />
            </div>

          </div>

          {/* Interests */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Heart className="w-4 h-4 text-amber-400" />
              <span>Adjust Interests</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_INTERESTS.map((interest) => {
                const isSelected = interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    disabled={isReplanning}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}{interest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Note */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Specific Instructions / Constraints (Optional)
            </label>
            <textarea
              rows="2"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Include cheaper homestay alternatives, add romantic dinner spots, prioritize indoor places if it rains."
              disabled={isReplanning}
              className="w-full bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-white text-xs placeholder-slate-500 focus:outline-none resize-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isReplanning}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm tracking-wide transition-all shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center space-x-2"
            >
              {isReplanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>RECALCULATING ITINERARY WITH AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>GENERATE UPDATED REPLANNED TRIP</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}
