import StockSearch from "@/components/StockSearch";
import GlobalTicker from "@/components/GlobalTicker";
import WorldMap from "@/components/WorldMap";
import RadarGrid from "@/components/RadarGrid";
import { fetchYahooQuote, fetchUsdInr, fetchLiveMacro } from "@/lib/fetchMarketData";
import { calculateSignals } from "@/lib/score";

export default async function Home() {
  const [nifty, vix, crude, usdInr, liveMacro] = await Promise.all([
    fetchYahooQuote("^NSEI"),
    fetchYahooQuote("^INDIAVIX"),
    fetchYahooQuote("BZ=F"),
    fetchUsdInr(),
    fetchLiveMacro(),
  ]);

  const { signals, pct, label, colorClass } = calculateSignals(
    { nifty, vix, crude, usdInr },
    liveMacro
  );

  return (
    <main className="min-h-screen flex flex-col relative">
      <div className="fixed inset-0 bg-gradient-to-b from-transparent to-[#05070a] pointer-events-none z-[-1]" />

      <GlobalTicker />

      <div className="flex-1 p-4 md:p-8 w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-16 space-y-6">
              <header className="terminal-card p-6 rounded-xl border-t-4 border-t-emerald-500 shadow-2xl">
                <h1 className="text-3xl font-black tracking-widest text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                  NIVESH.AI
                </h1>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Autonomous Trading Agent</p>
                <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between text-xs font-mono text-slate-400">
                  <span>STATUS: <span className="text-emerald-500 animate-pulse">ONLINE</span></span>
                  <span>LATENCY: 12ms</span>
                </div>
              </header>

              <section className="terminal-card p-8 text-center space-y-4 rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />

                <h2 className="text-xs uppercase tracking-widest text-slate-400 relative z-10">Composite Market Health</h2>
                <div className={`text-8xl font-black font-mono tracking-tighter ${colorClass} drop-shadow-2xl relative z-10`}>
                  {pct}%
                </div>
                <div className={`text-xl font-bold uppercase tracking-widest ${colorClass} relative z-10 bg-slate-950/50 py-2 rounded-lg inline-block px-6 border border-slate-800`}>
                  SIGNAL: {label}
                </div>
              </section>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8 space-y-6">

            <div className="flex items-center space-x-3 pb-2 border-b border-slate-800">
              <div className="h-2 w-2 bg-emerald-500 rounded-full animate-ping" />
              <h3 className="text-sm font-bold tracking-widest text-slate-300">LIVE MACRO INDICATORS</h3>
            </div>

            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {signals.map((sig) => (
                <div key={sig.id} className="terminal-card p-5 rounded-xl flex flex-col justify-between h-32 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 group">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400 group-hover:text-emerald-400 transition-colors line-clamp-2 pr-2">{sig.title}</span>
                    <span className="text-[9px] bg-emerald-950/80 text-emerald-500 px-1.5 py-0.5 rounded border border-emerald-900">LIVE</span>
                  </div>

                  <div>
                    <div className="text-lg font-bold text-white font-mono mt-2">{sig.val}</div>
                    <div className={`text-xs font-bold font-mono mt-1 ${sig.score === 1 ? "text-emerald-500" : sig.score === -1 ? "text-rose-500" : "text-amber-500"}`}>
                      {sig.score === 1 ? "▲ BULL" : sig.score === -1 ? "▼ BEAR" : "▶ NEUT"}
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* --- COMMAND CENTER COMPONENTS --- */}
            <WorldMap />
            <RadarGrid />
            {/* ------------------------------------- */}

            <div className="flex items-center space-x-3 pb-2 border-b border-slate-800 pt-6">
              <div className="h-2 w-2 bg-blue-500 rounded-full animate-ping" />
              <h3 className="text-sm font-bold tracking-widest text-slate-300">QUANTITATIVE ASSET SCANNER</h3>
            </div>

            <StockSearch />

          </div>
        </div>
      </div>
    </main>
  );
}