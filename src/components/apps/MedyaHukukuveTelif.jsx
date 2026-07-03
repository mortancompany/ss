import React, { useState } from 'react';
import { Scale, Zap, ChevronRight, Loader2, ShieldAlert, FileText, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const MedyaHukukuveTelif = ({ assistantId, appName, onConversationCreated }) => {
  const [draft, setDraft] = useState('');
  const [category, setCategory] = useState('Gizlilik ve Kişisel Veriler');
  const [sourceType, setSourceType] = useState('Sosyal Medya / Alıntı Metin');
  const [focusEthics, setFocusEthics] = useState(true);
  const [includePrecautions, setIncludePrecautions] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!draft.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (focusEthics) extraInstructions += " Ayrıca Basın Ahlak Esasları ve gazetecilik etik kodları (kamu yararı, tarafsızlık, doğruluk) açısından da değerlendirme yap.";
    if (includePrecautions) extraInstructions += " Gazeteciyi ve yayın organını hukuki olarak koruma altına alacak somut düzeltme, revizyon ve önlem tavsiyeleri (ifadelerin nasıl değiştirilmesi gerektiği dahil) sun.";

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Hukuk: ${draft.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Ben bir gazeteciyim ve hazırladığım veya yayınlamak istediğim içerikle ilgili medya hukuku ve telif açısından bir hukuki risk değerlendirmesine ihtiyaç duyuyorum.

Haber Taslağı / İddia Detayı:
"${draft}"

Hukuki İnceleme Alanı: ${category}
Materyal / Kaynak Türü: ${sourceType}

Lütfen bana Türk Basın Kanunu, Fikir ve Sanat Eserleri Kanunu (FSEK), KVKK ve Türk Ceza Kanunu (hakaret, iftira, özel hayatın gizliliğini ihlal vb.) kapsamında potansiyel riskleri analiz et. Analizinde şu başlıkları kullan:
1. 🚨 RİSK SEVİYESİ DEĞERLENDİRMESİ (Düşük, Orta veya Yüksek olarak derecelendir ve nedenini açıkla)
2. 📎 HUKUKİ AÇIDAN RİSKLİ ANALİZ (Haberde veya iddiada geçen, hukuken sorun çıkarabilecek somut kısımları, kavramları veya yöntemleri teşhis et)
3. 📝 MEVZUAT VE DEĞERLENDİRME (İlgili kanun maddeleri veya yasal dayanaklara dair kısa, anlaşılır bir rehber sun)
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
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-red-950/40 via-slate-900/80 to-amber-955/40 border border-red-500/25 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-red-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-red-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-red-500/35"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-amber-500/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-red-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-amber-500/20 border border-red-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(239,68,68,0.25)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-red-400/20 blur-xl transition-all group-hover:bg-red-400/50"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Scale className="w-7 h-7 sm:w-8 sm:h-8 text-red-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-red-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Medya Hukuku ve Telif Danışmanı
                </h1>
                <p className="text-xs sm:text-sm font-body text-red-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Haber taslaklarınızı yasal ve etik riskler, iftira, telif ve kişisel veriler açısından analiz edin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 to-amber-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Haber Taslağı, İddia veya İçerik Detayı
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-red-400 transition-colors pointer-events-none">
                    <FileText className="w-5 h-5" />
                  </div>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Değerlendirmek istediğiniz haber girişini, iddiayı veya telif hakkıyla korunan bir esere dair kullanım detaylarını buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 flex flex-col flex-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Öncelikli Hukuki İnceleme Alanı
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Gizlilik ve Kişisel Veriler" className="bg-slate-800">Gizlilik & Özel Hayat (KVKK)</option>
                      <option value="İftira ve Hakaret (Basın Yoluyla)" className="bg-slate-800">İftira ve Hakaret Korunması</option>
                      <option value="Telif Hakları ve FSEK" className="bg-slate-800">Telif Hakları & Adil Kullanım (FSEK)</option>
                      <option value="Kaynak Gizliliği ve Deşifre Riski" className="bg-slate-800">Haber Kaynağı Koruma Güvencesi</option>
                      <option value="Kamu Düzeni ve Gizli Belgelerin Yayılması" className="bg-slate-800">Devlet Sırrı & Gizli Belgeler</option>
                      <option value="Genel Risk Analizi" className="bg-slate-800">Çapraz Genel Risk Değerlendirmesi</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col flex-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Kaynak veya Materyal Türü
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <select
                      value={sourceType}
                      onChange={(e) => setSourceType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sosyal Medya / Alıntı Metin" className="bg-slate-800">Sosyal Medya Paylaşımları</option>
                      <option value="Sızıntı Belgesi / Resmi Olmayan Rapor" className="bg-slate-800">Kurumsal / Gizli Sızıntı Belgeleri</option>
                      <option value="Başkasına Ait Görsel / Video / Fotoğraf" className="bg-slate-800">Görsel / Video / Fotoğraf</option>
                      <option value="Gizli Kaydedilmiş Ses / Video Beyanat" className="bg-slate-800">Gizli Ses / Video Kaydı</option>
                      <option value="Kamuya Açık Kaynaklar ve Kendi Araştırmam" className="bg-slate-800">Kendi Araştırmam / Kamusal Kaynak</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Değerlendirmeler</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setFocusEthics(!focusEthics)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${focusEthics ? 'bg-red-500/10 border-red-400/50 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <ShieldCheck className={`w-4 h-4 ${focusEthics ? 'text-red-400' : 'text-slate-500'}`} /> Basın Ahlak Esaslarını Kat
                  </button>
                  <button
                    onClick={() => setIncludePrecautions(!includePrecautions)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-xs font-semibold transition-all ${includePrecautions ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-4 h-4 ${includePrecautions ? 'text-amber-400' : 'text-slate-500'}`} /> Düzeltme Önerilerini Ekle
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
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldAlert className="w-5 h-5" />}
                  {loading ? 'Hukuki Risk Analizi Yapılıyor...' : 'Hukuki Analiz Raporu İste'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Scale className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Hukuki Risk Değerlendirme Raporu</h3>
                  <p className="text-sm text-slate-400 font-body mt-1">Girdiğiniz içerik için uzman sistem ve AI tarafından çıkarılan yasal yönergeler.</p>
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

export default MedyaHukukuveTelif;
