import React from 'react';
import { BodyPart } from '../types';

interface BodyScannerProps {
  parts: BodyPart[];
  onPartClick: (part: BodyPart) => void;
  activePartId: string | null;
}

const BodyScanner: React.FC<BodyScannerProps> = ({ parts, onPartClick, activePartId }) => {
  const getPartColor = (id: string) => {
    const part = parts.find(p => p.id === id);
    if (activePartId === id) return '#00f0ff'; // Selected
    if (part?.status === 'Attention') return '#ff0055'; // Alert
    return '#1e293b'; // Default dark
  };

  const getPartOpacity = (id: string) => {
    return activePartId === id ? 0.8 : 0.4;
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Scan Line Effect */}
      <div className="scan-line top-0 left-0 w-full h-1 bg-scifi-cyan opacity-50 shadow-[0_0_20px_#00f0ff] animate-[scan_4s_linear_infinite]" />
      
      {/* Background Grid */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-1 pointer-events-none opacity-20">
         {Array.from({ length: 144 }).map((_, i) => (
           <div key={i} className="border border-scifi-cyan/10"></div>
         ))}
      </div>

      <svg viewBox="0 0 200 400" className="h-[90%] w-auto z-10 drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
        {/* Simplified Human Silhouette */}
        <g 
            onClick={() => onPartClick(parts.find(p => p.id === 'head')!)} 
            className="cursor-pointer transition-all hover:opacity-100"
            style={{ fill: getPartColor('head'), fillOpacity: getPartOpacity('head'), stroke: '#00f0ff', strokeWidth: 1 }}
        >
          <path d="M100 20 C 85 20 75 35 75 50 C 75 65 85 80 100 80 C 115 80 125 65 125 50 C 125 35 115 20 100 20 Z" />
        </g>
        
        <g 
            onClick={() => onPartClick(parts.find(p => p.id === 'chest')!)}
            className="cursor-pointer transition-all hover:opacity-100"
            style={{ fill: getPartColor('chest'), fillOpacity: getPartOpacity('chest'), stroke: '#00f0ff', strokeWidth: 1 }}
        >
          <path d="M 70 85 L 130 85 L 140 160 L 60 160 Z" />
          {/* Lungs schematic details */}
          <path d="M 85 100 Q 90 130 85 150" fill="none" stroke="#00f0ff" strokeWidth="0.5" opacity="0.5"/>
          <path d="M 115 100 Q 110 130 115 150" fill="none" stroke="#00f0ff" strokeWidth="0.5" opacity="0.5"/>
        </g>

        <g 
            onClick={() => onPartClick(parts.find(p => p.id === 'abdomen')!)}
            className="cursor-pointer transition-all hover:opacity-100"
            style={{ fill: getPartColor('abdomen'), fillOpacity: getPartOpacity('abdomen'), stroke: '#00f0ff', strokeWidth: 1 }}
        >
           <path d="M 60 165 L 140 165 L 130 220 L 70 220 Z" />
        </g>

        <g 
            onClick={() => onPartClick(parts.find(p => p.id === 'legs')!)}
            className="cursor-pointer transition-all hover:opacity-100"
            style={{ fill: getPartColor('legs'), fillOpacity: getPartOpacity('legs'), stroke: '#00f0ff', strokeWidth: 1 }}
        >
           <path d="M 70 225 L 95 225 L 90 380 L 75 380 Z" />
           <path d="M 105 225 L 130 225 L 125 380 L 110 380 Z" />
        </g>

        {/* Decorative Skeleton Lines */}
        <line x1="100" y1="80" x2="100" y2="220" stroke="#00f0ff" strokeWidth="2" strokeDasharray="4 2" opacity="0.5" />
      </svg>
      
      {/* Floating Labels */}
      {parts.map((part, i) => (
        <div key={part.id} className="absolute text-[10px] text-scifi-cyan font-display tracking-widest hidden md:block"
             style={{ top: `${20 + i * 20}%`, left: i % 2 === 0 ? '5%' : 'auto', right: i % 2 !== 0 ? '5%' : 'auto' }}>
          {part.id.toUpperCase()} // <span className={part.status === 'Attention' ? 'text-scifi-pink' : 'text-scifi-cyan'}>{part.status}</span>
        </div>
      ))}
    </div>
  );
};

export default BodyScanner;
