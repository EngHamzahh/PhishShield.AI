import React, { useState } from 'react';
import { CompleteAnalysisReport } from '../types';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, Fingerprint, Network, Shield, 
  Cpu, Copy, Check, ExternalLink, Download, FileText, Lock, Globe2, 
  Layers, Terminal, CheckCircle2, ChevronRight, Hash, Activity, Zap
} from 'lucide-react';

interface AnalysisDashboardProps {
  report: CompleteAnalysisReport;
  lang: 'ar' | 'en';
  onConsultAi: (contextText: string) => void;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ report, lang, onConsultAi }) => {
  const [activeSubTab, setActiveSubTab] = useState<'ai' | 'lexical' | 'infrastructure' | 'defense'>('ai');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedToken, setSelectedToken] = useState<string | null>(null);

  const isAr = lang === 'ar';
  const { url, breakdown, lexical, intel, ai, overallScore, finalVerdict } = report;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadReport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `phishing-report-${report.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Score thematic styling for the Sleek Interface
  const getScoreTheme = (score: number) => {
    if (score >= 60) {
      return { 
        ring: '#ef4444', 
        glow: 'shadow-glow', 
        text: 'text-red-500', 
        bgBadge: 'bg-red-500/10 text-red-400 border-red-500/30',
        cardBorder: 'border-red-500/30',
        label: isAr ? 'خطورة قصوى' : 'Critical Threat'
      };
    }
    if (score >= 25) {
      return { 
        ring: '#f97316', 
        glow: 'shadow-glow-orange', 
        text: 'text-orange-400', 
        bgBadge: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
        cardBorder: 'border-orange-500/30',
        label: isAr ? 'مشبوه / خطر متوسط' : 'Medium Suspicious'
      };
    }
    return { 
      ring: '#10b981', 
      glow: 'shadow-glow-emerald', 
      text: 'text-emerald-400', 
      bgBadge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      cardBorder: 'border-emerald-500/30',
      label: isAr ? 'آمن وطبيعي' : 'Low / Clean'
    };
  };

  const scoreTheme = getScoreTheme(overallScore);
  const circumference = 2 * Math.PI * 45; // r=45 -> ~282.7
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  return (
    <div id="analysis-dashboard" className="space-y-6 w-full animate-fadeIn">
      {/* Top Banner: Sleek Radar & Threat Summary Card */}
      <div className={`w-full rounded-3xl p-6 sm:p-8 border ${scoreTheme.cardBorder} bg-slate-900/90 shadow-2xl relative overflow-hidden backdrop-blur-2xl`}>
        {/* Subtle ambient lighting */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 opacity-30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left: Verdict & Description */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border ${scoreTheme.bgBadge}`}>
                {finalVerdict === 'MALICIOUS' && (isAr ? 'تهديد تصيد مؤكد (MALICIOUS PHISHING)' : 'MALICIOUS PHISHING DETECTED')}
                {finalVerdict === 'SUSPICIOUS' && (isAr ? 'رابط مشبوه عالي الخطورة (SUSPICIOUS)' : 'HIGH RISK SUSPICIOUS URL')}
                {finalVerdict === 'SAFE' && (isAr ? 'رابط آمن وسليم (BENIGN)' : 'SAFE BENIGN URL')}
              </span>
              {ai.targetBrandImitated && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30">
                  {isAr ? `ينتحل هوية: ${ai.targetBrandImitated}` : `Target: ${ai.targetBrandImitated}`}
                </span>
              )}
              <span className="text-xs text-slate-400 font-mono">
                {isAr ? `مستوى الثقة: ${ai.confidence}%` : `Confidence: ${ai.confidence}%`}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white font-mono break-all leading-tight">
              {url}
            </h2>
            <p className="text-sm text-slate-300 mt-2.5 max-w-3xl leading-relaxed">
              {isAr ? ai.summaryAr : ai.summaryEn}
            </p>
          </div>

          {/* Right: Sleek Circular Radial Gauge + Action Buttons */}
          <div className="flex items-center gap-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 shrink-0 self-stretch sm:self-auto justify-between sm:justify-start">
            {/* SVG Circular Progress Gauge */}
            <div className="relative flex items-center justify-center w-28 h-28">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="text-slate-800"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke={scoreTheme.ring}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className={`transition-all duration-1000 ease-out ${scoreTheme.glow}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-2xl font-black font-mono leading-none ${scoreTheme.text}`}>
                  {overallScore}
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 mt-1">
                  / 100
                </span>
              </div>
            </div>

            {/* Score Label and Actions */}
            <div className="border-l border-slate-800 pl-4 flex flex-col gap-2">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {isAr ? 'مؤشر التهديد' : 'Threat Level'}
              </div>
              <div className={`text-sm font-bold ${scoreTheme.text}`}>
                {scoreTheme.label}
              </div>

              <div className="flex flex-col gap-1.5 mt-1">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" />
                  <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(url, 'url-header')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition"
                >
                  {copiedKey === 'url-header' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedKey === 'url-header' ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ الرابط' : 'Copy URL')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tokenized URL Anatomy Bar */}
      <div className="w-full bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-blue-400" />
            {isAr ? 'التشريح الهيكلي التفاعلي لأجزاء الرابط (Interactive URL Tokenizer):' : 'Interactive URL Tokenizer & Anatomical Breakdown:'}
          </span>
          <span className="text-xs text-slate-500 hidden sm:inline">
            {isAr ? 'اضغط على أي جزء لعرض دلالاته الأمنية' : 'Click any token to inspect its security risk'}
          </span>
        </div>

        {/* Color-Coded Token Segment Row */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm bg-slate-950 p-4 rounded-2xl border border-slate-800 overflow-x-auto">
          {/* Protocol */}
          {breakdown.protocol && (
            <button
              type="button"
              onClick={() => setSelectedToken(selectedToken === 'protocol' ? null : 'protocol')}
              className={`px-2.5 py-1.5 rounded-xl transition border cursor-pointer ${
                breakdown.protocol === 'https'
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                  : 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30 animate-pulse'
              } ${selectedToken === 'protocol' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {breakdown.protocol}://
            </button>
          )}

          {/* Subdomains */}
          {breakdown.subdomain && (
            <button
              type="button"
              onClick={() => setSelectedToken(selectedToken === 'subdomain' ? null : 'subdomain')}
              className={`px-2.5 py-1.5 rounded-xl transition border cursor-pointer ${
                lexical.subdomainCount >= 3 || lexical.sensitiveKeywords.length > 0
                  ? 'bg-orange-500/15 text-orange-300 border-orange-500/30 hover:bg-orange-500/25'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              } ${selectedToken === 'subdomain' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {breakdown.subdomain}.
            </button>
          )}

          {/* Registered Root Domain */}
          <button
            type="button"
            onClick={() => setSelectedToken(selectedToken === 'domain' ? null : 'domain')}
            className={`px-2.5 py-1.5 rounded-xl font-bold transition border cursor-pointer ${
              lexical.suspiciousTld || lexical.homographDetected || lexical.isIpHost
                ? 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30'
                : 'bg-blue-500/15 text-blue-300 border-blue-500/30 hover:bg-blue-500/25'
            } ${selectedToken === 'domain' ? 'ring-2 ring-blue-500' : ''}`}
          >
            {breakdown.registeredDomain || breakdown.hostname}
          </button>

          {/* Port */}
          {breakdown.port && (
            <button
              type="button"
              onClick={() => setSelectedToken(selectedToken === 'port' ? null : 'port')}
              className={`px-2.5 py-1.5 rounded-xl transition border cursor-pointer ${
                lexical.portAnomaly
                  ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse'
                  : 'bg-slate-900 text-slate-300 border-slate-800'
              } ${selectedToken === 'port' ? 'ring-2 ring-blue-500' : ''}`}
            >
              :{breakdown.port}
            </button>
          )}

          {/* Path */}
          {breakdown.pathname && breakdown.pathname !== '/' && (
            <button
              type="button"
              onClick={() => setSelectedToken(selectedToken === 'path' ? null : 'path')}
              className={`px-2.5 py-1.5 rounded-xl transition border cursor-pointer ${
                lexical.hasSensitiveKeywords
                  ? 'bg-purple-500/15 text-purple-300 border-purple-500/30 hover:bg-purple-500/25'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-850'
              } ${selectedToken === 'path' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {breakdown.pathname}
            </button>
          )}

          {/* Query Params */}
          {breakdown.search && (
            <button
              type="button"
              onClick={() => setSelectedToken(selectedToken === 'search' ? null : 'search')}
              className={`px-2.5 py-1.5 rounded-xl transition border cursor-pointer ${
                lexical.openRedirectSuspect
                  ? 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30 animate-pulse'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-850'
              } ${selectedToken === 'search' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {breakdown.search}
            </button>
          )}
        </div>

        {/* Selected Token Security Details */}
        {selectedToken && (
          <div className="mt-3.5 p-4 rounded-2xl bg-slate-950 border border-blue-500/30 text-xs text-slate-300 animate-fadeIn">
            {selectedToken === 'protocol' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'البروتوكول المستخدم:' : 'Protocol Inspection:'} </span>
                {breakdown.protocol === 'https' 
                  ? (isAr ? 'يستخدم بروتوكول HTTPS المشفر، لكن تذكر أن 83% من مواقع التصيد الحديثة تستخدم شهادات SSL مجانية (Let\'s Encrypt) لإيهام المستخدمين.' : 'Uses HTTPS encryption. Note that ~83% of modern phishing links use free SSL certificates to mislead victims with the green padlock.')
                  : (isAr ? 'تحذير: يستخدم بروتوكول HTTP غير المشفر، مما يتيح التنصت واعتراض البيانات بسهولة.' : 'Warning: Cleartext HTTP protocol used. Unencrypted and susceptible to interception.')}
              </div>
            )}
            {selectedToken === 'subdomain' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'تحليل النطاق الفرعي (Subdomain Stacking):' : 'Subdomain Analysis:'} </span>
                {isAr 
                  ? `يتضمن ${lexical.subdomainCount} مستوى من النطاقات الفرعية. يستغل المهاجمون هذا لتضمين أسماء براندات حقيقية (مثل login.microsoftonline.com) داخل نطاق فرعي لإخفاء النطاق الجذري الفعلي.`
                  : `Contains ${lexical.subdomainCount} subdomain layers. Attackers stack reputable brand names into subdomains to conceal the actual destination root domain on small screens.`}
              </div>
            )}
            {selectedToken === 'domain' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'النطاق الجذري المسجل (Root Domain):' : 'Registered Root Domain:'} </span>
                {isAr
                  ? `هذا هو الدومين الحقيقي الذي يستقبل اتصالاتك (${breakdown.registeredDomain}). الإنتروبيا: ${lexical.entropy} (${lexical.entropyLabel}). TLD المستخدم: .${breakdown.tld} (${lexical.tldRiskLevel}).`
                  : `This is the actual server receiving your traffic (${breakdown.registeredDomain}). Shannon Entropy: ${lexical.entropy} (${lexical.entropyLabel}). TLD: .${breakdown.tld} (Risk: ${lexical.tldRiskLevel}).`}
              </div>
            )}
            {selectedToken === 'port' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'المنفذ الشبكي (Network Port):' : 'Network Port:'} </span>
                {lexical.portAnomaly
                  ? (isAr ? `تم تحديد منفذ غير قياسي (:${breakdown.port})، وغالباً ما يُستخدم لتجاوز قياسات بروكسي الويب وفلاتر النطاقات المعتادة.` : `Non-standard port (:${breakdown.port}) detected, frequently utilized to bypass standard enterprise web proxies and URL inspection gateways.`)
                  : (isAr ? 'المنفذ قياسي وطبيعي.' : 'Standard network port.')}
              </div>
            )}
            {selectedToken === 'path' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'مسار الرابط (URL Path):' : 'URL Path:'} </span>
                {lexical.hasSensitiveKeywords
                  ? (isAr ? `يحتوي المسار على كلمات حساسة مرتبطة بطلب تسجيل الدخول أو تأكيد الحساب: [${lexical.sensitiveKeywords.join(', ')}].` : `Path contains sensitive credential-harvesting triggers: [${lexical.sensitiveKeywords.join(', ')}].`)
                  : (isAr ? 'المسار يتبع بنية تقليدية.' : 'Path follows standard syntax.')}
              </div>
            )}
            {selectedToken === 'search' && (
              <div>
                <span className="font-bold text-blue-400">{isAr ? 'متغيرات الاستعلام (Query Parameters):' : 'Query Parameters:'} </span>
                {lexical.openRedirectSuspect
                  ? (isAr ? `تنبيه شديد: تم رصد معامل إعادة توجيه مفتوح (Open Redirect) يسمى "${lexical.redirectParamKey}". يستغل المهاجمون المواقع الموثوقة لتمرير الضحية إلى موقع خبيث.` : `Critical: Open Redirect parameter identified ("${lexical.redirectParamKey}"). Attackers abuse legitimate sites to bounce users to external malicious infrastructure.`)
                  : (isAr ? 'متغيرات الاستعلام طبيعية.' : 'Standard query arguments.')}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Sub-Tabs Navigation */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveSubTab('ai')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeSubTab === 'ai'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>{isAr ? 'استخبارات الذكاء الاصطناعي (AI Threat Intel)' : 'AI Threat Intel'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('lexical')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeSubTab === 'lexical'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{isAr ? 'التحليل المعجمي والهندسي (Lexical Signals)' : 'Lexical & Heuristics'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('infrastructure')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeSubTab === 'infrastructure'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Network className="w-4 h-4" />
          <span>{isAr ? 'البنية التحتية والشهادات (DNS & SSL)' : 'Infrastructure & DNS'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('defense')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeSubTab === 'defense'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>{isAr ? 'الدفاع وقواعد الحظر (SOC Defense)' : 'SOC Defense & Rules'}</span>
        </button>
      </div>

      {/* Tab 1: AI Threat Intelligence & MITRE Matrix */}
      {activeSubTab === 'ai' && (
        <div className="space-y-6 animate-fadeIn">
          {/* MITRE ATT&CK Matrix & Threat Mapping */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" />
                  <h3 className="font-bold text-base text-white">
                    {isAr ? 'مصفوفة MITRE ATT&CK للتهديدات المرصودة' : 'MITRE ATT&CK Threat Mapping'}
                  </h3>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">v14 Framework</span>
              </div>

              {ai.mitreAttackTechniques && ai.mitreAttackTechniques.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {ai.mitreAttackTechniques.map((tech, idx) => (
                    <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 transition">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-xs font-black text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-lg border border-blue-500/20">
                          {tech.id}
                        </span>
                        <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">
                          {tech.tactic}
                        </span>
                      </div>
                      <div className="font-semibold text-sm text-slate-200 mb-1">
                        {tech.name}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {tech.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-slate-400 p-6 bg-slate-950 rounded-2xl text-center border border-slate-800">
                  {isAr ? 'لم يتم رصد تكتيكات هجومية مرتبطة بمصفوفة MITRE ATT&CK (الرابط سليم).' : 'No adversary attack techniques mapped in MITRE ATT&CK matrix.'}
                </div>
              )}

              {/* Attack Vectors & Evasion Techniques */}
              <div className="mt-6 pt-6 border-t border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  {isAr ? 'نواقل الهجوم وتكتيكات التهرب السيبراني:' : 'Observed Attack Vectors & Evasion Tactics:'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {ai.attackVectors?.map((vec, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 rounded-xl bg-red-500/15 text-red-300 border border-red-500/30 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      {vec}
                    </span>
                  ))}
                  {ai.evasionTactics?.map((eva, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      {eva}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Ask AI Widget */}
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  <h3 className="font-bold text-base text-white">
                    {isAr ? 'استشارة المحلل السيبراني' : 'Ask Threat Analyst'}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {isAr
                    ? 'هل لديك استفسار محدد حول كيفية عمل هذا الهجوم، أو كيفية صياغة قاعدة كشف مخصصة في SIEM/EDR؟'
                    : 'Need deeper investigation on reverse-proxying, credential replay, or custom EDR detection rules?'}
                </p>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onConsultAi(`كيف يعمل هجوم ${ai.targetBrandImitated || 'هذا الرابط'} تقنياً وكيف يتم خداع الضحية؟`)}
                    className="w-full text-left text-xs p-3 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>{isAr ? 'كيف يتم خداع الضحية في هذا الرابط؟' : 'How does this attack deceive victims?'}</span>
                    <ChevronRight className="w-4 h-4 text-blue-400" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onConsultAi(`ما هي أفضل طريقة لحظر هذا النطاق وحماية المستخدمين من هجمات Evilginx / AiTM؟`)}
                    className="w-full text-left text-xs p-3 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>{isAr ? 'كيف نحمي موظفي الشركة من هذا الهجوم؟' : 'How to defend against this campaign?'}</span>
                    <ChevronRight className="w-4 h-4 text-blue-400" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onConsultAi(`اشرح لي الفارق بين هجوم Punycode وهجوم تزييف النطاقات الفرعية.`)}
                    className="w-full text-left text-xs p-3 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>{isAr ? 'شرح هجوم Punycode مقابل النطاقات الفرعية' : 'Punycode vs Subdomain spoofing'}</span>
                    <ChevronRight className="w-4 h-4 text-blue-400" />
                  </button>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>Gemini 3.7 Flash Model</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live SOC AI
                </span>
              </div>
            </div>
          </div>

          {/* Severity Red Flags */}
          {ai.redFlags && ai.redFlags.length > 0 && (
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                {isAr ? 'المؤشرات الحمراء ذات الخطورة العالية (Critical Red Flags):' : 'Identified High-Risk Red Flags:'}
              </h3>

              <div className="space-y-3">
                {ai.redFlags.map((flag, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-start gap-3.5">
                    <div className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase shrink-0 mt-0.5 ${
                      flag.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      flag.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                      'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {flag.severity}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-200">
                        {isAr ? flag.titleAr : flag.titleEn}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {isAr ? flag.explanationAr : flag.explanationEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Digital Forensics Report */}
          <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h3 className="font-bold text-base text-white mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              {isAr ? 'التقرير التقني والأدلة الجنائية الرقمية:' : 'Digital Forensics & Technical Proof:'}
            </h3>
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-slate-300 text-sm leading-relaxed font-sans">
              {isAr ? ai.detailedBreakdownAr : ai.detailedBreakdownEn}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Lexical & Heuristic Breakdown */}
      {activeSubTab === 'lexical' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Entropy Card */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                {isAr ? 'إنتروبيا شانون (Shannon Entropy)' : 'Shannon Character Entropy'}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black font-mono text-blue-400">{lexical.entropy}</span>
                <span className="text-xs text-slate-500">bits/char</span>
              </div>
              <div className="mt-2 text-xs font-semibold">
                <span className={`px-2.5 py-0.5 rounded-full ${
                  lexical.entropyLabel === 'SUSPICIOUS_DGA' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                  lexical.entropyLabel === 'HIGH' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {lexical.entropyLabel === 'SUSPICIOUS_DGA' ? (isAr ? 'إنتروبيا مشبوهة (DGA)' : 'Suspicious DGA Pattern') :
                   lexical.entropyLabel === 'HIGH' ? (isAr ? 'إنتروبيا مرتفعة' : 'High Entropy') :
                   (isAr ? 'إنتروبيا طبيعية' : 'Normal Lexical Entropy')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {isAr ? 'تحدد العشوائية النصية لاكتشاف خوارزميات توليد النطاقات المؤقتة.' : 'Calculates text randomness to catch Domain Generation Algorithms.'}
              </p>
            </div>

            {/* Subdomain Depth */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                {isAr ? 'عمق النطاقات الفرعية' : 'Subdomain Nesting Depth'}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black font-mono text-white">{lexical.subdomainCount}</span>
                <span className="text-xs text-slate-500">{isAr ? 'مستويات' : 'levels'}</span>
              </div>
              <div className="mt-2 text-xs font-semibold">
                <span className={`px-2.5 py-0.5 rounded-full ${
                  lexical.subdomainCount >= 3 ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                  lexical.subdomainCount >= 2 ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {lexical.subdomainCount >= 3 ? (isAr ? 'تداخل غير طبيعي' : 'Abnormal Stacking') : (isAr ? 'مستوى طبيعي' : 'Standard')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {isAr ? 'المهاجمون يكدسون النطاقات لتجاوز إظهار الدومين الحقيقي.' : 'Stacked subdomains used to push real domain off screen on mobile.'}
              </p>
            </div>

            {/* Homograph / IDN Status */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                {isAr ? 'هجوم الحروف المتشابهة' : 'Homograph / Punycode'}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className={`text-2xl font-black font-mono ${lexical.homographDetected ? 'text-red-400' : 'text-emerald-400'}`}>
                  {lexical.homographDetected ? (isAr ? 'تم رصد تلاعب!' : 'DETECTED!') : (isAr ? 'نظيف' : 'Clean')}
                </span>
              </div>
              <div className="mt-2 text-xs font-semibold">
                <span className={`px-2.5 py-0.5 rounded-full ${
                  lexical.homographDetected ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {lexical.homographDetected ? `${lexical.homographDetails.length} ${isAr ? 'حروف سيريلية/يونانية' : 'confusables'}` : (isAr ? 'لا يوجد استبدال يونيكود' : 'No Unicode Confusables')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {isAr ? 'استبدال الحروف اللاتينية بأخرى مطابقة شكلياً من أبجديات أخرى.' : 'Replacing ASCII chars with identical Cyrillic/Greek lookalikes.'}
              </p>
            </div>

            {/* TLD Risk */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                {isAr ? 'سمعة امتداد النطاق (TLD)' : 'TLD Risk & Reputation'}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black font-mono text-blue-400">.{breakdown.tld || 'none'}</span>
              </div>
              <div className="mt-2 text-xs font-semibold">
                <span className={`px-2.5 py-0.5 rounded-full ${
                  lexical.tldRiskLevel === 'CRITICAL' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                  lexical.tldRiskLevel === 'HIGH' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {isAr ? `مستوى الخطر: ${lexical.tldRiskLevel}` : `Risk Level: ${lexical.tldRiskLevel}`}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {isAr ? 'امتدادات مجانية ورخيصة يتم استغلالها بكثافة في حملات الصيد.' : 'Cheap/free TLDs heavily abused in automated phishing campaigns.'}
              </p>
            </div>
          </div>

          {/* Homograph Detailed Inspector if Detected */}
          {lexical.homographDetected && (
            <div className="bg-red-950/40 rounded-3xl p-6 sm:p-8 border border-red-500/40 shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-base text-white">
                  {isAr ? 'تحليل تفصيلي للحروف المزيفة (IDN Homograph Confusables):' : 'IDN Homograph Confusable Character Analysis:'}
                </h3>
              </div>
              <p className="text-xs text-red-200 mb-4">
                {isAr
                  ? 'يستخدم المهاجم حروفاً من الأبجدية السيريلية أو اليونانية تبدو متطابقة بنسبة 100% للعين المجردة مع الحروف الإنجليزية، لكن المتصفح يترجمها إلى نطاق Punycode حقيقي مختلف تماماً.'
                  : 'Attackers use visually identical characters from Cyrillic or Greek alphabets to trick human perception while browsers resolve to an entirely different Punycode domain.'}
              </p>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">{isAr ? 'النطاق الحقيقي بصيغة Punycode:' : 'Real Encoded Punycode Domain:'}</div>
                  <div className="font-mono text-blue-400 font-bold text-base">{lexical.punycodeDomain}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(lexical.punycodeDomain, 'punycode')}
                  className="text-xs px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'punycode' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedKey === 'punycode' ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ Punycode' : 'Copy Punycode')}</span>
                </button>
              </div>

              <div className="space-y-2">
                {lexical.homographDetails.map((item, idx) => (
                  <div key={idx} className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex items-center justify-between font-mono text-xs">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-red-500/20 text-red-300 font-bold flex items-center justify-center text-sm border border-red-500/40">
                        {item.char}
                      </span>
                      <div>
                        <span className="text-slate-200 font-semibold">{item.script}</span>
                        <span className="text-slate-500 ml-2">({item.codePoint})</span>
                      </div>
                    </div>
                    <div className="text-slate-400">
                      {isAr ? 'ينتحل الحرف الإنجليزي:' : 'Impersonating Latin:'} <span className="text-emerald-400 font-bold text-sm">"{item.confusedWith}"</span> (U+0061)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lexical Anomalies & Sensitive Keywords */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-bold text-base text-white mb-3 flex items-center gap-2">
                <Hash className="w-5 h-5 text-blue-400" />
                {isAr ? 'الكلمات المفتاحية الحساسة المرصودة:' : 'Harvesting Keyword Signals:'}
              </h3>
              {lexical.sensitiveKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {lexical.sensitiveKeywords.map((kw, i) => (
                    <span key={i} className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-orange-500/15 text-orange-300 border border-orange-500/30">
                      "{kw}"
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">{isAr ? 'لم يتم رصد كلمات حساسة مريبة.' : 'No suspicious keywords triggered.'}</p>
              )}
            </div>

            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-bold text-base text-white mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                {isAr ? 'الشذوذ الهيكلي والتشفيري للرابط:' : 'Structural & Encoding Anomalies:'}
              </h3>
              {lexical.anomalyFlags.length > 0 ? (
                <ul className="space-y-2 text-xs text-slate-300">
                  {lexical.anomalyFlags.map((flag, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-orange-400 font-bold">•</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">{isAr ? 'الهيكل سليم بدون أي شذوذ في المعاملات أو التوجيه.' : 'URL format conforms strictly to RFC standards.'}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Infrastructure & Passive DNS */}
      {activeSubTab === 'infrastructure' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Domain & WHOIS Profile */}
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-blue-400" />
                {isAr ? 'سجل النطاق ومعلومات WHOIS' : 'Domain Registration & WHOIS'}
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'عمر النطاق (Domain Age):' : 'Domain Age:'}</span>
                  <span className={`font-bold ${intel.domainAgeDays < 30 ? 'text-red-400 font-black' : 'text-emerald-400'}`}>
                    {intel.domainAgeDays} {isAr ? 'يوم' : 'days'} {intel.domainAgeDays < 30 && (isAr ? '(حديث جداً - خطر!)' : '(Newly Registered - High Risk)')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'تاريخ الإنشاء (Creation Date):' : 'Creation Date:'}</span>
                  <span className="text-slate-200 font-bold">{intel.creationDate}</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'المسجل المعتمد (Registrar):' : 'Registrar:'}</span>
                  <span className="text-slate-200 font-bold">{intel.registrar}</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'سلوك Fast-Flux DNS:' : 'Fast-Flux DNS Behavior:'}</span>
                  <span className={`font-bold ${intel.fastFluxDetected ? 'text-red-400' : 'text-emerald-400'}`}>
                    {intel.fastFluxDetected ? (isAr ? 'مرصود (تدوير عناوين IP سريعة)' : 'Detected (Rapid IP Rotation)') : (isAr ? 'غير مرصود' : 'Not Detected')}
                  </span>
                </div>
              </div>
            </div>

            {/* SSL & Encryption Profile */}
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                {isAr ? 'شهادة الأمان والتشفير (SSL / TLS)' : 'SSL Certificate & Cryptographic Profile'}
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'الجهة المصدرة للشهادة (CA Issuer):' : 'Certificate Authority (CA):'}</span>
                  <span className="text-slate-200 font-bold">{intel.sslIssuer}</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'نوع الشهادة (Validation Level):' : 'Validation Type:'}</span>
                  <span className={`font-bold px-2.5 py-0.5 rounded-lg ${
                    intel.sslType === 'EV' ? 'bg-emerald-500/20 text-emerald-300' :
                    intel.sslType === 'OV' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-orange-500/20 text-orange-300'
                  }`}>
                    {intel.sslType} {intel.sslType === 'DV' && (isAr ? '(فحص نطاق آلي - منخفض التوثيق)' : '(Domain Validated - Automated)')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'صلاحية الشهادة المتبقية:' : 'Validity Remaining:'}</span>
                  <span className="text-slate-200 font-bold">{intel.sslExpiryDays} {isAr ? 'يوم' : 'days'}</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'الموقع الجغرافي للاستضافة (GeoIP):' : 'Host Location / ASN:'}</span>
                  <span className="text-blue-400 font-bold">{intel.ipGeoLocation.city}, {intel.ipGeoLocation.country}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Threat Feeds Intelligence Status */}
          <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
              <Network className="w-5 h-5 text-blue-400" />
              {isAr ? 'حالة الرابط في قواعد بيانات استخبارات التهديدات العالمية:' : 'Global Threat Intelligence Feed Cross-Check:'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {intel.threatFeedHits.map((feed, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-xs text-slate-200">{feed.source}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{feed.category}</div>
                  </div>
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                    feed.listed ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}>
                    {feed.listed ? (isAr ? 'مدرج كتهديد' : 'FLAGGED') : (isAr ? 'نظيف' : 'CLEAN')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: SOC Defense & Firewall Rules */}
      {activeSubTab === 'defense' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Defensive Action Checklist */}
          <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              {isAr ? 'خطة الاستجابة والاحتواء الفوري (SOC Incident Response Plan):' : 'SOC Incident Response & Remediation Playbook:'}
            </h3>

            <div className="space-y-3">
              {ai.defensiveRecommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30 font-bold text-xs">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-200">
                        {isAr ? rec.stepAr : rec.stepEn}
                      </span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg ${
                        rec.priority === 'IMMEDIATE' ? 'bg-red-500/20 text-red-400' :
                        rec.priority === 'HIGH' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {rec.priority}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Generated Firewall & IDS Rules */}
          <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-blue-400" />
              {isAr ? 'قواعد الحظر الفوري للشبكة وجدران الحماية (Automated Block Rules):' : 'Automated Perimeter & DNS Firewall Rules:'}
            </h3>

            <div className="space-y-4">
              {/* Suricata Rule */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-300">Suricata IDS/IPS Drop Rule</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(ai.generatedFirewallRules.suricataRule, 'suricata')}
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'suricata' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'suricata' ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ القاعدة' : 'Copy')}</span>
                  </button>
                </div>
                <pre className="p-4 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-xs text-blue-300 overflow-x-auto">
                  {ai.generatedFirewallRules.suricataRule}
                </pre>
              </div>

              {/* DNS RPZ Sinkhole */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-300">DNS Response Policy Zone (RPZ Sinkhole)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(ai.generatedFirewallRules.dnsRpz, 'dnsrpz')}
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'dnsrpz' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'dnsrpz' ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ القاعدة' : 'Copy')}</span>
                  </button>
                </div>
                <pre className="p-4 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-xs text-orange-300 overflow-x-auto">
                  {ai.generatedFirewallRules.dnsRpz}
                </pre>
              </div>

              {/* Squid Proxy ACL */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-300">Squid Web Proxy Deny ACL</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(ai.generatedFirewallRules.squidAcl, 'squid')}
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'squid' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'squid' ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ القاعدة' : 'Copy')}</span>
                  </button>
                </div>
                <pre className="p-4 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-xs text-purple-300 overflow-x-auto">
                  {ai.generatedFirewallRules.squidAcl}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

