// lib/analyzeStock.js

function calculateSMA(prices, period) {
  if (prices.length < period) return null;
  const slice = prices.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

function calculateRSI(prices, period = 14) {
  if (prices.length < period + 1) return null;
  let gains = 0, losses = 0;
  for (let i = prices.length - period; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }
  const avgGain = gains / period;
  const avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  return 100 - (100 / (1 + (avgGain / avgLoss)));
}

export async function fetchAndAnalyzeStock(ticker) {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&range=1y`,
      { cache: 'no-store' }
    );
    if (!res.ok) throw new Error("Ticker not found");
    
    const json = await res.json();
    const result = json.chart.result[0];
    const currentPrice = result.meta.regularMarketPrice;
    
    const closePrices = result.indicators.quote[0].close;
    const timestamps = result.timestamp;

    // Clean data and match dates to prices
    let validData = [];
    for(let i = 0; i < closePrices.length; i++) {
        if(closePrices[i] !== null) {
            validData.push({ time: timestamps[i], price: closePrices[i] });
        }
    }
    
    const pricesOnly = validData.map(d => d.price);
    const sma50 = calculateSMA(pricesOnly, 50);
    const sma200 = calculateSMA(pricesOnly, 200);
    const rsi = calculateRSI(pricesOnly, 14);

    let action = "HOLD";
    let color = "text-amber-400";
    let hexColor = "#fbbf24"; // For the chart line
    let glow = "shadow-[0_0_40px_rgba(251,191,36,0.15)] border-amber-500/30"; // 3D Amber Glow
    let rationale = "Stock is trading in a neutral zone without strong momentum.";

    if (sma50 && sma200 && rsi) {
      if (currentPrice > sma50 && sma50 > sma200 && rsi < 65) {
        action = "BUY";
        color = "text-emerald-400";
        hexColor = "#10b981";
        glow = "shadow-[0_0_40px_rgba(16,185,129,0.2)] border-emerald-500/30"; // 3D Green Glow
        rationale = "Uptrend confirmed (Price > 50DMA > 200DMA) and momentum is not yet overbought.";
      } else if (currentPrice < sma50 && rsi > 70) {
        action = "SELL";
        color = "text-rose-500";
        hexColor = "#f43f5e";
        glow = "shadow-[0_0_40px_rgba(244,63,94,0.2)] border-rose-500/30"; // 3D Red Glow
        rationale = "Downtrend structure (Price < 50DMA) and heavily overbought.";
      } else if (sma50 < sma200) {
        action = "SELL";
        color = "text-rose-500";
        hexColor = "#f43f5e";
        glow = "shadow-[0_0_40px_rgba(244,63,94,0.2)] border-rose-500/30"; // 3D Red Glow
        rationale = "Death Cross active (50DMA < 200DMA). Long-term trend is bearish.";
      }
    }

    // Format the last 60 trading days for the chart
    const chartData = validData.slice(-60).map(d => ({
        date: new Date(d.time * 1000).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        price: parseFloat(d.price.toFixed(2))
    }));

    return {
      ticker, price: currentPrice.toFixed(2),
      sma50: sma50 ? sma50.toFixed(2) : "N/A", sma200: sma200 ? sma200.toFixed(2) : "N/A", rsi: rsi ? rsi.toFixed(1) : "N/A",
      action, color, hexColor, glow, rationale, chartData, ok: true
    };
  } catch (err) {
    return { ok: false, error: "Invalid ticker or data unavailable." };
  }
}