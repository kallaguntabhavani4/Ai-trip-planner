// src/components/BudgetCard.jsx
import React from 'react';
import { DollarSign, CheckCircle2, AlertTriangle, ArrowRightLeft, TrendingDown, Hotel, Utensils, Bus, Ticket, ShoppingBag } from 'lucide-react';

export default function BudgetCard({ breakdown, userBudget, status, alternatives }) {
  if (!breakdown) return null;

  const totalCost = breakdown.total || (
    (breakdown.accommodation || 0) +
    (breakdown.food || 0) +
    (breakdown.transportation || 0) +
    (breakdown.activities || 0) +
    (breakdown.shopping_misc || 0)
  );

  const isOverBudget = status === 'over_budget' || totalCost > userBudget;

  const items = [
    { label: 'Accommodation', amount: breakdown.accommodation, icon: Hotel, color: 'text-indigo-400', bar: 'bg-indigo-500' },
    { label: 'Food & Dining', amount: breakdown.food, icon: Utensils, color: 'text-amber-400', bar: 'bg-amber-500' },
    { label: 'Transportation', amount: breakdown.transportation, icon: Bus, color: 'text-blue-400', bar: 'bg-blue-500' },
    { label: 'Activities & Entry', amount: breakdown.activities, icon: Ticket, color: 'text-emerald-400', bar: 'bg-emerald-500' },
    { label: 'Shopping & Misc', amount: breakdown.shopping_misc, icon: ShoppingBag, color: 'text-purple-400', bar: 'bg-purple-500' },
  ];

  return (
    <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-md">
      
      {/* Header & Status Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-serif">Smart Budget Breakdown</h3>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">ESTIMATED EXPENDITURE VS ALLOCATED BUDGET</p>
        </div>

        {/* Status Badge */}
        {isOverBudget ? (
          <div className="flex items-center space-x-1.5 bg-rose-950/80 text-rose-300 border border-rose-500/40 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-lg shadow-rose-500/10">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span className="tracking-wide uppercase font-mono">OVER BUDGET</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="tracking-wide uppercase font-mono">WITHIN BUDGET</span>
          </div>
        )}
      </div>

      {/* Main Totals Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Your Allocated Budget</p>
            <p className="text-xl sm:text-2xl font-extrabold text-white font-mono mt-1">₹{userBudget.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 font-mono text-sm font-bold">
            TARGET
          </div>
        </div>

        <div className={`p-4 rounded-xl border flex items-center justify-between ${
          isOverBudget ? 'bg-rose-950/30 border-rose-500/30' : 'bg-emerald-950/30 border-emerald-500/30'
        }`}>
          <div>
            <p className="text-xs text-slate-400 font-medium">AI Estimated Total</p>
            <p className={`text-xl sm:text-2xl font-extrabold font-mono mt-1 ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
              ₹{totalCost.toLocaleString()}
            </p>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-extrabold ${
            isOverBudget ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
          }`}>
            {isOverBudget ? `+₹${(totalCost - userBudget).toLocaleString()}` : 'OK'}
          </div>
        </div>
      </div>

      {/* Cost Category Breakdown List */}
      <div className="space-y-3.5 mb-6">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const pct = Math.min(100, Math.round(((item.amount || 0) / totalCost) * 100));
          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <Icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-slate-300 font-semibold">{item.label}</span>
                </div>
                <span className="font-mono text-slate-200 font-bold">₹{(item.amount || 0).toLocaleString()} ({pct}%)</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div className={`h-full ${item.bar} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Over-Budget Cheaper Alternatives Suggestion */}
      {isOverBudget && (
        <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 space-y-3">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <TrendingDown className="w-4 h-4 text-amber-400" />
            <span>AI Cost-Reduction Recommendations</span>
          </div>

          <div className="space-y-2 text-xs">
            {alternatives && alternatives.length > 0 ? (
              alternatives.map((alt, i) => (
                <div key={i} className="bg-slate-950/70 p-3 rounded-lg border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-slate-400 line-through mr-2">Original: {alt.original}</span>
                    <span className="text-amber-300 font-bold">→ Switch to: {alt.alternative}</span>
                  </div>
                  <span className="text-emerald-400 font-mono font-bold bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/30 self-start sm:self-auto">
                    Save {alt.saving}
                  </span>
                </div>
              ))
            ) : (
              <div className="bg-slate-950/70 p-3 rounded-lg border border-amber-500/20 text-slate-300">
                Switch from 4-star hotel to Boutique Homestay near city center to save ~₹3,500. Use shared scooty or bus transit instead of private cabs to save ~₹1,800.
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
