// app/api/search/route.js
import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  
  if (!q) return NextResponse.json([]);

  try {
    // Ping Yahoo's free search endpoint
    const res = await fetch(`https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=15&newsCount=0`);
    const data = await res.json();
    
    // Filter the results to only show Indian equities (NSE and BSE)
    const suggestions = data.quotes
      .filter(quote => quote.symbol.endsWith('.NS') || quote.symbol.endsWith('.BO'))
      .map(quote => ({
        symbol: quote.symbol,
        shortname: quote.shortname || quote.longname || "Unknown Company",
        exchange: quote.exchange === 'NSI' ? 'NSE' : 'BSE'
      }))
      .slice(0, 5); // Keep the dropdown clean with the top 5 matches

    return NextResponse.json(suggestions);
  } catch (error) {
    return NextResponse.json([]);
  }
}