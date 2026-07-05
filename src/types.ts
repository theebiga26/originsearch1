/**
 * Shared Type Definitions for OriginSearch.one
 */

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  detailedPoints?: string[];
}

export interface TimelineStep {
  number: number;
  title: string;
  description: string;
  details: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  frequency: string;
  description: string;
  features: string[];
  popular: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactFormData {
  fullName: string;
  companyName: string;
  email: string;
  requirements: string;
  message: string;
}
