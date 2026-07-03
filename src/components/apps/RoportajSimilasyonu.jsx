import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, MessageCircle, FileText, Mic, Sparkles } from 'lucide-react';
import axios from 'axios';

const RoportajSimilasyonu = ({ assistantId, appName, onConversationCreated }) => {
  const [konu, setKonu] = useState('');
  const [rol, setRol] = useState('siyasetçi');
  const [zorluk, setZorluk] = useState('orta');
  const [format, setFormat] = useState('canlı');
  const [ton, setTon] = useState('irdeleyici');
  const [sure, setSure] = useState('30dk');
  const [hedefKitle, setHedefKitle] = useState('genel');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!konu.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Röportaj: ${konu.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Bir gazeteci olarak simülasyon yapmak istiyorum. Konu: ${konu}. Karşımda bir ${rol} var, röportaj formatı ${format}, gazeteci tonu ${ton}, zorluk derecesi ${zorluk}, tahmini süre ${sure} ve hedef kitlem ${hedefKitle}. Bana bu röportaj için sorabileceğim en zorlu ve spesifik 5 soruyu, potansiyel kaçamak cevaplarını ve bu kaçamak cevaplara karşı kullanabileceğim "takip (follow-up)" sorularını detaylıca hazırla.`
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
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-900/40 via-slate-900/80 to-emerald-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          {/* Decorative background elements inside the banner */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-blue-500/30"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-emerald-500/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          {/* Cyber lines decoration */}
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-blue-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-blue-400/20 blur-xl transition-all group-hover:bg-blue-400/50"></div>
              {/* Radar sweep effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-400 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Zorlu Röportaj Simülatörü
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Röportajlarınız için en kritik soru ve stratejileri hazırlayın.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-emerald-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
                {/* Textarea Section */}
                <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Röportaj Konusu
                </label>
                <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors pointer-events-none">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <textarea
                      value={konu}
                      onChange={(e) => setKonu(e.target.value)}
                      placeholder="Örn: Yeni ekonomik paket, çevre skandalı, seçim vaatleri, şirket krizleri..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Görüşülen Profil
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={rol}
                        onChange={(e) => setRol(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="siyasetçi" className="bg-slate-800">Siyasetçi / Bakan</option>
                        <option value="ceo" className="bg-slate-800">Şirket CEO'su</option>
                        <option value="bürokrat" className="bg-slate-800">Bürokrat</option>
                        <option value="ünlü" className="bg-slate-800">Ünlü / Sanatçı</option>
                        <option value="uzman" className="bg-slate-800">Uzman / Akademisyen</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Röportaj Formatı
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={format}
                        onChange={(e) => setFormat(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="canlı" className="bg-slate-800">Canlı Yayın (Hızlı ve Dinamik)</option>
                        <option value="bant" className="bg-slate-800">Bant Kaydı / Düzenlemeli</option>
                        <option value="yazılı" className="bg-slate-800">Yazılı Röportaj / E-posta</option>
                        <option value="basıntoplantısı" className="bg-slate-800">Basın Toplantısı (Kısa Süre)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Hedef Kitle
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={hedefKitle}
                        onChange={(e) => setHedefKitle(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="genel" className="bg-slate-800">Genel İzleyici</option>
                        <option value="uzmanlar" className="bg-slate-800">Uzmanlar & İş Dünyası</option>
                        <option value="gençler" className="bg-slate-800">Gençler / Z Kuşağı</option>
                        <option value="akademi" className="bg-slate-800">Akademik & Entelektüel</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Röportaj Süresi
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={sure}
                        onChange={(e) => setSure(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="15dk" className="bg-slate-800">Kısa (5-15 Dakika)</option>
                        <option value="30dk" className="bg-slate-800">Orta (15-30 Dakika)</option>
                        <option value="60dk" className="bg-slate-800">Uzun (30-60 Dakika)</option>
                        <option value="belgesel" className="bg-slate-800">Belgesel (1 Saatten Fazla)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Gazeteci Tonu
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={ton}
                        onChange={(e) => setTon(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="irdeleyici" className="bg-slate-800">İrdeleyici ve Araştırmacı</option>
                        <option value="yüzleştirici" className="bg-slate-800">Yüzleştirici ve Sert</option>
                        <option value="objektif" className="bg-slate-800">Objektif ve Nötr</option>
                        <option value="empatik" className="bg-slate-800">Empatik ve İtiraflara Açık</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Zorluk Derecesi
                </label>
                <div className="relative group flex-1 flex flex-col">
                      <select
                        value={zorluk}
                        onChange={(e) => setZorluk(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="orta" className="bg-slate-800">Zorlu (Hata Arama)</option>
                        <option value="kolay" className="bg-slate-800">Ilımlı (Temel Bilgi Alma)</option>
                        <option value="aşırı zor" className="bg-slate-800">Agresif (Köşeye Sıkıştırma)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleGenerate}
                    disabled={!konu.trim() || loading}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mic className="w-5 h-5" />}
                    {loading ? 'Senaryo Hazırlanıyor...' : 'Simülasyonu Başlat'}
                  </button>
                  {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
                </div>
              </div>
            </div>

            {/* Results Component */}
            {result && (
              <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                <div className="flex items-center gap-4 mb-8 shrink-0">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Soru ve Strateji Dosyası</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">Özelleştirilmiş senaryonuza göre üretilmiş röportaj yol haritası.</p>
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

export default RoportajSimilasyonu;

