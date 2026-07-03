import React, { useState } from 'react';
import { Search, ChevronRight, Loader2, PenTool, LayoutGrid, Smile, SearchCheck, Zap, Scissors } from 'lucide-react';
import axios from 'axios';

const SeoBaslikUretici = ({ assistantId, appName, onConversationCreated }) => {
  const [newsText, setNewsText] = useState('');
  const [targetPlatform, setTargetPlatform] = useState('Google News (Tıklama Odaklı)');
  const [keywords, setKeywords] = useState('');
  const [titleFormat, setTitleFormat] = useState('Soru / Merak Uyandıran');
  const [titleCount, setTitleCount] = useState(5);
  const [includeEmojis, setIncludeEmojis] = useState(false);
  const [keywordFirst, setKeywordFirst] = useState(false);
  const [fomoTrigger, setFomoTrigger] = useState(false);
  const [shortTitle, setShortTitle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!newsText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeEmojis) extraInstructions += "- Dikkat çekmek için platforma uygun emojiler kullan (🔥, 🚨, 👀 vb.).\n";
    if (keywordFirst) extraInstructions += "- Hedef anahtar kelimeleri SEO'ya en uygun şekilde başlığın ilk kelimelerinde (en önde) kullanmaya çalış.\n";
    if (fomoTrigger) extraInstructions += "- Tıklamayı artırmak için kaçırma korkusu (FOMO), aciliyet veya güçlü bir duygu (şok, merak, uyarı) tetikleyici kelimeler ekle.\n";
    if (shortTitle) extraInstructions += "- Başlıkların tümü Google arama sonuçlarında kesilmemesi için maksimum 60 karakterden veya çok kısa/vurucu kısımlardan oluşsun.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir dijital medya editörüyüm. Aşağıdaki haber metnini analiz et ve arama motoru optimizasyonu (SEO) kurallarına uygun, dikkat çekici ${titleCount} farklı başlık önerisi sun.
        
Hedef Platform / Odak: ${targetPlatform}
Özellikle Kullanılması İstenen Anahtar Kelimeler: ${keywords || 'Belirtilmedi'}
Başlık Formatı / Tonu: ${titleFormat}

Ekstra İsterler:
${extraInstructions}

Haberin Metni / Özeti:
${newsText}`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-green-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-emerald-900/40 border border-emerald-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-emerald-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-emerald-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(16,185,129,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Search className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  SEO Başlık Üretici
                </h1>
                <p className="text-xs sm:text-sm font-body text-emerald-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Arama motorlarında ve sosyal medyada haberinizin görünürlüğünü artırmak için tıklama oranı yüksek başlıklar üretin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-green-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Haberin Tamamı veya Özeti
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors pointer-events-none">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <textarea
                    value={newsText}
                    onChange={(e) => setNewsText(e.target.value)}
                    placeholder="Başlık üretmek istediğiniz haber metnini buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Platform</label>
                  <div className="relative group">
                    <select
                      value={targetPlatform}
                      onChange={(e) => setTargetPlatform(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Google News (Tıklama Odaklı)" className="bg-slate-800">Google News (Tıklama Odaklı)</option>
                      <option value="Twitter/X (Kısa ve Dikkat Çekici)" className="bg-slate-800">Twitter/X (Kısa ve Dikkat Çekici)</option>
                      <option value="Ana Sayfa Manşet (Geleneksel)" className="bg-slate-800">Ana Sayfa Manşet (Geleneksel)</option>
                      <option value="Clickbait Sınırında (Viral)" className="bg-slate-800">Clickbait Sınırında (Viral)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Başlık Formatı</label>
                  <div className="relative group">
                    <select
                      value={titleFormat}
                      onChange={(e) => setTitleFormat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Soru / Merak Uyandıran" className="bg-slate-800">Soru / Merak Uyandıran</option>
                      <option value="Listeleme (Top 5, vb.)" className="bg-slate-800">Listeleme (Rakamlı Liste)</option>
                      <option value="Aciliyet İçeren (Son Dakika)" className="bg-slate-800">Aciliyet İçeren (Flaş Gelişme)</option>
                      <option value="Otorite / Bilgilendirici" className="bg-slate-800">Otorite / Bilgilendirici</option>
                      <option value="Altyazılı Çarpıcı Kalıp" className="bg-slate-800">Altyazılı Çarpıcı Kalıp (X: Y Ne Demek?)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Anahtar Kelimeler (Zorunlu Değil)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      placeholder="Örn: altın fiyatları, faiz kararı"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Kombinasyon / Çıktı Sayısı</label>
                  <div className="relative group flex items-center gap-4 h-[46px]">
                    <input
                      type="range"
                      min="3"
                      max="10"
                      value={titleCount}
                      onChange={(e) => setTitleCount(parseInt(e.target.value))}
                      className="flex-1 accent-emerald-500"
                    />
                    <span className="text-emerald-300 font-mono text-sm">{titleCount} Adet</span>
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2 mt-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[42px]">
                    <button
                      type="button"
                      onClick={() => setIncludeEmojis(!includeEmojis)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${includeEmojis ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Smile className="w-3 h-3" /> Emojili
                    </button>
                    <button
                      type="button"
                      onClick={() => setKeywordFirst(!keywordFirst)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${keywordFirst ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <SearchCheck className="w-3 h-3" /> Kelime Önde
                    </button>
                    <button
                      type="button"
                      onClick={() => setFomoTrigger(!fomoTrigger)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${fomoTrigger ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Zap className="w-3 h-3" /> FOMO Tık
                    </button>
                    <button
                      type="button"
                      onClick={() => setShortTitle(!shortTitle)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${shortTitle ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Scissors className="w-3 h-3" /> Kısa (Max 60)
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!newsText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <LayoutGrid className="w-5 h-5" />}
                  {loading ? 'Başlıklar Üretiliyor...' : 'SEO Başlıkları Öner'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Search className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Önerilen Başlıklar</h3>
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

export default SeoBaslikUretici;
