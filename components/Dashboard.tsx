import React, { useState } from 'react';
import { 
  Activity, User, Settings, Download, Mic, MicOff, Search, FileText, Share2, 
  Menu, Fingerprint, Dna, ShieldAlert, HeartPulse
} from 'lucide-react';
import CircularGauge from './CircularGauge';
import BodyScanner from './BodyScanner';
import { MainChart } from './Charts';
import { useGeminiLive } from '../hooks/useGeminiLive';
import { LAB_RESULTS, VITAL_METRICS, BODY_PARTS } from '../constants';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'vitals' | 'insights' | 'scan' | 'profile'>('vitals');
  const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);
  const { connect, disconnect, isConnected, isSpeaking, error } = useGeminiLive();

  const handleBodyPartClick = (part: any) => {
    setSelectedBodyPart(part.id);
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ LAB_RESULTS, VITAL_METRICS }, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "health_report.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="flex flex-col h-screen bg-scifi-bg text-scifi-text font-sans overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-scifi-cyan/20 bg-scifi-bg z-20">
        <div className="flex items-center space-x-3">
          <Activity className="text-scifi-cyan h-6 w-6" />
          <h1 className="text-2xl font-display font-bold tracking-wider text-white">HEALTH SCANNER</h1>
        </div>
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['Vitals', 'Insights', 'Scan', 'Profile'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase() as any)}
                className={`relative px-2 py-1 transition-colors ${
                  activeTab === tab.toLowerCase() ? 'text-scifi-cyan' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
                {activeTab === tab.toLowerCase() && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-scifi-cyan shadow-[0_0_10px_#00f0ff]" />
                )}
              </button>
            ))}
          </div>
          <button className="md:hidden text-white"><Menu /></button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 overflow-y-auto md:overflow-hidden p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 relative">
        
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        {/* LEFT COLUMN: Vitals & Biology */}
        <div className="md:col-span-3 flex flex-col space-y-6 z-10">
           {/* Mini Body Figures (Decorative) */}
           <div className="flex flex-col space-y-4 items-center bg-scifi-panel/40 p-4 rounded-xl border border-scifi-cyan/10">
              <div className="text-xs text-scifi-cyan mb-2 font-display w-full border-b border-scifi-cyan/20 pb-1">SUBJECT HISTORY</div>
              <div className="flex space-x-2 opacity-60">
                <User size={24} className="text-scifi-cyan" />
                <User size={24} className="text-slate-600" />
                <User size={24} className="text-slate-600" />
              </div>
           </div>

           {/* Biology Insights List */}
           <div className="flex-1 bg-scifi-panel/60 p-5 rounded-xl border border-scifi-cyan/20 backdrop-blur-md overflow-hidden flex flex-col">
              <h3 className="text-sm font-display text-scifi-cyan mb-4 flex items-center">
                 <Dna className="mr-2 w-4 h-4" /> BIOLOGY INSIGHTS
              </h3>
              <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {LAB_RESULTS.map((res) => (
                  <div key={res.id} className="group cursor-pointer hover:bg-white/5 p-2 rounded transition-colors">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-lg">{res.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        res.status === 'Normal' ? 'bg-scifi-cyan/20 text-scifi-cyan' : 
                        res.status === 'High' ? 'bg-scifi-pink/20 text-scifi-pink' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mb-1">{res.description}</div>
                    <div className="text-sm font-mono text-white">{res.value} <span className="text-slate-500">{res.unit}</span></div>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* CENTER COLUMN: Body Scan & Main Visuals */}
        <div className="md:col-span-6 flex flex-col relative z-10">
          
          {/* Top Stats Row */}
          <div className="flex justify-between items-start mb-6">
             <div className="flex flex-col">
                <div className="text-6xl font-display font-black text-white/10 absolute top-0 left-0 -z-10">SCAN</div>
             </div>
          </div>

          {/* Body Scanner Container */}
          <div className="flex-1 relative bg-scifi-panel/20 rounded-2xl border border-scifi-cyan/20 p-4 flex flex-col items-center justify-center min-h-[400px]">
             {/* Scanner UI Overlays */}
             <div className="absolute top-4 left-4 text-xs font-mono text-scifi-cyan/60 flex flex-col space-y-1">
                <span>SCAN_MODE: FULL_BODY</span>
                <span>RES: 4K_ULTRA</span>
                <span>ID: #8392-AX</span>
             </div>
             
             <BodyScanner parts={BODY_PARTS} onPartClick={handleBodyPartClick} activePartId={selectedBodyPart} />

             {/* Selected Part Details Popup */}
             {selectedBodyPart && (
               <div className="absolute bottom-4 left-4 right-4 bg-scifi-panel/90 border border-scifi-cyan p-4 rounded-lg backdrop-blur-xl animate-pulse-fast">
                 <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display text-scifi-cyan text-lg">
                        {BODY_PARTS.find(p => p.id === selectedBodyPart)?.name.toUpperCase()}
                      </h4>
                      <p className="text-sm text-white mt-1">
                        {BODY_PARTS.find(p => p.id === selectedBodyPart)?.details}
                      </p>
                    </div>
                    <button onClick={() => setSelectedBodyPart(null)} className="text-slate-400 hover:text-white">X</button>
                 </div>
               </div>
             )}
          </div>

          {/* Bottom Chart Area */}
          <div className="h-48 mt-6 bg-scifi-panel/40 rounded-xl border border-scifi-cyan/10 p-4 relative">
             <h3 className="text-xs font-display text-slate-400 absolute top-3 left-4">VITAL TRENDS</h3>
             <MainChart />
          </div>
        </div>

        {/* RIGHT COLUMN: Metrics & Controls */}
        <div className="md:col-span-3 flex flex-col space-y-6 z-10">
          
          {/* Circular Gauges */}
          <div className="flex flex-col space-y-3">
             {VITAL_METRICS.map((metric) => (
                <CircularGauge 
                  key={metric.name} 
                  value={metric.value} 
                  max={metric.max} 
                  label={metric.name} 
                  subLabel={metric.unit ? `${metric.value} ${metric.unit}` : undefined}
                  color={metric.color}
                />
             ))}
          </div>

          {/* Fingerprint / ID Section */}
          <div className="bg-scifi-panel/60 p-4 rounded-xl border border-scifi-cyan/20 flex items-center space-x-4">
             <div className="p-3 bg-scifi-bg rounded-full border border-scifi-cyan/30 text-scifi-cyan">
               <Fingerprint size={32} />
             </div>
             <div>
               <div className="text-xs text-slate-400">IDENTITY VERIFIED</div>
               <div className="text-lg font-display font-bold">ALEX_D</div>
             </div>
          </div>

          {/* Overall Index Big Number */}
          <div className="bg-gradient-to-br from-scifi-panel to-scifi-cyan/10 p-6 rounded-2xl border border-scifi-cyan/30 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="text-sm font-display text-scifi-cyan mb-2">OVERALL INDEX</div>
             <div className="text-6xl font-display font-bold text-white drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">
               82%
             </div>
             <div className="text-xs text-slate-400 mt-2 text-center">
               Strong biometric health. Presentative forecasting indicates stability.
             </div>
             {/* Decorative Ring */}
             <div className="absolute inset-0 border-4 border-scifi-cyan/10 rounded-full scale-150 animate-pulse" />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mt-auto">
             <button 
                onClick={handleDownload}
                className="flex items-center justify-center p-3 rounded-lg bg-scifi-panel hover:bg-scifi-cyan/20 border border-scifi-cyan/30 transition-all text-sm font-bold"
             >
                <Download size={16} className="mr-2" /> REPORT
             </button>
             <button className="flex items-center justify-center p-3 rounded-lg bg-scifi-panel hover:bg-scifi-cyan/20 border border-scifi-cyan/30 transition-all text-sm font-bold text-scifi-pink">
                <ShieldAlert size={16} className="mr-2" /> ALERTS
             </button>
          </div>
        </div>

      </main>

      {/* Floating AI Voice Assistant */}
      <div className="fixed bottom-6 right-6 z-50">
         <div className={`transition-all duration-300 ${isConnected ? 'scale-100 translate-y-0' : 'translate-y-2'}`}>
            {error && (
              <div className="absolute bottom-full mb-2 right-0 w-64 p-3 bg-red-900/90 border border-red-500 rounded text-xs text-white">
                {error}
              </div>
            )}
            
            <button 
              onClick={isConnected ? disconnect : connect}
              className={`
                group flex items-center justify-center w-16 h-16 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.3)] 
                border-2 transition-all duration-300
                ${isConnected 
                  ? 'bg-scifi-cyan/20 border-scifi-cyan animate-pulse-fast' 
                  : 'bg-scifi-panel border-scifi-cyan/50 hover:border-scifi-cyan hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]'
                }
              `}
            >
               {isConnected ? (
                 isSpeaking ? (
                   <div className="flex space-x-1 items-center h-6">
                     <span className="w-1 h-3 bg-scifi-cyan animate-[bounce_1s_infinite]"></span>
                     <span className="w-1 h-5 bg-scifi-cyan animate-[bounce_1s_infinite_0.1s]"></span>
                     <span className="w-1 h-3 bg-scifi-cyan animate-[bounce_1s_infinite_0.2s]"></span>
                   </div>
                 ) : (
                   <Mic className="text-scifi-cyan w-8 h-8" />
                 )
               ) : (
                 <MicOff className="text-slate-400 group-hover:text-scifi-cyan w-8 h-8 transition-colors" />
               )}
            </button>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-scifi-cyan/80 whitespace-nowrap">
              AI ASSISTANT
            </div>
         </div>
      </div>

    </div>
  );
};

export default Dashboard;
