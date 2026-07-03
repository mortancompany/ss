import React, { useState } from 'react';
import { Target, ChevronRight, Loader2, Sparkles, MapPin, Calendar, Compass, Copy } from 'lucide-react';
import axios from 'axios';

const BultenMedyaHedefleme = ({ assistantId, appName, onConversationCreated }) => {
  const [bultenText, setBultenText] = useState('');
  const [targetScope, setTargetScope] = useState('Ulusal (Tüm Türkiye)');
  const [timing, setTiming] = useState('Hafta İçi Sabah (Salı / Çarşamba)');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!bultenText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıda konusu veya taslak metni girilmiş olan basın bültenini medya hedeflemesi ve PR dağıtım planlaması açısından analiz et. Haberin yayınlanma (kupür/yansıma) oranını en üste çekmek üzere stratejik bir "Medya Hedefleme, Desk Seçimi ve Zamanlama Portföyü" kılavuzu oluştur.

Bülten Metni / Özeti:
"${bultenText}"

Dağıtım Kapsamı / Coğrafi Odak: ${targetScope}
Dağıtım / Gönderim Zamanı: ${timing}

Lütfen bu veriler doğrultusunda şu analizleri gerçekleştir ve raporla:
1. 🎯 ÖNCELİKLİ MEDYA MASALARI / DESKLERİ (Örn: Teknoloji Editörü, Ekonomi Servisi, Yaşam Köşesi, B2B Dergiler vb. Bu bültenin doğrudan ulaştırılması gereken en doğru 3-4 medya masasını nedenleriyle birlikte listele)
2. 📰 MEDYA KANAL SEÇKİSİ VE ANALİZİ (Bu bültene en çok can suyu verebilecek ulusal, yerel veya niş mecralar ve gazetelerin hangi sayfaları olduğunu kategorize ederek sun)
3. ⏰ OPTİMAL DAĞITIM STRATEJİSİ VE AMBARGO PLANLAMASI (Bu konunun haftanın hangi günleri, hangi haber döngülerinde (agenda) en çok dikkat çekeceğini ve ambargo (embargoed release) gerekliliğini tartış)
4. 💡 ÖZEL HABER (EXCLUSIVE) VE PITCH AÇILARI (Ulusal veya prestijli bir gazete/yazar için "Özel Haber" teklifi yapılacaksa, konuyu onlara nasıl farklı bir kanca ile 'satabileceğimizi' (pitching) öner)`
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
    } catch (err) {
      setError(err.response?.data?.detail || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      {/* Premium Ambient Background */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-sky-900/30 border border-sky-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-sky-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(56,189,248,0.25)] relative group overflow-hidden">
              <Target className="w-7 h-7 sm:w-8 sm:h-8 text-sky-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Medya Hedefleme & Desk Seçimi
                </h1>
                <p className="text-xs sm:text-sm font-body text-sky-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Haberinizin yansıma şansını artırmak için doğru servis masalarını, hedef gazetecileri ve optimal PR takvimini tasarlayın.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500/50 to-indigo-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Bülten Konusu, Özet veya Haber Tasلاğı
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-sky-400 transition-colors pointer-events-none">
                    <Compass className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Hedeflenecek haber konusunu, ana hatlarını veya basın bülteni dökümünü buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 flex flex-col">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Dağıtım & Coğrafi Kapsam
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 pointer-events-none">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <select
                      value={targetScope}
                      onChange={(e) => setTargetScope(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-3 text-sm text-slate-200 focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Ulusal (Tüm Türkiye)" className="bg-slate-800">Ulusal (Genele Açık Medya)</option>
                      <option value="Yerel Basın & Bölgesel" className="bg-slate-800">Yerel (Şehir & Bölge Odaklı)</option>
                      <option value="Uluslararası / Küresel" className="bg-slate-800">Uluslararası (Global PR)</option>
                      <option value="Sektörel Niş Kapsam" className="bg-slate-800">Sektörel Niş (Sadece B2B / Uzmanlık)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Öngörülen Dağıtım Zamanı
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 pointer-events-none">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <select
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-3 text-sm text-slate-200 focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Hafta İçi Sabah (Salı / Çarşamba)" className="bg-slate-800">Hafta İçi Sabah (Altın PR Zamanı)</option>
                      <option value="Hafta Sonu Özel Haber" className="bg-slate-800">Hafta Sonu (Pazar Özel Sayfası vb.)</option>
                      <option value="Ambargolu Gönderim (İleri Tarihli)" className="bg-slate-800">Ambargolu Dağıtım (Özel Haber Penceresi)</option>
                      <option value="Kriz Anı / Hızlı Dağıtım" className="bg-slate-800">Kriz / Gelişmelere Göre Hızlı Dağıtım</option>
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
                  disabled={!bultenText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Target className="w-5 h-5" />}
                  {loading ? 'Medya Portföyü Çözümleniyor...' : 'Hedef Medya ve Desk Stratejisini Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-sky-500"></div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Stratejik Medya Dağıtım ve Desk Planı</h3>
                    <p className="text-sm text-slate-400 font-body mt-0.5">Editöryal ilgi alanlarına ve dağıtım dinamiklerine göre optimize edilmiş hedeflendirme önerileri.</p>
                  </div>
                </div>
                <button
                  onClick={handleCopy}
                  className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/10 font-semibold"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Metni Kopyaladı' : 'Raporu Kopyala'}
                </button>
              </div>
              <div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-sky whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
              <div className="flex justify-end mt-6 md:hidden">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2.5 rounded-xl border border-white/10 font-semibold w-full justify-center"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Kopyalandı' : 'Raporu Kopyala'}
                </button>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default BultenMedyaHedefleme;
