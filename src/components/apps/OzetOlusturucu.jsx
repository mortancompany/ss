import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import {
  Loader2, Copy, CheckCircle, Zap, Download, Share2, Tag, Languages, FileText,
  BarChart3, Sparkles, RotateCcw, Box
} from 'lucide-react';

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
  { value: 'ispanyolca', label: 'İspanyolca' },
  { value: 'arapca', label: 'Arapça' },
];

const OzetOlusturucu = ({ assistantId, appName, onConversationCreated }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [ozetTuru, setOzetTuru] = useState('tek-paragraf');
  const [uzunluk, setUzunluk] = useState('kisa');
  const [uslup, setUslup] = useState('profesyonel');
  const [dil, setDil] = useState('turkce');
  const [kaynakMetin, setKaynakMetin] = useState('');
  const [sonuc, setSonuc] = useState('');
  const [anahtarKelimeler, setAnahtarKelimeler] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  // Stats
  const kaynakMetinSafe = kaynakMetin || '';
  const sonucSafe = sonuc || '';

  const kaynakKelimeSayisi = kaynakMetinSafe.trim() ? kaynakMetinSafe.trim().split(/\s+/).length : 0;
  const kaynakKarakterSayisi = kaynakMetinSafe.length;
  const sonucKelimeSayisi = sonucSafe.trim() ? sonucSafe.trim().split(/\s+/).length : 0;
  const sonucKarakterSayisi = sonucSafe.length;
  const kisaltmaOrani = kaynakKelimeSayisi > 0 && sonucKelimeSayisi > 0
    ? Math.round((1 - sonucKelimeSayisi / kaynakKelimeSayisi) * 100) : 0;

  const handleGenerate = async () => {
    if (!kaynakMetin.trim()) return;
    setGenerating(true);
    setError('');
    setSonuc('');
    setAnahtarKelimeler([]);

    const turuLabel = OZET_TURU_OPTIONS.find(o => o.value === ozetTuru)?.label || ozetTuru;
    const uzunlukLabel = UZUNLUK_OPTIONS.find(o => o.value === uzunluk)?.label || uzunluk;
    const uslupLabel = USLUP_OPTIONS.find(o => o.value === uslup)?.label || uslup;
    const dilLabel = DIL_OPTIONS.find(o => o.value === dil)?.label || dil;

    const prompt = `Aşağıdaki metni özetle ve sonunda anahtar kelimeleri listele.

Özet Türü: ${turuLabel}
Uzunluk: ${uzunlukLabel}
Üslup: ${uslupLabel}
Çıktı Dili: ${dilLabel}

Lütfen aşağıdaki formatta yanıt ver:
---ÖZET---
(özet metni buraya)
---ANAHTAR KELİMELER---
(virgülle ayrılmış anahtar kelimeler)

Kaynak Metin:
${kaynakMetin}`;

    try {
      const convTitle = `Özet: ${kaynakMetin.substring(0, 50).replace(/\n/g, ' ')}${kaynakMetin.length > 50 ? '...' : ''}`;
      const convRes = await axios.post(`${API}/assistant/conversations`, {
        assistant_id: 'ozet-motoru',
        title: convTitle
      }, { withCredentials: true });

      const chatRes = await axios.post(`${API}/assistant/chat`, {
        message: prompt,
        conversation_id: convRes.data.conversation_id
      }, { withCredentials: true });

      const fullResponse = chatRes.data.assistant_message.content;

      // Parse response to extract summary and keywords
      let ozetPart = fullResponse;
      let keywords = [];

      if (fullResponse.includes('---ANAHTAR KELİMELER---')) {
        const parts = fullResponse.split('---ANAHTAR KELİMELER---');
        ozetPart = parts[0].replace('---ÖZET---', '').trim();
        keywords = parts[1].trim().split(',').map(k => k.trim()).filter(Boolean);
      } else if (fullResponse.includes('---ÖZET---')) {
        ozetPart = fullResponse.replace('---ÖZET---', '').trim();
      }

      setSonuc(ozetPart);
      setAnahtarKelimeler(keywords);
      await deductCredits(2);

      // Notify parent to refresh conversation list
      if (onConversationCreated) {
        onConversationCreated(convRes.data.conversation_id);
      }
    } catch (err) {
      const msg = err.response?.data?.detail || 'Özet oluşturulamadı';
      setError(msg);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    let text = sonuc;
    if (anahtarKelimeler?.length > 0) {
      text += '\n\nAnahtar Kelimeler: ' + anahtarKelimeler.join(', ');
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    let text = `ÖZET\n${'='.repeat(40)}\n\n${sonuc}`;
    if (anahtarKelimeler?.length > 0) {
      text += `\n\nANAHTAR KELİMELER\n${'='.repeat(40)}\n${anahtarKelimeler.join(', ')}`;
    }
    text += `\n\nİSTATİSTİKLER\n${'='.repeat(40)}\nKaynak: ${kaynakKelimeSayisi} kelime\nÖzet: ${sonucKelimeSayisi} kelime\nKısaltma: %${kisaltmaOrani}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ozet_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareText = sonuc + (anahtarKelimeler?.length > 0 ? '\n\nAnahtar Kelimeler: ' + anahtarKelimeler.join(', ') : '');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Özet', text: shareText });
      } catch {}
    } else {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setKaynakMetin('');
    setSonuc('');
    setAnahtarKelimeler([]);
    setError('');
  };

  const SelectArrow = () => (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-blue-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <Box className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
                <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                  Özet Oluşturucu
                </h1>
                <p className="text-[10px] sm:text-xs font-body text-blue-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                  Uzun metinlerinizi saniyeler içinde formatlayıp özetleyin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="space-y-3 flex flex-col flex-1">
                <div className="flex items-center justify-between flex-shrink-0">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                    Kaynak Metin
                  </label>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-body text-slate-400 bg-slate-900/50 px-2 py-1 rounded-md">{kaynakKelimeSayisi} kelime</span>
                    <span className="text-[10px] font-body text-slate-400 bg-slate-900/50 px-2 py-1 rounded-md">{kaynakKarakterSayisi} karakter</span>
                  </div>
                </div>
                <div className="relative group flex-1 flex flex-col">
                  <textarea
                    value={kaynakMetin}
                    onChange={(e) => setKaynakMetin(e.target.value)}
                    placeholder="Özetlenecek metni buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl p-5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[150px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Özet Türü</label>
                  <div className="relative group">
                    <select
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
                  onClick={handleGenerate}
                  disabled={!kaynakMetin.trim() || generating}
                  className="flex-1 group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-4.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {generating ? 'Özetleniyor...' : 'Özeti Oluştur'}
                </button>
                {(sonuc || kaynakMetin) && (
                  <button
                    onClick={handleReset}
                    className="flex-shrink-0 border border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-white px-6 rounded-xl font-medium transition-all flex justify-center items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Temizle
                  </button>
                )}
              </div>
              {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
            </div>
          </div>

          {sonuc && (
            <div className="space-y-6">
              
              {/* Stats Bar */}
              <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between shadow-2xl">
                <div className="flex items-center gap-2 mb-3 sm:mb-0">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-slate-200">Güçlü İstatistikler</span>
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <FileText className="w-4 h-4" />
                    Kaynak: <span className="text-white font-bold">{kaynakKelimeSayisi}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Sparkles className="w-4 h-4" />
                    Özet: <span className="text-white font-bold">{sonucKelimeSayisi}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded-md">-{kisaltmaOrani}% Optimizasyon</span>
                  </div>
                </div>
              </div>

              {/* Keywords Section */}
              {anahtarKelimeler?.length > 0 && (
                <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-slate-200">Anahtar Kelimeler</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {anahtarKelimeler.map((k, i) => (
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
                  </div>
                </div>
                <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner flex-1 overflow-y-auto thin-scrollbar">
                  {sonuc}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OzetOlusturucu;
