import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import { Loader2, Link2, Zap, Copy, CheckCircle, Download, Tag, BarChart3, FileText, Sparkles, Share2, Box, RotateCcw, Languages, Clock, Globe, ArrowRight, MessageSquareText } from 'lucide-react';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OZET_TURU_OPTIONS = [
  { value: 'tek-paragraf', label: 'Tek Paragraf' },
  { value: 'maddeler', label: 'Madde Madde' },
  { value: 'detayli', label: 'Detaylı Özet' },
  { value: 'baslik-ozet', label: 'Başlık + Özet' },
];
const UZUNLUK_OPTIONS = [
  { value: 'kisa', label: 'Kısa' },
  { value: 'orta', label: 'Orta' },
  { value: 'uzun', label: 'Uzun' },
];
const USLUP_OPTIONS = [
  { value: 'profesyonel', label: 'Profesyonel' },
  { value: 'basit', label: 'Basit ve Anlaşılır' },
  { value: 'akademik', label: 'Akademik' },
  { value: 'gazetecilik', label: 'Gazetecilik' },
];
const DIL_OPTIONS = [
  { value: 'turkce', label: 'Türkçe' },
  { value: 'ingilizce', label: 'İngilizce' },
  { value: 'almanca', label: 'Almanca' },
  { value: 'fransizca', label: 'Fransızca' },
];

const UrlOzet = ({ onTtsRequest, assistantId, appName, onConversationCreated }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [url, setUrl] = useState('');
  const [ozetTuru, setOzetTuru] = useState('tek-paragraf');
  const [uzunluk, setUzunluk] = useState('orta');
  const [uslup, setUslup] = useState('profesyonel');
  const [dil, setDil] = useState('turkce');
  const [sonuc, setSonuc] = useState('');
  const [pageTitle, setPageTitle] = useState('');
  const [keywords, setKeywords] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  
  // Chat feature state
  const [question, setQuestion] = useState('');
  const [chatSonuc, setChatSonuc] = useState('');
  const [chatGenerating, setChatGenerating] = useState(false);

  const sonucKelimeSayisi = (sonuc || '').trim() ? (sonuc || '').trim().split(/\s+/).length : 0;
  const okumaSuresi = Math.max(1, Math.ceil(sonucKelimeSayisi / 200));

  let domain = '';
  try {
    if (url.trim()) domain = new URL(url).hostname.replace('www.', '');
  } catch (e) {
    // ignore
  }

  const handleGenerate = async () => {
    if (!url.trim()) return;
    setGenerating(true);
    setError('');
    setSonuc('');
    setKeywords([]);
    setPageTitle('');
    setChatSonuc('');
    setQuestion('');
    
    try {
      const res = await axios.post(`${API}/summarize/url`, {
        url: url.trim(), ozet_turu: ozetTuru, uzunluk, uslup, dil
      }, { withCredentials: true });
      setSonuc(res.data.ozet);
      setKeywords(res.data.keywords || []);
      setPageTitle(res.data.title || '');
      await deductCredits(2);
    } catch (err) {
      setError(err.response?.data?.detail || 'URL özetlenemedi');
    } finally {
      setGenerating(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim() || !sonuc) return;
    setChatGenerating(true);
    try {
      const prompt = `Aşağıdaki özet metniyle ilgili bir sorum var.\n\nÖzet Metni:\n${sonuc}\n\nSoru: ${question}\n\nLütfen sadece sorunun cevabını ver.`;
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
    link.download = `url-ozet_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(urlBlob);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'URL Özeti',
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
    setUrl('');
    setSonuc('');
    setPageTitle('');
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
                  Bağlantı (URL) Özeti
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Uzun makaleleri ve web sayfalarını okumaya vaktiniz yok mu? Linki yapıştırın, saniyeler içinde ana fikri alın.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 gap-6 pb-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col h-[635px]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="space-y-3 flex flex-col flex-1 min-h-[120px]">
                <div className="flex items-center justify-between pb-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                    Web Sayfası URL
                  </label>
                  {domain && (
                    <span className="bg-blue-500/10 text-blue-400 text-[10px] px-2 py-0.5 rounded border border-blue-500/20 flex items-center gap-1">
                      <Globe className="w-3 h-3" /> {domain}
                    </span>
                  )}
                </div>
                <div className="relative group">
                  <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  <input
                    data-testid="url-input"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    placeholder="https://www.ornek.com/haber/..."
                    className="w-full bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Özet Türü</label>
                  <div className="relative group">
                    <select
                      data-testid="url-ozet-turu"
                      value={ozetTuru}
                      onChange={e => setOzetTuru(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-white/20"
                    >
                      {OZET_TURU_OPTIONS.map(o => <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>)}
                    </select>
                    <SelectArrow />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Uzunluk</label>
                  <div className="relative group">
                    <select
                      value={uzunluk}
                      onChange={e => setUzunluk(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-white/20"
                    >
                      {UZUNLUK_OPTIONS.map(o => <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>)}
                    </select>
                    <SelectArrow />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Üslup</label>
                  <div className="relative group">
                    <select
                      value={uslup}
                      onChange={e => setUslup(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-white/20"
                    >
                      {USLUP_OPTIONS.map(o => <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>)}
                    </select>
                    <SelectArrow />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Languages className="w-3.5 h-3.5" /> Çıktı Dili</label>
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
              </div>

              <div className="pt-2 flex-shrink-0 flex gap-3">
                <button
                  data-testid="url-ozet-button"
                  onClick={handleGenerate}
                  disabled={!url.trim() || generating}
                  className="flex-1 group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-4.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {generating ? 'Özetleniyor...' : 'Özeti Oluştur'}
                </button>
                {(sonuc || url) && (
                  <button
                    onClick={handleReset}
                    className="flex-shrink-0 border border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-white px-6 rounded-xl font-medium transition-all flex justify-center items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Temizle
                  </button>
                )}
              </div>
              {error && <p data-testid="url-error" className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
            </div>
          </div>

          {sonuc && (
            <div className="space-y-6">
              
              {/* Stats & Meta Bar */}
              <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xl">
                {pageTitle && (
                  <div className="flex-1">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Sayfa Başlığı</p>
                    <p className="text-sm font-medium text-white line-clamp-2">{pageTitle}</p>
                  </div>
                )}
                
                <div className="flex items-center gap-6 flex-wrap sm:ml-auto">
                  <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Okuma: <span className="text-white font-bold">~{okumaSuresi} dk</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5">
                    <FileText className="w-4 h-4 text-blue-400" />
                    Özet: <span className="text-white font-bold">{sonucKelimeSayisi}</span> kelime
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
                  <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-widest">Oluşturulan Özet</span>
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
                        data-testid="url-tts-button"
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
                    <p className="text-[11px] text-indigo-300/70">Oluşturulan özet üzerinden YZ'ye sorular sorabilirsiniz.</p>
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
                    placeholder="Bu özetin en kritik vurgusu nedir? ..."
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

export default UrlOzet;

