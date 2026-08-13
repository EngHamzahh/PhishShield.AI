import React from 'react';
import { CompleteAnalysisReport } from '../types';
import { History, Trash2, ArrowRight, ShieldAlert, ShieldCheck, AlertTriangle, Download, ExternalLink } from 'lucide-react';

interface ScanHistoryProps {
  history: CompleteAnalysisReport[];
  onSelectReport: (report: CompleteAnalysisReport) => void;
  onClearHistory: () => void;
  lang: 'ar' | 'en';
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({
  history,
  onSelectReport,
  onClearHistory,
  lang,
}) => {
  const isAr = lang === 'ar';

  const handleExportAll = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `all-phishing-scans-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="scan-history-view" className="space-y-6 w-full animate-fadeIn">
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
              <History className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                {isAr ? 'سجل الفحوصات والتقارير المحفوظة' : 'Threat Intelligence Scan History'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {isAr
                  ? `إجمالي الفحوصات المسجلة محلياً: ${history.length} تقرير`
                  : `Total locally recorded analysis reports: ${history.length}`}
              </p>
            </div>
          </div>

          {history.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportAll}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>{isAr ? 'تصدير الكل' : 'Export All'}</span>
              </button>
              <button
                type="button"
                onClick={onClearHistory}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'مسح السجل' : 'Clear'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="bg-slate-900/60 rounded-3xl p-12 text-center border border-slate-800">
          <History className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-300">
            {isAr ? 'لا توجد فحوصات سابقة حتى الآن' : 'No previous scan records found'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {isAr ? 'قم بفحص أي رابط في التبويب الرئيسي ليتم حفظ التقرير هنا تلقائياً.' : 'Analyze any URL in the scanner to populate your threat history.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {history.map((rep) => (
            <div
              key={rep.id}
              className="bg-slate-900/90 hover:bg-slate-850 p-4 sm:p-5 rounded-2xl border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  rep.finalVerdict === 'MALICIOUS' ? 'bg-red-500/15 text-red-400 border border-red-500/30' :
                  rep.finalVerdict === 'SUSPICIOUS' ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30' :
                  'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {rep.finalVerdict === 'MALICIOUS' && <ShieldAlert className="w-5 h-5" />}
                  {rep.finalVerdict === 'SUSPICIOUS' && <AlertTriangle className="w-5 h-5" />}
                  {rep.finalVerdict === 'SAFE' && <ShieldCheck className="w-5 h-5" />}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rep.finalVerdict === 'MALICIOUS' ? 'bg-red-500/20 text-red-300' :
                      rep.finalVerdict === 'SUSPICIOUS' ? 'bg-orange-500/20 text-orange-300' :
                      'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      {rep.finalVerdict}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {new Date(rep.timestamp).toLocaleString()}
                    </span>
                    {rep.ai.targetBrandImitated && (
                      <span className="text-[10px] font-semibold bg-blue-500/15 text-blue-300 px-2 py-0.5 rounded-md border border-blue-500/25">
                        {rep.ai.targetBrandImitated}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-bold text-white truncate max-w-xl group-hover:text-blue-300 transition-colors">
                    {rep.url}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">{isAr ? 'الدرجة' : 'Score'}</div>
                  <div className={`text-lg font-black font-mono ${
                    rep.overallScore >= 60 ? 'text-red-400' : rep.overallScore >= 25 ? 'text-orange-400' : 'text-emerald-400'
                  }`}>
                    {rep.overallScore}/100
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectReport(rep)}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isAr ? 'عرض التقرير' : 'View Report'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
