// server/services/dbService.js
// Persistent database storage for saved trips with multi-environment fallback

import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Primary project data file
const PRIMARY_FILE = path.join(__dirname, '..', 'data', 'trips.json');
// Temp directory fallback for read-only cloud environments like Vercel
const TEMP_FILE = path.join(os.tmpdir(), 'ai_trip_planner_trips.json');

// In-memory fallback cache
let memoryTrips = [];

function getWritableFile() {
  try {
    const primaryDir = path.dirname(PRIMARY_FILE);
    if (!fs.existsSync(primaryDir)) {
      fs.mkdirSync(primaryDir, { recursive: true });
    }
    // Test write permission
    fs.writeFileSync(PRIMARY_FILE, fs.existsSync(PRIMARY_FILE) ? fs.readFileSync(PRIMARY_FILE) : '[]', 'utf-8');
    return PRIMARY_FILE;
  } catch (e) {
    // Primary folder is read-only (e.g. Vercel deployment), fallback to OS temp folder
    try {
      if (!fs.existsSync(TEMP_FILE)) {
        fs.writeFileSync(TEMP_FILE, '[]', 'utf-8');
      }
      return TEMP_FILE;
    } catch (e2) {
      return null; // pure memory mode
    }
  }
}

export function getAllTrips() {
  const targetFile = getWritableFile();
  if (targetFile && fs.existsSync(targetFile)) {
    try {
      const raw = fs.readFileSync(targetFile, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryTrips = parsed;
      }
    } catch (err) {
      console.warn('[DB] Could not parse file trips, using memory:', err.message);
    }
  }
  return memoryTrips;
}

export function getTripById(id) {
  const trips = getAllTrips();
  return trips.find(t => t.id === id) || null;
}

export function saveTrip(trip) {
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
    trips.unshift(updatedTrip);
  }

  memoryTrips = trips;

  // Persist to file if possible
  const targetFile = getWritableFile();
  if (targetFile) {
    try {
      fs.writeFileSync(targetFile, JSON.stringify(trips, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[DB] File write failed, saved in memory cache:', err.message);
    }
  }

  return updatedTrip;
}

export function deleteTrip(id) {
  let trips = getAllTrips();
  trips = trips.filter(t => t.id !== id);
  memoryTrips = trips;

  const targetFile = getWritableFile();
  if (targetFile) {
    try {
      fs.writeFileSync(targetFile, JSON.stringify(trips, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[DB] File delete failed, updated memory cache:', err.message);
    }
  }

  return { success: true, deletedId: id };
}
