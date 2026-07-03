import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, Search, Link as LinkIcon, ShieldAlert, Sparkles, Compass, CheckCircle, Globe } from 'lucide-react';
import axios from 'axios';

const HaberKaynagiAnalizi = ({ assistantId, appName, onConversationCreated }) => {
  const [source, setSource] = useState('');
  const [claim, setClaim] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [analysisType, setAnalysisType] = useState('Genel Doğrulama');
  const [confidenceLevel, setConfidenceLevel] = useState('Çok Şüpheli');
  const [targetLanguage, setTargetLanguage] = useState('Türkçe');
  const [suggestOSINT, setSuggestOSINT] = useState(true);
  const [platformContext, setPlatformContext] = useState(false);
  const [factCheckDatabases, setFactCheckDatabases] = useState(false);
  const [metadataCheck, setMetadataCheck] = useState(false);
  const [reverseImage, setReverseImage] = useState(false);
  const [botDetection, setBotDetection] = useState(false);
  const [geolocation, setGeolocation] = useState(false);
  const [discourseAnalysis, setDiscourseAnalysis] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!source.trim() && !claim.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (suggestOSINT) extraInstructions += "- Özellikle bu konuyu teyit etmek için kullanılabilecek Açık Kaynak İstihbaratı (OSINT) araçları, tersine görsel arama veya ağ analizi yöntemlerinden spesifik olarak bahset.\n";
    if (platformContext) extraInstructions += "- İddianın sosyal medyada veya dijital platformlarda yayılma dinamiklerini (bot ağları, algoritmik manipülasyon vb.) göz önünde bulundurarak platform bazlı analiz önerileri ekle.\n";
    if (factCheckDatabases) extraInstructions += "- Uluslararası dezenformasyon teyit siteleri ve veritabanlarında (örneğin Snopes, Reuters Fact Check, teyit.org, Malumatfuruş gibi) benzer iddiaların nasıl sorgulanacağını açıkla.\n";
    if (metadataCheck) extraInstructions += "- Eğer varsa medya unsurlarının (görsel, video, ses) EXIF verileri, fotoğraf analiz yöntemleri ve manipulasyon izlerinin (hata seviyesi analizi vb.) nasıl kontrol edileceğine dair metodoloji öner.\n";
    if (reverseImage) extraInstructions += "- İddiada geçen görsel/videolar için tersine arama (Google Lens, Yandex, TinEye) tekniklerini açıkla.\n";
    if (botDetection) extraInstructions += "- Kaynağın veya yayılım ağının inorganik davranışlarını tespit edebilecek bot/trol analiz araçlarını (Botometer vb.) öner.\n";
    if (geolocation) extraInstructions += "- Açık kaynaklardan coğrafi konum analizi (Geolocation) ve mekan doğrulama için stratejiler belirt.\n";
    if (discourseAnalysis) extraInstructions += "- Siyasi veya sosyal manipülasyon riskine karşı bağlamdan koparma ve söylem analizi (Framing) taktiklerini değerlendir.\n";

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Kaynak: ${(source || claim).substring(0, 20)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Ben bir gazeteciyim ve bir haber kaynağını veya iddiayı incelemek istiyorum.
Analiz Türü: ${analysisType}
Şüphe Derecesi: ${confidenceLevel}
Hedef Dil: ${targetLanguage}

İncelenecek İddia/Olay: "${claim}"
Kaynak/Kurum/Kişi: "${source}"
${evidenceUrl.trim() ? `Referans Linkler/Kanıt URL: "${evidenceUrl}"\n` : ''}

Bana şu konularda kapsamlı bir analiz yap:
1. Bu iddianın genel geçerliliği veya benzeri olaylardaki tarihsel tutarlılığı.
2. Eğer biliniyorsa bu tür kaynakların/iddiaların olası manipülasyon riskleri.
3. Haberi teyit etmek için çapraz doğrulama yöntemleri.
4. Haberi yazarken dikkat etmem gereken yasal ve etik sınırlar.
${extraInstructions}

Lütfen çıktıyı doğrudan markdown formatında ve okunabilir şekilde (H2, H3 alt başlıkları kullanarak) ver.`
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
              <Search className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Kaynak ve İddia Analizi
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Şüpheli iddiaları doğrulayın ve açık kaynak teyit stratejileri edinin.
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
                  İncelenecek İddia veya Olay
                </label>
                <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <textarea
                      value={claim}
                      onChange={(e) => setClaim(e.target.value)}
                      placeholder="Örnek: Bir politikacının X şirketinden rüşvet aldığı iddiası veya yabancı bir kaynağın paylaştığı manipülatif fotoğraf..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                    />
                  </div>
                </div>

                {/* Dropdowns Multi-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap truncate block" title="İddiayı Ortaya Atan Kaynak (İsteğe Bağlı)">İddiayı Ortaya Atan Kaynak (İsteğe Bağlı)</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                        <Globe className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        placeholder="Örnek: Sosyal medya, yerel basın vb."
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap truncate block" title="Kanıt / Referans Bağlantı (İsteğe Bağlı)">Kanıt / Referans Bağlantı (İsteğe Bağlı)</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                        <LinkIcon className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={evidenceUrl}
                        onChange={(e) => setEvidenceUrl(e.target.value)}
                        placeholder="Örnek: https://twitter.com/status/..."
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Analiz Türü</label>
                    <div className="relative group">
                      <select
                        value={analysisType}
                        onChange={(e) => setAnalysisType(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Genel Doğrulama" className="bg-slate-800">Genel Doğrulama</option>
                        <option value="Manipülasyon Tespiti" className="bg-slate-800">Manipülasyon Tespiti</option>
                        <option value="Derin Sahte (Deepfake) Analizi" className="bg-slate-800">Derin Sahte (Deepfake) Analizi</option>
                        <option value="Tarihsel Bağlam Testi" className="bg-slate-800">Tarihsel Bağlam Testi</option>
                        <option value="Finansal Manipülasyon Analizi" className="bg-slate-800">Finansal Manipülasyon Analizi</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Şüphe Derecesi / Seviyesi</label>
                    <div className="relative group">
                      <select
                        value={confidenceLevel}
                        onChange={(e) => setConfidenceLevel(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Çok Şüpheli" className="bg-slate-800">Çok Şüpheli (Ciddi Risk)</option>
                        <option value="Şüpheli" className="bg-slate-800">Şüpheli (Doğrulanmamış)</option>
                        <option value="Nötr" className="bg-slate-800">Nötr (Merak Edilen Konu)</option>
                        <option value="Kısmen Güvenilir" className="bg-slate-800">Kısmen Güvenilir (Açıklama Bekliyor)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Dil</label>
                    <div className="relative group">
                      <select
                        value={targetLanguage}
                        onChange={(e) => setTargetLanguage(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Türkçe" className="bg-slate-800">Türkçe</option>
                        <option value="İngilizce (English)" className="bg-slate-800">İngilizce (English)</option>
                        <option value="Almanca (Deutsch)" className="bg-slate-800">Almanca (Deutsch)</option>
                        <option value="Fransızca (Français)" className="bg-slate-800">Fransızca (Français)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional criteria selection */}
                <div className="space-y-2 pt-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Analiz Opsiyonları</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSuggestOSINT(!suggestOSINT)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${suggestOSINT ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${suggestOSINT ? 'text-blue-400' : 'text-slate-500'}`} /> OSINT Öner
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlatformContext(!platformContext)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${platformContext ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Globe className={`w-3.5 h-3.5 ${platformContext ? 'text-indigo-400' : 'text-slate-500'}`} /> Ağ Bağlamı
                    </button>
                    <button
                      type="button"
                      onClick={() => setFactCheckDatabases(!factCheckDatabases)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${factCheckDatabases ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${factCheckDatabases ? 'text-amber-400' : 'text-slate-500'}`} /> Teyit Veritabanları
                    </button>
                    <button
                      type="button"
                      onClick={() => setMetadataCheck(!metadataCheck)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${metadataCheck ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${metadataCheck ? 'text-emerald-400' : 'text-slate-500'}`} /> EXIF / Metadata
                    </button>
                    <button
                      type="button"
                      onClick={() => setReverseImage(!reverseImage)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${reverseImage ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${reverseImage ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Ters Görsel
                    </button>
                    <button
                      type="button"
                      onClick={() => setBotDetection(!botDetection)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${botDetection ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Target className={`w-3.5 h-3.5 ${botDetection ? 'text-orange-400' : 'text-slate-500'}`} /> Bot Tespiti
                    </button>
                    <button
                      type="button"
                      onClick={() => setGeolocation(!geolocation)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${geolocation ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Compass className={`w-3.5 h-3.5 ${geolocation ? 'text-cyan-400' : 'text-slate-500'}`} /> Açık Konum
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiscourseAnalysis(!discourseAnalysis)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${discourseAnalysis ? 'bg-rose-500/10 border-rose-400/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                    >
                      <Zap className={`w-3.5 h-3.5 ${discourseAnalysis ? 'text-rose-400' : 'text-slate-500'}`} /> Söylem
                    </button>
                  </div>
                </div>

                {/* Submit button at the very bottom */}
                <div className="pt-4">
                  <button
                    onClick={handleGenerate}
                    disabled={(!source.trim() && !claim.trim()) || loading}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                    {loading ? 'Analiz Stratejisi Oluşturuluyor...' : 'Teyit Stratejisi İste'}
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
                    <ShieldAlert className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Araştırma ve Teyit Yol Haritası</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">Giretiğiniz veriler ışığında hazırlanmış doğrulama adımları.</p>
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

export default HaberKaynagiAnalizi;
