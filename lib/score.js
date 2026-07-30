export function calculateSignals(marketData, macroData) {
  const signals = [
    { id: "repo", title: "RBI Policy Rate", val: `${macroData.repo.value}%`, score: macroData.repo.trend === "cut" ? 1 : macroData.repo.trend === "hold" ? 0 : -1, live: true },
    { id: "cpi", title: "CPI Inflation", val: `${macroData.cpi.value}%`, score: macroData.cpi.value <= 6.0 && macroData.cpi.value >= 2.0 ? 1 : -1, live: true },
    { id: "gdp", title: "GDP Growth Rate", val: `${macroData.gdp.value}%`, score: macroData.gdp.trend === "accelerating" ? 1 : -1, live: true },
    { id: "iip", title: "Industrial Output (IIP)", val: `${macroData.iip.value}%`, score: macroData.iip.trend === "expanding" ? 1 : -1, live: true },
    { id: "nifty", title: "Nifty 50 Momentum", val: marketData.nifty.ok ? `${marketData.nifty.price.toFixed(0)} (${marketData.nifty.changePct.toFixed(2)}%)` : "N/A", score: marketData.nifty.changePct >= 0 ? 1 : -1, live: true },
    { id: "vix", title: "India VIX (Fear)", val: marketData.vix.ok ? marketData.vix.price.toFixed(2) : "N/A", score: marketData.vix.price < 18 ? 1 : marketData.vix.price < 22 ? 0 : -1, live: true },
    { id: "usdinr", title: "USD / INR Rate", val: marketData.usdInr.ok ? `₹${marketData.usdInr.rate.toFixed(2)}` : "N/A", score: 0, live: true },
    { id: "crude", title: "Brent Crude", val: marketData.crude.ok ? `$${marketData.crude.price.toFixed(2)}` : "N/A", score: marketData.crude.price < 80 ? 1 : marketData.crude.price < 90 ? 0 : -1, live: true }
  ];

  const totalScore = signals.reduce((acc, curr) => acc + curr.score, 0);
  const pct = Math.round(((totalScore - -8) / (8 - -8)) * 100);
  
  let label = "NEUTRAL";
  let colorClass = "text-amber-400";
  
  if (pct >= 65) { label = "BULLISH"; colorClass = "text-emerald-400"; }
  else if (pct <= 35) { label = "BEARISH"; colorClass = "text-rose-500"; }

  return { signals, pct, label, colorClass };
}