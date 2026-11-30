export type ThemeMode = 'light' | 'dark';

export interface ProductStat {
  label: string;
  value: string;
}

export interface ProductModule {
  title: string;
  desc: string;
}

export interface AICapability {
  title: string;
  desc: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  link: string;
  color: string;
  colorLight: string;
  colorBorder: string;
  icon: string;
  status: string;
  features: string[];
  stats: ProductStat[];
  modules: ProductModule[];
  aiCapabilities: AICapability[];
  mobileFeatures: string[];
  competitorEdge: string[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  website: string;
}
