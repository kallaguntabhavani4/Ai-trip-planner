// src/components/WeatherCard.jsx
import React from 'react';
import { Sun, CloudRain, Cloud, Thermometer, Info, ShieldAlert } from 'lucide-react';

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const isRainy = weather.isRainy || (weather.rainProbability && parseInt(weather.rainProbability) > 50);

  return (
    <div className="bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-5 shadow-xl backdrop-blur-md relative overflow-hidden">
      
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          {isRainy ? (
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
              <CloudRain className="w-5 h-5 text-blue-400 animate-bounce" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
              <Sun className="w-5 h-5 text-amber-400" />
            </div>
          )}
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">Destination Weather Report</h3>
            <p className="text-[11px] text-slate-400 font-mono">{weather.destination} • {weather.source || 'Open-Meteo Live'}</p>
          </div>
        </div>

        {/* Condition Tag */}
        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
          isRainy
            ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
            : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
        }`}>
          {weather.condition || 'Pleasant'}
        </span>
      </div>

      {/* Weather Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-3 text-center">
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <p className="text-[10px] text-slate-400 uppercase font-bold">Current Temp</p>
          <p className="text-lg font-extrabold text-amber-400 font-mono">{weather.temp || '26°C'}</p>
        </div>
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <p className="text-[10px] text-slate-400 uppercase font-bold">High / Low</p>
          <p className="text-xs font-bold text-slate-200 font-mono mt-1">{weather.high || '30°C'} / {weather.low || '22°C'}</p>
        </div>
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <p className="text-[10px] text-slate-400 uppercase font-bold">Precipitation</p>
          <p className="text-xs font-bold text-blue-400 font-mono mt-1">{weather.rainProbability || '15%'}</p>
        </div>
      </div>

      {/* AI Weather Adaptation Note */}
      {weather.weatherNote && (
        <div className={`p-3 rounded-xl text-xs flex items-start space-x-2 border ${
          isRainy
            ? 'bg-blue-950/40 border-blue-500/30 text-blue-200'
            : 'bg-amber-950/30 border-amber-500/20 text-amber-200'
        }`}>
          <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5 text-white">AI Weather Adaptation:</span>
            <span>{weather.weatherNote}</span>
          </div>
        </div>
      )}

    </div>
  );
}
