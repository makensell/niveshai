// components/WorldMap.jsx
"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

export default function WorldMap() {
  const globeEl = useRef();
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 420 });

  useEffect(() => {
    setMounted(true);
    const updateDims = () => {
      const container = document.getElementById('globe-container');
      if (container) {
        setDimensions({ width: container.offsetWidth, height: container.offsetHeight });
      }
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  useEffect(() => {
    if (mounted && globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      globeEl.current.pointOfView({ lat: 21.0, lng: 78.0, altitude: 1.8 }, 2000);
    }
  }, [mounted]);

  // Comprehensive Global Interconnected Liquidity & Trade Grid
  const arcsData = [
    // --- NORTH AMERICA & SOUTH AMERICA ---
    { startLat: 40.7128, startLng: -74.0060, endLat: 43.6532, endLng: -79.3832, color: ['#3b82f6', '#3b82f6'], stroke: 1.0 }, // New York -> Toronto
    { startLat: 40.7128, startLng: -74.0060, endLat: -23.5505, endLng: -46.6333, color: ['#3b82f6', '#f59e0b'], stroke: 1.1 }, // New York -> Sao Paulo
    
    // --- TRANSATLANTIC CORRIDOR ---
    { startLat: 40.7128, startLng: -74.0060, endLat: 51.5074, endLng: -0.1278, color: ['#10b981', '#3b82f6'], stroke: 1.5 }, // New York -> London
    { startLat: 51.5074, startLng: -0.1278, endLat: 50.1109, endLng: 8.6821, color: ['#3b82f6', '#3b82f6'], stroke: 1.2 }, // London -> Frankfurt
    { startLat: 50.1109, startLng: 8.6821, endLat: 47.3769, endLng: 8.5417, color: ['#3b82f6', '#3b82f6'], stroke: 1.0 }, // Frankfurt -> Zurich

    // --- EUROPE & MIDDLE EAST TO INDIA ---
    { startLat: 51.5074, startLng: -0.1278, endLat: 23.1600, endLng: 72.6800, color: ['#3b82f6', '#10b981'], stroke: 1.6 }, // London -> GIFT City
    { startLat: 51.5074, startLng: -0.1278, endLat: 25.2048, endLng: 55.2708, color: ['#3b82f6', '#f59e0b'], stroke: 1.2 }, // London -> Dubai
    { startLat: 25.2048, startLng: 55.2708, endLat: 19.0760, endLng: 72.8777, color: ['#ef4444', '#10b981'], stroke: 1.8 }, // Dubai -> Mumbai
    { startLat: 24.7136, startLng: 46.6753, endLat: 25.2048, endLng: 55.2708, color: ['#ef4444', '#f59e0b'], stroke: 1.0 }, // Riyadh -> Dubai

    // --- AFRICA INTERCONNECTIVITY ---
    { startLat: -26.2041, startLng: 28.0473, endLat: 51.5074, endLng: -0.1278, color: ['#f59e0b', '#3b82f6'], stroke: 1.1 }, // Johannesburg -> London
    { startLat: -26.2041, startLng: 28.0473, endLat: 25.2048, endLng: 55.2708, color: ['#f59e0b', '#f59e0b'], stroke: 1.2 }, // Johannesburg -> Dubai

    // --- ASIA-PACIFIC INTERCONNECTED MESH ---
    { startLat: 35.6762, startLng: 139.6503, endLat: 37.5665, endLng: 126.9780, color: ['#8b5cf6', '#8b5cf6'], stroke: 1.1 }, // Tokyo -> Seoul
    { startLat: 35.6762, startLng: 139.6503, endLat: 22.3193, endLng: 114.1694, color: ['#8b5cf6', '#3b82f6'], stroke: 1.3 }, // Tokyo -> Hong Kong
    { startLat: 22.3193, startLng: 114.1694, endLat: 31.2304, endLng: 121.4737, color: ['#3b82f6', '#3b82f6'], stroke: 1.0 }, // Hong Kong -> Shanghai
    { startLat: 22.3193, startLng: 114.1694, endLat: 1.3521, endLng: 103.8198, color: ['#3b82f6', '#f59e0b'], stroke: 1.4 }, // Hong Kong -> Singapore
    { startLat: 1.3521, startLng: 103.8198, endLat: -33.8688, endLng: 151.2093, color: ['#f59e0b', '#8b5cf6'], stroke: 1.2 }, // Singapore -> Sydney

    // --- GIFT NIFTY & ASIAN ARTERIES TO INDIA ---
    { startLat: 1.3521, startLng: 103.8198, endLat: 23.1600, endLng: 72.6800, color: ['#f59e0b', '#10b981'], stroke: 2.0 }, // Singapore -> GIFT City
    { startLat: 23.1600, startLng: 72.6800, endLat: 19.0760, endLng: 72.8777, color: ['#10b981', '#10b981'], stroke: 2.2 }, // GIFT City -> Mumbai
    { startLat: 35.6762, startLng: 139.6503, endLat: 12.9716, endLng: 77.5946, color: ['#8b5cf6', '#10b981'], stroke: 1.4 }, // Tokyo -> Bengaluru
  ];

  // Pulsing City Markers Across All Continents
  const ringsData = [
    { lat: 19.0760, lng: 72.8777, name: "MUMBAI" },
    { lat: 23.1600, lng: 72.6800, name: "GIFT CITY" },
    { lat: 12.9716, lng: 77.5946, name: "BENGALURU" },
    { lat: 40.7128, lng: -74.0060, name: "NEW YORK" },
    { lat: 43.6532, lng: -79.3832, name: "TORONTO" },
    { lat: -23.5505, lng: -46.6333, name: "SAO PAULO" },
    { lat: 51.5074, lng: -0.1278, name: "LONDON" },
    { lat: 50.1109, lng: 8.6821, name: "FRANKFURT" },
    { lat: 25.2048, lng: 55.2708, name: "DUBAI" },
    { lat: -26.2041, lng: 28.0473, name: "JOHANNESBURG" },
    { lat: 1.3521, lng: 103.8198, name: "SINGAPORE" },
    { lat: 22.3193, lng: 114.1694, name: "HONG KONG" },
    { lat: 35.6762, lng: 139.6503, name: "TOKYO" },
    { lat: -33.8688, lng: 151.2093, name: "SYDNEY" },
  ];

  if (!mounted) return <div className="h-[420px] w-full bg-slate-900/50 animate-pulse rounded-xl border border-slate-800" />;

  return (
    <div id="globe-container" className="relative w-full h-[420px] rounded-xl overflow-hidden border border-slate-800 bg-[#05070a] shadow-2xl mt-6 group">
      
      {/* Tactical Header Overlay */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[10px] md:text-xs font-bold text-emerald-400 tracking-widest bg-black/80 p-2.5 rounded-lg border border-emerald-900/60 backdrop-blur-md space-y-1">
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>GLOBAL HYPER-CONNECTED NETWORK</span>
        </div>
        <div className="text-[9px] text-slate-400 font-normal">
          ACTIVE NODES: 14 EXCHANGES | 18 TRADE VECTORS
        </div>
      </div>
      
      {/* Tactical Footer Overlay */}
      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center space-x-4 font-mono text-[9px] bg-black/80 p-2 rounded-lg border border-slate-800 backdrop-blur-md">
        <div className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span><span className="text-slate-300">Equity / GIFT Nifty</span></div>
        <div className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span><span className="text-slate-300">Western Liquidity</span></div>
        <div className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span><span className="text-slate-300">EM / Middle East</span></div>
        <div className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-purple-500"></span><span className="text-slate-300">APAC Tech Corridor</span></div>
      </div>

      <div className="absolute bottom-4 right-4 z-10 text-[10px] font-mono text-slate-500 bg-black/80 p-2 rounded border border-slate-800 backdrop-blur-sm">
        Drag to rotate • Scroll to zoom
      </div>

      <Globe
        ref={globeEl}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="https://unpkg.com/three-globe/example/img/earth-dark.jpg"
        bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
        
        // Arc Streams
        arcsData={arcsData}
        arcColor="color"
        arcStroke={(d) => d.stroke}
        arcDashLength={0.3}
        arcDashGap={0.1}
        arcDashAnimateTime={1800}
        arcsTransitionDuration={0}
        
        // Pulsing Rings for Global Exchanges
        ringsData={ringsData}
        ringColor={() => '#10b981'}
        ringMaxRadius={4}
        ringPropagationSpeed={2}
        ringRepeatPeriod={1000}

        // Atmosphere
        atmosphereColor="#10b981"
        atmosphereAltitude={0.18}
      />
    </div>
  );
}