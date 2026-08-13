// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import TripForm from './components/TripForm.jsx';
import TicketItinerary from './components/TicketItinerary.jsx';
import BudgetCard from './components/BudgetCard.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import ReplanModal from './components/ReplanModal.jsx';
import MyTripsDrawer from './components/MyTripsDrawer.jsx';
import AIChatDrawer from './components/AIChatDrawer.jsx';

import { generateTrip, fetchSavedTrips, saveTripToDb, deleteTripFromDb, replanTrip } from './services/api.js';
import { Sparkles, MapPin, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export default function App() {
  const [activeTrip, setActiveTrip] = useState(null);
  const [savedTrips, setSavedTrips] = useState([]);
  
  // Loading & Notification states
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isReplanning, setIsReplanning] = useState(false);
  const [toast, setToast] = useState(null);

  // Modals & Drawers
  const [isReplanOpen, setIsReplanOpen] = useState(false);
  const [isMyTripsOpen, setIsMyTripsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Load saved trips on mount
  useEffect(() => {
    loadSavedTrips();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const loadSavedTrips = async () => {
    try {
      const trips = await fetchSavedTrips();
      setSavedTrips(trips);
    } catch (err) {
      console.warn('[App] Could not load saved trips on mount:', err.message);
    }
  };

  // Generate Trip Handler
  const handleGenerateTrip = async (formData) => {
    setIsLoading(true);
    setStatusText('Connecting to Backend & Geocoding Weather...');

    try {
      setTimeout(() => setStatusText('Querying Secure Claude AI Travel Engine...'), 800);
      setTimeout(() => setStatusText('Grouping Activities & Optimizing Route...'), 1800);

      const generatedTrip = await generateTrip(formData);
      setActiveTrip(generatedTrip);
      setIsSaved(false);
      showToast(`Trip to ${generatedTrip.destination} successfully created!`);
      
      // Scroll down smoothly to itinerary
      setTimeout(() => {
        window.scrollTo({ top: 450, behavior: 'smooth' });
      }, 300);
    } catch (err) {
      console.error('[App] Generation Error:', err);
      showToast(err.message || 'Failed to generate trip itinerary.', 'error');
    } finally {
      setIsLoading(false);
      setStatusText('');
    }
  };

  // Save Trip Handler
  const handleSaveTrip = async () => {
    if (!activeTrip) return;
    setIsSaving(true);
    try {
      const saved = await saveTripToDb(activeTrip);
      setIsSaved(true);
      showToast(`Trip to ${saved.destination} saved to database!`);
      loadSavedTrips();
    } catch (err) {
      showToast('Failed to save trip to database.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Trip Handler
  const handleDeleteTrip = async (id) => {
    try {
      await deleteTripFromDb(id);
      showToast('Trip deleted from database.', 'info');
      loadSavedTrips();
      if (activeTrip && activeTrip.id === id) {
        setActiveTrip(null);
      }
    } catch (err) {
      showToast('Failed to delete trip.', 'error');
    }
  };

  // Replan Trip Handler
  const handleReplanSubmit = async (updatedParams) => {
    if (!activeTrip) return;
    setIsReplanning(true);
    try {
      const updatedTrip = await replanTrip(activeTrip, updatedParams);
      setActiveTrip(updatedTrip);
      setIsSaved(false);
      setIsReplanOpen(false);
      showToast(`Updated itinerary generated for ${updatedTrip.destination}!`);
    } catch (err) {
      showToast('Failed to replan trip.', 'error');
    } finally {
      setIsReplanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Navbar */}
      <Navbar
        savedTripsCount={savedTrips.length}
        onOpenMyTrips={() => setIsMyTripsOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        activeTrip={activeTrip}
      />

      {/* Toast Notification Banner */}
      {toast && (
        <div className={`fixed top-16 right-4 z-50 p-4 rounded-2xl shadow-2xl border text-xs font-bold flex items-center space-x-2.5 animate-bounce ${
          toast.type === 'error'
            ? 'bg-rose-950 text-rose-200 border-rose-500/50'
            : toast.type === 'info'
            ? 'bg-blue-950 text-blue-200 border-blue-500/50'
            : 'bg-emerald-950 text-emerald-200 border-emerald-500/50'
        }`}>
          {toast.type === 'error' ? <AlertCircle className="w-5 h-5 text-rose-400" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-10">
        
        {/* Form Section */}
        <section id="plan-form">
          <TripForm
            onSubmit={handleGenerateTrip}
            isLoading={isLoading}
            statusText={statusText}
          />
        </section>

        {/* Generated Itinerary & Stats Display Section */}
        {activeTrip && (
          <section className="space-y-8 animate-fade-in">
            
            {/* Top Back / Header Control */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-bold text-slate-400 hover:text-amber-400 flex items-center space-x-1.5 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>MODIFY INPUT CRITERIA</span>
              </button>

              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                STATUS: GENERATED & OPTIMIZED
              </span>
            </div>

            {/* Weather & Budget Side-by-Side Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Weather Card (1 column) */}
              <div className="lg:col-span-1">
                <WeatherCard weather={activeTrip.weather} />
              </div>

              {/* Budget Breakdown Card (2 columns) */}
              <div className="lg:col-span-2">
                <BudgetCard
                  breakdown={activeTrip.budget_breakdown}
                  userBudget={activeTrip.budget}
                  status={activeTrip.budget_status}
                  alternatives={activeTrip.budget_alternatives}
                />
              </div>

            </div>

            {/* Main Ticket Itinerary */}
            <div>
              <TicketItinerary
                trip={activeTrip}
                onSave={handleSaveTrip}
                isSaving={isSaving}
                isSaved={isSaved}
                onReplan={() => setIsReplanOpen(true)}
                onOpenChat={() => setIsChatOpen(true)}
              />
            </div>

          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-4 text-center text-xs text-slate-500 font-mono space-y-2">
        <p>ADVANCED AI-POWERED PERSONALIZED TRIP PLANNING SYSTEM</p>
        <p className="text-[11px] text-slate-600">College Project Demonstration Edition • Node.js Backend • Claude AI • Open-Meteo • SQLite Storage</p>
      </footer>

      {/* Modals & Drawers */}
      <ReplanModal
        isOpen={isReplanOpen}
        onClose={() => setIsReplanOpen(false)}
        originalTrip={activeTrip}
        onReplanSubmit={handleReplanSubmit}
        isReplanning={isReplanning}
      />

      <MyTripsDrawer
        isOpen={isMyTripsOpen}
        onClose={() => setIsMyTripsOpen(false)}
        savedTrips={savedTrips}
        onLoadTrip={(trip) => {
          setActiveTrip(trip);
          setIsSaved(true);
          showToast(`Loaded saved trip for ${trip.destination}`);
        }}
        onDeleteTrip={handleDeleteTrip}
        onNewTrip={() => {
          setActiveTrip(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AIChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        tripContext={activeTrip}
      />

    </div>
  );
}
