import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const data = [
  { name: '01', a: 4000, b: 2400 },
  { name: '02', a: 3000, b: 1398 },
  { name: '03', a: 2000, b: 9800 },
  { name: '04', a: 2780, b: 3908 },
  { name: '05', a: 1890, b: 4800 },
  { name: '06', a: 2390, b: 3800 },
  { name: '07', a: 3490, b: 4300 },
];

export const MainChart = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff0055" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#ff0055" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
        <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
        <YAxis tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
        <Tooltip 
          contentStyle={{ backgroundColor: '#0a1529', border: '1px solid #00f0ff', color: '#fff' }}
          itemStyle={{ fontSize: '12px' }}
        />
        <Area type="monotone" dataKey="a" stroke="#00f0ff" fillOpacity={1} fill="url(#colorA)" strokeWidth={2} />
        <Area type="monotone" dataKey="b" stroke="#ff0055" fillOpacity={1} fill="url(#colorB)" strokeWidth={2} strokeDasharray="5 5"/>
      </AreaChart>
    </ResponsiveContainer>
  );
};
