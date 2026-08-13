export interface UrlBreakdown {
  raw: string;
  isValid: boolean;
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  subdomain: string;
  registeredDomain: string;
  tld: string;
  ipAddress: string | null;
  queryParams: Record<string, string>;
}

export interface LexicalAnalysis {
  entropy: number;
  entropyLabel: 'LOW' | 'NORMAL' | 'HIGH' | 'SUSPICIOUS_DGA';
  urlLength: number;
  domainLength: number;
  subdomainCount: number;
  isIpHost: boolean;
  isShortener: boolean;
  shortenerProvider?: string;
  suspiciousTld: boolean;
  tldRiskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  homographDetected: boolean;
  homographDetails: Array<{
    char: string;
    index: number;
    codePoint: string;
    script: string;
    confusedWith: string;
  }>;
  punycodeDomain: string;
  hasSensitiveKeywords: boolean;
  sensitiveKeywords: string[];
  hasSpecialCharAnomalies: boolean;
  anomalyFlags: string[];
  portAnomaly: boolean;
  openRedirectSuspect: boolean;
  redirectParamKey?: string;
  atSymbolRedirection: boolean;
  doubleSlashRedirection: boolean;
  hexEncodingDetected: boolean;
}

export interface SimulatedThreatIntel {
  domainAgeDays: number;
  creationDate: string;
  registrar: string;
  sslIssuer: string;
  sslValid: boolean;
  sslType: 'DV' | 'OV' | 'EV' | 'SELF_SIGNED' | 'NONE';
  sslExpiryDays: number;
  ipGeoLocation: {
    ip: string;
    country: string;
    city: string;
    asn: string;
    isCloudProvider: boolean;
    isTorExitNode: boolean;
    isVpnProxy: boolean;
  };
  threatFeedHits: Array<{
    source: string;
    listed: boolean;
    category?: string;
    lastSeen?: string;
  }>;
  fastFluxDetected: boolean;
  resolvedIps: string[];
}

export interface MitreTechnique {
  id: string;
  name: string;
  tactic: string;
  description: string;
}

export interface AiRedFlag {
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  explanationEn: string;
}

export interface AiAnalysisResult {
  riskScore: number; // 0 to 100
  verdict: 'BENIGN' | 'SUSPICIOUS' | 'MALICIOUS_PHISHING' | 'HIGH_RISK_HARVESTER';
  confidence: number; // 0 to 100
  targetBrandImitated: string | null;
  attackVectors: string[];
  mitreAttackTechniques: MitreTechnique[];
  summaryAr: string;
  summaryEn: string;
  detailedBreakdownAr: string;
  detailedBreakdownEn: string;
  redFlags: AiRedFlag[];
  evasionTactics: string[];
  defensiveRecommendations: Array<{
    stepAr: string;
    stepEn: string;
    priority: 'IMMEDIATE' | 'HIGH' | 'STANDARD';
  }>;
  generatedFirewallRules: {
    snortRule: string;
    suricataRule: string;
    dnsRpz: string;
    squidAcl: string;
  };
}

export interface CompleteAnalysisReport {
  id: string;
  url: string;
  timestamp: string;
  breakdown: UrlBreakdown;
  lexical: LexicalAnalysis;
  intel: SimulatedThreatIntel;
  ai: AiAnalysisResult;
  overallScore: number;
  finalVerdict: 'SAFE' | 'SUSPICIOUS' | 'MALICIOUS';
}
