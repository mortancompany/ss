import React, { useState } from 'react';
import { BarChart3, ChevronRight, Loader2, PenTool, Activity, FileDigit } from 'lucide-react';
import axios from 'axios';

const VeriHaberlestirici = ({ assistantId, appName, onConversationCreated }) => {
  const [dataText, setDataText] = useState('');
  const [tone, setTone] = useState('Ekonomi / İş Dünyası Dili');
  const [focus, setFocus] = useState('');
  const [comparison, setComparison] = useState('');
  const [suggestVisuals, setSuggestVisuals] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!dataText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki kuru istatistikleri, oranları veya tablo verilerini akıcı bir haber metnine dönüştür. Karmaşık rakamları sıradan okuyucunun veya hedef kitlenin anlayacağı örneklere / bağlama oturt, gazetecilik standartlarında bir veri haberi oluştur.

Haber Tonu: ${tone}
Odak Noktası (Haberin Manşeti Ne Olmalı?): ${focus || 'Belirtilmedi (Veriden en çarpıcı olanı sen bul)'}
Karşılaştırma / Referans Verisi: ${comparison || 'Belirtilmedi'}
Görselleştirme Önerisi: ${suggestVisuals ? 'Evet, ayrıca metnin sonunda hangi verinin hangi tür grafikle (pasta, çubuk, çizgi vb.) gösterilmesinin iyi olacağını tablo/liste halinde öner' : 'Hayır, sadece haber metni ver'}

Ham İstatistik / Rakamlar / Tablo Özeti:
${dataText}`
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
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-cyan-900/40 border border-cyan-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-cyan-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-cyan-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border border-cyan-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(6,182,212,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <BarChart3 className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Veri Gazeteciliği Çevirmeni
                </h1>
                <p className="text-xs sm:text-sm font-body text-cyan-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  TUİK verileri, anket sonuçları, bilançolar veya karmaşık istatistikleri sıkıcı olmayan okunabilir hikayelere dönüştürün.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/50 to-teal-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Ham Veri / Rapor / Organizasyon
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none">
                    <FileDigit className="w-5 h-5" />
                  </div>
                  <textarea
                    value={dataText}
                    onChange={(e) => setDataText(e.target.value)}
                    placeholder="Örnek: 2023 enflasyon verisi %50 arttı, işsizlik %10, gıda harcamaları x kat büyüdü..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[120px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Haber Tonu</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Ekonomi / İş Dünyası Dili (Ciddi)" className="bg-slate-800">Ekonomi / İş Dünyası Dili (Ciddi)</option>
                      <option value="Halkın Dili (Sokak / Vatandaş Gözüyle)" className="bg-slate-800">Halkın Dili (Vatandaşın Anlayacağı Tarz)</option>
                      <option value="Karamsar ve Eleştirel Şok Edici Gerçek" className="bg-slate-800">Eleştirel (Şok Edici Gerçek Formatı)</option>
                      <option value="Bilimsel / Akademik (Nesnel)" className="bg-slate-800">Bilimsel / Akademik (Nesnel)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Odak Noktası (Opsiyonel)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      placeholder="Örn: Genç İşsizliği, Gıda Enflasyonu"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Karşılaştırma / Referans (Opsiyonel)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={comparison}
                      onChange={(e) => setComparison(e.target.value)}
                      placeholder="Örn: AB Ülkeleri Ortalaması, 2010 yılı verileri"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 group hover:border-white/20 transition-all h-[46px] mt-auto">
                  <input
                    type="checkbox"
                    id="suggestVisuals"
                    checked={suggestVisuals}
                    onChange={(e) => setSuggestVisuals(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-slate-900 bg-slate-800"
                  />
                  <label htmlFor="suggestVisuals" className="text-sm text-slate-300 font-medium cursor-pointer flex-1">İnfografik / Görselleştirme Önerisi Ekle</label>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!dataText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Activity className="w-5 h-5" />}
                  {loading ? 'Haberleştiriliyor...' : 'Veriyi Haberleştir'}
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
                  <BarChart3 className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Veri Analizi ve Haber</h3>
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

export default VeriHaberlestirici;
