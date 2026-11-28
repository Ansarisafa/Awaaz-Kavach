export type SupportedLanguage = 'en' | 'hi' | 'mr' | 'ur';

export type ScamClassification =
  | 'LIKELY SCAM'
  | 'SUSPICIOUS – VERIFY FIRST'
  | 'NO CLEAR WARNING SIGNS';

export type RiskCode = 'HIGH' | 'MEDIUM' | 'LOW';

export type AnalysisMode = 'ai' | 'demo-rule-based';

export interface AnalysisResult {
  classification: ScamClassification;
  riskCode: RiskCode;
  riskLevel: string;
  warningSignsDetected: string[];
  reasons: string[];
  recommendedNextSteps: string[];
  analysisMode: AnalysisMode;
  providerUsed: string;
  language: SupportedLanguage;
  isDemo: boolean;
}

export interface HealthStatus {
  status: 'ok';
  aiConfigured: boolean;
  provider: string;
}

export interface DemoScenario {
  id: string;
  title: string;
  preview: string;
  text: string;
}
