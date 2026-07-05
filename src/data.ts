import { StatItem, FeatureItem, TimelineStep, PricingPlan, FAQItem } from './types';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: StatItem[] = [
  {
    id: 'stat-uptime',
    value: '99.99%',
    label: 'Uptime Guarantee',
    description: 'Enterprise SLA backed by multi-region redundant clusters.'
  },
  {
    id: 'stat-inference',
    value: '10M+',
    label: 'Daily Inferences',
    description: 'Ultra-low latency routing at global scale.'
  },
  {
    id: 'stat-deploy',
    value: '500+',
    label: 'Active Deployments',
    description: 'Production AI pipelines operating dynamically.'
  },
  {
    id: 'stat-global',
    value: '24ms',
    label: 'P99 Latency',
    description: 'Global edge delivery with cold-start mitigation.'
  }
];

export const ABOUT_FEATURES: FeatureItem[] = [
  {
    id: 'about-ai',
    title: 'Instant AI Deployment',
    description: 'Deploy HuggingFace, custom PyTorch models, or LLMs with a single click or API call.',
    iconName: 'Cpu',
    badge: 'Core Engine'
  },
  {
    id: 'about-infra',
    title: 'Infrastructure Automation',
    description: 'Zero-configuration serverless infrastructure provisioning with active load-balancing.',
    iconName: 'Layers',
    badge: 'Multi-Cloud'
  },
  {
    id: 'about-lifecycle',
    title: 'Lifecycle Management',
    description: 'A/B testing, blue-green rolling deployments, shadow testing, and automated rollbacks.',
    iconName: 'GitBranch',
    badge: 'Deployment DevOps'
  },
  {
    id: 'about-monitoring',
    title: 'Enterprise Monitoring',
    description: 'Real-time trace debugging, token consumption tracking, input/output guardrails, and anomaly alerts.',
    iconName: 'Activity',
    badge: 'Observability'
  }
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: 1,
    title: 'Connect Infrastructure',
    description: 'Link your cloud accounts (AWS, GCP, Azure) or leverage our fully managed premium multi-tenant cluster with single-sign-on capabilities.',
    details: 'Supports Kubernetes, serverless runtimes, and local bare-metal edge nodes.'
  },
  {
    number: 2,
    title: 'Deploy Models',
    description: 'Upload your weights, register from model registries, or point to any open-source model. Our engine packages it into an optimized C++ runtime container.',
    details: 'Compiled with TensorRT and ONNX Runtime for peak performance.'
  },
  {
    number: 3,
    title: 'Monitor Performance',
    description: 'Track inference latency, token efficiency, memory overhead, and safety telemetry through our high-fidelity enterprise dashboard.',
    details: 'Automated semantic guardrails protect against hallucinated or dangerous responses.'
  },
  {
    number: 4,
    title: 'Scale Automatically',
    description: 'Our routing intelligence shifts workloads dynamically, autoscaling from zero up to thousands of concurrent request nodes in milliseconds.',
    details: 'Saves up to 65% on idle GPU compute costs through intelligent resource sleep states.'
  }
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'feat-engine',
    title: 'AI Deployment Engine',
    description: 'Optimized model serialization, caching layers, and high-performance execution. Deploy anywhere in seconds.',
    iconName: 'Zap'
  },
  {
    id: 'feat-orch',
    title: 'Inference Orchestration',
    description: 'Intelligent routing and request batching across globally distributed GPU hardware pools.',
    iconName: 'Sliders'
  },
  {
    id: 'feat-version',
    title: 'Model Version Control',
    description: 'Seamlessly rollback, deploy shadow instances, and branch live production models with zero downtime.',
    iconName: 'GitCommit'
  },
  {
    id: 'feat-scale',
    title: 'Auto Scaling Infrastructure',
    description: 'Scale physical or virtual GPU clusters on demand. Shrink to zero during off-peak times to optimize burn rate.',
    iconName: 'Maximize'
  },
  {
    id: 'feat-monitoring',
    title: 'Runtime Monitoring',
    description: 'Monitor token billing, user-level request rates, model response times, and payload characteristics in real-time.',
    iconName: 'Eye'
  },
  {
    id: 'feat-cloud-edge',
    title: 'Cloud & Edge Deployment',
    description: 'Run on AWS, Azure, Google Cloud, or self-hosted bare metal servers. Synchronize with secure localized gateways.',
    iconName: 'Globe'
  },
  {
    id: 'feat-security',
    title: 'Security & Compliance',
    description: 'SOC2 compliant pipelines, advanced end-to-end payload encryption, and strict role-based access control.',
    iconName: 'Shield'
  },
  {
    id: 'feat-analytics',
    title: 'Deployment Analytics',
    description: 'Analyze usage heatmaps, historical system performance, and exact token attribution charts.',
    iconName: 'BarChart3'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter',
    price: '$49',
    frequency: 'month',
    description: 'Ideal for early-stage startups and internal development prototypes.',
    features: [
      'Up to 5 concurrent active projects',
      'Shared multi-cloud compute nodes',
      'Basic uptime runtime monitoring',
      'Community Slack & Email Support',
      'Standard payload response latency (under 100ms)',
      '1 Million included free tokens/month'
    ],
    popular: false,
    ctaText: 'Start Free Trial'
  },
  {
    id: 'plan-professional',
    name: 'Professional',
    price: '$199',
    frequency: 'month',
    description: 'Perfect for scaling businesses requiring high availability and automated scale.',
    features: [
      'Unlimited active projects & models',
      'Dedicated scaling cluster infrastructure',
      'Advanced trace observability & alerts',
      '24/7 Priority Email & Discord support',
      'P99 latency guarantee (<30ms)',
      '10 Million included free tokens/month',
      'A/B Testing & shadow traffic routing'
    ],
    popular: true,
    ctaText: 'Deploy Now'
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 'Custom',
    frequency: 'contract',
    description: 'Built for enterprise-grade AI platforms requiring sovereign data boundaries and custom hardware pipelines.',
    features: [
      'Sovereign multi-tenant / local on-premise installation',
      'Custom hardware clusters with H100/A100 GPU pools',
      'Guaranteed 99.99% service SLA backed by legal contract',
      'Dedicated TAM & round-the-clock enterprise support',
      'Custom proprietary LLM quantization and compilation',
      'Role-based granular access control (RBAC) & SOC2 audits',
      'Tailored payload token billing optimization and analytics'
    ],
    popular: false,
    ctaText: 'Contact Sales'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is OriginSearch.one?',
    answer: 'OriginSearch.one is an enterprise-grade AI Deployment and Orchestration Platform. It sits between your trained machine learning models (or open-source LLMs) and your production applications. It automates model serialization, serverless scaling, API gateway routing, and real-time observability to ensure high reliability and low latency for your production AI services.'
  },
  {
    id: 'faq-2',
    question: 'Which cloud providers are supported?',
    answer: 'We support multi-cloud orchestrations across Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure, as well as private bare-metal servers or local edge gateways. You can link your cloud credentials securely to deploy models directly into your secure Virtual Private Cloud (VPC).'
  },
  {
    id: 'faq-3',
    question: 'Can I deploy custom containerized models?',
    answer: 'Absolutely. You can deploy pre-packaged Docker/OCI containers, direct HuggingFace repositories, Triton model configurations, or raw model weights (e.g., safetensors). Our compiler translates and optimizes these assets into a streamlined containerized C++ runtime for maximum speed.'
  },
  {
    id: 'faq-4',
    question: 'Does it support auto scaling?',
    answer: 'Yes, our platform features highly intelligent, instantaneous scaling. When traffic spikes, OriginSearch provisions serverless GPU worker threads within milliseconds. Conversely, when idle, the infrastructure automatically scales down to zero, saving you up to 65% in computing waste.'
  },
  {
    id: 'faq-5',
    question: 'Is model versioning included?',
    answer: 'Yes! OriginSearch acts as a comprehensive ML Registry with robust Git-like version control. You can perform blue-green deployments, route a specific percentage of live traffic to new model releases (canary testing), or run shadow testing where requests are mirrored to a new version without impacting users.'
  },
  {
    id: 'faq-6',
    question: 'Is there an API or SDK available?',
    answer: 'Yes. We provide a fully documented REST API, a Python SDK (`originsearch-sdk`), and a CLI tool for direct integration into your existing CI/CD pipelines (e.g. GitHub Actions, GitLab CI). You can trigger a new model deployment with a simple `originsearch deploy` command.'
  }
];
