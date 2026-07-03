import React, { useState } from 'react';
import { Feather, ChevronRight, Loader2, Sparkles, MessageSquare, RefreshCw, Star, Wand2 } from 'lucide-react';
import axios from 'axios';

const KoseYazariUslupDonusturucu = ({ assistantId, appName, onConversationCreated }) => {
  const [draft, setDraft] = useState('');
  const [styleModel, setStyleModel] = useState('Araştırmacı-Belgeci (Yalın ve Sorgulayıcı)');
  const [intensity, setIntensity] = useState('Belirgin');
  const [addHooks, setAddHooks] = useState(true);
  const [addClimax, setAddClimax] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!draft.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (addHooks) extraInstructions += " Ayrıca, yazının başına okuyucunun dikkatini anında kilitleyecek, o üsluba uygun kışkırtıcı bir soru veya kanca cümle ekle.";
    if (addClimax) extraInstructions += " Yazının sonuna ise zihinlerde yer edecek, o üsluba yakışır, tek cümlelik çarpıcı bir kapanış sloganı / manifesto satırı ekle.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir köşe yazarıyım ve ham bir fikir/paragraf veya taslak hazırladım. Bu taslağı belirli bir gazetecilik/köşe yazarı üslubuna göre yeniden kurgulamak, edebi/retorik gücünü artırmak istiyorum.

Benim Ham Taslağım / Fikrim:
"${draft}"

Aktarmak İstediğim Üslup Modeli / Ekolü: ${styleModel}
Üslup Karakteristik Yoğunluğu: ${intensity}

Lütfen bana taslağımı bu üslup modeline göre baştan yaz. Yeniden yazarken şu formatı kullan:
1. ✍️ ÜSLUP ANALİZİ (Girdiğim taslağın, seçtiğim ekolde nasıl bir fark yarattığını, hangi kelimelerin veya metaforların o ekole uygun olarak değiştirildiğini kısaca açıkla)
2. 📰 YENİDEN KURGULANMIŞ KÖŞE YAZISI PARAGRAFI (Seçilen ekolün diliyle, mükemmel bir şekilde akıcı, çarpıcı ve profesyonel kalitede hazırlanmış yazım)
3. 💡 SEÇİLEN ÜSLUBA GÖRE RETORİK ÖNERİLER (Bu ekole göre yazımı genişletmek istersem kullanabileceğim 2-3 adet anahtar kelime, kavram veya üslup kuralı)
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-fuchsia-950/40 via-slate-900/80 to-amber-955/40 border border-fuchsia-500/25 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-fuchsia-500/35"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-amber-500/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-fuchsia-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-amber-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.25)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-fuchsia-400/20 blur-xl transition-all group-hover:bg-fuchsia-400/50"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Feather className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Köşe Yazarı Üslup ve Persona Dönüştürücü
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Kişisel fikirlerinizi ikonik köşe yazarı ekolleri ve retorik tarzlarla baştan yazın, anlatınızı güçlendirin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-amber-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Ham Metin, Düşünce veya Paragraf Taslağınız
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Edebi veya keskin bir üsluba kavuşturmak istediğiniz ham fikirlerinizi, kafa yorduğunuz durumları ya da taslak paragrafınızı buraya yazın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 flex flex-col flex-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Köşe Yazısı Ekolü / Üslup Seçimi
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={styleModel}
                      onChange={(e) => setStyleModel(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Araştırmacı-Belgeci (Yalın ve Sorgulayıcı)" className="bg-slate-800">Araştırmacı-Belgeci (Yalın, belgeci, suçlayıcı)</option>
                      <option value="Entelektüel-Felsefi (Derin ve Göndermeli)" className="bg-slate-800">Entelektüel-Felsefi (Edebi, derin, dünya vatandaşı)</option>
                      <option value="Mizahi-İronik Ekol (Terg-i Cıvık ve Hafif Alaycı)" className="bg-slate-800">Mizahi-İronik (Halk dilinde, zeki bir iğneleyicilik)</option>
                      <option value="Keskin-Polemikçi Ekol (Hırçın ve Doğrudan Seslenen)" className="bg-slate-800">Keskin-Polemikçi (Doğrudan okuyucuya/muhataba vuruş)</option>
                      <option value="Teknokrat-Gelecekçi (Verisel ve Rasyonel)" className="bg-slate-800">Gelecekçi & Analitik (Ölçümlü ve dünya odaklı)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col flex-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Persona Yoğunluğu (Karakteristik Ağırlığı)
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={intensity}
                      onChange={(e) => setIntensity(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Hafif / Tatlı Sert" className="bg-slate-800">Hafif / Tatlı Sert (Dengeli Kurgu)</option>
                      <option value="Belirgin / Karakteristik" className="bg-slate-800">Belirgin / Karakteristik (Net Üslup Belirteçleri)</option>
                      <option value="Sert / Radikal Ekol Temsili" className="bg-slate-800">Sert / Radikal Ekol (Tam İkonik Persona)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Gelişmiş Retorik Süslemeleri</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setAddHooks(!addHooks)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${addHooks ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Star className={`w-4 h-4 ${addHooks ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Kışkırtıcı Kanca Soru Ekle
                  </button>
                  <button
                    onClick={() => setAddClimax(!addClimax)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${addClimax ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Sparkles className={`w-4 h-4 ${addClimax ? 'text-amber-400' : 'text-slate-500'}`} /> Son Söz / Çarpıcı Manifesto Ekle
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!draft.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                  {loading ? 'Yazı Üslubuna Uyarlanıyor...' : 'Metni İkonik Üslup ile Baştan Yaz'}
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
                  <Feather className="w-6 h-6 text-fuchsia-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Edebi Retorik ve Dönüştürülmüş Paragraf</h3>
                  <p className="text-sm text-slate-400 font-body mt-1">Girdiğiniz fikirlerin seçtiğiniz entelektüel köşe yazarı ekolü tarzında yeniden yazımı.</p>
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

export default KoseYazariUslupDonusturucu;
