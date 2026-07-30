// components/RadarGrid.jsx
export default function RadarGrid() {
  const sectors = [
    { 
      title: "MACRO STRESS", 
      status: "NOMINAL", 
      detail: "Volatility index stable. No immediate liquidity threats detected.", 
      color: "text-emerald-500" 
    },
    { 
      title: "CENTRAL BANK", 
      status: "HAWKISH", 
      detail: "RBI maintaining rates. High yield environment restricting capital flow.", 
      color: "text-amber-500" 
    },
    { 
      title: "PROCUREMENT", 
      status: "ELEVATED", 
      detail: "Energy overheads climbing. Brent crude testing upper resistance.", 
      color: "text-rose-500" 
    },
    { 
      title: "TRADE POLICY", 
      status: "MONITORING", 
      detail: "Foreign Institutional Investor (FII) outflows balancing with DII.", 
      color: "text-blue-400" 
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {sectors.map((sector, i) => (
        <div key={i} className="terminal-card p-4 rounded-xl flex flex-col items-center text-center space-y-4 border border-slate-800 bg-[#0a0d12] shadow-inner group transition-all hover:border-emerald-500/30">
          <div className="w-full text-center text-[10px] font-bold tracking-widest text-slate-500 uppercase border-b border-slate-800 pb-2">
            {sector.title}
          </div>
          
          <div className="relative w-16 h-16 rounded-full border border-emerald-900/50 bg-slate-900 overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.05)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all">
            <div className="absolute inset-0 rounded-full border border-emerald-500/20"></div>
            <div className="absolute inset-0 rounded-full border border-emerald-500/10 scale-50"></div>
            <div className="w-full h-full rounded-full bg-[conic-gradient(from_0deg,transparent_70%,rgba(16,185,129,0.8)_100%)] animate-[spin_3s_linear_infinite]"></div>
            <div className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_10px_#10b981]"></div>
          </div>
          
          <div className="space-y-1">
            <div className={`text-xs font-bold tracking-widest ${sector.color}`}>
              {sector.status}
            </div>
            <div className="text-[9px] text-slate-400 leading-tight px-2">
              {sector.detail}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}