import React, { useState } from 'react';
import { Newspaper, ChevronRight, Loader2, Sparkles, RefreshCcw, FileText, Filter, Quote, Database, BookOpen } from 'lucide-react';
import axios from 'axios';

const BultenCevirici = ({ assistantId, appName, onConversationCreated }) => {
  const [bulten, setBulten] = useState('');
  const [newsType, setNewsType] = useState('Tarafsız Ajans Haberi');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu (Basit Anlatım)');
  const [focusPoints, setFocusPoints] = useState('');
  const [removeJargon, setRemoveJargon] = useState(true);
  const [extractQuotes, setExtractQuotes] = useState(false);
  const [extractData, setExtractData] = useState(false);
  const [addContext, setAddContext] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!bulten.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (extractQuotes) extraInstructions += "- Metin içindeki kişi veya kurum alıntılarını doğrudan alıntılar veya dolaylı aktarımlar olarak haber metninde net şekilde konumlandır (tırnak içinde veya blok alıntı olarak).\n";
    if (extractData) extraInstructions += "- Bültenin içindeki sayısal verileri, istatistikleri ve hedefleri özellikle metnin ana eksenine taşı veya bir bilgi kutusu (bullet-points) şeklinde sun.\n";
    if (addContext) extraInstructions += "- Şirketin, kurumun veya konunun gazetecilik açısından önemli geçmiş arka plan bilgilerine kısaca değinerek okuyucuya bağlam sun.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki PR metnini / basın bültenini objektif, pazarlama dilinden arındırılmış bir haber metnine çevir. Abartılı sıfatları ve reklam kokan ifadeleri cımbızla. Olguları ve verileri ön plana çıkar.

İstenen Haber Formu / Üslup: ${newsType}
Hedef Kitle: ${targetAudience}
Özellikle Vurgulanması İstenen Noktalar: ${focusPoints || 'Belirtilmedi'}
Kurumsal Jargon ve Reklam İfadeleri Temizlensin mi?: ${removeJargon ? 'Evet, tamamen temizle ve sadece somut gerçekleri/haber değerini bırak.' : 'Hayır, bültenin orijinal kurumsal diline olabildiğince sadık kal.'}

Ekstra İsterler:
${extraInstructions}

Basın Bülteni Metni:
${bulten}`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-fuchsia-900/40 border border-fuchsia-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-fuchsia-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-purple-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <RefreshCcw className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
                <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                  Bülten / Haber Dönüştürücü
                </h1>
                <p className="text-[10px] sm:text-xs font-body text-fuchsia-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                  Şirketlerden veya ajanslardan gelen PR bültenlerini, tarafsız ve olgu odaklı gazetecilik metinlerine dönüştürün.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-purple-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Basın Bülteni (PR Metni)
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <FileText className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bulten}
                    onChange={(e) => setBulten(e.target.value)}
                    placeholder="Gönderilen basın bültenini buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[120px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                    Hedef Metin Çıktısı (Tür / Stil)
                  </label>
                  <div className="relative group">
                    <select
                      value={newsType}
                      onChange={(e) => setNewsType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Tarafsız Ajans Haberi" className="bg-slate-800">Tarafsız Ajans Haberi (Salt Bilgi)</option>
                      <option value="Kısa Ekonomi/Borsa Haberi" className="bg-slate-800">Kısa Ekonomi/Borsa Haberi</option>
                      <option value="Sektörel / Uzman Görüşü Ağrılıklı Haber" className="bg-slate-800">Sektörel / Uzman Görüşü</option>
                      <option value="Web İçin Akıcı Yeniden Yazım" className="bg-slate-800">Web İçin Akıcı Yeniden Yazım</option>
                      <option value="Eleştirel Gözlem / Sorgulayıcı Haber" className="bg-slate-800">Eleştirel Gözlem & Sorgulayıcı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Kitle</label>
                  <div className="relative group">
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu (Basit Anlatım)" className="bg-slate-800">Genel Okuyucu (Basit Anlatım)</option>
                      <option value="İş Dünyası / Profesyoneller" className="bg-slate-800">İş Dünyası / Profesyoneller</option>
                      <option value="Teknoloji / Bilim Meraklıları" className="bg-slate-800">Teknoloji / Bilim Meraklıları</option>
                      <option value="Yatırımcılar / Borsa" className="bg-slate-800">Yatırımcılar / Borsa</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Özel Vurgular / Odak Noktası (Opsiyonel)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={focusPoints}
                      onChange={(e) => setFocusPoints(e.target.value)}
                      placeholder="Örn: Sadece istihdam rakamlarını veya sürdürülebilirlik kısmını öne çıkar"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[46px]">
                    <button
                      type="button"
                      onClick={() => setRemoveJargon(!removeJargon)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${removeJargon ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Filter className="w-3 h-3" /> Jargonsuz
                    </button>
                    <button
                      type="button"
                      onClick={() => setExtractQuotes(!extractQuotes)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${extractQuotes ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Quote className="w-3 h-3" /> Alıntılar
                    </button>
                    <button
                      type="button"
                      onClick={() => setExtractData(!extractData)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${extractData ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Database className="w-3 h-3" /> Verileri Çek
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddContext(!addContext)}
                      className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${addContext ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <BookOpen className="w-3 h-3" /> Arka Plan
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!bulten.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Newspaper className="w-5 h-5" />}
                  {loading ? 'Haber Formatına Çevriliyor...' : 'Habere Dönüştür'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-fuchsia-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-fuchsia-500/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-fuchsia-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Objektif Haber Metni</h3>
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

export default BultenCevirici;
