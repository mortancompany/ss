import React, { useState } from 'react';
import { Zap, ChevronRight, Loader2, Hash, Copy, AlertTriangle, Smile, Type, Target } from 'lucide-react';
import axios from 'axios';

const KisaManset = ({ assistantId, appName, onConversationCreated }) => {
  const [text, setText] = useState('');
  const [count, setCount] = useState('5');
  const [emotion, setEmotion] = useState('Flaş / Acil / Son Dakika');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [wordCount, setWordCount] = useState('2-3 Kelime (Standart Kısa)');
  
  const [includePun, setIncludePun] = useState(false);
  const [includeUrgency, setIncludeUrgency] = useState(false);
  const [includeCommand, setIncludeCommand] = useState(false);
  const [includeExclamation, setIncludeExclamation] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includePun) extraInstructions += " Kelime oyunları veya zekice espiriler/cinaslar kullan.\n";
    if (includeUrgency) extraInstructions += " Aciliyet hissi ver, 'hemen okunmalı' algısı yarat.\n";
    if (includeCommand) extraInstructions += " Emir kipi kullan (Örn: 'İzle', 'Bak', 'Kaçırma').\n";
    if (includeExclamation) extraInstructions += " Başlıkların sonuna veya içine ünlem işareti (!) ekle.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki konu veya metin için son derece kısa, öz ve çarpıcı manşet alternatifi üret.

Duygu Tonu: ${emotion}
Hedef Kitle: ${targetAudience}
Kelime Formatı: ${wordCount}
Öneri Sayısı: ${count}

Konu/Metin:
${text}

Kurallar:
- Başlıklar azami 4 kelime olmalıdır. (Seçime göre daha da kısa olabilir).
- Mobil bildirimler, flaş haberler ve manşet bandı için uygun, doğrudan hedefe vuran, vurucu, enerjik ve akılda kalıcı bir dil kullanılmalıdır.
- Sadece doğrudan başlıkları listele, ön giriş veya açıklama yazma.
${extraInstructions}`
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
    } catch (err) {
      setError(err.response?.data?.detail || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-indigo-900/40 border border-indigo-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-indigo-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(99,102,241,0.3)] relative group overflow-hidden">
              <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm truncate">
                  Kısa & Çarpıcı Manşetler
                </h1>
                <p className="text-xs sm:text-sm font-body text-indigo-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Uzatmadan, 1-4 kelimede tüm olayı özetleyen ve beyinde şimşek çaktıran minimalist manşetler tasarlayın.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/50 to-purple-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Konu veya Ham Metin
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors pointer-events-none">
                    <Hash className="w-4 h-4" />
                  </div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Minimalist ve keskin manşetlere dönüştürmek istediğiniz ham haber veya konuyu girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Duygu Tonu</label>
                  <div className="relative group">
                    <select
                      value={emotion}
                      onChange={(e) => setEmotion(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Flaş / Acil / Son Dakika" className="bg-slate-800">Flaş / Acil / Son Dakika</option>
                      <option value="Ciddi / Resmi" className="bg-slate-800">Ciddi / Resmi</option>
                      <option value="Esprili / Zekice" className="bg-slate-800">Esprili / Zekice</option>
                      <option value="Trajik / Duygusal" className="bg-slate-800">Trajik / Duygusal</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Kitle</label>
                  <div className="relative group">
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Mobil Kullanıcı (Push Bildirim)" className="bg-slate-800">Mobil Kullanıcı (Push)</option>
                      <option value="Sosyal Medya Okuyucusu (Twitter vb)" className="bg-slate-800">Sosyal Medya</option>
                      <option value="Geleneksel Gazete Okuru" className="bg-slate-800">Geleneksel Okuyucu</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Kelime Sınırı</label>
                  <div className="relative group">
                    <select
                      value={wordCount}
                      onChange={(e) => setWordCount(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Tek Kelime (Şok Etkisi)" className="bg-slate-800">1 Kelime (Tek Vuruş)</option>
                      <option value="2-3 Kelime (Standart Kısa)" className="bg-slate-800">2-3 Kelime (Optimal)</option>
                      <option value="4 Kelime (Maksimum)" className="bg-slate-800">4 Kelime (Üst Sınır)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Öneri Sayısı</label>
                  <div className="relative group">
                    <select
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="5" className="bg-slate-800">5 Öneri</option>
                      <option value="10" className="bg-slate-800">10 Öneri</option>
                      <option value="15" className="bg-slate-800">15 Öneri</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Optimizasyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludePun(!includePun)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includePun ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Smile className={`w-3.5 h-3.5 ${includePun ? 'text-indigo-400' : 'text-slate-500'}`} /> Kelime Oyunu
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeUrgency(!includeUrgency)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeUrgency ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-3.5 h-3.5 ${includeUrgency ? 'text-orange-400' : 'text-slate-500'}`} /> Aciliyet Kat
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeCommand(!includeCommand)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeCommand ? 'bg-rose-500/10 border-rose-400/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Target className={`w-3.5 h-3.5 ${includeCommand ? 'text-rose-400' : 'text-slate-500'}`} /> Emir Kipi
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeExclamation(!includeExclamation)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeExclamation ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Type className={`w-3.5 h-3.5 ${includeExclamation ? 'text-emerald-400' : 'text-slate-500'}`} /> Ünlem (!) Ekle
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!text.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                  {loading ? 'Manşetler Üretiliyor...' : 'Manşet Seçeneklerini Getir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-widest">Sonuçlar</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KisaManset;
