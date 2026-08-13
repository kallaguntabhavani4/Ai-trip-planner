// server/index.js
// Express API Backend Server for AI Trip Planner

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { getWeatherForDestination } from './services/weatherService.js';
import { generateTripItinerary, replanTripItinerary, chatAssistant } from './services/aiService.js';
import { getAllTrips, getTripById, saveTrip, deleteTrip } from './services/dbService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'Advanced AI-Powered Personalized Trip Planning System',
    timestamp: new Date().toISOString(),
    aiEngine: process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.startsWith('sk-ant-') ? 'Anthropic Claude AI (Active)' : 'Intelligent Rule-Based AI Engine (Fallback Mode)'
  });
});

/**
 * 1. POST /api/trips/generate
 * Main endpoint to create day-wise personalized trip itinerary
 */
app.post('/api/trips/generate', async (req, res) => {
  try {
    const { destination, days, budget, travellers, interests } = req.body;

    // Validation
    if (!destination || typeof destination !== 'string' || destination.trim().length === 0) {
      return res.status(400).json({ error: 'Destination is required.' });
    }

    const numDays = parseInt(days);
    if (isNaN(numDays) || numDays < 1 || numDays > 30) {
      return res.status(400).json({ error: 'Days must be a valid number between 1 and 30.' });
    }

    const numBudget = parseInt(budget);
    if (isNaN(numBudget) || numBudget <= 0) {
      return res.status(400).json({ error: 'Budget must be a positive number.' });
    }

    const numTravellers = parseInt(travellers);
    if (isNaN(numTravellers) || numTravellers < 1) {
      return res.status(400).json({ error: 'Travellers count must be at least 1.' });
    }

    console.log(`[API] Generating trip for destination: "${destination.trim()}", days: ${numDays}, budget: ₹${numBudget}`);

    // Fetch weather info
    const weatherInfo = await getWeatherForDestination(destination.trim());

    // Generate itinerary via AI service
    const tripData = await generateTripItinerary({
      destination: destination.trim(),
      days: numDays,
      budget: numBudget,
      travellers: numTravellers,
      interests: Array.isArray(interests) ? interests : [],
      weatherInfo
    });

    const fullTripObject = {
      id: `trip_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      destination: destination.trim(),
      daysCount: numDays,
      budget: numBudget,
      travellers: numTravellers,
      interests: Array.isArray(interests) ? interests : [],
      weather: weatherInfo,
      itinerary: tripData.days,
      budget_breakdown: tripData.budget_breakdown,
      budget_status: tripData.budget_status,
      budget_alternatives: tripData.budget_alternatives,
      tips: tripData.tips,
      packing_suggestions: tripData.packing_suggestions,
      weather_note: tripData.weather_note,
      optimization_notes: tripData.optimization_notes,
      createdAt: new Date().toISOString()
    };

    res.json({
      success: true,
      trip: fullTripObject
    });
  } catch (err) {
    console.error('[API] Error in /api/trips/generate:', err);
    res.status(500).json({
      error: 'Failed to generate trip itinerary. Please try again.',
      details: err.message
    });
  }
});

/**
 * 2. POST /api/trips/chat
 * AI Travel Assistant endpoint
 */
app.post('/api/trips/chat', async (req, res) => {
  try {
    const { tripContext, message } = req.body;
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    const response = await chatAssistant({ tripContext, message: message.trim() });
    res.json({ success: true, ...response });
  } catch (err) {
    console.error('[API] Error in /api/trips/chat:', err);
    res.status(500).json({ error: 'AI Assistant error. Please try again.' });
  }
});

/**
 * 3. POST /api/trips/replan
 * Dynamic Trip Replanning Endpoint
 */
app.post('/api/trips/replan', async (req, res) => {
  try {
    const { originalTrip, updatedParams } = req.body;

    if (!originalTrip || !updatedParams) {
      return res.status(400).json({ error: 'Original trip context and updated parameters are required.' });
    }

    const dest = updatedParams.destination || originalTrip.destination;
    const weatherInfo = await getWeatherForDestination(dest);

    const replannedTripData = await replanTripItinerary({
      originalTrip,
      updatedParams,
      weatherInfo
    });

    const updatedTripObject = {
      ...originalTrip,
      destination: dest,
      daysCount: updatedParams.days || originalTrip.daysCount,
      budget: updatedParams.budget || originalTrip.budget,
      travellers: updatedParams.travellers || originalTrip.travellers,
      interests: updatedParams.interests || originalTrip.interests,
      weather: weatherInfo,
      itinerary: replannedTripData.days,
      budget_breakdown: replannedTripData.budget_breakdown,
      budget_status: replannedTripData.budget_status,
      budget_alternatives: replannedTripData.budget_alternatives,
      tips: replannedTripData.tips,
      packing_suggestions: replannedTripData.packing_suggestions,
      weather_note: replannedTripData.weather_note,
      optimization_notes: replannedTripData.optimization_notes,
      updatedAt: new Date().toISOString()
    };

    res.json({ success: true, trip: updatedTripObject });
  } catch (err) {
    console.error('[API] Error in /api/trips/replan:', err);
    res.status(500).json({ error: 'Failed to replan trip. Please try again.' });
  }
});

/**
 * 4. GET /api/trips
 * Get all saved trips from database
 */
app.get('/api/trips', (req, res) => {
  try {
    const trips = getAllTrips();
    res.json({ success: true, trips });
  } catch (err) {
    console.error('[API] Error in GET /api/trips:', err);
    res.status(500).json({ error: 'Failed to retrieve saved trips.' });
  }
});

/**
 * 5. GET /api/trips/:id
 * Get single trip by ID
 */
app.get('/api/trips/:id', (req, res) => {
  try {
    const trip = getTripById(req.params.id);
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found.' });
    }
    res.json({ success: true, trip });
  } catch (err) {
    console.error('[API] Error in GET /api/trips/:id:', err);
    res.status(500).json({ error: 'Failed to retrieve trip.' });
  }
});

/**
 * 6. POST /api/trips/save
 * Save a trip to database
 */
app.post('/api/trips/save', (req, res) => {
  try {
    const { trip } = req.body;
    if (!trip || !trip.destination) {
      return res.status(400).json({ error: 'Valid trip object is required to save.' });
    }
    const saved = saveTrip(trip);
    res.json({ success: true, trip: saved, message: 'Trip saved successfully!' });
  } catch (err) {
    console.error('[API] Error saving trip:', err);
    res.status(500).json({ error: 'Failed to save trip to database.' });
  }
});

/**
 * 7. DELETE /api/trips/:id
 * Delete trip by ID
 */
app.delete('/api/trips/:id', (req, res) => {
  try {
    const result = deleteTrip(req.params.id);
    res.json({ success: true, message: 'Trip deleted successfully.', ...result });
  } catch (err) {
    console.error('[API] Error deleting trip:', err);
    res.status(500).json({ error: 'Failed to delete trip.' });
  }
});

// Serve frontend static files if built
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found.' });
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.status(404).send('Frontend static files not compiled yet. Run "npm run build" or start Vite dev server.');
    }
  });
});

app.listen(PORT, () => {
  console.log(`================================================================`);
  console.log(`🚀 AI Trip Planner Backend Server running on http://localhost:${PORT}`);
  console.log(`📡 Endpoints: POST /api/trips/generate, POST /api/trips/chat, POST /api/trips/replan`);
  console.log(`================================================================`);
});
