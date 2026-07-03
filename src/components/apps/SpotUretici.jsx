import React, { useState } from 'react';
import { Target, ChevronRight, Loader2, FastForward, CheckCircle, PenTool, Search, MessageCircle, Megaphone, Smile } from 'lucide-react';
import axios from 'axios';

const SpotUretici = ({ assistantId, appName, onConversationCreated }) => {
  const [newsText, setNewsText] = useState('');
  const [spotType, setSpotType] = useState('Merak Uyandırıcı');
  const [leadTechnique, setLeadTechnique] = useState('Klasik Özet (5N1K)');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [spotCount, setSpotCount] = useState('3');
  
  const [includeQuestions, setIncludeQuestions] = useState(false);
  const [includeSeo, setIncludeSeo] = useState(false);
  const [includeCallToAction, setIncludeCallToAction] = useState(false);
  const [includeEmoji, setIncludeEmoji] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!newsText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeQuestions) extraInstructions += " Spotların içinde okuyucuyu düşündürecek kritik bir etkileşim sorusuna yer ver (örn. 'Peki bu ne anlama geliyor?').\n";
    if (includeSeo) extraInstructions += " Spotları, arama motoru optimizasyonu (SEO) prensiplerine uygun, anahtar kelime zenginliğinde kurgula.\n";
    if (includeCallToAction) extraInstructions += " Spotun sonuna, okuyucuyu haberin devamını veya detayını okumaya şiddetle teşvik eden bir harekete geçirici mesaj ekle.\n";
    if (includeEmoji) extraInstructions += " Spotların başına veya sonuna, haberin tonuna uygun (sosyal medya formatına dönük) 1-2 emoji ekle.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir haber editörüyüm. Aşağıdaki haber metni için vurucu, okuyucuyu haberin tamamını okumaya ikna edecek ${spotCount} farklı alternatif "Haber Spotu" (Giriş Paragrafı) üret.

Spot Tarzı / Duygu Tonu: ${spotType}
Giriş Tekniği: ${leadTechnique}
Hedef Kitle: ${targetAudience}

Haberin Metni:
${newsText}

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

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-red-900/40 border border-red-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-red-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-red-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-red-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(239,68,68,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Target className="w-7 h-7 sm:w-8 sm:h-8 text-red-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-red-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Spot & Giriş Paragrafı Üretici
                </h1>
                <p className="text-xs sm:text-sm font-body text-red-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Okuyucunun dikkatini saniyeler içinde çekin. Haberin özetinden vurucu ve okunur spot metinleri oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 to-orange-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Haberin Tamamı veya Özeti
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-red-400 transition-colors pointer-events-none">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <textarea
                    value={newsText}
                    onChange={(e) => setNewsText(e.target.value)}
                    placeholder="Spotunu oluşturmak istediğiniz haber metnini buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Spot Tarzı / Duygu (Ton)</label>
                  <div className="relative group">
                    <select
                      value={spotType}
                      onChange={(e) => setSpotType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Merak Uyandırıcı" className="bg-slate-800">Merak Uyandırıcı</option>
                      <option value="Özetleyici ve Bilgi Verici" className="bg-slate-800">Özetleyici / Bilgi Verici</option>
                      <option value="Çarpıcı ve Şok Edici" className="bg-slate-800">Çarpıcı / Şok Edici</option>
                      <option value="Duygusal Dokunuşlu" className="bg-slate-800">Duygusal</option>
                      <option value="Sert / Otoriter" className="bg-slate-800">Sert / Otoriter</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Giriş Tekniği</label>
                  <div className="relative group">
                    <select
                      value={leadTechnique}
                      onChange={(e) => setLeadTechnique(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Klasik Özet (5N1K)" className="bg-slate-800">Klasik Özet (5N1K)</option>
                      <option value="Soru Sorarak Başla" className="bg-slate-800">Soru Sorarak Başla</option>
                      <option value="Çarpıcı Alıntı İle Başla (Quote Lead)" className="bg-slate-800">Çarpıcı Alıntı (Quote)</option>
                      <option value="Şoke Edici İstatistik / Veri İle Başla" className="bg-slate-800">Şoke Edici İstatistik</option>
                      <option value="Zıtlık / Karşıtlık Yaratarak Başla" className="bg-slate-800">Zıtlık / Karşıtlık</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="İş Dünyası / Ekonomi" className="bg-slate-800">İş / Ekonomi Kitlesi</option>
                      <option value="Gençler / Z Kuşağı" className="bg-slate-800">Gençler / Z Kuşağı</option>
                      <option value="Akademik / İhtisas Alanı" className="bg-slate-800">Özel İlgi / Akademik</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Alternatif Sayısı</label>
                  <div className="relative group">
                    <select
                      value={spotCount}
                      onChange={(e) => setSpotCount(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="3" className="bg-slate-800">3 Adet</option>
                      <option value="5" className="bg-slate-800">5 Adet</option>
                      <option value="7" className="bg-slate-800">7 Adet</option>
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
                    onClick={() => setIncludeQuestions(!includeQuestions)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeQuestions ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <MessageCircle className={`w-3.5 h-3.5 ${includeQuestions ? 'text-indigo-400' : 'text-slate-500'}`} /> Soru ile Etkileşim
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeSeo(!includeSeo)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeSeo ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Search className={`w-3.5 h-3.5 ${includeSeo ? 'text-emerald-400' : 'text-slate-500'}`} /> SEO Odaklı
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeCallToAction(!includeCallToAction)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeCallToAction ? 'bg-rose-500/10 border-rose-400/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Megaphone className={`w-3.5 h-3.5 ${includeCallToAction ? 'text-rose-400' : 'text-slate-500'}`} /> Okumaya Teşvik (CTA)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeEmoji(!includeEmoji)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeEmoji ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Smile className={`w-3.5 h-3.5 ${includeEmoji ? 'text-amber-400' : 'text-slate-500'}`} /> Emoji Eklentisi
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!newsText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <FastForward className="w-5 h-5" />}
                  {loading ? 'Spotlar Üretiliyor...' : 'Alternatif Spotları Gör'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-2 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Önerilen Haber Spotları</h3>
                </div>
              </div>
              <div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-slate whitespace-pre-wrap leading-relaxed flex-1 overflow-y-auto pr-4 thin-scrollbar">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpotUretici;

