import React, { useState } from 'react';
import { Sparkles, Zap, ChevronRight, Loader2, PenTool, HelpCircle, RefreshCw, Feather } from 'lucide-react';
import axios from 'axios';

const KreatifBlokKirici = ({ assistantId, appName, onConversationCreated }) => {
  const [subject, setSubject] = useState('');
  const [blockStage, setBlockStage] = useState('Giriş ve İlk Cümle (Hook)');
  const [tone, setTone] = useState('Sürükleyici / Edebi Gazetecilik');
  const [hedefKitle, setHedefKitle] = useState('Genel Okuyucu / Kitleler');
  const [includeExercises, setIncludeExercises] = useState(true);
  const [includeOutlines, setIncludeOutlines] = useState(true);
  const [includeMetaphors, setIncludeMetaphors] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!subject.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeMetaphors) extraInstructions += " 4. 🎭 METAFOR VE BENZETME İLHAMI: Konuyu daha anlaşılır ve çarpıcı kılacak 2-3 güçlü metafor veya analoji önerisi ekle.";
    if (includeExercises) extraInstructions += " Ayrıca, gazetecinin yaratıcı odağını açması için konuya dair 5 dakikalık hızlı bir serbest yazım egzersizi öner.";
    if (includeOutlines) extraInstructions += " Yazının akışını planlaması için konuyu hızlıca kaleme alabileceği 3 taslak iskeleti sağla.";

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Blok Kırıcı: ${subject.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Ben bir gazeteciyim ve bir haber yazarken yazarlık tıkanıklığı yaşıyorum.

Üzerinde Çalıştığım Konu: "${subject}"
Hedef Kitle: ${hedefKitle}
Tıkandığım Aşama: ${blockStage}
İstenen Ton: ${tone}

Bana zihnimi açacak yaratıcı alternatifler sun:
1. 💡 ALTERNATİF GİRİŞ / KANCA ÖNERİLERİ
2. 🔄 ALTERNATİF BAĞLAM AÇILARI
3. 🎯 AKIŞ VE BAĞLANTILAR
${extraInstructions}`
      }, { withCredentials: true });

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
      if (onConversationCreated) onConversationCreated(convId, false);
    } catch (err) {
      setError(err.response?.data?.detail || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      {/* Premium Ambient Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-fuchsia-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-fuchsia-950/40 via-slate-900/80 to-pink-955/40 border border-fuchsia-500/25 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-fuchsia-500/35"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-pink-500/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-fuchsia-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-pink-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-pink-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.25)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-fuchsia-400/20 blur-xl transition-all group-hover:bg-fuchsia-400/50"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Kreatif Blok Kırıcı
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Yazarlık tıkanıklığını aşmak, yazıya taze kancalar ve özgün akış yapıları kurmak için kreatif asistan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-pink-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Tıkandığınız veya Yazmak İstediğiniz Konu
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <textarea
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Üzerinde çalıştığınız, ancak girişini yapamadığınız veya akışını bağlayamadığınız ana fikri, konuyu ya da detayı buraya kısaca anlatın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2 flex flex-col flex-1 min-w-0">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0 whitespace-nowrap truncate">
                    Nerede Sıkıştınız? (Tıkanıklık Aşaması)
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={blockStage}
                      onChange={(e) => setBlockStage(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Giriş ve İlk Cümle (Hook)" className="bg-slate-800">Yazının Girişi / İlk Cümle (Hook)</option>
                      <option value="Konunun Akışı ve Gelişme Kısmı" className="bg-slate-800">Gelişme Bölümü / Akışı Bağlamak</option>
                      <option value="Çarpıcı bir Sonuç ve Kapanış Cümlesi" className="bg-slate-800">Kapanış / Özetleyici Sonuç Çıkarma</option>
                      <option value="Farklı Bir Haber Açısı (Angle) Keşfetmek" className="bg-slate-800">Yaratıcı / Sıradışı Bir Açı Bulmak</option>
                      <option value="Dikkat Çekici Bir Manşet/Başlık Oluşturmak" className="bg-slate-800">Başlık & Çarpıcı Manşet Arayışı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col flex-1 min-w-0">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0 whitespace-nowrap truncate">
                    İstediğiniz Anlatım Dili ve Tonu
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sürükleyici / Edebi Gazetecilik" className="bg-slate-800">Sürükleyici & Hikayeleştirici (Narrative)</option>
                      <option value="Ciddi / Resmi ve Araştırmacı" className="bg-slate-800">Ciddi, Analitik & Araştırmacı</option>
                      <option value="Çarpıcı / Kışkırtıcı ve Merak Uyandıran" className="bg-slate-800">Çarpıcı, Aktivist & Güçlü</option>
                      <option value="Samimi / İnsan Hikayesi Odaklı" className="bg-slate-800">Sıcak, Samimi & İnsan Odaklı</option>
                      <option value="Minimalist / Hızlı ve Akıcı Haber Dili" className="bg-slate-800">Minimalist & Akıcı (Hızlı Tüketilebilir)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col flex-1 min-w-0">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0 whitespace-nowrap truncate">
                    Hedef Kitle
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={hedefKitle}
                      onChange={(e) => setHedefKitle(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu / Kitleler" className="bg-slate-800">Genel Okuyucu / Kitleler</option>
                      <option value="Akademik / Uzmanlar" className="bg-slate-800">Akademik & Uzmanlar</option>
                      <option value="Gençler / Z Kuşağı" className="bg-slate-800">Gençler / Z Kuşağı</option>
                      <option value="İş Dünyası / Profesyoneller" className="bg-slate-800">İş Dünyası / Profesyoneller</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Kıvılcımlar</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIncludeExercises(!includeExercises)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${includeExercises ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <RefreshCw className={`w-4 h-4 ${includeExercises ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Serbest Yazım Egzersizleri
                  </button>
                  <button
                    onClick={() => setIncludeOutlines(!includeOutlines)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${includeOutlines ? 'bg-pink-500/10 border-pink-400/50 text-pink-300 shadow-[0_0_15px_rgba(236,72,153,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Feather className={`w-4 h-4 ${includeOutlines ? 'text-pink-400' : 'text-slate-500'}`} /> Alternatif Taslak Akışları
                  </button>
                  <button
                    onClick={() => setIncludeMetaphors(!includeMetaphors)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${includeMetaphors ? 'bg-purple-500/10 border-purple-400/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Sparkles className={`w-4 h-4 ${includeMetaphors ? 'text-purple-400' : 'text-slate-500'}`} /> Metafor / Benzetme İlhamı
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!subject.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Feather className="w-5 h-5" />}
                  {loading ? 'Kreatif Fikirler Hazırlanıyor...' : 'Yazarlık Tıkanıklığını Kır'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-fuchsia-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-fuchsia-500/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-fuchsia-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Kreatif Çözüm ve Yol Haritası</h3>
                  <p className="text-sm text-slate-400 font-body mt-1">Girdiğiniz parametrelere göre hazırlanan sürükleyici açılar ve başlangıçlar.</p>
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

export default KreatifBlokKirici;
