import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Server, Zap, Cpu, Sparkles, TrendingDown, Users } from 'lucide-react';

export const AutoScalerInteractive: React.FC = () => {
  const [trafficRps, setTrafficRps] = useState<number>(1850);
  const [infraMode, setInfraMode] = useState<'origin' | 'legacy'>('origin');

  // Interactive calculations
  const calculatePods = (rps: number, mode: 'origin' | 'legacy') => {
    if (mode === 'legacy') return 24; // Legacy is statically over-provisioned
    // Origin scales dynamically: minimum 1 pod, scales up with 1 pod per ~500 rps
    return Math.max(1, Math.ceil(rps / 450));
  };

  const calculateSavings = (rps: number) => {
    const legacyCost = 24 * 0.78 * 730; // 24 GPU instances * hourly rate * hours/month
    const activePods = calculatePods(rps, 'origin');
    // Calculate average dynamic usage (assuming scale-to-zero during non-peak)
    const originDynamicCost = activePods * 0.78 * 730 * 0.45; // 45% load factor average
    const monthlySaved = legacyCost - originDynamicCost;
    const pct = ((legacyCost - originDynamicCost) / legacyCost) * 100;
    return {
      legacyCost: Math.round(legacyCost),
      originCost: Math.round(originDynamicCost),
      saved: Math.round(monthlySaved),
      pct: Math.round(pct)
    };
  };

  const activePods = calculatePods(trafficRps, infraMode);
  const stats = calculateSavings(trafficRps);

  // Grid blocks generator
  const maxBlocks = 24;

  return (
    <div className="w-full bg-[#1A2E22] border border-white/10 rounded-2xl p-6 relative overflow-hidden text-white shadow-2xl">
      {/* Absolute Ambient Background */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#C6F135]/5 blur-[80px] pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Left Interactive Controller */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#C6F135]/10 text-[#C6F135] text-xs font-mono px-3 py-1 rounded-full border border-[#C6F135]/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Interactive ROI Estimator
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Watch the Autoscaling Engine in Action
            </h3>
            <p className="text-xs md:text-sm text-white/70 mt-1.5">
              Drag the traffic slider to simulate enterprise request workloads. See how OriginSearch's dynamic scheduler provisions hardware in real-time.
            </p>
          </div>

          {/* Infrastructure Toggle */}
          <div className="grid grid-cols-2 gap-3 bg-white/5 p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setInfraMode('origin')}
              className={`py-2 text-xs font-mono font-medium rounded-md transition-all ${
                infraMode === 'origin'
                  ? 'bg-[#C6F135] text-[#1A2E22] font-semibold'
                  : 'hover:bg-white/5 text-white/70'
              }`}
            >
              🚀 OriginSearch Serverless
            </button>
            <button
              onClick={() => setInfraMode('legacy')}
              className={`py-2 text-xs font-mono font-medium rounded-md transition-all ${
                infraMode === 'legacy'
                  ? 'bg-white/10 text-white font-semibold'
                  : 'hover:bg-white/5 text-white/70'
              }`}
            >
              ⚠️ Legacy Fixed Cluster
            </button>
          </div>

          {/* Traffic Range Slider */}
          <div className="space-y-3 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#C6F135]" /> Simulated Workload
              </span>
              <span className="text-[#C6F135] font-bold text-sm">
                {trafficRps.toLocaleString()} requests/sec
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={trafficRps}
              onChange={(e) => setTrafficRps(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#C6F135]"
              style={{
                background: `linear-gradient(to right, #C6F135 0%, #C6F135 ${((trafficRps - 100) / 9900) * 100}%, rgba(255,255,255,0.1) ${((trafficRps - 100) / 9900) * 100}%, rgba(255,255,255,0.1) 100%)`
              }}
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40">
              <span>Min (100 RPS)</span>
              <span>Medium Peak (5,000 RPS)</span>
              <span>Ultra Heavy (10,000 RPS)</span>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#24382C] border border-white/10 rounded-xl p-3.5">
              <span className="text-[10px] font-mono text-white/50 block uppercase">
                Active GPU Containers
              </span>
              <span className="text-2xl font-mono font-bold text-white mt-1 block">
                {activePods} / {maxBlocks}
              </span>
              <span className="text-[10px] text-white/40 block mt-0.5">
                {infraMode === 'origin' ? 'Allocated dynamic threads' : 'Fixed static reservation'}
              </span>
            </div>

            <div className="bg-[#24382C] border border-white/10 rounded-xl p-3.5">
              <span className="text-[10px] font-mono text-white/50 block uppercase">
                Monthly Cloud Budget
              </span>
              <span className="text-2xl font-mono font-bold text-[#C6F135] mt-1 block">
                ${infraMode === 'origin' ? stats.originCost.toLocaleString() : stats.legacyCost.toLocaleString()}
              </span>
              <span className="text-[10px] text-[#C6F135]/70 block mt-0.5 flex items-center gap-1 font-mono">
                {infraMode === 'origin' && (
                  <>
                    <TrendingDown className="w-3.5 h-3.5" /> Save {stats.pct}% vs. Static
                  </>
                )}
                {infraMode === 'legacy' && 'Over-paying for idle hardware'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Active Cluster Node Grid Visualizer */}
        <div className="w-full lg:w-1/2 bg-black/40 border border-white/10 rounded-xl p-5 self-stretch flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-[#C6F135]" />
                <span className="text-xs font-mono font-semibold tracking-wider">POD ORCHESTRATION SHIFT MATRIX</span>
              </div>
              <span className="text-[10px] font-mono bg-white/5 text-white/60 px-2 py-0.5 rounded border border-white/10">
                Region: Global-Redundant
              </span>
            </div>

            {/* Container grid representation */}
            <div className="grid grid-cols-6 gap-2.5 my-4">
              {Array.from({ length: maxBlocks }).map((_, index) => {
                const isActive = index < activePods;
                const isBlinking = isActive && Math.random() > 0.45;
                return (
                  <motion.div
                    key={index}
                    layout
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center p-1 border relative overflow-hidden transition-all duration-300 ${
                      isActive
                        ? 'bg-[#C6F135]/15 border-[#C6F135]/50 text-[#C6F135]'
                        : 'bg-white/[0.02] border-white/5 text-white/10'
                    }`}
                  >
                    <Cpu className={`w-4 h-4 ${isActive ? 'text-[#C6F135]' : 'text-white/10'}`} />
                    <span className="text-[7px] font-mono mt-1 font-semibold">
                      OS-{String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Active dynamic indicator light */}
                    {isActive && (
                      <span className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                        isBlinking ? 'bg-red-400' : 'bg-[#C6F135]'
                      } animate-pulse`} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 mt-4 flex items-center justify-between text-xs font-mono text-white/50">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C6F135]" /> Dynamic Active
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400" /> Critical I/O Spike
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/10" /> Sleep State
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
