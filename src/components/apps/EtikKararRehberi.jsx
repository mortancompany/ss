import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, FileWarning, ShieldCheck, Scale, Sparkles } from 'lucide-react';
import axios from 'axios';

const EtikKararRehberi = ({ assistantId, appName, onConversationCreated }) => {
  const [dilemma, setDilemma] = useState('');
  const [medyaTuru, setMedyaTuru] = useState('Dijital Medya (İnternet Haber)');
  const [hassasGrup, setHassasGrup] = useState('Yok (Genel Kamu)');
  const [aciliyet, setAciliyet] = useState('Günlük (Birkaç Saat Vakit Var)');
  const [hukukiRisk, setHukukiRisk] = useState('Ortalama (Olağan Riskler)');
  const [hedefKitle, setHedefKitle] = useState('Genel Okuyucu');
  const [kaynakTuru, setKaynakTuru] = useState('Açık / Resmi Kaynak');
  const [gorselDurumu, setGorselDurumu] = useState('Sadece Metin');
  const [karsiTaraf, setKarsiTaraf] = useState('Henüz Sorulmadı');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!dilemma.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Etik Karar: ${dilemma.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Bir gazeteci olarak şu etik ikilemle karşı karşıyayım: "${dilemma}". 
Yayın yapılacak medya veya platform: ${medyaTuru}. 
İlgili hassas grup durumu: ${hassasGrup}.
Haberin yayın kararı için aciliyet durumu: ${aciliyet}.
Hukuki Risk Boyutu: ${hukukiRisk}.
Hedef Kitle: ${hedefKitle}.
Kaynak Türü: ${kaynakTuru}.
Görsel Materyal Durumu: ${gorselDurumu}.
Karşı Tarafın Durumu: ${karsiTaraf}.

Lütfen bana uluslararası gazetecilik etik kuralları çerçevesinde (örneğin SPJ kodları, kamu yararı ile özel hayatın gizliliği dengesi vb.) bir analiz sun. Bu durumda medya türünü, yasal riskleri, hassas kitleyi ve aciliyeti de göz önünde bulundurarak nasıl bir karar almalıyım ve neden? İlgili olası riskleri ve karara yönelik somut alternatifleri belirt.`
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
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-900/40 via-slate-900/80 to-indigo-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          {/* Decorative background elements inside the banner */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-12 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-blue-500/30"></div>
          <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-indigo-500/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          
          {/* Cyber lines decoration */}
          <div className="absolute top-0 right-0 w-[40%] h-[1px] bg-gradient-to-l from-transparent via-blue-400/50 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[1px] bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-50"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-blue-400/20 blur-xl transition-all group-hover:bg-blue-400/50"></div>
              {/* Radar sweep effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <Scale className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Etik Karar Rehberi
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Uluslararası basın prensiplerine göre etik ikilemleri analiz edin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
                {/* Textarea Section */}
                <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Karşılaştığınız Etik İkilem
                </label>
                <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <textarea
                      value={dilemma}
                      onChange={(e) => setDilemma(e.target.value)}
                      placeholder="Örn: Açıklayacağım bir yolsuzluk haberi çok kritik ancak kaynağımın deşifre olma riski yüksek..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Medya Türü</label>
                    <div className="relative group">
                      <select
                        value={medyaTuru}
                        onChange={(e) => setMedyaTuru(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Dijital Medya (İnternet Haber)" className="bg-slate-800">Dijital Medya / Haber Sitesi</option>
                        <option value="Sosyal Medya" className="bg-slate-800">Sosyal Medya</option>
                        <option value="Televizyon / Canlı Yayın" className="bg-slate-800">Televizyon / Canlı Yayın</option>
                        <option value="Basılı Yayın (Gazete/Dergi)" className="bg-slate-800">Basılı Yayın (Gazete)</option>
                        <option value="Belgesel / Uzun Araştırma" className="bg-slate-800">Belgesel / Araştırma</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hassas Durum / Grup</label>
                    <div className="relative group">
                      <select
                        value={hassasGrup}
                        onChange={(e) => setHassasGrup(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Yok (Genel Kamu)" className="bg-slate-800">Yok (Genel Kamu)</option>
                        <option value="Çocuklar / Reşit Olmayanlar" className="bg-slate-800">Çocuklar / Küçükler</option>
                        <option value="Gizli Kaynak / İhbarcı" className="bg-slate-800">Gizli Kaynak / İhbarcı</option>
                        <option value="Mağdur / Travma Geçirenler" className="bg-slate-800">Mağdur / Travma</option>
                        <option value="Cezasızlık / Ciddi Suç" className="bg-slate-800">Ağır Suçlama / Masumiyet</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Karar Aciliyeti</label>
                    <div className="relative group">
                      <select
                        value={aciliyet}
                        onChange={(e) => setAciliyet(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Günlük (Birkaç Saat Vakit Var)" className="bg-slate-800">Günlük Haber (Saatler var)</option>
                        <option value="Son Dakika (Saatlerle Yarışıyoruz)" className="bg-slate-800">Son Dakika Aciliyeti</option>
                        <option value="Haftalık (Vakit Geniş), Özel Haber" className="bg-slate-800">Geniş Vakit (Dosya/Özel)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hukuki Risk Boyutu</label>
                    <div className="relative group">
                      <select
                        value={hukukiRisk}
                        onChange={(e) => setHukukiRisk(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Ortalama (Olağan Riskler)" className="bg-slate-800">Ortalama (Olağan Riskler)</option>
                        <option value="Yüksek (Davalar, Tazminat Riski)" className="bg-slate-800">Yüksek (Davalar/Tazminat)</option>
                        <option value="Düşük (Sadece Etik Tartışma)" className="bg-slate-800">Düşük (Sadece Etik Tartışma)</option>
                        <option value="Belirsiz" className="bg-slate-800">Belirsiz / Öngörülemiyor</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Kitle</label>
                    <div className="relative group">
                      <select
                        value={hedefKitle}
                        onChange={(e) => setHedefKitle(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu / Seyirci</option>
                        <option value="Uzmanlar / Akademisyenler" className="bg-slate-800">Uzmanlar / Akademisyenler</option>
                        <option value="Yerel Halk / Topluluk" className="bg-slate-800">Yerel Halk / Belirli Topluluk</option>
                        <option value="Gençler / Çocuklar Ağırlıklı" className="bg-slate-800">Gençler / Çocuklar Ağırlıklı</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Kaynak Türü</label>
                    <div className="relative group">
                      <select
                        value={kaynakTuru}
                        onChange={(e) => setKaynakTuru(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Açık / Resmi Kaynak" className="bg-slate-800">Açık / Resmi ve Doğrulanmış</option>
                        <option value="İsimsiz / Gizli Kaynak" className="bg-slate-800">İsimsiz / Gizli Kaynak</option>
                        <option value="Sosyal Medya / OSINT" className="bg-slate-800">Sosyal Medya (Kitle/OSINT)</option>
                        <option value="Görgü Tanığı" className="bg-slate-800">Sadece Görgü Tanığı</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Görsel Materyal</label>
                    <div className="relative group">
                      <select
                        value={gorselDurumu}
                        onChange={(e) => setGorselDurumu(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Sadece Metin" className="bg-slate-800">Sadece Metin (Görsel Yok)</option>
                        <option value="Sansürsüz Hassas Görsel" className="bg-slate-800">Sansürsüz Hassas Görsel (Şiddet vs.)</option>
                        <option value="Blurlanmış Görsel" className="bg-slate-800">Blurlanmış / Filtrelenmiş</option>
                        <option value="Anonimleştirilmiş Ses/Video" className="bg-slate-800">Anonimleştirilmiş Ses/Video</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Karşı Tarafın Yanıtı</label>
                    <div className="relative group">
                      <select
                        value={karsiTaraf}
                        onChange={(e) => setKarsiTaraf(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3  text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Henüz Sorulmadı" className="bg-slate-800">Henüz İletişim Kurulmadı</option>
                        <option value="Görüşü Alındı ve Eklendi" className="bg-slate-800">Görüşü Alındı ve Eklendi</option>
                        <option value="Yanıt Vermeyi Reddetti" className="bg-slate-800">Yanıt Vermeyi Reddetti</option>
                        <option value="Kendisine Ulaşılamadı" className="bg-slate-800">Kendisine Ulaşılamadı</option>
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
                    disabled={!dilemma.trim() || loading}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Scale className="w-5 h-5" />}
                    {loading ? 'Analiz Ediliyor...' : 'Etik Analizi Başlat'}
                  </button>
                  {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
                </div>
              </div>
            </div>

            {/* Results Component */}
            {result && (
              <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                <div className="flex items-center gap-4 mb-8 shrink-0">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <FileWarning className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Etik Değerlendirme Raporu</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">Uluslararası standartlar çerçevesinde hazırlanan karar desteki.</p>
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

export default EtikKararRehberi;
