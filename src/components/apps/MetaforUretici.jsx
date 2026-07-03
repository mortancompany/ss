import React, { useState } from 'react';
import { BrainCircuit, ChevronRight, Loader2, Wand2, Lightbulb, Image as ImageIcon, Film, Layers } from 'lucide-react';
import axios from 'axios';

const MetaforUretici = ({ assistantId, appName, onConversationCreated }) => {
  const [concept, setConcept] = useState('');
  const [tone, setTone] = useState('Felsefi ve Derin');
  const [domain, setDomain] = useState('Doğa ve Bilim');
  const [audience, setAudience] = useState('Genel Okuyucu');
  const [complexity, setComplexity] = useState('Orta (Dengeli)');
  
  const [includeVisual, setIncludeVisual] = useState(true);
  const [includePopCulture, setIncludePopCulture] = useState(false);
  const [includeDeepConcept, setIncludeDeepConcept] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!concept.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    
    let extraInstructions = "";
    if (includeVisual) extraInstructions += " Bu metaforları grafiksel/görsel olarak nasıl resmedebileceğimi de kısaca açıkla.";
    if (includePopCulture) extraInstructions += " Metaforlardan en az biri popüler kültür veya medyadan tanıdık bir referans içersin.";
    if (includeDeepConcept) extraInstructions += " Kavramın sadece yüzeyini değil, kavramsal/psikolojik derinliğini irdeleyen açıklamalar ekle.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım ve yazımda şu kavramı/durumu açıklamakta zorlanıyorum veya daha çarpıcı anlatmak istiyorum: "${concept}"
        
İstediğim Ton: ${tone}
İstediğim Metafor Alanı: ${domain}
Hedef Kitle: ${audience}
Karmaşıklık Seviyesi: ${complexity}

Bana bu durumu okuyucuya en etkili şekilde anlatabileceğim 3 farklı metafor, analoji veya benzetme üret. Her biri için bu metaforu yazımda nasıl kurgulayabileceğime dair 1-2 cümlelik kısa birer kullanım örneği/paragrafı da yaz.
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-fuchsia-900/40 border border-fuchsia-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-fuchsia-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-orange-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <BrainCircuit className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Metafor & Analoji Üretici
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Soyut kavramları veya karmaşık durumları somutlaştırın. Yazınızı edebi ve akılda kalıcı benzetmelerle zenginleştirin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-orange-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Açıklamak İstediğiniz Kavram / Durum
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <Wand2 className="w-4 h-4" />
                  </div>
                  <textarea
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    placeholder="Örnek: Enflasyonun yavaş yavaş artarak insanların alım gücünü hissettirmeden eritmesi..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Benzetme Alanı</label>
                  <div className="relative group">
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Doğa ve Bilim" className="bg-slate-800">Doğa ve Bilim (Fizik, Biyoloji, Uzay)</option>
                      <option value="Tarih ve Mitoloji" className="bg-slate-800">Tarih ve Mitoloji</option>
                      <option value="Günlük Hayat" className="bg-slate-800">Günlük Hayat ve Nesneler</option>
                      <option value="Sanat ve Edebiyat" className="bg-slate-800">Sanat ve Edebiyat</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">İstenen Ton</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Felsefi ve Derin" className="bg-slate-800">Felsefi ve Derin</option>
                      <option value="Mizahi ve İğneleyici" className="bg-slate-800">Mizahi ve İğneleyici</option>
                      <option value="Karanlık ve Çarpıcı" className="bg-slate-800">Karanlık ve Çarpıcı</option>
                      <option value="Sade ve Anlaşılır" className="bg-slate-800">Sade ve Anlaşılır</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Gençler / Z Kuşağı" className="bg-slate-800">Gençler / Z Kuşağı</option>
                      <option value="İş Dünyası / Profesyoneller" className="bg-slate-800">İş Dünyası</option>
                      <option value="Akademik / Entelektüel" className="bg-slate-800">Entelektüel</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Karmaşıklık</label>
                  <div className="relative group">
                    <select
                      value={complexity}
                      onChange={(e) => setComplexity(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Çok Basit (İlkokul Seviyesi)" className="bg-slate-800">Çok Basit</option>
                      <option value="Orta (Dengeli)" className="bg-slate-800">Orta (Dengeli)</option>
                      <option value="Çok Katmanlı (Karmaşık)" className="bg-slate-800">Çok Katmanlı</option>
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
                    onClick={() => setIncludeVisual(!includeVisual)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeVisual ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <ImageIcon className={`w-3.5 h-3.5 ${includeVisual ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Görselleştirme
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludePopCulture(!includePopCulture)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includePopCulture ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Film className={`w-3.5 h-3.5 ${includePopCulture ? 'text-cyan-400' : 'text-slate-500'}`} /> Pop Kültür
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeDeepConcept(!includeDeepConcept)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeDeepConcept ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Layers className={`w-3.5 h-3.5 ${includeDeepConcept ? 'text-amber-400' : 'text-slate-500'}`} /> Alt-Metafor
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!concept.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                  {loading ? 'Metaforlar Üretiliyor...' : 'Metafor Bul'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-fuchsia-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-fuchsia-500/10 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-fuchsia-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Üretilen Metaforlar</h3>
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

export default MetaforUretici;
