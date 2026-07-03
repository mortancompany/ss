import React, { useState } from 'react';
import { Loader2, Copy, Search, ChevronRight, GitCommit, Split, AlertCircle, LayoutTemplate } from 'lucide-react';
import axios from 'axios';

const ZamanCizelgesiOlusturucu = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState('Kısa Özet');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [focusPoint, setFocusPoint] = useState('');
  const [keyActors, setKeyActors] = useState('');
  const [causeAndEffect, setCauseAndEffect] = useState(false);
  const [parallelTimelines, setParallelTimelines] = useState(false);
  const [missingLinks, setMissingLinks] = useState(false);
  const [visualFormat, setVisualFormat] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (causeAndEffect) extraInstructions += "- Sadece tarihleri alt alta sıralama, olaylar arasındaki 'Neden-Sonuç' ilişkilerini de belirterek akışı bağla.\n";
    if (parallelTimelines) extraInstructions += "- Olayın arka planında farklı aktörlerin eş zamanlı ne yaptığını (Paralel / Çoklu Zaman Çizelgesi) gösteren kıyaslamalar yap.\n";
    if (missingLinks) extraInstructions += "- Zaman çizelgesindeki 'Eksik Halkalar'ı veya aydınlatılamamış karanlık noktaları (bilinmeyen tarihleri/olayları) vurgula.\n";
    if (visualFormat) extraInstructions += "- Çıktıyı düz metin yerine, Infographic/JS kütüphanelerinde (örn: TimelineJS) kullanılmaya uygun, görsel açıklamalar içeren yapılandırılmış bir formatta (JSON veya Markdown tablosu) ver.\n";

    const promptInfo = `Zaman Çizelgesi Oluşturucu olarak aşağıdaki konuyu incele:
Format: ${format}
Hedef Kitle: ${targetAudience}
Odaklanılacak Yön: ${focusPoint || 'Belirtilmedi'}
Önemli Aktörler / Kurumlar: ${keyActors || 'Belirtilmedi'}

Ekstra İsterler:
${extraInstructions}

İçerik: ${topic}

Lütfen yukarıdaki girdi için karmaşık olayların kronolojik zaman çizelgesini (timeline) kurgular. doğrultusunda kapsamlı bir araştırma veya analiz çıktısı sun.`;

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: promptInfo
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-blue-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(99,102,241,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Search className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Zaman Çizelgesi Oluşturucu
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Karmaşık olayların kronolojik zaman çizelgesini (Timeline) kurgular.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Araştırma Konusu / Detay
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                    <Search className="w-5 h-5" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Zaman çizelgesini oluşturmak istediğiniz olayı girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Format</label>
                  <div className="relative group">
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Kısa Özet" className="bg-slate-800">Kısa Özet (Madde Madde)</option>
                      <option value="Detaylı Rapor" className="bg-slate-800">Detaylı Rapor</option>
                      <option value="Akademik Dil" className="bg-slate-800">Akademik Dil ile</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu (Basit ve Anlaşılır)</option>
                      <option value="Akademisyenler / Uzmanlar" className="bg-slate-800">Akademisyenler / Uzmanlar (Teknik)</option>
                      <option value="Öğrenciler" className="bg-slate-800">Öğrenciler (Didaktik)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap truncate block w-full" title="Odaklanılacak Yön (Opsiyonel)">Odaklanılacak Yön (Ops.)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={focusPoint}
                      onChange={(e) => setFocusPoint(e.target.value)}
                      placeholder="Örn: Ekonomik Kayıplar, Jeopolitik Boyut vb."
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap truncate block w-full" title="Önemli Aktörler / Kurumlar">Önemli Aktörler / Kurumlar</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={keyActors}
                      onChange={(e) => setKeyActors(e.target.value)}
                      placeholder="Örn: Merkez Bankası, BM..."
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2 flex-shrink-0">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[42px]">
                  <button
                    type="button"
                    onClick={() => setCauseAndEffect(!causeAndEffect)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${causeAndEffect ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <GitCommit className="w-3 h-3" /> Neden Sonuç
                  </button>
                  <button
                    type="button"
                    onClick={() => setParallelTimelines(!parallelTimelines)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${parallelTimelines ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Split className="w-3 h-3" /> Paralel Akış
                  </button>
                  <button
                    type="button"
                    onClick={() => setMissingLinks(!missingLinks)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${missingLinks ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertCircle className="w-3 h-3" /> Eksik Halkalar
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisualFormat(!visualFormat)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${visualFormat ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <LayoutTemplate className="w-3 h-3" /> Görsel Format
                  </button>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                  {loading ? 'Araştırılıyor...' : 'Çalıştır & Araştır'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Search className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Araştırma Sonucu</h3>
                  </div>
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Kopyala"
                >
                  <Copy className="w-5 h-5" />
                </button>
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

export default ZamanCizelgesiOlusturucu;
