import React, { useState } from 'react';
import { Type, ChevronRight, Loader2, Sparkles, Hash, MousePointerClick, Share2, Smile, Target } from 'lucide-react';
import axios from 'axios';

const KoseBaslikUretici = ({ assistantId, appName, onConversationCreated }) => {
  const [text, setText] = useState('');
  const [style, setStyle] = useState('Merak Uyandırıcı (Clickbait Olmayan)');
  const [tone, setTone] = useState('Dengeli ve Profesyonel');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [count, setCount] = useState('5');
  
  const [includeClickbait, setIncludeClickbait] = useState(false);
  const [includeSeo, setIncludeSeo] = useState(false);
  const [includeSocial, setIncludeSocial] = useState(false);
  const [includeEmoji, setIncludeEmoji] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    
    let extraInstructions = "";
    if (includeClickbait) extraInstructions += " Başlıklardan bazılarını okuyucuyu tıklamaya mecbur hissettirecek kadar merak uyandıran (clickbait-vari ama yanıltıcı olmayan) tonda yaz.";
    if (includeSeo) extraInstructions += " Başlıkların arama motorlarında iyi performans göstermesi için SEO dostu (anahtar kelime odaklı) alternatifler de sun.";
    if (includeSocial) extraInstructions += " Facebook/Twitter/LinkedIn gibi sosyal medya platformlarında çok fazla paylaşılmaya (viral olmaya) müsait kısa alternatifler ekle.";
    if (includeEmoji) extraInstructions += " Sosyal medya veya dijital ortamlarda dikkat çekmesi için başlıklara uygun 1-2 emoji ekle.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım. Aşağıda özetini veya tam metnini verdiğim köşe yazım için çarpıcı başlık seçenekleri üretir misin?
        
Başlık Tarzı: ${style}
Ton: ${tone}
Hedef Kitle: ${targetAudience}
İstediğim Başlık Sayısı: ${count}

Lütfen sadece doğrudan başlıkları listele. Yazının ruhunu yansıtan ve okuyucuyu metne çeken editoryal olarak güçlü başlıklar olsun.
${extraInstructions}

Yazım:
${text}`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-cyan-900/40 border border-cyan-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-cyan-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-cyan-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(6,182,212,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Type className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Yazı Başlığı (Manşet) Jeneratörü
                </h1>
                <p className="text-xs sm:text-sm font-body text-cyan-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Köşe yazınızın ruhunu en iyi yansıtacak, okuyucu tıklamasını artıracak editoryal başlık alternatifleri oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/50 to-blue-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Yazının Özeti veya Tam Metni
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none">
                    <Hash className="w-4 h-4" />
                  </div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Köşe yazınızın tamamını veya ana fikrini anlatan kısa bir özeti buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Başlık Tarzı</label>
                  <div className="relative group">
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Merak Uyandırıcı (Clickbait Olmayan)" className="bg-slate-800">Merak Uyandırıcı</option>
                      <option value="Provokatif ve İddialı" className="bg-slate-800">Provokatif</option>
                      <option value="Soru Formatı (Sorgulayıcı)" className="bg-slate-800">Soru Formatı</option>
                      <option value="Kısa ve Vurucu (1-3 Kelime)" className="bg-slate-800">Kısa ve Vurucu</option>
                      <option value="Duygusal ve Şiirsel" className="bg-slate-800">Duygusal ve Şiirsel</option>
                      <option value="Listeler" className="bg-slate-800">Liste (Örn: 5 Neden)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Üslup / Ton</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Dengeli ve Profesyonel" className="bg-slate-800">Dengeli ve Prof.</option>
                      <option value="Ciddi / Akademik" className="bg-slate-800">Ciddi / Akademik</option>
                      <option value="Mizahi / İğneleyici" className="bg-slate-800">Mizahi / İğneleyici</option>
                      <option value="Dramatik" className="bg-slate-800">Dramatik</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Gençler / Sosyal Medya" className="bg-slate-800">Gençler / Z Kuşağı</option>
                      <option value="İş Dünyası / Beyaz Yaka" className="bg-slate-800">İş Dünyası / Profesyoneller</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Üretilecek Sayı</label>
                  <div className="relative group">
                    <select
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="5" className="bg-slate-800">5 Başlık</option>
                      <option value="10" className="bg-slate-800">10 Başlık</option>
                      <option value="15" className="bg-slate-800">15 Başlık</option>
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
                    onClick={() => setIncludeClickbait(!includeClickbait)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeClickbait ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <MousePointerClick className={`w-3.5 h-3.5 ${includeClickbait ? 'text-orange-400' : 'text-slate-500'}`} /> Merak Kapsülü (Clickbait)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeSeo(!includeSeo)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeSeo ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Target className={`w-3.5 h-3.5 ${includeSeo ? 'text-emerald-400' : 'text-slate-500'}`} /> SEO Odaklı
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeSocial(!includeSocial)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeSocial ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Share2 className={`w-3.5 h-3.5 ${includeSocial ? 'text-blue-400' : 'text-slate-500'}`} /> Sosyal Medya İçin
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeEmoji(!includeEmoji)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeEmoji ? 'bg-pink-500/10 border-pink-400/50 text-pink-300 shadow-[0_0_15px_rgba(236,72,153,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Smile className={`w-3.5 h-3.5 ${includeEmoji ? 'text-pink-400' : 'text-slate-500'}`} /> Emoji Kullanımı
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!text.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Type className="w-5 h-5" />}
                  {loading ? 'Başlıklar Üretiliyor...' : 'Başlık Seçeneklerini Getir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Üretilen Manşetler</h3>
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

export default KoseBaslikUretici;

