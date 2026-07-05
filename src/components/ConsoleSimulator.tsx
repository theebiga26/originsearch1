import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Shield, Play, HelpCircle, TerminalSquare, Copy, Check } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export const ConsoleSimulator: React.FC = () => {
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'OriginSearch enterprise CLI v2.4.1 initialized.', type: 'success' },
    { text: 'Type "help" to view the interactive deployment API controls.', type: 'output' },
    { text: 'Current secure context: OS-SESSION-ACTIVE (TLS-1.3)', type: 'output' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const parts = trimmed.split(' ');
    const primaryCmd = parts[0];

    const newLines: LogLine[] = [{ text: `originsearch-cli$ ${cmd}`, type: 'input' }];

    switch (primaryCmd) {
      case 'clear':
        setHistory([]);
        return;
      
      case 'help':
        newLines.push(
          { text: 'Available Command Line Operators:', type: 'success' },
          { text: '  deploy [model]  - Bundle & deploy AI weights to serverless infrastructure (e.g. deploy llama3)', type: 'output' },
          { text: '  status          - Query real-time cluster health, latency, and core pod diagnostics', type: 'output' },
          { text: '  scale [count]   - Manually provision fixed GPU cluster bounds (e.g. scale 12)', type: 'output' },
          { text: '  logs            - Fetch live deployment container stdout/stderr pipeline traces', type: 'output' },
          { text: '  clear           - Purge terminal diagnostics output buffer', type: 'output' }
        );
        break;

      case 'deploy':
        const model = parts[1] || 'llama-3.1-8b';
        newLines.push(
          { text: `🚀 Initializing deployment workflow for model registry: [${model}]`, type: 'output' },
          { text: '🔍 Step 1: Downloading weights schema & inspecting safetensors security layout...', type: 'output' },
          { text: '⚡ Step 2: Compiling layers with Origin compiler & building ONNX / TensorRT nodes...', type: 'output' },
          { text: '📦 Step 3: Packaging runtime C++ server into isolated scratch pod...', type: 'success' },
          { text: '📡 Step 4: Synchronizing global ingress router endpoints and load balancers...', type: 'output' },
          { text: `✨ Model [${model}] deployed successfully! Hot-Route active: https://api.originsearch.one/v1/models/${model}`, type: 'success' },
          { text: '📊 Latency: 18.2ms (p99) | Quantization: FP16 | Sleep-State: Enabled (Scale to zero)', type: 'success' }
        );
        break;

      case 'status':
        newLines.push(
          { text: '--- CLUSTER STATUS: INTEGRATED & HEALTHY ---', type: 'success' },
          { text: '  Platform State:   OPERATIONAL (99.99% SLA uptime)', type: 'output' },
          { text: '  Inference Pool:   32 Active dynamic nodes online', type: 'output' },
          { text: '  Average Latency:  24ms global average response', type: 'output' },
          { text: '  Trace Protection: Active (Granular Token Guardrails enabled)', type: 'success' },
          { text: '  Active Cloud VPC: AWS US-East-1 & GCP Frankfurt synced', type: 'output' }
        );
        break;

      case 'scale':
        const count = parts[1] ? parseInt(parts[1], 10) : NaN;
        if (isNaN(count) || count < 0 || count > 500) {
          newLines.push({ text: '❌ Error: Specify a valid integer instance constraint between 1 and 500. Example: scale 15', type: 'error' });
        } else {
          newLines.push(
            { text: `⚡ Readjusting resource bounds limit: scale threshold = [${count}] instances.`, type: 'output' },
            { text: `🔄 Reprovisioning dynamic server arrays to fit threshold bounds...`, type: 'output' },
            { text: `✅ Scaling threshold updated. Minimum containers reserved: 0 | Maximum limits: ${count} pods.`, type: 'success' }
          );
        }
        break;

      case 'logs':
        newLines.push(
          { text: '--- PIPELINE LOG TRACES (LAST 4 ACTIONS) ---', type: 'output' },
          { text: `[${new Date().toLocaleTimeString()}] INFO: Ingress request matched route /v1/chat/completions (Tokens: 242)`, type: 'output' },
          { text: `[${new Date().toLocaleTimeString()}] INFO: Dynamic scale-up trigger. Added container OS-POD-09.`, type: 'success' },
          { text: `[${new Date().toLocaleTimeString()}] DEBUG: KV Cache hit ratio: 95.8% (GPU Memory OK)`, type: 'output' },
          { text: `[${new Date().toLocaleTimeString()}] WARN: Prevented token generation safety violation (semantic guardrail)`, type: 'error' }
        );
        break;

      case '':
        break;

      default:
        newLines.push({ text: `❌ Unknown command: "${primaryCmd}". Type "help" to view available API controls.`, type: 'error' });
        break;
    }

    setHistory((prev) => [...prev, ...newLines]);
    setInputValue('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('npm install -g @originsearch/cli && originsearch login');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-[#132019] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono text-xs text-white">
      {/* Top bar */}
      <div className="bg-[#1A2E22] px-4 py-3 flex items-center justify-between border-b border-white/10 select-none">
        <div className="flex items-center gap-2">
          <TerminalSquare className="w-4 h-4 text-[#C6F135]" />
          <span className="text-white/80 font-bold tracking-tight">originsearch-interactive-shell</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
      </div>

      {/* Code command snippets bar */}
      <div className="bg-[#24382C]/50 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 select-none text-[11px] text-white/60">
        <div className="flex items-center gap-2">
          <span className="bg-[#C6F135]/10 text-[#C6F135] px-1.5 py-0.5 rounded text-[10px] border border-[#C6F135]/20 font-semibold uppercase">Quick Install</span>
          <span className="text-white/80 font-mono">npm install -g @originsearch/cli</span>
        </div>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer self-start sm:self-auto bg-white/5 hover:bg-white/10 px-2 py-1 rounded"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#C6F135]" />
              <span className="text-[#C6F135]">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal History Container */}
      <div className="p-4 flex-1 h-[250px] overflow-y-auto space-y-2 select-text scrollbar-thin">
        {history.map((line, index) => {
          let color = 'text-white/90';
          if (line.type === 'input') color = 'text-white font-bold';
          if (line.type === 'error') color = 'text-red-400';
          if (line.type === 'success') color = 'text-[#C6F135]';
          return (
            <div key={index} className="leading-relaxed whitespace-pre-wrap">
              <span className={color}>{line.text}</span>
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Command prompt inputs */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(inputValue);
        }}
        className="bg-[#1A2E22] px-4 py-3 border-t border-white/10 flex items-center gap-2 select-none"
      >
        <span className="text-[#C6F135] font-bold">originsearch-cli$</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type 'help' or click a command shortcut below..."
          className="bg-transparent flex-1 focus:outline-none text-white selection:bg-[#C6F135]/30"
          aria-label="Terminal command line input"
        />
        <button
          type="submit"
          className="text-[10px] bg-[#C6F135] text-[#1A2E22] px-2.5 py-1 rounded font-semibold hover:scale-105 transition-transform"
        >
          EXECUTE
        </button>
      </form>

      {/* Shortcuts pill bar */}
      <div className="bg-[#132019] px-4 py-2 border-t border-white/5 flex flex-wrap gap-2 items-center select-none text-[10px] text-white/50">
        <span className="font-semibold mr-1">Shortcuts:</span>
        <button
          type="button"
          onClick={() => handleCommand('help')}
          className="bg-white/5 hover:bg-white/10 hover:text-white border border-white/10 px-2 py-0.5 rounded transition-colors"
        >
          help
        </button>
        <button
          type="button"
          onClick={() => handleCommand('deploy mistral-7b')}
          className="bg-[#C6F135]/5 hover:bg-[#C6F135]/15 hover:text-[#C6F135] border border-[#C6F135]/20 px-2 py-0.5 rounded transition-colors"
        >
          deploy mistral-7b
        </button>
        <button
          type="button"
          onClick={() => handleCommand('status')}
          className="bg-white/5 hover:bg-white/10 hover:text-white border border-white/10 px-2 py-0.5 rounded transition-colors"
        >
          status
        </button>
        <button
          type="button"
          onClick={() => handleCommand('scale 8')}
          className="bg-white/5 hover:bg-white/10 hover:text-white border border-white/10 px-2 py-0.5 rounded transition-colors"
        >
          scale 8
        </button>
        <button
          type="button"
          onClick={() => handleCommand('logs')}
          className="bg-white/5 hover:bg-white/10 hover:text-white border border-white/10 px-2 py-0.5 rounded transition-colors"
        >
          logs
        </button>
      </div>
    </div>
  );
};
