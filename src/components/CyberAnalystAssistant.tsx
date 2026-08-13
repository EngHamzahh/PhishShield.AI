import React, { useState, useRef, useEffect } from 'react';
import { MessageSquareCode, Send, Bot, User, Sparkles, Terminal, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface CyberAnalystAssistantProps {
  lang: 'ar' | 'en';
  initialQuery?: string;
  currentUrlContext?: any;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const CyberAnalystAssistant: React.FC<CyberAnalystAssistantProps> = ({
  lang,
  initialQuery,
  currentUrlContext,
}) => {
  const isAr = lang === 'ar';
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: isAr
        ? `مرحباً بك! أنا مستشارك السيبراني المتخصص في تحليل روابط التصيد الاحتيالي (Phishing Threat Intelligence). يمكنك سؤالي عن أي تقنية هجوم، كيفية كشف خوادم Evilginx، كتابة قواعد Snort/Suricata، أو تصميم منظومة SOC مؤتمتة.`
        : `Greetings! I am your Senior Phishing Threat Intelligence Consultant. Ask me anything regarding advanced URL dissection, AiTM reverse proxy defenses, YARA/Snort detection rules, or SOC pipeline architecture.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputQuery, setInputQuery] = useState(initialQuery || '');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) {
      setInputQuery(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (queryToSend?: string) => {
    const text = queryToSend || inputQuery;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-analyst', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: userMsg.text,
          currentUrlContext,
          language: lang,
        }),
      });

      const data = await response.json();
      const assistantMsg: Message = {
        sender: 'assistant',
        text: data.answer || (isAr ? 'عذراً، حدث خطأ أثناء معالجة الاستفسار.' : 'Sorry, failed to process query.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: isAr ? 'تعذر الاتصال بخادم التحليل السيبراني.' : 'Unable to connect to Threat Intelligence server.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const SUGGESTIONS = [
    {
      titleAr: 'كيف تكتشف خوادم Evilginx وتتصدى لها؟',
      titleEn: 'How to detect & neutralize Evilginx AiTM proxies?',
    },
    {
      titleAr: 'ما هي أهم 5 ميزات معجمية لتدريب نموذج Machine Learning لكشف التصيد؟',
      titleEn: 'Top 5 lexical features for training a phishing ML classifier?',
    },
    {
      titleAr: 'كيف يمنع بروتوكول FIDO2/WebAuthn هجمات سرقة الجلسة تماماً؟',
      titleEn: 'How does FIDO2/WebAuthn offer 100% immunity to phishing?',
    },
    {
      titleAr: 'ما هو الفارق بين Typosquatting و Combosquatting و Homograph؟',
      titleEn: 'Difference between Typosquatting, Combosquatting, and Homographs?',
    },
  ];

  return (
    <div id="cyber-analyst-assistant" className="space-y-6 w-full animate-fadeIn">
      {/* Intro Banner */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
            <MessageSquareCode className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Gemini 3.7 Flash Threat Intelligence Engine
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white">
              {isAr ? 'المستشار الأمني المتخصص في هندسة التصيد' : 'AI Cyber Threat Intelligence Analyst'}
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
              {isAr
                ? 'استشر الذكاء الاصطناعي السيبراني في أي وقت حول آليات الهجوم المتقدمة، تفكيك كود الـ Phishlets، أو كتابة قواعد الكشف لفرق الاستجابة للحوادث (DFIR).'
                : 'Consult directly on adversary tactics, reverse proxy dissecting, SIEM correlation rules, and DFIR response playbooks.'}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[600px] backdrop-blur-xl">
        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-medium rounded-tr-none shadow-md shadow-blue-500/20'
                    : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none font-sans whitespace-pre-line shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-1 opacity-70 text-[10px]">
                  <span>{msg.sender === 'user' ? (isAr ? 'أنت' : 'You') : (isAr ? 'المحلل السيبراني' : 'Threat Intelligence Agent')}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div>{msg.text}</div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-blue-400" />
              </div>
              <div className="bg-slate-950 text-slate-300 border border-slate-800 p-4 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                <div className="w-3.5 h-3.5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                <span>{isAr ? 'المحلل يقوم بالتحقق وتركيب الإجابة الاستخباراتية...' : 'Synthesizing threat intelligence analysis...'}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest shrink-0">
            {isAr ? 'مقترحات:' : 'Suggestions:'}
          </span>
          {SUGGESTIONS.map((sug, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSendMessage(isAr ? sug.titleAr : sug.titleEn)}
              disabled={isLoading}
              className="text-xs px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 hover:border-blue-500/40 hover:text-white transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              {isAr ? sug.titleAr : sug.titleEn}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={isAr ? 'اسأل المحلل السيبراني عن أي تقنية تصيد أو قاعدة كشف...' : 'Ask the Threat Intelligence Analyst anything...'}
            disabled={isLoading}
            className="flex-1 bg-slate-900 text-white placeholder-slate-500 text-xs sm:text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition shrink-0 shadow-lg shadow-blue-500/20 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isAr ? 'إرسال' : 'Send'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
