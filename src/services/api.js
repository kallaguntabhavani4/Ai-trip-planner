// src/services/api.js
// Frontend API Client - Interacts ONLY with Node.js Backend API (No direct Claude API calls!)

const API_BASE = '/api/trips';

/**
 * Generate a new trip itinerary via backend
 */
export async function generateTrip(params) {
  const response = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Server error (${response.status})`);
  }

  const data = await response.json();
  return data.trip;
}

/**
 * Send chat query to AI Travel Assistant via backend
 */
export async function chatAssistant(tripContext, message) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tripContext, message })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || 'AI Chat service unavailable.');
  }

  return await response.json();
}

/**
 * Replan existing trip with modified constraints
 */
export async function replanTrip(originalTrip, updatedParams) {
  const response = await fetch(`${API_BASE}/replan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ originalTrip, updatedParams })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to replan trip.');
  }

  const data = await response.json();
  return data.trip;
}

/**
 * Fetch all saved trips from backend database
 */
export async function fetchSavedTrips() {
  const response = await fetch(`${API_BASE}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  });

  if (!response.ok) {
    throw new Error('Failed to load saved trips.');
  }

  const data = await response.json();
  return data.trips || [];
}

/**
 * Save trip to backend database
 */
export async function saveTripToDb(trip) {
  const response = await fetch(`${API_BASE}/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trip })
  });

  if (!response.ok) {
    throw new Error('Failed to save trip.');
  }

  const data = await response.json();
  return data.trip;
}

/**
 * Delete trip from backend database
 */
export async function deleteTripFromDb(id) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Failed to delete trip.');
  }

  return await response.json();
}
