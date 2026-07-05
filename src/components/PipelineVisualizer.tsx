import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, Sliders, Layers, Server, Activity, ArrowRight, Play, RefreshCw, CheckCircle } from 'lucide-react';

interface VisualNode {
  id: string;
  label: string;
  icon: React.ReactNode;
  status: 'idle' | 'active' | 'success';
  metric: string;
  metricLabel: string;
  details: string[];
}

export const PipelineVisualizer: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('engine');
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([
    'System initialization completed.',
    'Cluster nodes synchronized across 3 regions.',
    'Listening for ingress model deployment payloads...'
  ]);
  const [isSimulating, setIsSimulating] = useState(true);

  // Auto-generate some live-ticker console logs for extra technical credibility
  useEffect(() => {
    if (!isSimulating) return;

    const logTemplates = [
      'Model registration payload received: llama-3.1-70b-instruct.',
      'Analyzing weights schema... safe tensors detected.',
      'Compiling kernel layers with TensorRT: optimized in 143ms.',
      'Ingress router synchronized route /v1/chat/completions.',
      'Autoscaler scaled tier-1 GPU pool [2 -> 5] instances.',
      'Health check successful on node OS-US-WEST-42.',
      'Active concurrent connections: 4,192 clients.',
      'Inference dispatch latency: 18.4ms (p99).',
      'Memory cache hit ratio: 94.2% on Layer 4 kv-cache.',
      'Mitigated anomaly packet at routing proxy.'
    ];

    const interval = setInterval(() => {
      setSimulatedLogs((prev) => {
        const nextLogs = [...prev, `[${new Date().toLocaleTimeString()}] ${logTemplates[Math.floor(Math.random() * logTemplates.length)]}`];
        // Keep last 6 logs
        return nextLogs.slice(-6);
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isSimulating]);

  const nodes: VisualNode[] = [
    {
      id: 'models',
      label: 'AI Models Registries',
      icon: <Cpu className="w-5 h-5" />,
      status: 'success',
      metric: '82 Registered',
      metricLabel: 'PyTorch, safetensors, ONNX',
      details: ['HuggingFace Hub syncing active', 'SafeTensors verification OK', 'Custom weights direct upload secure']
    },
    {
      id: 'engine',
      label: 'Origin Deployment Engine',
      icon: <Zap className="w-5 h-5 text-lime" />,
      status: 'active',
      metric: '0.004s Comp.',
      metricLabel: 'TensorRT & C++ compiler runtime',
      details: ['Kernel fusion level 3 applied', 'FP16 & INT8 Quantization enabled', 'Dynamic batching size: 64']
    },
    {
      id: 'router',
      label: 'Inference Router',
      icon: <Sliders className="w-5 h-5" />,
      status: 'success',
      metric: '24ms Avg Latency',
      metricLabel: 'Semantic multi-region dispatch',
      details: ['Global CDN fallback synced', 'Token routing budget: 100%', 'Blue-Green traffic split: 90/10']
    },
    {
      id: 'scaler',
      label: 'Auto Scaling Layer',
      icon: <Layers className="w-5 h-5" />,
      status: 'success',
      metric: '3ms Scale Trigger',
      metricLabel: 'GPU node allocation bounds',
      details: ['Min instances: 0 (Scale to zero)', 'Max instances: 500 parallel nodes', 'Idle shutdown time: 90 seconds']
    },
    {
      id: 'infra',
      label: 'Production Multi-Cloud',
      icon: <Server className="w-5 h-5" />,
      status: 'success',
      metric: 'AWS, GCP, Azure, Bare-Metal',
      metricLabel: 'Redundant network ingress',
      details: ['Region-1: US-East (Virginia)', 'Region-2: EU-West (Frankfurt)', 'Region-3: AP-East (Tokyo)']
    }
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[1];

  return (
    <div className="w-full bg-[#24382C]/50 border border-white/10 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#C6F135] animate-pulse" />
          <p className="text-sm font-mono text-[#C6F135] font-semibold tracking-wider">LIVE INFRASTRUCTURE VISUALIZATION</p>
        </div>
        <button 
          onClick={() => setIsSimulating(!isSimulating)}
          className="text-xs font-mono bg-white/5 hover:bg-white/10 text-white/70 px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-colors border border-white/10"
        >
          <RefreshCw className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
          {isSimulating ? 'Live Syncing' : 'Paused'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Pipeline Connections */}
        <div className="md:col-span-7 flex flex-col justify-between relative space-y-6">
          {/* Timeline Connector Line */}
          <div className="absolute left-[26px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#C6F135]/50 via-white/10 to-[#C6F135]/40 pointer-events-none" />

          {nodes.map((node, index) => {
            const isActive = activeNodeId === node.id;
            return (
              <div key={node.id} className="relative z-10 flex items-center gap-4">
                {/* Node Dot / Icon Container */}
                <button
                  onClick={() => setActiveNodeId(node.id)}
                  className={`w-[54px] h-[54px] rounded-xl flex items-center justify-center transition-all duration-300 border ${
                    isActive 
                      ? 'bg-[#C6F135] text-[#1A2E22] border-[#C6F135] shadow-[0_0_20px_rgba(198,241,53,0.4)] scale-110' 
                      : 'bg-[#1A2E22] text-white border-white/10 hover:border-[#C6F135]/40 hover:scale-105'
                  }`}
                  aria-label={`Select pipeline step ${node.label}`}
                >
                  {node.icon}
                </button>

                {/* Node Label & Quick Metric */}
                <div 
                  onClick={() => setActiveNodeId(node.id)}
                  className="flex-1 text-left cursor-pointer group"
                >
                  <p className={`text-sm font-semibold transition-colors ${isActive ? 'text-[#C6F135]' : 'text-white/90 group-hover:text-white'}`}>
                    {node.label}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] font-mono text-white/50">{node.metric}</span>
                    {index < nodes.length - 1 && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/20" />
                    )}
                  </div>
                </div>

                {/* Animated Particle overlay flowing down the pipeline (simulated via offset delay) */}
                {isSimulating && index < nodes.length - 1 && (
                  <div className="absolute left-[26px] top-[50px] w-0.5 h-[34px] overflow-hidden pointer-events-none">
                    <div 
                      className="w-full h-3 bg-[#C6F135] rounded-full animate-bounce"
                      style={{
                        animation: 'flowDown 1.8s infinite linear',
                        animationDelay: `${index * 0.35}s`
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Side: Interactive Diagnostics Panel */}
        <div className="md:col-span-5 flex flex-col justify-between bg-[#1A2E22]/60 rounded-xl p-5 border border-white/10">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-[#C6F135] bg-[#C6F135]/10 px-2 py-0.5 rounded border border-[#C6F135]/20 uppercase">
                Node Inspector
              </span>
              <span className="text-[10px] font-mono text-white/40 flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#C6F135]" /> Live telemetry
              </span>
            </div>

            <p className="text-base font-semibold text-white tracking-tight">{activeNode.label}</p>
            <p className="text-xs text-white/60 mt-1 mb-4">{activeNode.metricLabel}</p>

            {/* Micro Details List */}
            <div className="space-y-2 mb-6">
              {activeNode.details.map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-white/80">
                  <CheckCircle className="w-3.5 h-3.5 text-[#C6F135] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Quick Stat Panel */}
            <div className="bg-white/5 rounded-lg p-3 border border-white/5">
              <span className="text-[10px] font-mono text-white/40 block">METRIC METADATA</span>
              <span className="text-lg font-mono font-bold text-[#C6F135]">{activeNode.metric}</span>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <span className="text-[10px] font-mono text-white/40 block mb-2">CLI COMPILER STREAM</span>
            <div className="bg-black/40 rounded p-2.5 font-mono text-[9px] text-white/70 h-[84px] overflow-y-auto space-y-1 scrollbar-thin">
              {simulatedLogs.map((log, index) => (
                <div key={index} className="truncate select-none leading-relaxed">
                  <span className="text-[#C6F135]">&gt;</span> {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Styled inline animation for particle flow */}
      <style>{`
        @keyframes flowDown {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(250%); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
