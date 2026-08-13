import React, { useState, useId } from 'react';
import { 
  Terminal, Binary, Eye, Sparkles, RefreshCw, Copy, Check, 
  Layers, ArrowRight, ShieldAlert, Cpu, Zap, Hash
} from 'lucide-react';
import { parseUrlSafe, analyzeLexicalFeatures, calculateShannonEntropy } from '../utils/phishingEngine';

interface UrlDeconstructorLabProps {
  lang: 'ar' | 'en';
  onAnalyzeUrl: (url: string) => void;
}

export const UrlDeconstructorLab: React.FC<UrlDeconstructorLabProps> = ({ lang, onAnalyzeUrl }) => {
  const [labInput, setLabInput] = useState('https://login.paypal.com.account-verification-service.xyz/auth?user=victim&redirect=http://evil.com');
  const [homographBrand, setHomographBrand] = useState('paypal.com');
  const [generatedHomograph, setGeneratedHomograph] = useState<{ original: string; spoofed: string; punycode: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const rawUrlInputId = useId();
  const brandInputId = useId();
  const isAr = lang === 'ar';

  const breakdown = parseUrlSafe(labInput);
  const lexical = analyzeLexicalFeatures(breakdown);
  const liveEntropy = calculateShannonEntropy(breakdown.hostname || labInput);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateHomograph = (brand: string) => {
    // Replace latin chars with Cyrillic lookalikes
    // a -> \u0430, e -> \u0435, o -> \u043E, p -> \u0440, c -> \u0441, x -> \u0445
    const replacements: Record<string, string> = {
      'a': '\u0430',
      'e': '\u0435',
      'o': '\u043E',
      'p': '\u0440',
      'c': '\u0441',
      'x': '\u0445',
      'i': '\u0456',
      'j': '\u0458',
      's': '\u0455',
    };

    let spoofed = '';
    let replacedCount = 0;
    for (const char of brand) {
      if (replacements[char.toLowerCase()] && replacedCount < 2) {
        spoofed += replacements[char.toLowerCase()];
        replacedCount++;
      } else {
        spoofed += char;
      }
    }

    const punycode = `xn--${spoofed.replace(/[^a-z0-9.-]/gi, '')}`;
    setGeneratedHomograph({
      original: brand,
      spoofed,
      punycode,
    });
  };

  return (
    <div id="url-deconstructor-lab" className="space-y-6 w-full animate-fadeIn">
      {/* Intro Banner */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
            <Terminal className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {isAr ? 'مختبر التفكيك التفاعلي الحي' : 'Live Interactive URL Deconstruction Lab'}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white">
              {isAr ? 'مختبر تشريح الروابط ومحاكاة هجمات الحروف المتشابهة' : 'Interactive URL Deconstructor & Homograph Attack Simulator'}
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
              {isAr
                ? 'عدل أو اكتب أي رابط مباشرة وشاهد حساب الإنتروبيا الحية، وتفكيك الحروف المتشابهة، وتوليد أسماء النطاقات الدولية (Punycode) لحظياً مع كل ضغطة مفتاح.'
                : 'Experiment in real time by editing URL strings to observe live Shannon entropy spikes, confusable character flags, and Punycode encoding on every keystroke.'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Editor */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div>
          <label htmlFor={rawUrlInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            {isAr ? 'اكتب أو عدل الرابط مباشرة للتجربة الحية:' : 'Live Editable URL Input Field:'}
          </label>
          <div className="relative">
            <input
              id={rawUrlInputId}
              type="text"
              value={labInput}
              onChange={(e) => setLabInput(e.target.value)}
              className="w-full bg-slate-950 text-blue-300 font-mono text-sm sm:text-base p-4 rounded-2xl border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition"
              placeholder="https://example.com/..."
            />
            {labInput && (
              <button
                type="button"
                onClick={() => onAnalyzeUrl(labInput)}
                className="absolute right-2.5 top-2.5 bottom-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition shadow-md shadow-blue-500/25 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isAr ? 'فحص كامل' : 'Full Scan'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Real-Time Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400 font-bold uppercase">{isAr ? 'إنتروبيا شانون اللحظية' : 'Live Shannon Entropy'}</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black font-mono text-blue-400">{liveEntropy}</span>
              <span className="text-xs text-slate-500">bits/char</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-400 mt-1">
              {liveEntropy > 4.0 ? (
                <span className="text-red-400 font-bold">{isAr ? 'عالية جداً (نمط عشوائي / DGA)' : 'Critical (DGA / High Randomness)'}</span>
              ) : (
                <span className="text-emerald-400 font-bold">{isAr ? 'طبيعية (نص معجمي عادي)' : 'Normal Lexical Randomness'}</span>
              )}
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400 font-bold uppercase">{isAr ? 'عدد النطاقات الفرعية' : 'Subdomain Count'}</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black font-mono text-white">{lexical.subdomainCount}</span>
              <span className="text-xs text-slate-500">{isAr ? 'مستويات' : 'levels'}</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-400 mt-1">
              {lexical.subdomainCount >= 3 ? (
                <span className="text-orange-400 font-bold">{isAr ? 'مشبوه (تكديس نطاقات)' : 'Suspicious Subdomain Stacking'}</span>
              ) : (
                <span className="text-slate-400">{isAr ? 'مستوى طبيعي' : 'Standard Levels'}</span>
              )}
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400 font-bold uppercase">{isAr ? 'حروف يونيكود سيريلية/يونانية' : 'Confusable Characters'}</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-3xl font-black font-mono ${lexical.homographDetected ? 'text-red-400' : 'text-emerald-400'}`}>
                {lexical.homographDetails.length}
              </span>
              <span className="text-xs text-slate-500">{isAr ? 'حرف خادع' : 'detected'}</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-400 mt-1">
              {lexical.homographDetected ? (
                <span className="text-red-400 font-bold">{isAr ? 'تم رصد استبدال بصري!' : 'Homograph Substitution!'}</span>
              ) : (
                <span className="text-emerald-400 font-bold">{isAr ? 'أحرف ASCII قياسية' : 'Standard ASCII Chars'}</span>
              )}
            </div>
          </div>
        </div>

        {/* Live Tokenizer Matrix */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            {isAr ? 'التفكيك المعجمي لعناصر الرابط (Extracted URL Tokens):' : 'Extracted URL Tokens & Parameters:'}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">Protocol</span>
              <span className="text-emerald-400 font-bold">{breakdown.protocol || 'none'}://</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">Subdomain</span>
              <span className="text-orange-300 font-bold">{breakdown.subdomain || '(none)'}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">Registered Root Domain</span>
              <span className="text-blue-300 font-bold">{breakdown.registeredDomain || breakdown.hostname}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">TLD</span>
              <span className="text-purple-300 font-bold">.{breakdown.tld || '(none)'}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">Port</span>
              <span className="text-slate-300">{breakdown.port || '80/443 (default)'}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px] uppercase font-sans">Path & Search</span>
              <span className="text-slate-400 truncate block">{breakdown.pathname}{breakdown.search}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Homograph Generator Tool / Simulator */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
            <Eye className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">
              {isAr ? 'محاكي هجمات الحروف المتشابهة (IDN Homograph Generator Simulator)' : 'IDN Homograph Attack Simulator'}
            </h3>
            <p className="text-xs text-slate-400">
              {isAr
                ? 'جرب كيف يقوم المهاجمون باستبدال حروف أسماء الشركات بحروف سيريلية، وشاهد كيف يترجمها المتصفح إلى كود Punycode خبيث.'
                : 'Simulate how attackers swap brand characters with Cyrillic lookalikes to generate deceptive Punycode lures.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor={brandInputId} className="sr-only">
              {isAr ? 'اسم النطاق المستهدف' : 'Target Domain Name'}
            </label>
            <input
              id={brandInputId}
              type="text"
              value={homographBrand}
              onChange={(e) => setHomographBrand(e.target.value)}
              placeholder="e.g. paypal.com or apple.com"
              className="w-full bg-slate-950 text-white font-mono text-sm p-3.5 rounded-2xl border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition"
            />
          </div>
          <button
            type="button"
            onClick={() => handleGenerateHomograph(homographBrand)}
            className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'حقن حروف سيريلية متطابقة' : 'Inject Cyrillic Lookalikes'}</span>
          </button>
        </div>

        {generatedHomograph && (
          <div className="p-5 rounded-2xl bg-slate-950 border border-red-500/40 space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  {isAr ? 'النطاق الأصلي الشرعي:' : 'Original Target Domain:'}
                </span>
                <div className="font-mono text-sm font-bold text-emerald-400 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  {generatedHomograph.original}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 block mb-1">
                  {isAr ? 'الشكل البصري الخادع للضحية:' : 'Deceptive Visual Appearance:'}
                </span>
                <div className="font-mono text-sm font-bold text-red-300 bg-slate-900 p-3 rounded-xl border border-red-500/30 flex items-center justify-between">
                  <span>{generatedHomograph.spoofed}</span>
                  <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-md">
                    {isAr ? 'يبدو متطابقاً 100%' : 'Looks identical'}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block mb-1">
                  {isAr ? 'الترجمة الحقيقية في الـ DNS (Punycode):' : 'Actual Encoded DNS Host (Punycode):'}
                </span>
                <div className="font-mono text-sm font-bold text-blue-300 bg-slate-900 p-3 rounded-xl border border-blue-500/30 flex items-center justify-between">
                  <span>{generatedHomograph.punycode}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(generatedHomograph.punycode, 'sim-puny')}
                    className="text-slate-400 hover:text-blue-300 cursor-pointer"
                  >
                    {copiedKey === 'sim-puny' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {isAr ? 'يمكنك اختبار هذا الرابط المزيف فوراً في محرك الفحص:' : 'Test this deceptive generated domain directly in the scanner:'}
              </span>
              <button
                type="button"
                onClick={() => onAnalyzeUrl(`https://${generatedHomograph.spoofed}/login/auth`)}
                className="text-xs px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 transition shadow-md shadow-blue-600/20 cursor-pointer"
              >
                <span>{isAr ? 'إرسال إلى الفاحص' : 'Send to Scanner'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
