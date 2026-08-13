import React from 'react';
import { ShieldAlert, ShieldCheck, BookOpen, Terminal, MessageSquareCode, History, Globe, Radio } from 'lucide-react';

interface HeaderProps {
  activeTab: 'analyzer' | 'guide' | 'lab' | 'advisor' | 'history';
  setActiveTab: (tab: 'analyzer' | 'guide' | 'lab' | 'advisor' | 'history') => void;
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  historyCount,
}) => {
  const isAr = lang === 'ar';

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-500 p-0.5 shadow-lg shadow-blue-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-lg sm:text-xl text-white">
                  PhishShield<span className="text-blue-500">.AI</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                  PRO SOC v3.7
                </span>
              </div>
              <p className="text-xs text-slate-400 font-normal hidden sm:block">
                {isAr ? 'نظام التحليل المتقدم والاستخبارات السيبرانية لكشف روابط التصيد' : 'Advanced URL Phishing Threat Intelligence & Detection Suite'}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-1.5">
            <button
              id="nav-analyzer-btn"
              onClick={() => setActiveTab('analyzer')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'analyzer'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAr ? 'فاحص الروابط' : 'URL Scanner'}</span>
            </button>

            <button
              id="nav-guide-btn"
              onClick={() => setActiveTab('guide')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'guide'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{isAr ? 'الدليل المنهجي' : 'Methodology'}</span>
            </button>

            <button
              id="nav-lab-btn"
              onClick={() => setActiveTab('lab')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'lab'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>{isAr ? 'مختبر التفكيك' : 'Deconstruct Lab'}</span>
            </button>

            <button
              id="nav-advisor-btn"
              onClick={() => setActiveTab('advisor')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'advisor'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
            >
              <MessageSquareCode className="w-4 h-4" />
              <span>{isAr ? 'المستشار السيبراني' : 'AI Advisor'}</span>
            </button>

            <button
              id="nav-history-btn"
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 relative ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
              title={isAr ? 'سجل الفحوصات' : 'Scan History'}
            >
              <History className="w-4 h-4" />
              {historyCount > 0 && (
                <span className="bg-blue-400 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                  {historyCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Status & Language Switch */}
          <div className="flex items-center gap-2.5 border-l border-slate-800/80 pl-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-300">
                {isAr ? 'المحرك جاهز' : '99.8% Operational'}
              </span>
            </div>

            <button
              id="lang-toggle-btn"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

