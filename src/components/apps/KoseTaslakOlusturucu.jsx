import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, Sparkles, PenTool, Hash, FileText, CheckCircle, Quote, Megaphone } from 'lucide-react';
import axios from 'axios';

const KoseTaslakOlusturucu = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Analitik ve Düşündürücü');
  const [length, setLength] = useState('Orta (700-1000 Kelime)');
  const [audience, setAudience] = useState('Genel Okuyucu');
  const [structure, setStructure] = useState('Standart (Giriş-Gelişme-Sonuç)');
  const [perspective, setPerspective] = useState('1. Tekil Şahıs (Ben)');
  const [subformat, setSubformat] = useState('Ara Başlıksız Bütünlük');

  const [includeHook, setIncludeHook] = useState(true);
  const [includeEnding, setIncludeEnding] = useState(false);
  const [includeQuotes, setIncludeQuotes] = useState(false);
  const [includeCallToAction, setIncludeCallToAction] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeHook) extraInstructions += " Yazıya çok güçlü ve okuyucuyu yakalayan bir giriş (hook) ile başla.";
    if (includeEnding) extraInstructions += " Yazının sonuna, okuyucuyu düşünmeye sevk edecek veya tartışma yaratacak güçlü bir kapanış sorusu/mesajı ekle.";
    if (includeQuotes) extraInstructions += " Yazıda destekleyici uzman/kişi alıntılarına veya istatistiksel verilere mutlaka yer ver.";
    if (includeCallToAction) extraInstructions += " Okuyucuyu harekete geçirecek (Call to Action) net bir eylem çağrısı ekle.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım. Bana "${topic}" hakkında bir köşe yazısı taslağı hazırlar mısın?
        
Yazı Tonu: ${tone}
Yaklaşık Uzunluk: ${length}
Hedef Kitle: ${audience}
Yazı Yapısı: ${structure}
Bakış Açısı: ${perspective}
Biçim: ${subformat}

Lütfen yazıyı uygun başlıklarla ve paragraflarla yapılandır. Sadece taslak değil, tam metne yakın, editoryal kalitede bir çıktı ver.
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
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-900/40 via-slate-900/80 to-purple-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-blue-500/30"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-purple-500/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-blue-400/20 blur-xl transition-all group-hover:bg-blue-400/50"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <PenTool className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Köşe Yazısı Taslağı Üretici
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Belirttiğiniz konuda, seçtiğiniz ton ve uzunlukta etkileyici bir köşe yazısı taslağı oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-purple-500/50"></div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Yazının Konusu veya Ana Fikri
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                    <FileText className="w-4 h-4" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Örnek: Yapay zekanın eğitime etkileri, ekonomik krizın toplumsal yansımaları..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Yazı Tonu</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Analitik ve Düşündürücü" className="bg-slate-800">Analitik</option>
                      <option value="Eleştirel ve Cesur" className="bg-slate-800">Eleştirel</option>
                      <option value="Hafif ve Eğlenceli" className="bg-slate-800">Eğlenceli</option>
                      <option value="Duygusal ve Empatik" className="bg-slate-800">Duygusal</option>
                      <option value="Provokatif" className="bg-slate-800">Provokatif</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Kısa (300-500 Kelime)" className="bg-slate-800">Kısa (300-500)</option>
                      <option value="Orta (700-1000 Kelime)" className="bg-slate-800">Orta (700-1000)</option>
                      <option value="Uzun (1000+ Kelime)" className="bg-slate-800">Uzun (1000+)</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Uzmanlar ve Akademik" className="bg-slate-800">Uzmanlar</option>
                      <option value="Gençler ve Z Kuşağı" className="bg-slate-800">Gençler</option>
                      <option value="İş Dünyası" className="bg-slate-800">İş Dünyası</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Yazı Yapısı</label>
                  <div className="relative group">
                    <select
                      value={structure}
                      onChange={(e) => setStructure(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Standart (Giriş-Gelişme-Sonuç)" className="bg-slate-800">Standart</option>
                      <option value="Liste / Maddeleme" className="bg-slate-800">Liste Biçimi</option>
                      <option value="Problem - Çözüm" className="bg-slate-800">Problem - Çözüm</option>
                      <option value="Görüş / Karşıt Görüş" className="bg-slate-800">Karşıt Görüş</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Bakış Açısı</label>
                  <div className="relative group">
                    <select
                      value={perspective}
                      onChange={(e) => setPerspective(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="1. Tekil Şahıs (Ben)" className="bg-slate-800">1. Tekil Şahıs (Ben)</option>
                      <option value="1. Çoğul Şahıs (Biz)" className="bg-slate-800">1. Çoğul Şahıs (Biz)</option>
                      <option value="3. Tekil Şahıs (O/Onlar)" className="bg-slate-800">3. Tekil Şahıs (O/Onlar)</option>
                      <option value="Doğrudan Hitap (Sen/Siz)" className="bg-slate-800">Doğrudan Hitap (Sen/Siz)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Alt Başlık Biçimi</label>
                  <div className="relative group">
                    <select
                      value={subformat}
                      onChange={(e) => setSubformat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Ara Başlıksız Bütünlük" className="bg-slate-800">Ara Başlıksız Bütün</option>
                      <option value="Ara Başlıklı" className="bg-slate-800">Ara Başlıklı</option>
                      <option value="Soru-Cevap Şeklinde" className="bg-slate-800">Soru-Cevap Biçimi</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Düzenlemeler</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeHook(!includeHook)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeHook ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Target className={`w-3.5 h-3.5 ${includeHook ? 'text-blue-400' : 'text-slate-500'}`} /> Güçlü Giriş (Hook)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeEnding(!includeEnding)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeEnding ? 'bg-purple-500/10 border-purple-400/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${includeEnding ? 'text-purple-400' : 'text-slate-500'}`} /> Çarpıcı Kapanış
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeQuotes(!includeQuotes)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeQuotes ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Quote className={`w-3.5 h-3.5 ${includeQuotes ? 'text-emerald-400' : 'text-slate-500'}`} /> Uzman Alıntıları
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeCallToAction(!includeCallToAction)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeCallToAction ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Megaphone className={`w-3.5 h-3.5 ${includeCallToAction ? 'text-amber-400' : 'text-slate-500'}`} /> Harekete Geçir (CTA)
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <PenTool className="w-5 h-5" />}
                  {loading ? 'Taslak Üretiliyor...' : 'Yazı Taslağını Oluştur'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <PenTool className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Üretilen Köşe Yazısı</h3>
                  <p className="text-sm text-slate-400 font-body mt-1">Metni doğrudan kopyalayıp inceleyebilirsiniz.</p>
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

export default KoseTaslakOlusturucu;

