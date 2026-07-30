// components/GlobalTicker.jsx
export default function GlobalTicker() {
  // Representative global data to give the terminal a worldwide feel
  const indices = [
    { name: "S&P 500", val: "5,432.10", change: "+1.2%" },
    { name: "NASDAQ", val: "17,123.45", change: "+1.5%" },
    { name: "FTSE 100", val: "8,145.20", change: "-0.4%" },
    { name: "NIKKEI 225", val: "38,543.10", change: "+0.8%" },
    { name: "HANG SENG", val: "18,432.22", change: "-1.1%" },
    { name: "DAX", val: "18,234.50", change: "+0.3%" },
    { name: "CRUDE WTI", val: "$82.10", change: "+2.1%" },
    { name: "GOLD", val: "$2,341.50", change: "+0.5%" }
  ];

  // Duplicate the array so the scrolling loop is seamless
  const tickerItems = [...indices, ...indices, ...indices];

  return (
    <div className="w-full bg-black/50 border-b border-emerald-900/50 overflow-hidden py-2 flex whitespace-nowrap sticky top-0 z-50 backdrop-blur-md">
      <div className="flex animate-marquee space-x-12 px-4">
        {tickerItems.map((idx, i) => (
          <div key={i} className="flex items-center space-x-3 text-xs font-mono tracking-widest">
            <span className="text-slate-500">{idx.name}</span>
            <span className="text-white font-bold">{idx.val}</span>
            <span className={idx.change.startsWith('+') ? "text-emerald-400" : "text-rose-500"}>
              {idx.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}