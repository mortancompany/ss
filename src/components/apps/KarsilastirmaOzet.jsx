import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import { Loader2, GitCompare, Zap, Copy, CheckCircle, Download, Tag, BarChart3, FileText, Sparkles, Share2, Box, RotateCcw, Languages, Clock, ArrowRight, MessageSquareText } from 'lucide-react';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DIL_OPTIONS = [
  { value: 'turkce', label: 'Türkçe' },
  { value: 'ingilizce', label: 'İngilizce' },
  { value: 'almanca', label: 'Almanca' },
  { value: 'fransizca', label: 'Fransızca' },
];

const KarsilastirmaOzet = ({ onTtsRequest, assistantId, appName, onConversationCreated }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [dil, setDil] = useState('turkce');
  const [sonuc, setSonuc] = useState('');
  const [keywords, setKeywords] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  // Chat feature state
  const [question, setQuestion] = useState('');
  const [chatSonuc, setChatSonuc] = useState('');
  const [chatGenerating, setChatGenerating] = useState(false);

  const words1 = (text1 || '').trim() ? (text1 || '').trim().split(/\s+/).filter(Boolean).length : 0;
  const words2 = (text2 || '').trim() ? (text2 || '').trim().split(/\s+/).filter(Boolean).length : 0;
  const sonucKelimeSayisi = (sonuc || '').trim() ? (sonuc || '').trim().split(/\s+/).length : 0;
  const okumaSuresi = Math.max(1, Math.ceil(sonucKelimeSayisi / 200));

  const handleGenerate = async () => {
    if (!text1.trim() || !text2.trim()) return;
    setGenerating(true);
    setError('');
    setSonuc('');
    setKeywords([]);
    setChatSonuc('');
    setQuestion('');
    
    try {
      const res = await axios.post(`${API}/summarize/comparative`, {
        text1: text1.trim(), text2: text2.trim(), dil
      }, { withCredentials: true });
      setSonuc(res.data.result);
      setKeywords(res.data.keywords || []);
      await deductCredits(2);
    } catch (err) {
      setError(err.response?.data?.detail || 'Karşılaştırma yapılamadı');
    } finally {
      setGenerating(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim() || !sonuc) return;
    setChatGenerating(true);
    try {
      const prompt = `Aşağıdaki karşılaştırmalı özet metniyle ilgili bir sorum var.\n\nÖzet Metni:\n${sonuc}\n\nSoru: ${question}\n\nLütfen sadece sorunun cevabını ver.`;
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        messages: [{ role: 'user', content: prompt }]
      }, { withCredentials: true });
      setChatSonuc(res.data.response);
    } catch (err) {
      console.error(err);
    } finally {
      setChatGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sonuc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([sonuc], { type: 'text/plain;charset=utf-8' });
    const urlBlob = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = urlBlob;
    link.download = `karsilastirma-ozet_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(urlBlob);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Karşılaştırmalı Özet',
          text: sonuc,
        });
      } catch (err) {
        console.error('Paylaşım hatası:', err);
      }
    } else {
      alert("Tarayıcınız paylaşım özelliğini desteklemiyor.");
    }
  };

  const handleReset = () => {
    setText1('');
    setText2('');
    setSonuc('');
    setKeywords([]);
    setError('');
    setChatSonuc('');
    setQuestion('');
  };

  const SelectArrow = () => (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden w-full h-full">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10 flex flex-col h-full">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-blue-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <Box className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Karşılaştırmalı Özet
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  İki farklı metni analiz edin, benzerliklerini ve zıtlıklarını saniyeler içinde karşılaştırarak temel farkları bulun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 gap-6 pb-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col h-[635px]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                      Metin 1
                    </label>
                    <span className="text-[10px] text-slate-500">{words1} kelime</span>
                  </div>
                  <textarea
                    data-testid="compare-text1"
                    value={text1}
                    onChange={e => setText1(e.target.value)}
                    placeholder="Birinci metni buraya yapıştırın..."
                    className="flex-1 min-h-[200px] w-full bg-slate-900/40 border border-white/10 rounded-2xl p-5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner hover:border-white/20"
                  />
                </div>
                
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                      Metin 2
                    </label>
                    <span className="text-[10px] text-slate-500">{words2} kelime</span>
                  </div>
                  <textarea
                    data-testid="compare-text2"
                    value={text2}
                    onChange={e => setText2(e.target.value)}
                    placeholder="İkinci metni buraya yapıştırın..."
                    className="flex-1 min-h-[200px] w-full bg-slate-900/40 border border-white/10 rounded-2xl p-5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner hover:border-white/20"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="w-full sm:w-auto sm:min-w-[200px]">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5"><Languages className="w-3.5 h-3.5" /> Çıktı Dili</label>
                  <div className="relative group">
                    <select
                      value={dil}
                      onChange={e => setDil(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-white/20"
                    >
                      {DIL_OPTIONS.map(o => <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>)}
                    </select>
                    <SelectArrow />
                  </div>
                </div>

                <div className="pt-5.5 flex-1 w-full flex gap-3">
                  <button
                    data-testid="compare-button"
                    onClick={handleGenerate}
                    disabled={!text1.trim() || !text2.trim() || generating}
                    className="flex-1 group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-[11px] rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <GitCompare className="w-5 h-5" />}
                    {generating ? 'Karşılaştırılıyor...' : 'Karşılaştır'}
                  </button>
                  {(sonuc || text1 || text2) && (
                    <button
                      onClick={handleReset}
                      className="flex-shrink-0 border border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-white px-6 py-[11px] rounded-xl font-medium transition-all flex justify-center items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Temizle
                    </button>
                  )}
                </div>
              </div>
              
              {error && <p data-testid="compare-error" className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
            </div>
          </div>

          {sonuc && (
            <div className="space-y-6">
              
              {/* Stats Bar */}
              <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between shadow-2xl">
                <div className="flex items-center gap-2 mb-3 sm:mb-0">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-slate-200">Karşılaştırma İstatistikleri</span>
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Okuma: <span className="text-white font-bold">~{okumaSuresi} dk</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5">
                    <FileText className="w-4 h-4 text-blue-400" />
                    Sonuç: <span className="text-white font-bold">{sonucKelimeSayisi}</span> kelime
                  </div>
                </div>
              </div>

              {/* Keywords Section */}
              {keywords?.length > 0 && (
                <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-slate-200">Anahtar Kelimeler</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((k, i) => (
                      <span key={i} className="bg-blue-500/10 text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-lg border border-blue-500/20 shadow-sm">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Output Result */}
              <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                  <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-widest">Karşılaştırma Sonucu</span>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                    >
                      {copied ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Kopyalandı' : 'Kopyala'}
                    </button>
                    <button
                      onClick={handleDownloadTxt}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                    >
                      <Download className="w-3.5 h-3.5" />
                      İndir
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      Paylaş
                    </button>
                    {onTtsRequest && (
                      <button
                        data-testid="compare-tts-button"
                        onClick={() => onTtsRequest(sonuc)}
                        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                        title="Sesli Oku"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                        Sesli Oku
                      </button>
                    )}
                  </div>
                </div>
                <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner flex-1 overflow-y-auto thin-scrollbar">
                  {sonuc}
                </div>
              </div>

              {/* Chat with Summary feature */}
              <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/20 backdrop-blur-xl border border-indigo-500/20 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <MessageSquareText className="w-4 h-4 text-indigo-300" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Metinle İlgili Soru Sor</h3>
                    <p className="text-[11px] text-indigo-300/70">Oluşturulan karşılaştırma üzerinden YZ'ye sorular sorabilirsiniz.</p>
                  </div>
                </div>
                
                {chatSonuc && (
                  <div className="bg-black/40 border border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-100 whitespace-pre-wrap leading-relaxed mb-4 shadow-inner">
                    {chatSonuc}
                  </div>
                )}
                
                <div className="flex gap-2">
                  <input
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAskQuestion()}
                    placeholder="En kritik farklılık nedir? ..."
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-indigo-500/50 outline-none transition-all placeholder:text-slate-500"
                  />
                  <button
                    onClick={handleAskQuestion}
                    disabled={!question.trim() || chatGenerating}
                    className="bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl px-5 flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    {chatGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KarsilastirmaOzet;

