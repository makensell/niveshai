// components/StockSearch.jsx
"use client";

import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StockSearch() {
  const [ticker, setTicker] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ticker.length < 2) {
      setSuggestions([]);
      return;
    }
    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${ticker}`);
        const data = await res.json();
        setSuggestions(data);
      } catch (err) {}
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [ticker]);

  const handleSearch = async (searchQuery) => {
    setLoading(true);
    setResult(null);
    setSuggestions([]);
    setIsTyping(false);
    
    setTicker(searchQuery.replace('.NS', '').replace('.BO', ''));
    let query = searchQuery.toUpperCase();
    if (!query.includes('.') && query !== "") query += ".NS";

    try {
      const res = await fetch(`/api/stock?ticker=${query}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ ok: false, error: "Failed to fetch quantitative data." });
    }
    setLoading(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSearch(ticker);
  };

  return (
    <section className="terminal-card p-6 rounded-xl space-y-4 border-t-4 border-t-emerald-900 mt-8 relative z-10 shadow-2xl bg-[#0a0d12]">
      <h2 className="text-sm font-bold tracking-widest text-emerald-400">QUANTITATIVE ASSET ANALYSIS</h2>
      
      <form onSubmit={onSubmit} className="flex space-x-2 relative">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Search company name or ticker (e.g. Tata, HDFC)..." 
            value={ticker}
            onChange={(e) => { setTicker(e.target.value); setIsTyping(true); }}
            className="w-full bg-slate-900/80 backdrop-blur-sm border border-slate-700 text-white p-3 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-inner"
          />
          
          {isTyping && suggestions.length > 0 && (
            <ul className="absolute z-50 w-full bg-slate-900/95 backdrop-blur-md border border-slate-700 mt-2 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
              {suggestions.map((s, i) => (
                <li 
                  key={i} 
                  onClick={() => handleSearch(s.symbol)} 
                  className="p-4 border-b border-slate-800/50 hover:bg-slate-800 cursor-pointer flex justify-between items-center transition-all"
                >
                  <span className="font-bold text-emerald-400 font-mono">{s.symbol.replace('.NS', '')}</span>
                  <span className="text-xs text-slate-400 truncate ml-4 text-right">{s.shortname}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button type="submit" disabled={loading} className="bg-emerald-900/80 text-emerald-400 px-6 py-3 rounded-lg font-bold hover:bg-emerald-800 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] border border-emerald-700/50">
          {loading ? "SCANNING..." : "ANALYZE"}
        </button>
      </form>

      {/* 3D Glassmorphic Results Card with Chart */}
      {result && result.ok && (
        <div className={`mt-6 p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/5 transition-all duration-500 transform hover:-translate-y-1 ${result.glow}`}>
          
          {/* Header Row */}
          <div className="flex justify-between items-end border-b border-slate-800/60 pb-4">
            <div>
              <div className="text-3xl font-black font-mono tracking-tight drop-shadow-md">{result.ticker.replace('.NS', '')}</div>
              <div className={`text-lg font-bold tracking-widest mt-1 ${result.color} drop-shadow-md`}>
                SIGNAL: {result.action}
              </div>
            </div>
            <div className="text-3xl font-mono text-white drop-shadow-md">₹{result.price}</div>
          </div>
          
          {/* Historical Price Chart */}
          <div className="h-64 w-full mt-6 bg-black/20 rounded-xl p-2 border border-slate-800/50 shadow-inner">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
                <YAxis domain={['auto', 'auto']} stroke="#64748b" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} width={40} />
                <Tooltip 
                   contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(4px)', border: '1px solid #334155', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                   itemStyle={{ color: result.hexColor, fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="price" stroke={result.hexColor} strokeWidth={3} dot={false} activeDot={{ r: 6, fill: result.hexColor, stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Indicators & Rationale */}
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-3 gap-4 text-sm font-mono text-slate-400 bg-black/20 p-4 rounded-xl border border-slate-800/50">
              <div className="flex flex-col"><span>50-DMA</span> <span className="text-white text-lg font-bold">{result.sma50}</span></div>
              <div className="flex flex-col"><span>200-DMA</span> <span className="text-white text-lg font-bold">{result.sma200}</span></div>
              <div className="flex flex-col"><span>RSI (14)</span> <span className="text-white text-lg font-bold">{result.rsi}</span></div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/30 p-4 rounded-xl border-l-4 border-slate-600">
              {result.rationale}
            </p>
          </div>
        </div>
      )}

      {result && !result.ok && (
        <div className="text-rose-500 text-xs font-mono mt-4 p-4 bg-rose-950/30 rounded-xl border border-rose-900">Error: {result.error}</div>
      )}
    </section>
  );
}