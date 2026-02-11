import React from 'react';

interface CircularGaugeProps {
  value: number;
  max: number;
  label: string;
  subLabel?: string;
  color?: string;
}

const CircularGauge: React.FC<CircularGaugeProps> = ({ value, max, label, subLabel, color = '#00f0ff' }) => {
  const radius = 30;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / max) * circumference;

  return (
    <div className="flex items-center p-2 rounded-lg bg-scifi-panel/50 backdrop-blur-sm border border-scifi-cyan/10">
      <div className="relative flex items-center justify-center mr-4">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          <circle
            stroke="#1e293b"
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-in-out' }}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        <span className="absolute text-xs font-display font-bold text-white">{value}%</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-bold text-white">{label}</span>
        {subLabel && <span className="text-xs text-slate-400">{subLabel}</span>}
      </div>
    </div>
  );
};

export default CircularGauge;
