import React, { useState } from 'react';
import { BookOpen, ChevronRight, Loader2, Database, Info, Layers } from 'lucide-react';
import axios from 'axios';

const ArkaPlanDerleyici = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [depth, setDepth] = useState('Kısa Bilgi Kutusu (Özgeçmiş/Tarihçe)');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [focusPoint, setFocusPoint] = useState('');
  const [keyActors, setKeyActors] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki haber veya gelişme için gazetecilik formatında bir "Arka Plan / Bilgi Kutusu" oluştur. Okuyucunun olayı tam olarak anlaması için gerekli olan geçmiş bağlamı, tarihçeyi veya terimlerin açıklamasını sağla.

Derinlik Seviyesi / Format: ${depth}
Hedef Kitle: ${targetAudience}
Odaklanılacak Yön: ${focusPoint || 'Genel Konu Çerçevesi'}
Vurgulanması İstenen İsimler/Kurumlar (Aktörler): ${keyActors || 'Belirtilmedi'}

Haber / Gelişme Konusu:
${topic}`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-indigo-900/40 border border-indigo-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-indigo-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-indigo-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(99,102,241,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Database className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
                <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                  Arka Plan & Bilgi Kutusu Derleyici
                </h1>
                <p className="text-[10px] sm:text-xs font-body text-indigo-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                  Okuyucularınız için olayın geçmişini bağlama oturtan derinlik kutuları oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/50 to-violet-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Gelişme veya Haber Konusu
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors pointer-events-none">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Örnek: Bir şirketin iflas etmesi (Geçmişte yaşadığı krizler ve kuruluşu için arka plan yarat)"
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[120px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Derinlik Seviyesi / Format</label>
                  <div className="relative group">
                    <select
                      value={depth}
                      onChange={(e) => setDepth(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Kısa Bilgi Kutusu (Özgeçmiş/Tarihçe)" className="bg-slate-800">Kısa Bilgi Kutusu (Özgeçmiş/Satırbaşı)</option>
                      <option value="Kronolojik Süreç / Zaman Çizelgesi" className="bg-slate-800">Kronolojik Süreç / Zaman Çizelgesi</option>
                      <option value="Uzun Detaylı Arka Plan Analizi (Makale İçi)" className="bg-slate-800">Uzun Arka Plan Analizi (Dosya Haber)</option>
                      <option value="Kavram Açıklayıcı Sözlük Formatı" className="bg-slate-800">Kavram Açıklayıcı (Nedir, Ne Değildir?)</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu (Basit ve Anlaşılır)" className="bg-slate-800">Genel Okuyucu (Basit ve Anlaşılır)</option>
                      <option value="Uzmanlar / İlgili Sektör (Teknik)" className="bg-slate-800">Uzmanlar / İlgili Sektör (Teknik)</option>
                      <option value="Çocuk / Genç Odaklı (Basitleştirilmiş)" className="bg-slate-800">Çocuk / Genç Odaklı (Basit)</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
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
                      placeholder="Örn: Merkez Bankası, AB Komisyonu..."
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Layers className="w-5 h-5" />}
                  {loading ? 'Arka Plan Oluşturuluyor...' : 'Bağlam / Arka Plan Derle'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <Info className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Haberin Arka Planı</h3>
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

export default ArkaPlanDerleyici;
