// src/components/TripForm.jsx
import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Users, Sparkles, Heart, Compass } from 'lucide-react';

const POPULAR_DESTINATIONS = ['Goa', 'Manali', 'Paris', 'Tokyo', 'Kerala', 'Jaipur'];
const AVAILABLE_INTERESTS = [
  'Beaches', 'Food', 'Adventure', 'Culture', 'Nightlife', 
  'Shopping', 'Relaxation', 'Nature', 'Photography'
];

export default function TripForm({ onSubmit, isLoading, statusText }) {
  const [destination, setDestination] = useState('Goa');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(12000);
  const [travellers, setTravellers] = useState(2);
  const [selectedInterests, setSelectedInterests] = useState(['Beaches', 'Food', 'Adventure']);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      if (selectedInterests.length === 1) return; // keep at least 1
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!destination.trim()) {
      setErrorMsg('Please enter a destination.');
      return;
    }
    if (days < 1 || days > 30) {
      setErrorMsg('Number of days must be between 1 and 30.');
      return;
    }
    if (budget <= 0) {
      setErrorMsg('Please enter a valid budget.');
      return;
    }
    if (travellers < 1) {
      setErrorMsg('Travellers count must be at least 1.');
      return;
    }

    onSubmit({
      destination: destination.trim(),
      days: parseInt(days),
      budget: parseInt(budget),
      travellers: parseInt(travellers),
      interests: selectedInterests
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900/90 border border-amber-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold px-3.5 py-1.5 rounded-full mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>AI-POWERED PERSONALIZED ITINERARY</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-serif mb-2">
          Design Your Ideal AI Trip
        </h1>
        <p className="text-slate-400 text-xs sm:text-base max-w-lg mx-auto">
          Tailored itineraries with smart budget breakdown, weather awareness & location optimization.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center space-x-2">
          <span>⚠️</span>
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        
        {/* Destination Section */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Destination City / Region</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Goa, Paris, Manali, Tokyo"
              disabled={isLoading}
              className="w-full bg-slate-950/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
            />
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            <span className="text-xs text-slate-500 font-medium">Quick Suggestions:</span>
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                key={dest}
                type="button"
                onClick={() => setDestination(dest)}
                disabled={isLoading}
                className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                  destination.toLowerCase() === dest.toLowerCase()
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-slate-200'
                }`}
              >
                {dest}
              </button>
            ))}
          </div>
        </div>

        {/* Triple Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Days */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Trip Duration (Days)</span>
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              disabled={isLoading}
              className="w-full bg-slate-950/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-white font-bold text-base focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <span>Total Budget (INR ₹)</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-amber-400 font-bold text-sm">₹</span>
              <input
                type="number"
                min="500"
                step="500"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                disabled={isLoading}
                className="w-full bg-slate-950/80 border border-slate-700 focus:border-amber-500 rounded-xl pl-8 pr-4 py-3 text-white font-bold text-base focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </div>
          </div>

          {/* Travellers */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-amber-400" />
              <span>Travellers</span>
            </label>
            <select
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              disabled={isLoading}
              className="w-full bg-slate-950/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-white font-bold text-base focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            >
              <option value="1">1 Person (Solo)</option>
              <option value="2">2 Persons (Couple / Friends)</option>
              <option value="3">3 Persons (Small Group)</option>
              <option value="4">4 Persons (Family / Friends)</option>
              <option value="6">6+ Persons (Large Group)</option>
            </select>
          </div>

        </div>

        {/* Interests Multi-Select */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
            <Heart className="w-4 h-4 text-amber-400" />
            <span>Travel Interests & Style</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_INTERESTS.map((interest) => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  disabled={isLoading}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 active:scale-95'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}{interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-2xl font-extrabold text-base tracking-wide text-slate-950 shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 ${
              isLoading
                ? 'bg-amber-600/70 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 active:scale-[0.99] shadow-amber-500/25'
            }`}
          >
            {isLoading ? (
              <>
                <Compass className="w-6 h-6 animate-spin text-slate-950" />
                <span className="font-mono text-sm tracking-normal">{statusText || 'Connecting to Backend AI...'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 fill-slate-950" />
                <span>GENERATE PERSONALIZED AI TRIP</span>
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
