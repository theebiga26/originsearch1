import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Check, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Linkedin, 
  Github, 
  Twitter, 
  Sparkles, 
  Lock, 
  Globe2, 
  Cpu, 
  Activity, 
  ChevronRight, 
  Database,
  Terminal as TerminalIcon,
  HelpCircle,
  Clock,
  Briefcase
} from 'lucide-react';

// Custom Components Imports
import { Navbar } from './components/Navbar';
import { CursorGlow, SubtleGrid } from './components/CursorGlow';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { AutoScalerInteractive } from './components/AutoScalerInteractive';
import { ConsoleSimulator } from './components/ConsoleSimulator';
import { PricingCalculator } from './components/PricingCalculator';
import { Accordion } from './components/Accordion';
import { LucideIcon } from './components/LucideIcon';

// Static Configurations
import { 
  STATS, 
  ABOUT_FEATURES, 
  TIMELINE_STEPS, 
  CORE_FEATURES, 
  PRICING_PLANS, 
  FAQ_ITEMS 
} from './data';

export default function App() {
  // Accordion active state (null means all closed, otherwise holds ID)
  const [activeFaqId, setActiveFaqId] = useState<string | null>('faq-1');

  // Contact Form active state
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    requirements: 'enterprise_api',
    message: ''
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setFormSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setFormSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  // Stagger variants for list item entrances
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] },
    },
  };

  return (
    <div className="relative min-h-screen font-sans antialiased text-gray-900 bg-offwhite selection:bg-lime selection:text-forest">
      {/* Premium Cursor & Backdrop Glows */}
      <CursorGlow />

      {/* Global Responsive Navbar */}
      <Navbar />

      {/* ========================================================= */}
      {/* SECTION 2 — HERO */}
      {/* ========================================================= */}
      <section 
        id="home" 
        className="relative bg-forest pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden flex items-center"
      >
        {/* Subtle grid and glows inside hero */}
        <SubtleGrid className="opacity-20" />
        <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-lime/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-white/[0.02] blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Column: Core Message */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-1.5 bg-lime/10 text-[#C6F135] px-3.5 py-1.5 rounded-full border border-lime/20 text-xs font-mono tracking-wider font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> ENTERPRISE AI ORCHESTRATION LAYER
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              >
                The AI Deployment Platform for{' '}
                <span className="text-[#C6F135] relative inline-block">
                  Scalable Production
                  <span className="absolute bottom-1 left-0 w-full h-1 bg-[#C6F135]/30 rounded" />
                </span>{' '}
                Intelligence
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed font-sans max-w-xl"
              >
                Deploy, orchestrate, monitor, and scale AI models across cloud, edge, and hybrid environments with enterprise-grade automation. Compiles model weights dynamically to highly optimized C++ runtimes.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              >
                <a
                  href="#contact"
                  className="bg-[#C6F135] hover:bg-white text-forest font-mono font-bold text-xs py-4 px-8 rounded-lg transition-all duration-300 shadow-lg text-center flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
                >
                  Start Deploying Now
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#features"
                  className="bg-transparent hover:bg-white/5 text-white/90 hover:text-white font-mono text-xs py-4 px-8 rounded-lg border border-white/20 hover:border-white/50 transition-all text-center flex items-center justify-center gap-2"
                >
                  Explore Platform
                  <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Live Status Tag */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-wrap items-center gap-6 text-[11px] text-white/50 font-mono pt-4 border-t border-white/10"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#C6F135] animate-ping" />
                  <span>Platform: Active v2.4</span>
                </div>
                <div>AWS Partner Network certified</div>
                <div>ISO-27001 & SOC2 Compliant</div>
              </motion.div>
            </div>

            {/* Hero Right Column: Animated Interactive Deployment Visualization */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 w-full"
            >
              <PipelineVisualizer />
            </motion.div>
          </div>

          {/* Core Trust Statistics Banner */}
          <div className="mt-20 border-t border-white/10 pt-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.id} className="text-left space-y-1">
                  <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#C6F135] tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono font-bold text-white uppercase block">
                    {stat.label}
                  </span>
                  <span className="text-[11px] text-white/60 font-sans block max-w-[200px]">
                    {stat.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3 — ABOUT */}
      {/* ========================================================= */}
      <section 
        id="about" 
        className="py-20 md:py-28 bg-offwhite"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl text-left space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-forest tracking-widest uppercase bg-forest/5 px-3 py-1 rounded-full border border-forest/10">
              OPERATIONAL LAYER
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
              Built for Modern AI Operations
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              OriginSearch simplifies the journey from AI development to production deployment. Automate infrastructure provisioning, model versioning, deployment orchestration, runtime monitoring, and scaling through a unified platform.
            </p>
          </div>

          {/* 4 Feature Cards (Responsive Grid) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {ABOUT_FEATURES.map((feat) => (
              <motion.div
                key={feat.id}
                variants={itemVariants}
                className="bg-white border border-gray-200/80 rounded-xl p-6 hover:border-forest/30 transition-all duration-300 group hover:-translate-y-2 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-forest text-white flex items-center justify-center border border-white/5 mb-6 group-hover:bg-[#C6F135] group-hover:text-forest transition-colors shadow-sm">
                    <LucideIcon name={feat.iconName} className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                    {feat.badge}
                  </span>
                  <h3 className="font-display font-bold text-gray-900 text-base mt-2 mb-3 tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {feat.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-gray-100 mt-6 flex items-center text-[11px] font-mono font-bold text-forest group-hover:text-forest/80">
                  <span>Explore Diagnostics</span>
                  <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Dynamic Interactive Autoscaling Cost Simulator */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <AutoScalerInteractive />
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4 — HOW IT WORKS */}
      {/* ========================================================= */}
      <section 
        id="how-it-works" 
        className="py-20 md:py-28 bg-white border-y border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl text-left space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-forest tracking-widest uppercase bg-forest/5 px-3 py-1 rounded-full border border-forest/10">
              DEPLOYMENT LIFECYCLE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
              From Development to Production in Four Steps
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              Our automated compiling pipelines translate standard machine learning artifacts into peak-optimized bare-metal execution nodes. Here is our deployment cycle.
            </p>
          </div>

          {/* Desktop/Mobile Dual timeline step section */}
          <div className="relative">
            {/* Horizontal timeline line (desktop only) */}
            <div className="hidden lg:block absolute top-[45px] left-10 right-10 h-0.5 bg-gray-200" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {TIMELINE_STEPS.map((step) => (
                <div key={step.number} className="space-y-4 relative flex flex-col justify-between">
                  <div>
                    {/* Node Circle Indicator */}
                    <div className="flex items-center gap-4 lg:block">
                      <div className="w-12 h-12 rounded-full bg-forest text-lime font-mono font-black text-sm flex items-center justify-center border-4 border-white shadow-md relative z-20">
                        {String(step.number).padStart(2, '0')}
                      </div>
                      
                      {/* Mobile timeline connecting bar */}
                      <div className="lg:hidden flex-1 h-0.5 bg-gray-200" />
                    </div>

                    <h3 className="font-display font-bold text-gray-900 text-base lg:mt-6 mb-2 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>

                  <div className="bg-offwhite border border-gray-200 p-3.5 rounded-lg text-[11px] font-mono text-gray-500 mt-4 leading-relaxed flex items-start gap-1.5">
                    <span className="text-[#1A2E22] font-extrabold mt-0.5">&gt;</span>
                    <span>{step.details}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5 — FEATURES */}
      {/* ========================================================= */}
      <section 
        id="features" 
        className="py-20 md:py-28 bg-forest text-white relative overflow-hidden"
      >
        <SubtleGrid className="opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lime/5 blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl text-left space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-[#C6F135] tracking-widest uppercase bg-lime/10 px-3 py-1 rounded-full border border-lime/20">
              FEATURE ARSENAL
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Everything You Need to Deploy AI at Scale
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-sans leading-relaxed">
              We replace complex pipeline scripts, hardware headaches, and scaling failures with a unified, high-performance orchestration layer. 
            </p>
          </div>

          {/* 8 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {CORE_FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="bg-surface/50 border border-white/10 rounded-xl p-6 transition-all duration-300 hover:border-[#C6F135]/50 group hover:-translate-y-1.5 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#1A2E22] border border-white/10 text-[#C6F135] flex items-center justify-center group-hover:bg-[#C6F135] group-hover:text-forest transition-colors shadow-sm mb-5">
                    <LucideIcon name={feat.iconName} className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-display font-bold text-white text-sm mb-2 tracking-tight group-hover:text-[#C6F135] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                    {feat.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/40">
                  <span>MODULE OS-{feat.id.split('-')[1].toUpperCase()}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6F135]/40" />
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Console Sandbox inside Features */}
          <div className="mt-16 pt-10 border-t border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 text-left space-y-4">
                <span className="text-[10px] font-mono text-[#C6F135] bg-[#C6F135]/10 px-2.5 py-1 rounded border border-[#C6F135]/20 font-semibold">
                  DEVELOPER PLATFORM
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  A Command Line Engineered for Speed
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                  Avoid clicking through hundreds of UI elements. OriginSearch provides a full-featured terminal CLI client to integrate directly inside your standard GitHub actions, Jenkins runbooks, or local shell profiles.
                </p>
                <div className="space-y-2 mt-4 text-xs font-mono text-white/80">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C6F135]" />
                    <span>Single line deployments (`deploy`)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C6F135]" />
                    <span>Real-time tailing logs stream (`logs`)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C6F135]" />
                    <span>Active VPC cluster health audits (`status`)</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 w-full">
                <ConsoleSimulator />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6 — PRICING */}
      {/* ========================================================= */}
      <section 
        id="pricing" 
        className="py-20 md:py-28 bg-offwhite"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl text-left space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-forest tracking-widest uppercase bg-forest/5 px-3 py-1 rounded-full border border-forest/10">
              PRICING STRUCTURING
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
              Flexible Pricing for Every Team
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              Choose the dedicated tier that aligns with your active engineering throughput. Save up to 65% compared to legacy static hosting on idle resources.
            </p>
          </div>

          {/* 3 Core Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
            {PRICING_PLANS.map((plan) => {
              return (
                <div
                  key={plan.id}
                  className={`bg-white rounded-2xl p-8 border flex flex-col justify-between relative shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    plan.popular 
                      ? 'border-forest ring-1 ring-forest bg-white/95 scale-100 lg:scale-[1.03] z-10' 
                      : 'border-gray-200'
                  }`}
                >
                  {/* Highlight popular plan badge */}
                  {plan.popular && (
                    <span className="absolute top-4 right-4 text-[9px] font-mono bg-forest text-lime font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                      ★ Highly Popular
                    </span>
                  )}

                  <div>
                    <h3 className="font-display font-extrabold text-gray-900 text-lg tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 h-[40px] leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Cost pricing tier display */}
                    <div className="mt-6 flex items-baseline">
                      <span className="text-4xl font-mono font-extrabold text-gray-950 tracking-tighter">
                        {plan.price}
                      </span>
                      <span className="text-xs text-gray-500 font-mono ml-1">
                        {plan.frequency === 'month' ? '/month' : ''}
                      </span>
                    </div>

                    {/* Features list */}
                    <div className="mt-8 space-y-3.5 border-t border-gray-100 pt-6">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed font-sans">
                          <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10">
                    <a
                      href="#contact"
                      className={`w-full text-center block font-mono font-bold text-xs py-3 px-4 rounded-lg transition-colors cursor-pointer ${
                        plan.popular 
                          ? 'bg-forest text-lime hover:bg-forest/90' 
                          : plan.name === 'Enterprise'
                            ? 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                            : 'bg-forest/5 hover:bg-forest/10 text-forest'
                      }`}
                    >
                      {plan.ctaText}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Pricing Estimator Integration */}
          <div className="mt-20">
            <PricingCalculator />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 7 — FAQ */}
      {/* ========================================================= */}
      <section 
        id="faq" 
        className="py-20 md:py-28 bg-white border-y border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column Headers */}
            <div className="lg:col-span-5 text-left space-y-4">
              <span className="text-xs font-mono font-bold text-forest tracking-widest uppercase bg-forest/5 px-3 py-1 rounded-full border border-forest/10">
                KNOWLEDGE MATRIX
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
                Can't locate the technical answer you require? Contact our solutions engineering department directly for full payload specifications, telemetry standards, or customized VPC setups.
              </p>
              <div className="bg-offwhite border border-gray-200 p-4 rounded-xl mt-6">
                <p className="text-xs font-bold text-gray-950 font-display">Looking for integration blueprints?</p>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">Our unified Python SDK, Triton configuration guides, and cluster setup documentation are updated weekly.</p>
                <a href="#contact" className="text-xs font-mono font-bold text-forest hover:text-forest/80 transition-colors mt-3 inline-flex items-center gap-1 cursor-pointer">
                  Speak to an expert <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column Accordion List */}
            <div className="lg:col-span-7 bg-offwhite/50 border border-gray-200/80 rounded-2xl p-6 md:p-8">
              <div className="space-y-2">
                {FAQ_ITEMS.map((item) => (
                  <Accordion
                    key={item.id}
                    item={item}
                    isOpen={activeFaqId === item.id}
                    onToggle={() => setActiveFaqId(activeFaqId === item.id ? null : item.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 8 — CONTACT & FORM */}
      {/* ========================================================= */}
      <section 
        id="contact" 
        className="py-20 md:py-28 bg-forest text-white relative overflow-hidden"
      >
        <SubtleGrid className="opacity-15" />
        <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-lime/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left details pane */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-xs font-mono font-bold text-[#C6F135] tracking-widest uppercase bg-lime/10 px-3 py-1 rounded-full border border-lime/20">
                SECURE COMMUNICATIONS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Let's Build Production AI Together
              </h2>
              <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
                Connect with our team to explore optimized quantization compilation, secure sovereign VPC multi-tenant networking setups, custom hardware orchestration (H100/A100), or advanced token budget routing models.
              </p>

              {/* Tactical Contact Details */}
              <div className="space-y-4 pt-4 border-t border-white/10 text-xs text-white/90">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C6F135] shrink-0" />
                  <div>
                    <p className="font-mono font-bold uppercase tracking-wide text-white/50 text-[10px]">Email support gateway</p>
                    <p className="text-sm font-semibold mt-0.5">solutions@originsearch.one</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C6F135] shrink-0" />
                  <div>
                    <p className="font-mono font-bold uppercase tracking-wide text-white/50 text-[10px]">Response duration guarantee</p>
                    <p className="text-sm font-semibold mt-0.5">Under 12 hours for all tiers (SLA backed)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C6F135] shrink-0" />
                  <div>
                    <p className="font-mono font-bold uppercase tracking-wide text-white/50 text-[10px]">Headquarters location</p>
                    <p className="text-sm font-semibold mt-0.5">San Francisco, California, United States</p>
                  </div>
                </div>
              </div>

              {/* Custom micro testimonial */}
              <div className="bg-[#24382C]/50 border border-white/10 p-4 rounded-xl mt-6 text-xs text-white/80 leading-relaxed font-sans italic">
                "OriginSearch completely streamlined our core Llama inference pipelines. We cut our monthly AWS GPU overhead costs by 54% in the very first week of migration."
                <span className="block mt-2 font-mono font-bold text-[10px] text-[#C6F135] not-italic uppercase">
                  — Director of AI, SynthesizeCorp
                </span>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7 bg-[#24382C]/40 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md">
              {formSubmitted ? (
                /* Success submit message block */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-6 space-y-6 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C6F135] text-forest flex items-center justify-center shadow-lg border border-[#C6F135]/30">
                    <Check className="w-8 h-8" strokeWidth={3} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-white text-xl md:text-2xl tracking-tight">
                      Communication Channel Synced
                    </h3>
                    <p className="text-xs text-white/80 font-sans max-w-md leading-relaxed">
                      Thank you for contacting us, <span className="text-[#C6F135] font-bold">{formData.fullName}</span>. An enterprise solutions architect from our SF office has received your request regarding <span className="text-white font-bold">{formData.companyName || 'your organization'}</span> and will reach out at <span className="text-[#C6F135] font-semibold">{formData.email}</span> within 12 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        fullName: '',
                        companyName: '',
                        email: '',
                        requirements: 'enterprise_api',
                        message: ''
                      });
                    }}
                    className="text-xs font-mono text-[#C6F135] hover:text-white underline"
                  >
                    Submit another response
                  </button>
                </motion.div>
              ) : (
                /* Regular Contact Form */
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-[10px] font-mono text-white/60 uppercase tracking-wider font-bold">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Elena Rostova"
                        className="w-full bg-forest/40 border border-white/10 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#C6F135] focus:ring-1 focus:ring-[#C6F135] transition-all"
                      />
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="companyName" className="text-[10px] font-mono text-white/60 uppercase tracking-wider font-bold">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="e.g. OriginSearch Tech"
                        className="w-full bg-forest/40 border border-white/10 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#C6F135] focus:ring-1 focus:ring-[#C6F135] transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono text-white/60 uppercase tracking-wider font-bold">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="elena@company.com"
                      className="w-full bg-forest/40 border border-white/10 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#C6F135] focus:ring-1 focus:ring-[#C6F135] transition-all"
                    />
                  </div>

                  {/* Deployment Requirements Dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="requirements" className="text-[10px] font-mono text-white/60 uppercase tracking-wider font-bold">
                      Primary Deployment Requirement
                    </label>
                    <select
                      name="requirements"
                      id="requirements"
                      value={formData.requirements}
                      onChange={handleInputChange}
                      className="w-full bg-[#1A2E22] border border-white/10 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#C6F135] transition-all"
                    >
                      <option value="enterprise_api">Enterprise API Integrations & LLM Scaling</option>
                      <option value="private_vpc">Sovereign On-Premise / Dedicated VPC Setup</option>
                      <option value="custom_quantization">Model Compilation & TensorRT Quantization</option>
                      <option value="migration_support">Direct migration from legacy static cluster</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-[10px] font-mono text-white/60 uppercase tracking-wider font-bold">
                      Detailed Message / Inquiries
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Detail your active models list, throughput scale, or cloud hosting questions..."
                      className="w-full bg-forest/40 border border-white/10 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#C6F135] focus:ring-1 focus:ring-[#C6F135] transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full bg-[#C6F135] text-forest font-mono font-bold text-xs py-3.5 px-4 rounded-lg hover:bg-white transition-all hover:scale-105 duration-300 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                  >
                    {formSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-forest border-t-transparent rounded-full animate-spin" />
                        <span>Synchronizing Gateway Payload...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Transmit Message Payload</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 9 — FOOTER */}
      {/* ========================================================= */}
      <footer 
        className="bg-dark text-white pt-16 pb-12 border-t border-white/5 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            {/* Left Column Brand info */}
            <div className="md:col-span-5 space-y-4 text-left">
              <a href="#home" className="flex items-center gap-2 group w-fit">
                <div className="w-7 h-7 rounded bg-white text-forest flex items-center justify-center border border-white/10 group-hover:border-[#C6F135]/50 transition-colors shadow-sm">
                  <span className="text-forest font-extrabold text-xs">O</span>
                </div>
                <span className="text-white font-display text-base font-extrabold tracking-tight">
                  OriginSearch<span className="text-[#C6F135] font-semibold text-[10px] ml-0.5 font-mono">.one</span>
                </span>
              </a>
              <p className="text-xs text-white/60 font-sans max-w-sm leading-relaxed">
                Enterprise AI deployment, orchestration, monitoring, and dynamic lifecycle management platform. Built to compile raw weights to peak-optimized serverless nodes instantly.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="p-2 rounded bg-white/5 text-white/70 hover:text-[#C6F135] hover:bg-white/10 hover:-translate-y-1 transition-all" aria-label="Visit OriginSearch on LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded bg-white/5 text-white/70 hover:text-[#C6F135] hover:bg-white/10 hover:-translate-y-1 transition-all" aria-label="Visit OriginSearch on GitHub">
                  <Github className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded bg-white/5 text-white/70 hover:text-[#C6F135] hover:bg-white/10 hover:-translate-y-1 transition-all" aria-label="Visit OriginSearch on Twitter">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 text-left space-y-4">
              <h4 className="font-mono text-[10px] font-bold text-white/40 uppercase tracking-widest">
                Quick Navigation Links
              </h4>
              <ul className="space-y-2 text-xs font-semibold">
                <li><a href="#about" className="text-white/70 hover:text-[#C6F135] transition-colors">About System</a></li>
                <li><a href="#how-it-works" className="text-white/70 hover:text-[#C6F135] transition-colors">How It Works</a></li>
                <li><a href="#features" className="text-white/70 hover:text-[#C6F135] transition-colors">Features List</a></li>
                <li><a href="#pricing" className="text-white/70 hover:text-[#C6F135] transition-colors">Flexible Pricing</a></li>
                <li><a href="#faq" className="text-white/70 hover:text-[#C6F135] transition-colors">FAQ Matrix</a></li>
              </ul>
            </div>

            {/* Platform Resources */}
            <div className="md:col-span-4 text-left space-y-4">
              <h4 className="font-mono text-[10px] font-bold text-white/40 uppercase tracking-widest">
                System Resources
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-1.5">
                  <span className="text-white/70">Documentation</span>
                  <span className="text-[8px] font-mono bg-white/5 text-white/40 px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-wider scale-95 font-bold">
                    Coming Soon
                  </span>
                </li>
                <li><span className="text-white/40 cursor-not-allowed">Developer Python API</span></li>
                <li><span className="text-white/40 cursor-not-allowed">HuggingFace Registries Integrations</span></li>
                <li><span className="text-white/40 cursor-not-allowed">Triton Config Blueprint</span></li>
                <li className="text-white/70 flex items-center gap-1.5">
                  <span>Server Status</span>
                  <span className="w-2 h-2 rounded-full bg-[#C6F135] animate-pulse" />
                  <span className="text-[10px] font-mono text-[#C6F135]">99.99% OK</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 font-mono gap-4">
            <p>© 2026 OriginSearch.one. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-[#C6F135] transition-colors">Security Guardrails Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-[#C6F135] transition-colors">Terms of Service SLA</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
