// server/services/dbService.js
// Persistent database storage for saved trips using file system JSON database

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '..', 'data', 'trips.json');

function ensureDataFile() {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

export function getAllTrips() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) || [];
  } catch (err) {
    console.error('[DB] Error reading trips:', err);
    return [];
  }
}

export function getTripById(id) {
  const trips = getAllTrips();
  return trips.find(t => t.id === id) || null;
}

export function saveTrip(trip) {
  ensureDataFile();
  const trips = getAllTrips();
  
  const existingIndex = trips.findIndex(t => t.id === trip.id);
  const now = new Date().toISOString();
  
  const updatedTrip = {
    ...trip,
    id: trip.id || `trip_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    updatedAt: now,
    createdAt: trip.createdAt || now
  };

  if (existingIndex >= 0) {
    trips[existingIndex] = updatedTrip;
  } else {
    trips.unshift(updatedTrip); // latest first
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(trips, null, 2), 'utf-8');
  return updatedTrip;
}

export function deleteTrip(id) {
  ensureDataFile();
  const trips = getAllTrips();
  const filtered = trips.filter(t => t.id !== id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
  return { success: true, deletedId: id };
}
