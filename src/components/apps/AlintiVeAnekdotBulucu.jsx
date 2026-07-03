import React, { useState } from 'react';
import { Quote, ChevronRight, Loader2, BookOpen, Lightbulb, Library, CheckCircle, BookMarked, Scale, Link2 } from 'lucide-react';
import axios from 'axios';

const AlintiVeAnekdotBulucu = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('Tarihi Anekdot');
  const [tone, setTone] = useState('İlham Verici ve Düşündürücü');
  const [length, setLength] = useState('Orta (1 Paragraf)');
  const [origin, setOrigin] = useState('Evrensel / Global');
  
  const [includeFactCheck, setIncludeFactCheck] = useState(false);
  const [includeReferences, setIncludeReferences] = useState(false);
  const [includeControversy, setIncludeControversy] = useState(false);
  const [includeModernTie, setIncludeModernTie] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    
    let extraInstructions = "";
    if (includeFactCheck) extraInstructions += " Bu alıntı/anekdotun tarihsel doğruluğu hakkında kısa bir teyit notu düş.";
    if (includeReferences) extraInstructions += " Alıntının veya hikayenin geçtiği orijinal kaynağı (kitap, makale veya konuşma) belirt.";
    if (includeControversy) extraInstructions += " Bu anlatının bir anti-tezi veya duruma farklı bakan zıt bir anekdot seçeneği de sun.";
    if (includeModernTie) extraInstructions += " Bu klasik/eski anekdotu günümüz modern dünyasındaki/dijital çağdaki bir olayla (teknoloji, modern iş hayatı vb.) kısa bir şekilde ilişkilendir.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım ve yazımda şu konuyu/temayı işliyorum: "${topic}"
        
İstediğim İçerik Türü: ${type}
İstenen Ton: ${tone}
Uzunluk: ${length}
Kültürel Köken / Kaynak Alanı: ${origin}

Bana yazıma zenginlik katacak, okuyucunun dikkatini çekecek, editoryal kalitede 3 farklı ${type} (kısa hikaye, alıntı veya anekdot) bulup tasarlar mısın? Her birinin yazının bağlamına nasıl oturtulabileceğine dair 1-2 cümlelik kısa bir giriş cümlesi de ekle.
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-rose-900/40 border border-rose-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-rose-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-rose-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-rose-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-rose-500/20 to-amber-500/20 border border-rose-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(225,29,72,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-rose-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Alıntı & Anekdot Bulucu
                </h1>
                <p className="text-xs sm:text-sm font-body text-rose-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Köşe yazınıza derinlik katacak tarihi anekdotlar, ünlü düşünürlerden alıntılar veya etkileyici kısa hikayeler bulun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500/50 to-amber-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Yazının Teması veya İşlenen Konu
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-rose-400 transition-colors pointer-events-none">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Örnek: Gücün insanı yozlaştırması, modern toplumda yalnızlık..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">İçerik Türü</label>
                  <div className="relative group">
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Tarihi Anekdot" className="bg-slate-800">Tarihi Anekdot</option>
                      <option value="Ünlü Sözü / Alıntı" className="bg-slate-800">Ünlü Sözü / Alıntı</option>
                      <option value="Felsefi Metafor" className="bg-slate-800">Felsefi Metafor / Hikaye</option>
                      <option value="Kıssadan Hisse" className="bg-slate-800">Kıssadan Hisse</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="İlham Verici ve Düşündürücü" className="bg-slate-800">İlham Verici</option>
                      <option value="Çarpıcı ve Şok Edici" className="bg-slate-800">Çarpıcı / Vurucu</option>
                      <option value="Mizahi ve İğneleyici (İronik)" className="bg-slate-800">Mizahi ve İronik</option>
                      <option value="Duygusal ve Literatürel" className="bg-slate-800">Duygusal</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Uzunluk</label>
                  <div className="relative group">
                    <select
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Çok Kısa (1 Cümle)" className="bg-slate-800">Çok Kısa (1 Cümle)</option>
                      <option value="Orta (1 Paragraf)" className="bg-slate-800">Orta (1 Paragraf)</option>
                      <option value="Uzun ve Detaylı" className="bg-slate-800">Uzun (Detaylı Hikaye)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Kültürel Köken</label>
                  <div className="relative group">
                    <select
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Evrensel / Global" className="bg-slate-800">Evrensel / Global</option>
                      <option value="Doğu / Tasavvuf Felsefesi" className="bg-slate-800">Doğu / Tasavvuf</option>
                      <option value="Batı Felsefesi / Antik Yunan" className="bg-slate-800">Batı Felsefesi</option>
                      <option value="Türk ve İslam Tarihi" className="bg-slate-800">Türk ve İslam Tarihi</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra İstekler</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeFactCheck(!includeFactCheck)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeFactCheck ? 'bg-red-500/10 border-red-400/50 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <CheckCircle className={`w-3.5 h-3.5 ${includeFactCheck ? 'text-red-400' : 'text-slate-500'}`} /> Gerçeklik Teyidi
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeReferences(!includeReferences)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeReferences ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <BookMarked className={`w-3.5 h-3.5 ${includeReferences ? 'text-indigo-400' : 'text-slate-500'}`} /> Kaynak / Referans
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeControversy(!includeControversy)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeControversy ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Scale className={`w-3.5 h-3.5 ${includeControversy ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Karşıt Görüş
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeModernTie(!includeModernTie)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeModernTie ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Link2 className={`w-3.5 h-3.5 ${includeModernTie ? 'text-emerald-400' : 'text-slate-500'}`} /> Günümüze Bağla
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Library className="w-5 h-5" />}
                  {loading ? 'Anekdotlar Aranıyor...' : 'Anekdot / Alıntı Bul'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Olası Alıntı ve Hikayeler</h3>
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

export default AlintiVeAnekdotBulucu;

