import React, { useState } from 'react';
import { BookOpen, ChevronRight, Loader2, Search, CheckCircle, Scale, Eye, MessageSquare, AlertTriangle, Lightbulb } from 'lucide-react';
import axios from 'axios';

const ElestirelOkuma = ({ assistantId, appName, onConversationCreated }) => {
  const [text, setText] = useState('');
  const [focus, setFocus] = useState('Mantıksal Tutarlılık');
  const [readerProfile, setReaderProfile] = useState('Genel Okuyucu (Sıradan Vatandaş)');
  const [criticismTone, setCriticismTone] = useState('Yapıcı ve Nazik');
  
  const [findBias, setFindBias] = useState(true);
  const [findGaps, setFindGaps] = useState(false);
  const [analyzeTone, setAnalyzeTone] = useState(false);
  const [suggestAlternatives, setSuggestAlternatives] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (findBias) extraInstructions += " Metindeki olası taraflılıkları (bias), yönlendirmeleri veya örtük varsayımları tespit et ve açıkla.";
    if (findGaps) extraInstructions += " Metnin argümantasyonundaki yapısal boşlukları, atlanmış noktaları veya eksik bağlamları belirt.";
    if (analyzeTone) extraInstructions += " Kullanılan dili ve üslubu analiz et, seçilen kelimelerin okuyucuda nasıl bir algı yarattığını açıkla.";
    if (suggestAlternatives) extraInstructions += " Zayıf veya problemli bulunan kısımlar için alternatif ifade şekilleri veya daha güçlü argüman yapıları öner.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Şu metni eleştirel bir gözle analiz et:
        
Odak Noktası: ${focus}
Hedef Okuyucu Profili: ${readerProfile} (Bu okuyucu kitlesinin bu metne nasıl tepki vereceğini veya nerelerde zorlanacağını/ikna olmayacağını da değerlendir)
Eleştiri Tonu: ${criticismTone} (Analizini bu tonda yap)

Aşağıdaki metni değerlendir ve güçlü/zayıf yönlerini, mantıksal boşluklarını veya gelişime açık alanlarını detaylıca yaz.
${extraInstructions}

İşte Metin:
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-emerald-900/40 border border-emerald-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner flex-shrink-0">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-emerald-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-emerald-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-slate-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(16,185,129,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
                <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                  Eleştirel Okuma Simülasyonu
                </h1>
                <p className="text-[10px] sm:text-xs font-body text-emerald-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                  Metninizi yapıştırın; asistanınız editör veya eleştirel okuyucu gözüyle analiz etsin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-teal-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Analiz Edilecek Metin
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors pointer-events-none">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Eleştirilmesini istediğiniz yazıyı buraya yapıştırın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Odak Noktası</label>
                  <div className="relative group">
                    <select
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Mantıksal Tutarlılık" className="bg-slate-800">Mantıksal Tutarlılık</option>
                      <option value="Duygusal Etki ve Empati" className="bg-slate-800">Duygusal Etki ve Empati</option>
                      <option value="Akıcılık ve Okunabilirlik" className="bg-slate-800">Akıcılık ve Okunabilirlik</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Okuyucu</label>
                  <div className="relative group">
                    <select
                      value={readerProfile}
                      onChange={(e) => setReaderProfile(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu (Sıradan Vatandaş)" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Uzman / Akademik Kitle" className="bg-slate-800">Uzman / Akademik Kitle</option>
                      <option value="Karşıt Görüşlü Okuyucu" className="bg-slate-800">Karşıt Görüşlü Okuyucu</option>
                      <option value="Z kuşağı / Genç Okuyucu" className="bg-slate-800">Z Kuşağı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Eleştiri Tonu</label>
                  <div className="relative group">
                    <select
                      value={criticismTone}
                      onChange={(e) => setCriticismTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Yapıcı ve Nazik" className="bg-slate-800">Yapıcı ve Nazik</option>
                      <option value="Acımasız ve Doğrudan" className="bg-slate-800">Acımasız ve Doğrudan (Editör)</option>
                      <option value="Analitik ve Soğukkanlı" className="bg-slate-800">Analitik ve Soğukkanlı</option>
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
                    onClick={() => setFindBias(!findBias)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${findBias ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Scale className={`w-3.5 h-3.5 ${findBias ? 'text-emerald-400' : 'text-slate-500'}`} /> Taraflılık (Bias)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFindGaps(!findGaps)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${findGaps ? 'bg-teal-500/10 border-teal-400/50 text-teal-300 shadow-[0_0_15px_rgba(20,184,166,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-3.5 h-3.5 ${findGaps ? 'text-teal-400' : 'text-slate-500'}`} /> Yapısal Boşluklar
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnalyzeTone(!analyzeTone)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${analyzeTone ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <MessageSquare className={`w-3.5 h-3.5 ${analyzeTone ? 'text-indigo-400' : 'text-slate-500'}`} /> Dil/Ton Analizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setSuggestAlternatives(!suggestAlternatives)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${suggestAlternatives ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Lightbulb className={`w-3.5 h-3.5 ${suggestAlternatives ? 'text-amber-400' : 'text-slate-500'}`} /> İfade Önerileri
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!text.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                  {loading ? 'Okunuyor...' : 'Metni Eleştir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col mt-8">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Eleştirel Okuma Sonucu</h3>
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

export default ElestirelOkuma;
