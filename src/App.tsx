import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UrlScanner } from './components/UrlScanner';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { MethodologyGuide } from './components/MethodologyGuide';
import { UrlDeconstructorLab } from './components/UrlDeconstructorLab';
import { CyberAnalystAssistant } from './components/CyberAnalystAssistant';
import { ScanHistory } from './components/ScanHistory';
import { CompleteAnalysisReport } from './types';
import { parseUrlSafe, analyzeLexicalFeatures, generateThreatIntel } from './utils/phishingEngine';
import { ShieldCheck, ShieldAlert, Cpu, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'guide' | 'lab' | 'advisor' | 'history'>('analyzer');
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [currentReport, setCurrentReport] = useState<CompleteAnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [history, setHistory] = useState<CompleteAnalysisReport[]>([]);
  const [aiAssistantQuery, setAiAssistantQuery] = useState<string>('');

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('phishshield_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (report: CompleteAnalysisReport) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.url !== report.url);
      const updated = [report, ...filtered].slice(0, 30);
      try {
        localStorage.setItem('phishshield_history', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Perform full URL Threat Analysis
  const handleAnalyzeUrl = async (rawUrl: string) => {
    if (!rawUrl || !rawUrl.trim()) return;
    setIsLoading(true);
    setErrorMessage(null);
    setActiveTab('analyzer');

    try {
      const breakdown = parseUrlSafe(rawUrl);
      const lexical = analyzeLexicalFeatures(breakdown);
      const intel = generateThreatIntel(breakdown, lexical);

      // Call Gemini 3.7 Flash Threat Intelligence API
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: rawUrl,
          breakdown,
          lexical,
          intel,
        }),
      });

      let aiResult;
      if (response.ok) {
        aiResult = await response.json();
      } else {
        throw new Error('API request failed');
      }

      // Calculate aggregated score
      const finalScore = aiResult.riskScore !== undefined ? aiResult.riskScore : (lexical.suspiciousTld || lexical.homographDetected ? 85 : 12);
      const finalVerdict: 'SAFE' | 'SUSPICIOUS' | 'MALICIOUS' =
        finalScore >= 60 ? 'MALICIOUS' : finalScore >= 25 ? 'SUSPICIOUS' : 'SAFE';

      const fullReport: CompleteAnalysisReport = {
        id: `scan-${Date.now()}`,
        url: rawUrl,
        timestamp: new Date().toISOString(),
        breakdown,
        lexical,
        intel,
        ai: aiResult,
        overallScore: finalScore,
        finalVerdict,
      };

      setCurrentReport(fullReport);
      saveToHistory(fullReport);
    } catch (err: any) {
      console.error('Analysis error:', err);
      // Fallback local heuristic synthesizer
      const breakdown = parseUrlSafe(rawUrl);
      const lexical = analyzeLexicalFeatures(breakdown);
      const intel = generateThreatIntel(breakdown, lexical);
      const isMalicious = lexical.suspiciousTld || lexical.homographDetected || lexical.isIpHost || (lexical.subdomainCount >= 3) || (lexical.entropy > 4.0);
      const score = isMalicious ? 88 : 10;

      const fallbackReport: CompleteAnalysisReport = {
        id: `scan-${Date.now()}`,
        url: rawUrl,
        timestamp: new Date().toISOString(),
        breakdown,
        lexical,
        intel,
        ai: {
          riskScore: score,
          verdict: isMalicious ? 'MALICIOUS_PHISHING' : 'BENIGN',
          confidence: 90,
          targetBrandImitated: lexical.sensitiveKeywords[0] ? lexical.sensitiveKeywords[0].toUpperCase() : null,
          attackVectors: isMalicious ? ['Credential Harvesting', 'Subdomain Spoofing'] : ['Benign'],
          mitreAttackTechniques: isMalicious ? [
            { id: 'T1566.002', name: 'Phishing: Spearphishing Link', tactic: 'Initial Access', description: 'Deceptive link harvesting credentials.' }
          ] : [],
          summaryAr: isMalicious ? `تم رصد مؤشرات خطيرة في الرابط "${rawUrl}" تشير إلى تصيد احتيالي.` : `الرابط "${rawUrl}" سليم ومعاييره طبيعية.`,
          summaryEn: isMalicious ? `High-risk phishing indicators detected for "${rawUrl}".` : `The URL "${rawUrl}" exhibits benign structural integrity.`,
          detailedBreakdownAr: isMalicious ? `تحليل البنية يشير إلى وجود شذوذ معجمي وكلمات حساسة تهدف إلى جمع البيانات.` : `البنية الهيكلية طبيعية ولا يوجد تلاعب بالحروف أو التوجيه.`,
          detailedBreakdownEn: `Technical inspection completed using static and local heuristic fallback.`,
          redFlags: isMalicious ? [
            {
              severity: 'CRITICAL',
              titleAr: 'تزييف الهوية والنطاق',
              titleEn: 'Brand Spoofing',
              explanationAr: 'استغلال كلمات حساسة أو نطاقات فرعية لمحاكاة جهات رسمية.',
              explanationEn: 'Impersonating authentic brand keywords inside foreign domains.'
            }
          ] : [],
          evasionTactics: isMalicious ? ['Subdomain Stacking', 'Hex Obfuscation'] : [],
          defensiveRecommendations: isMalicious ? [
            { stepAr: 'حظر النطاق فوراً على مستوى الـ DNS (Sinkhole).', stepEn: 'Block domain in DNS RPZ sinkhole.', priority: 'IMMEDIATE' }
          ] : [
            { stepAr: 'الرابط آمن للاستخدام.', stepEn: 'Benign link.', priority: 'STANDARD' }
          ],
          generatedFirewallRules: {
            snortRule: `alert tcp $HOME_NET any -> $EXTERNAL_NET $HTTP_PORTS (msg:"PHISH_SUSPECT: ${breakdown.hostname}"; content:"${breakdown.hostname}"; nocase; http_header; sid:9001001; rev:1;)`,
            suricataRule: `drop http $HOME_NET any -> $EXTERNAL_NET any (msg:"Phishing Block: ${breakdown.hostname}"; http.host; content:"${breakdown.hostname}"; sid:9002001; rev:1;)`,
            dnsRpz: `${breakdown.hostname} CNAME .`,
            squidAcl: `acl blocked_phish dstdomain .${breakdown.hostname}\nhttp_access deny blocked_phish`
          }
        },
        overallScore: score,
        finalVerdict: isMalicious ? 'MALICIOUS' : 'SAFE',
      };

      setCurrentReport(fallbackReport);
      saveToHistory(fallbackReport);
    } finally {
      setIsLoading(false);
    }
  };

  // Pre-load a sample on first mount if empty
  useEffect(() => {
    if (!currentReport) {
      handleAnalyzeUrl('https://login.microsoftonline.com.secure-auth-gateway.xyz/common/oauth2/v2.0/authorize?client_id=9481&response_type=code');
    }
  }, []);

  const handleConsultAiFromDashboard = (contextQuery: string) => {
    setAiAssistantQuery(contextQuery);
    setActiveTab('advisor');
  };

  const isAr = lang === 'ar';

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white ${isAr ? 'rtl' : 'ltr'}`} dir={isAr ? 'rtl' : 'ltr'}>
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        historyCount={history.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Tab 1: URL Scanner & Analysis Dashboard */}
        {activeTab === 'analyzer' && (
          <div className="space-y-8">
            <UrlScanner onAnalyze={handleAnalyzeUrl} isLoading={isLoading} lang={lang} />
            {currentReport && (
              <AnalysisDashboard
                report={currentReport}
                lang={lang}
                onConsultAi={handleConsultAiFromDashboard}
              />
            )}
          </div>
        )}

        {/* Tab 2: Master Methodology Guide */}
        {activeTab === 'guide' && (
          <MethodologyGuide
            lang={lang}
            onTrySample={(sampleUrl) => {
              handleAnalyzeUrl(sampleUrl);
            }}
          />
        )}

        {/* Tab 3: Interactive Deconstructor Lab */}
        {activeTab === 'lab' && (
          <UrlDeconstructorLab
            lang={lang}
            onAnalyzeUrl={(url) => {
              handleAnalyzeUrl(url);
            }}
          />
        )}

        {/* Tab 4: AI Cyber Analyst Chat */}
        {activeTab === 'advisor' && (
          <CyberAnalystAssistant
            lang={lang}
            initialQuery={aiAssistantQuery}
            currentUrlContext={currentReport ? {
              url: currentReport.url,
              score: currentReport.overallScore,
              verdict: currentReport.finalVerdict,
              brand: currentReport.ai.targetBrandImitated,
            } : undefined}
          />
        )}

        {/* Tab 5: Scan History */}
        {activeTab === 'history' && (
          <ScanHistory
            history={history}
            onSelectReport={(rep) => {
              setCurrentReport(rep);
              setActiveTab('analyzer');
            }}
            onClearHistory={() => {
              setHistory([]);
              localStorage.removeItem('phishshield_history');
            }}
            lang={lang}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span className="font-bold text-slate-300">PhishShield AI Threat Intelligence Platform</span>
          </div>
          <div>
            {isAr
              ? 'نظام تخصصي متقدم لتحليل الروابط، كشف التصيد، هندسة مصفوفة MITRE ATT&CK وأتمتة الـ SOC.'
              : 'Advanced URL analysis engine, IDN homograph decoder, MITRE ATT&CK mapper, and automated SOC response.'}
          </div>
          <div className="font-mono text-[11px] text-slate-500">
            Engine v3.7 • Gemini Threat Intelligence
          </div>
        </div>
      </footer>
    </div>
  );
}
