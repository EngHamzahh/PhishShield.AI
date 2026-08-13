import React, { useState } from 'react';
import { Search, Sparkles, Clipboard, AlertTriangle, ShieldCheck, Zap, CornerDownLeft } from 'lucide-react';

interface UrlScannerProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
  lang: 'ar' | 'en';
}

interface SampleCase {
  labelAr: string;
  labelEn: string;
  typeAr: string;
  typeEn: string;
  risk: 'MALICIOUS' | 'SUSPICIOUS' | 'SAFE';
  url: string;
}

const SAMPLE_CASES: SampleCase[] = [
  {
    labelAr: 'تصيد مايكروسوفت 365 (تداخل النطاق)',
    labelEn: 'Microsoft 365 Subdomain Stacking Phish',
    typeAr: 'سرقة بيانات الاعتماد',
    typeEn: 'Credential Harvester',
    risk: 'MALICIOUS',
    url: 'https://login.microsoftonline.com.secure-auth-gateway.xyz/common/oauth2/v2.0/authorize?client_id=9481&response_type=code',
  },
  {
    labelAr: 'هجوم الحروف المتشابهة على بايبال (Homograph / IDN)',
    labelEn: 'PayPal Cyrillic Homograph Spoof',
    typeAr: 'تمويه بصري بالـ Punycode',
    typeEn: 'IDN Homograph Punycode',
    risk: 'MALICIOUS',
    url: 'https://раypal.com/signin/recovery-verification?account=verify_otp', // contains Cyrillic 'а'
  },
  {
    labelAr: 'سارق محافظ العملات الرقمية (DGA + Top TLD)',
    labelEn: 'Crypto Wallet Drainer (DGA + .top)',
    typeAr: 'هجوم هندسة مالية',
    typeEn: 'Web3 Drainer Bait',
    risk: 'MALICIOUS',
    url: 'https://metamask-dapp-sync-x99v2q.top/connect/wallet?seed=import_keystore',
  },
  {
    labelAr: 'خادم وسيط عكسي لتجاوز التحقق الثنائي (Evilginx / AiTM)',
    labelEn: 'Evilginx / AiTM MFA Proxy Hijack',
    typeAr: 'اعتراض الرموز السرية',
    typeEn: 'Adversary-in-the-Middle',
    risk: 'MALICIOUS',
    url: 'https://accounts.google.com-auth-checkpoint.click/signin/v2/challenge/pwd?authuser=0',
  },
  {
    labelAr: 'تصيد مصرفي مباشر برقم IP وبورت مخصص',
    labelEn: 'Direct IP + Non-Standard Port Bank Phish',
    typeAr: 'تجاوز فلاتر النطاقات',
    typeEn: 'IP-based Host Harvesting',
    risk: 'MALICIOUS',
    url: 'http://198.51.100.42:8443/online-banking/verify-identity/account_update.php?client_token=8472',
  },
  {
    labelAr: 'رابط مشروع مفتوح المصدر أصلي وآمن',
    labelEn: 'Legitimate GitHub Repository URL',
    typeAr: 'نطاق رسمي موثوق',
    typeEn: 'Benign Standard Domain',
    risk: 'SAFE',
    url: 'https://github.com/torvalds/linux',
  },
];

export const UrlScanner: React.FC<UrlScannerProps> = ({ onAnalyze, isLoading, lang }) => {
  const [inputUrl, setInputUrl] = useState('');
  const isAr = lang === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      onAnalyze(inputUrl.trim());
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputUrl(text);
      }
    } catch {
      // ignore
    }
  };

  const handleSelectSample = (sampleUrl: string) => {
    setInputUrl(sampleUrl);
    onAnalyze(sampleUrl);
  };

  return (
    <div id="url-scanner-container" className="w-full bg-slate-900/90 rounded-3xl border border-slate-800/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
      {/* Background subtle radial ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-4 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            <span>{isAr ? 'محرك استخبارات التهديدات وفحص الروابط بالذكاء الاصطناعي' : 'AI-Powered Deep Phishing URL Threat Inspector'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {isAr ? 'التحليل المتقدم لاكتشاف روابط التصيد' : 'Advanced Phishing & URL Threat Analyzer'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-normal leading-relaxed">
            {isAr
              ? 'افحص أي رابط ويب فورياً لكشف التلاعب المعجمي، الحروف المتشابهة (Homograph)، هجمات الوسيط (Evilginx)، وتزييف الهوية بالذكاء الاصطناعي.'
              : 'Dissect any link in real time to detect lexical anomalies, IDN homograph punycode spoofing, AiTM reverse proxies, and brand impersonation.'}
          </p>
        </div>

        {/* Search / Scan Bar */}
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto mb-10">
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5 bg-slate-950 p-2.5 sm:p-3 rounded-2xl border border-slate-800 shadow-2xl focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/25 transition-all">
            <div className="flex-1 flex items-center px-3 sm:px-4 gap-3 min-w-0">
              <Search className="w-5 h-5 text-slate-500 shrink-0" />
              <input
                id="url-input-field"
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder={isAr ? 'أدخل رابط الموقع للفحص (مثال: https://secure-login.paypal.com.verify.xyz)...' : 'Enter URL to analyze (e.g. https://login.microsoftonline.com.auth-check.xyz)...'}
                className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm sm:text-base font-mono focus:outline-none"
                disabled={isLoading}
              />
              {inputUrl && (
                <button
                  type="button"
                  onClick={() => setInputUrl('')}
                  className="text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-800 transition"
                >
                  {isAr ? 'مسح' : 'Clear'}
                </button>
              )}
              <button
                type="button"
                onClick={handlePaste}
                title={isAr ? 'لصق من الحافظة' : 'Paste from clipboard'}
                className="text-xs flex items-center gap-1.5 text-slate-400 hover:text-blue-400 px-3 py-1.5 bg-slate-900 hover:bg-slate-800/80 rounded-xl border border-slate-800 transition font-medium"
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isAr ? 'لصق' : 'Paste'}</span>
              </button>
            </div>

            <button
              id="analyze-submit-btn"
              type="submit"
              disabled={isLoading || !inputUrl.trim()}
              className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/25 transition-all text-sm shrink-0 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isAr ? 'جارِ التحليل العميق...' : 'Analyzing Threat...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-200" />
                  <span>{isAr ? 'بدء الفحص السيبراني' : 'Analyze Threat'}</span>
                  <CornerDownLeft className="w-3.5 h-3.5 opacity-60 hidden sm:inline" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Pre-Curated Attack Scenarios / Samples */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              {isAr ? 'سيناريوهات هجوم حقيقية للاختبار والتحليل الفوري:' : 'Live Real-World Attack Scenarios to Test:'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SAMPLE_CASES.map((sample, idx) => (
              <button
                key={idx}
                id={`sample-case-${idx}`}
                type="button"
                onClick={() => handleSelectSample(sample.url)}
                disabled={isLoading}
                className="text-left bg-slate-950/70 hover:bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-4 rounded-2xl transition-all group flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    sample.risk === 'MALICIOUS' 
                      ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30' 
                      : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {sample.risk === 'MALICIOUS' ? (isAr ? 'هجوم تصيد خبيث' : 'Phishing Attack') : (isAr ? 'نطاق آمن' : 'Benign Clean')}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {isAr ? sample.typeAr : sample.typeEn}
                  </span>
                </div>
                <div className="font-bold text-xs text-slate-200 group-hover:text-blue-400 transition-colors line-clamp-1">
                  {isAr ? sample.labelAr : sample.labelEn}
                </div>
                <div className="font-mono text-[11px] text-slate-500 truncate mt-1.5">
                  {sample.url}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
