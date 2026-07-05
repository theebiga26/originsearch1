import React, { useState } from 'react';
import { PRICING_PLANS } from '../data';
import { Sliders, Sparkles, Server, CheckCircle2, ChevronRight } from 'lucide-react';

export const PricingCalculator: React.FC = () => {
  const [inferences, setInferences] = useState<number>(5000000); // default 5M inferences
  const [dedicatedVpc, setDedicatedVpc] = useState<boolean>(false);

  // Determine optimal plan based on parameters
  const getOptimalPlan = (volume: number, vpc: boolean) => {
    if (vpc || volume > 15000000) {
      return {
        plan: PRICING_PLANS[2], // Enterprise
        reason: vpc 
          ? 'Requires dedicated infrastructure for custom security standards.' 
          : 'High volume requires custom hardware and guaranteed SLAs.'
      };
    }
    if (volume > 1500000) {
      return {
        plan: PRICING_PLANS[1], // Professional
        reason: 'Optimal for mid-scale workloads requiring automated autoscaling.'
      };
    }
    return {
      plan: PRICING_PLANS[0], // Starter
      reason: 'Perfect fit for development environments and low-volume apps.'
    };
  };

  const recommendation = getOptimalPlan(inferences, dedicatedVpc);

  return (
    <div className="w-full bg-white border border-border-custom rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-2 text-xs font-mono text-forest bg-forest/5 px-3 py-1 rounded-full w-fit mb-5 font-semibold">
        <Sparkles className="w-3.5 h-3.5 text-forest" /> PLAN RECOMMENDATION SYSTEM
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Control Column */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h4 className="text-lg font-bold text-gray-900 tracking-tight">Estimate Your Infrastructure Scale</h4>
            <p className="text-xs text-gray-500 mt-1">Adjust parameters to simulate your actual production workloads and safety boundaries.</p>
          </div>

          {/* Volume Slider */}
          <div className="space-y-3 bg-offwhite/50 p-4 rounded-xl border border-gray-100">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-gray-600 flex items-center gap-1.5 font-mono">
                <Sliders className="w-4 h-4 text-forest" /> Monthly Inferences
              </span>
              <span className="text-forest text-sm font-bold bg-lime/20 px-2.5 py-0.5 rounded-full border border-lime/30 font-mono">
                {(inferences / 1000000).toFixed(1)}M requests
              </span>
            </div>
            
            <input
              type="range"
              min="500000"
              max="25000000"
              step="500000"
              value={inferences}
              onChange={(e) => setInferences(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest"
              style={{
                background: `linear-gradient(to right, #1A2E22 0%, #1A2E22 ${((inferences - 500000) / 24500000) * 100}%, #E5E7EB ${((inferences - 500000) / 24500000) * 100}%, #E5E7EB 100%)`
              }}
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-400">
              <span>Starter (0.5M)</span>
              <span>Professional Tier (10M)</span>
              <span>Enterprise Boundary (25M+)</span>
            </div>
          </div>

          {/* Dedicated VPC Toggle */}
          <div className="flex items-center justify-between p-4 bg-offwhite/50 rounded-xl border border-gray-100">
            <div className="flex items-start gap-3">
              <Server className="w-5 h-5 text-forest shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-900">Dedicated Sovereign Cloud</p>
                <p className="text-[11px] text-gray-500">Deploy into your own VPC (AWS, GCP, Azure) to isolate confidential payload data.</p>
              </div>
            </div>
            <button
              onClick={() => setDedicatedVpc(!dedicatedVpc)}
              className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                dedicatedVpc ? 'bg-forest' : 'bg-gray-200'
              }`}
              role="switch"
              aria-checked={dedicatedVpc}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                  dedicatedVpc ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Output Recommendation Column */}
        <div className="lg:col-span-5 bg-forest text-white rounded-xl p-6 flex flex-col justify-between shadow-lg relative overflow-hidden">
          {/* Subtle logo accent behind */}
          <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/[0.02] rounded-full pointer-events-none" />

          <div>
            <span className="text-[10px] font-mono tracking-wider text-lime uppercase font-semibold bg-lime/10 px-2 py-0.5 rounded border border-lime/20">
              RECOMMENDED SUBSCRIPTION
            </span>

            <div className="mt-4 flex items-baseline justify-between">
              <h5 className="text-xl font-bold tracking-tight text-white">{recommendation.plan.name}</h5>
              <div className="text-right">
                <span className="text-2xl font-mono font-extrabold text-lime">{recommendation.plan.price}</span>
                <span className="text-[10px] text-white/60 block font-mono">
                  {recommendation.plan.frequency === 'month' ? '/month' : ''}
                </span>
              </div>
            </div>

            <p className="text-xs text-white/80 mt-2 italic border-l-2 border-lime/40 pl-3">
              "{recommendation.reason}"
            </p>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
              <span className="text-[9px] font-mono text-white/40 block tracking-widest uppercase">Key Plan Deliverables</span>
              {recommendation.plan.features.slice(0, 4).map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-white/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime shrink-0 mt-0.5" />
                  <span className="truncate">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <a
              href="#contact"
              className="w-full bg-lime text-forest font-semibold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-1 hover:bg-white transition-colors cursor-pointer"
            >
              <span>{recommendation.plan.name === 'Enterprise' ? 'Contact Sales Specialists' : 'Get Started Instantly'}</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
