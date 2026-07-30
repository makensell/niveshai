// app/api/stock/route.js
import { NextResponse } from 'next/server';
import { fetchAndAnalyzeStock } from '@/lib/analyzeStock';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get('ticker');
  
  if (!ticker) return NextResponse.json({ ok: false, error: "No ticker provided" });

  const data = await fetchAndAnalyzeStock(ticker);
  return NextResponse.json(data);
}