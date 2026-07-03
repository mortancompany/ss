import React, { useState } from 'react';
import { Mic, ChevronRight, Loader2, Quote, PenTool, Type } from 'lucide-react';
import axios from 'axios';

const RoportajDuzenleyici = ({ assistantId, appName, onConversationCreated }) => {
  const [transcript, setTranscript] = useState('');
  const [editLevel, setEditLevel] = useState('Sadece İmla ve Gramer Düzelt (Birebir)');
  const [format, setFormat] = useState('Soru-Cevap (Q&A)');
  const [removeFiller, setRemoveFiller] = useState(true);
  const [highlightKeywords, setHighlightKeywords] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki ham röportaj / konuşma deşifresini gazetecilik standartlarına göre düzenle. Röportaj yapılan kişinin temel anlatımını ve anlamını ASLA bozma, sadece belirtilen düzeyde bir editörlük yap.

Düzenleme Seviyesi: ${editLevel}
Çıktı Formatı: ${format}
Iıı, eeee, hımm gibi dolgu kelimeleri silinsin mi?: ${removeFiller ? 'Evet, sil' : 'Hayır, doğallığı koru'}
Önemli Vurgular/Anahtar Kelimeler Kalınlaştırılsın mı?: ${highlightKeywords ? 'Evet, metindeki can alıcı yerleri kalın (bold) yap' : 'Hayır, düz metin ver'}
        
Ham Deşifre Metni:
${transcript}`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-amber-900/40 border border-amber-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-amber-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-amber-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-amber-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(245,158,11,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Röportaj & Deşifre Düzenleyici
                </h1>
                <p className="text-xs sm:text-sm font-body text-amber-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Dağınık konuşma dökümlerini (deşifre) gazetecilik etiğine sadık kalarak pürüzsüz ve akıcı alıntılara dönüştürün.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/50 to-orange-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Ham Deşifre Metni
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-amber-400 transition-colors pointer-events-none">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="ee, hımm gibi duraksamalar içeren ham konuşma metnini yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-shrink-0">
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Düzenleme Seviyesi</label>
                  <div className="relative group">
                    <select
                      value={editLevel}
                      onChange={(e) => setEditLevel(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sadece İmla ve Gramer Düzelt (Birebir)" className="bg-slate-800">Sadece İmla ve Gramer (Birebir)</option>
                      <option value="Duraksamaları ve Tekrarları At (Akıcı)" className="bg-slate-800">Duraksamaları/Tekrarları At (Akıcı)</option>
                      <option value="Gazetecilik Formatında Yeniden Yapılandır (Özetleyici)" className="bg-slate-800">Gazete Formatında Yeniden Yapılandır</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Çıktı Formatı</label>
                  <div className="relative group">
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Soru-Cevap (Q&A)" className="bg-slate-800">Soru-Cevap (Q&A)</option>
                      <option value="Düz Metin (Monolog)" className="bg-slate-800">Düz Metin (Monolog)</option>
                      <option value="Paragraf Paragraf Konu Başlıklı" className="bg-slate-800">Konu Başlıklarına Ayrılmış</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 group hover:border-white/20 transition-all">
                  <input
                    type="checkbox"
                    id="removeFiller"
                    checked={removeFiller}
                    onChange={(e) => setRemoveFiller(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-900 bg-slate-800"
                  />
                  <label htmlFor="removeFiller" className="text-sm text-slate-300 font-medium cursor-pointer flex-1">Dolgu Kelimeleri (Eee, Hımm vb.) Sil</label>
                </div>

                <div className="flex items-center gap-3 bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 group hover:border-white/20 transition-all">
                  <input
                    type="checkbox"
                    id="highlightKeywords"
                    checked={highlightKeywords}
                    onChange={(e) => setHighlightKeywords(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-900 bg-slate-800"
                  />
                  <label htmlFor="highlightKeywords" className="text-sm text-slate-300 font-medium cursor-pointer flex-1">Önemli Cümleleri Kalın Yap</label>
                </div>
              </div>

              <div className="pt-4 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!transcript.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-4.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Quote className="w-5 h-5" />}
                  {loading ? 'Röportaj Düzenleniyor...' : 'Metni Düzenle'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Type className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Düzenlenmiş Alıntı Metni</h3>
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

export default RoportajDuzenleyici;
