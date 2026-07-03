import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Loader2, Sparkles, AlertTriangle, MessageSquare, Flame, HelpCircle } from 'lucide-react';
import axios from 'axios';

const AntitezCurutucu = ({ assistantId, appName, onConversationCreated }) => {
  const [thesis, setThesis] = useState('');
  const [argumentStyle, setArgumentStyle] = useState('Analitik ve Mantıksal');
  const [targetOpponent, setTargetOpponent] = useState('Genel Kamuoyu / Şüpheciler');
  const [showFallacies, setShowFallacies] = useState(true);
  const [includeHookRefutation, setIncludeHookRefutation] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!thesis.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (showFallacies) {
      extraInstructions += " Ayrıca, karşıt tarafların savunabileceği argümanlardaki olası safsataları (mantık hatalarını / fallacies; örn. ad hominem, strawman, sahte ikilem vb.) teşhis et ve bunları köşe yazısında nasıl deşifre edebileceğimi belirt.";
    }
    if (includeHookRefutation) {
      extraInstructions += " Yazıda bu antitezi doğrudan göğüsleyerek başlayabileceğim, okuyucunun ezberini bozacak 2 adet kışkırtıcı/etkili giriş paragrafı örneği sun.";
    }

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım ve savunmak istediğim bir tez / ana argümanım var. Yazımın inandırıcılığını artırmak için karşıt görüşleri analiz edip çürütmek (Devil's Advocate) istiyorum.

Benim Savunduğum Tez / Görüş:
"${thesis}"

Muhtemel Karşıt Odak / Muhalif Profil: ${targetOpponent}
Benim Çürütme Dilim / Tarzım: ${argumentStyle}

Lütfen bana bu tezimi sarsmaya çalışacak karşıt iddiaları formüle et ve bunları en etkili biçimde nasıl yıkabileceğimi detaylandır. Analiz raporunu şu başlıklar altında sun:
1. 🥊 MUHTEMEL EN GÜÇLÜ 3 KARŞIT ARGÜMAN (Karşı tarafın tezimi çürütmek için öne süreceği, en akla yatkın veya en popüler 3 anti-tez)
2. 🔨 RETORİK ÇÜRÜTME STRATEJİLERİ VE YAZIM ÖRNEKLERİ (Önerdiğim çürütme diline uygun olarak, yukarıdaki karşıt argümanları çürüten, köşe yazısına doğrudan eklenebilecek nitelikte güçlü yanıtlar, verisel veya mantıksal çıkışlar)
3. 🛡️ TEZİMİ KORUMA KILAVUZU (Köşe yazımı yazarken açık vermemek, eleştirilere karşı önceden önlem almak için dikkat etmem gereken püf noktaları)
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
      {/* Premium Ambient Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-red-950/40 via-slate-900/80 to-amber-955/40 border border-red-500/25 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-red-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-red-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-red-500/35"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-amber-500/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-red-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-amber-500/20 border border-red-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(239,68,68,0.25)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-red-400/20 blur-xl transition-all group-hover:bg-red-400/50"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Flame className="w-7 h-7 sm:w-8 sm:h-8 text-red-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-red-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm truncate">
                  Antitez ve Karşıt Görüş Çürütücü
                </h1>
                <p className="text-xs sm:text-sm font-body text-red-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Savunduğunuz tezi test edin. Karşı iddiaları öngörün, mantıkları çürütün.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 to-amber-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Savunduğunuz Tez ve Ana Argümanınız
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-red-400 transition-colors pointer-events-none">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    value={thesis}
                    onChange={(e) => setThesis(e.target.value)}
                    placeholder="Örnek: Büyük şehirlerdeki araç trafiğini azaltmanın tek kalıcı yolu, bireysel elektrikli araçları yaygınlaştırmak değil; raylı toplu taşımayı tamamen ücretsiz veya sembolik ücretli hale getirmektir..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Öngörülen Karşı Odak / Muhalif Kimlik
                  </label>
                  <div className="relative group">
                    <select
                      value={targetOpponent}
                      onChange={(e) => setTargetOpponent(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Politika Yapıcılar / Karar Alıcılar" className="bg-slate-800">Bürokratlar & Karar Alıcılar</option>
                      <option value="Teknoloji ve Piyasa Odaklılar" className="bg-slate-800">Serbest Piyasa & Teknokrasi Savunucuları</option>
                      <option value="Sadece Geleneksel/Statüko Taraftarları" className="bg-slate-800">Statükocu & Alışılagelmiş Düşünceler</option>
                      <option value="Genel Kamuoyu / Şüpheciler" className="bg-slate-800">Aşırı Şüpheci Kamuoyu & Vatandaş</option>
                      <option value="Radikal Muhalifler / Sol-Sağ Muhalefet" className="bg-slate-800">Doktriner Muhalif & İdeolojik Eleştirmenler</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    İstediğiniz Çürütme Tarzı / Retoriği
                  </label>
                  <div className="relative group">
                    <select
                      value={argumentStyle}
                      onChange={(e) => setArgumentStyle(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Analitik ve Mantıksal" className="bg-slate-800">Analitik & Mantıksal (Veri ve Rasyonel)</option>
                      <option value="İğneleyici ve Sokratik" className="bg-slate-800">Sokratik Sorgulama & İnce İğneleyici</option>
                      <option value="Gerçekçi ve Halkçı" className="bg-slate-800">Gerçekçi & Halkın Penceresinden (Sokak Dili)</option>
                      <option value="Hırçın ve Polemikçi" className="bg-slate-800">Hırçın, Keskin & Doğrudan Polemikçi</option>
                      <option value="Uzlaştırıcı ama Kararlı" className="bg-slate-800">Uzlaştırıcı, Sağduyulu ama Kararlı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Korunma Katmanları</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShowFallacies(!showFallacies)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${showFallacies ? 'bg-red-500/10 border-red-400/50 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-3.5 h-3.5 ${showFallacies ? 'text-red-400' : 'text-slate-500'}`} /> Mantık Hatalarını Deşifre Et
                  </button>
                  <button
                    onClick={() => setIncludeHookRefutation(!includeHookRefutation)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeHookRefutation ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${includeHookRefutation ? 'text-amber-400' : 'text-slate-500'}`} /> Karşıt Giriş Paragrafı
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!thesis.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  {loading ? 'Karşı Tez Değerlendirmesi Yapılıyor...' : 'Argümanı Çürüt ve Tezi Güçlendir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Antitez ve Retorik Değerlendirme Raporu</h3>
                  <p className="text-sm text-slate-400 font-body mt-1">Yazınızda rakiplerinizin elinden kozları alacak güçlü çürütme kurgusu ve diyalektik analiz.</p>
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

export default AntitezCurutucu;
