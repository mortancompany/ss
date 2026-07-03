import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Loader2, PlusCircle, Scale, PenTool, Lightbulb, AlertTriangle } from 'lucide-react';
import axios from 'axios';

const ArgumanGuclendirici = ({ assistantId, appName, onConversationCreated }) => {
  const [argument, setArgument] = useState('');
  const [approach, setApproach] = useState('Mantıksal ve Analitik');
  const [audience, setAudience] = useState('Genel Okuyucu');
  const [tone, setTone] = useState('Sakin ve İkna Edici');
  
  const [includeCounter, setIncludeCounter] = useState(true);
  const [includeStats, setIncludeStats] = useState(false);
  const [includeExamples, setIncludeExamples] = useState(false);
  const [includeFallacyCheck, setIncludeFallacyCheck] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!argument.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeCounter) extraInstructions += " Bu argümana karşı çıkabilecek muhtemel karşıt görüşleri (anti-tezleri) de kısaca analiz et ve argümanı bu karşı görüşlere karşı nasıl savunabileceğimi göster.";
    if (includeStats) extraInstructions += " Bu argümanı destekleyebilecek potansiyel istatistik veya araştırma tiplerini örnek vererek öner.";
    if (includeExamples) extraInstructions += " Argümanı daha iyi açıklamak için gerçek hayattan veya tarihten çarpıcı bir örnek (vak'a) ekle.";
    if (includeFallacyCheck) extraInstructions += " Argümanda herhangi bir mantıksal safsata (logical fallacy) olup olmadığını kontrol et ve varsa nasıl düzeltebileceğimi açıkla.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım ve şu argümanı/tezi savunmak istiyorum: "${argument}"
        
Yaklaşım Biçimi: ${approach}
Hedef Kitle: ${audience}
Savunma Tonu: ${tone}

Bu argümanı daha ikna edici, mantıksal zemine daha iyi oturtulmuş ve editoryal olarak daha güçlü hale getirmek istiyorum. 
Bana argümanımı güçlendirecek alt başlıklar, destekleyici alt-argümanlar ve mantıksal zincirler sunar mısın?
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-indigo-900/40 border border-indigo-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-indigo-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-indigo-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-slate-500/20 border border-indigo-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(99,102,241,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Argüman Güçlendirici
                </h1>
                <p className="text-xs sm:text-sm font-body text-indigo-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Argümanlarınızı mantıksal boşluklara karşı test edip ikna gücünü artırın.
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
                  Savunduğunuz Argüman veya Tez
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors pointer-events-none">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <textarea
                    value={argument}
                    onChange={(e) => setArgument(e.target.value)}
                    placeholder="Örnek: Yapay zeka yaratıcılığı öldürmez, tam tersine sanatçılar için yeni bir ifade aracı yaratır..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Geliştirme Yaklaşımı</label>
                  <div className="relative group">
                    <select
                      value={approach}
                      onChange={(e) => setApproach(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Mantıksal ve Analitik" className="bg-slate-800">Mantıksal ve Analitik (Rasyonel İkna)</option>
                      <option value="Tarihsel Analoji" className="bg-slate-800">Tarihsel Analoji (Benzer Geçmiş Olaylar)</option>
                      <option value="Sosyolojik ve Toplumsal" className="bg-slate-800">Sosyolojik ve Toplumsal (Geniş Bakış)</option>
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
                      value={audience}
                      onChange={(e) => setAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Akademik/Uzman" className="bg-slate-800">Akademik/Uzman</option>
                      <option value="Muhalif Görüş" className="bg-slate-800">Muhalif Görüş</option>
                      <option value="Siyasi/Politik" className="bg-slate-800">Siyasi/Politik</option>
                      <option value="İş Dünyası" className="bg-slate-800">İş Dünyası</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Savunma Tonu</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sakin ve İkna Edici" className="bg-slate-800">Sakin ve İkna Edici</option>
                      <option value="Sert ve İddialı" className="bg-slate-800">Sert ve İddialı</option>
                      <option value="Sorgulayıcı" className="bg-slate-800">Sorgulayıcı</option>
                      <option value="Yapıcı ve Uzlaşmacı" className="bg-slate-800">Yapıcı ve Uzlaşmacı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Analizler</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeCounter(!includeCounter)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeCounter ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Scale className={`w-3.5 h-3.5 ${includeCounter ? 'text-indigo-400' : 'text-slate-500'}`} /> Karşıt Görüş (Anti-tez)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeStats(!includeStats)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeStats ? 'bg-green-500/10 border-green-400/50 text-green-300 shadow-[0_0_15px_rgba(34,197,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <PlusCircle className={`w-3.5 h-3.5 ${includeStats ? 'text-green-400' : 'text-slate-500'}`} /> Veri Önerileri
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeExamples(!includeExamples)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeExamples ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Lightbulb className={`w-3.5 h-3.5 ${includeExamples ? 'text-amber-400' : 'text-slate-500'}`} /> Gerçek Örnekler
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeFallacyCheck(!includeFallacyCheck)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeFallacyCheck ? 'bg-red-500/10 border-red-400/50 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-3.5 h-3.5 ${includeFallacyCheck ? 'text-red-400' : 'text-slate-500'}`} /> Mantık Hatası Kontrolü
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!argument.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  {loading ? 'Analiz Ediliyor...' : 'Argümanı Güçlendir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Güçlendirilmiş Argüman Analizi</h3>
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

export default ArgumanGuclendirici;
