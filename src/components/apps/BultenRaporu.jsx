import React, { useState } from 'react';
import { FileBarChart2, ChevronRight, Loader2, Sparkles, FolderKanban, Users, Compass, Copy, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BultenRaporu = ({ assistantId, appName, onConversationCreated }) => {
  const [bultenText, setBultenText] = useState('');
  const [category, setCategory] = useState('Girişimcilik / Teknoloji (Startup)');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu & Sektör Profesyonelleri');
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
        message: `Aşağıda konusu veya taslak metni girilmiş olan basın bülteninin otomatik PR ve Medya Hazırlık Raporunu (Otomatik Bülten Raporu) oluştur. Stratejik olarak iyileştirme analizleri ve editöryal bir içgörü sun.

Bülten Metni / Özeti:
"${bultenText}"

Sektör / Kategori: ${category}
Hedef Kitle Profili: ${targetAudience}

Lütfen bu veriler doğrultusunda şu alt başlıklarla profesyonel bir "Otomatik Basın Bülteni Hazırlık ve Etki Raporu" oluştur:
1. 📈 **BÜLTEN MEDYA SKORLAMASI (PR READINESS SCORE)**: Bültenin genel yapısını, 5N1K uyumluluğunu, başlık dikkat çekiciliğini ve medya standartlarına uygunluğunu 100 üzerinden puanla (Teknik, Editöryal ve İlgi Çekicilik açılarından ayrı ayrı kırılım yap).
2. ⚠️ **KRİTİK İYİLEŞTİRME VE DÜZELTME NOKTALARI**: Metindeki jargon ağırlığı, reklam kokan ifadeler, eksik 5N1K yanıtları veya akıcılığı bozan paragrafları tespit edip somut değişiklik önerileri sun.
3. 🔍 **SEO VE METADATA ÖNERİLERİ**: Haber sitelerinde ve arama motorlarında öne çıkması için odak anahtar kelimeleri belirle ve bülten için ideal bir SEO Başlığı (Meta Title) ile Meta Açıklaması (Meta Description) yaz.
4. 🚀 **EDİTÖRLERİN GÖZÜNDEN ALICI DEĞERLENDİRMESİ**: Bu bülteni e-posta kutusunda görecek bir haber editörünün bunu doğrudan reddetme riskini (Spam/Reklam hissi) ve kabul etme motivasyonunu objektif analiz et.
5. 💡 **EKLENMESİ GEREKEN VERİ, GRAFİK VE ALINTI ÖNERİLERİ**: Bültenin inandırıcılığını artırmak için hangi araştırma verilerinin eklenmesi gerektiğini, hangi şirket yöneticisinden nasıl bir alıntı (quote) formüle edilmesi gerektiğini pratik taslaklarla sun.`
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);

      setResult(res.data.assistant_message?.content || 'Rapor üretilemedi.');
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-sky-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-fuchsia-900/30 border border-fuchsia-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.25)] relative group overflow-hidden">
              <FileBarChart2 className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Otomatik Bülten Raporu
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Basın bülteninizin yayınlanma gücünü ölçün, 5N1K hatalarını tespit edin ve 360-derece performans analiziyle etkiyi artırın.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-indigo-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Bülten Konusu, Taslağı Veya Tam Metni
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <Compass className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Performans analizi ve iyileştirme raporu oluşturulacak bülten metnini veya taslak detayları girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 flex flex-col">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Sektör / Kategori
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 pointer-events-none">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Girişimcilik / Teknoloji (Startup)" className="bg-slate-800">Girişimcilik / Teknoloji</option>
                      <option value="Yatırım / Ekonomi / Finans" className="bg-slate-800">Ekonomi / Finans</option>
                      <option value="Sağlık / Bilim / Medikal" className="bg-slate-800">Sağlık / Bilim</option>
                      <option value="Kültür / Sanat / Turizm" className="bg-slate-800">Kültür / Sanat</option>
                      <option value="Eğitim / Sosyal Sorumluluk" className="bg-slate-800">Eğitim / Sosyal Sorumluluk</option>
                      <option value="Gayrimenkul / İnşaat / Sanayi" className="bg-slate-800">Gayrimenkul / Sanayi</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Hedef Kitle Profili
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 pointer-events-none">
                      <Users className="w-4 h-4" />
                    </div>
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-5 py-3 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu & Sektör Profesyonelleri" className="bg-slate-800">Genel Okuyucu ve Profesyoneller</option>
                      <option value="Yatırımcılar & İş Dünyası (B2B Focus)" className="bg-slate-800">Yatırımcılar ve İş Dünyası (B2B)</option>
                      <option value="Tüketici Odaklı (B2C / Son Kullanıcı)" className="bg-slate-800">Tüketici Odaklı (B2C)</option>
                      <option value="Niş Uzmanlık / Akademik Çevreler" className="bg-slate-800">Akademik veya Niş Çevreler</option>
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
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileBarChart2 className="w-5 h-5" />}
                  {loading ? 'Bülten Yapay Zekayla Analiz Ediliyor...' : 'Otomatik Bülten Raporunu Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-fuchsia-500"></div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-fuchsia-500/10 flex items-center justify-center">
                    <FileBarChart2 className="w-6 h-6 text-fuchsia-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Otomatik Basın Bülteni Raporu</h3>
                    <p className="text-sm text-slate-400 font-body mt-0.5">Analitik puanlama, düzeltilmesi gereken kritik kısımlar ve SEO optimizasyon planı.</p>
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
              <div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-fuchsia whitespace-pre-wrap leading-relaxed">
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

export default BultenRaporu;
