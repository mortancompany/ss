import React, { useState } from 'react';
import { Share2, ChevronRight, Loader2, Sparkles, HelpCircle, Copy, BookOpen, UserCircle, BarChart, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';

const SosyalMedyaPr = ({ assistantId, appName, onConversationCreated }) => {
  const [bultenText, setBultenText] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [storyFormat, setStoryFormat] = useState(false);
  const [founderMode, setFounderMode] = useState(false);
  const [dataHighlight, setDataHighlight] = useState(false);
  const [visualBrief, setVisualBrief] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!bultenText.trim() || !companyName.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (storyFormat) extraInstructions += "- Haber metnini düz bir duyuru olmaktan çıkarıp, 'Maceraya nereden başladık, nereye geldik?' tadında ilham verici bir hikayeye dönüştür.\n";
    if (founderMode) extraInstructions += "- Paylaşımları kurumsal bir dille değil, şirketin CEO/kurucusu yazıyormuş gibi birinci ağızdan (Ben/Biz) samimi bir tonda kurgula.\n";
    if (dataHighlight) extraInstructions += "- Başarıları, istatistikleri ve hedefleri metnin içinde kaybetme; dikkat çekici emoji bullet-pointler ile öne çıkar.\n";
    if (visualBrief) extraInstructions += "- Metnin uygun yerlerine [GÖRSEL YÖNLENDİRMESİ: Takım fotoğrafı / Grafik vs.] şeklinde yaratıcı medya tavsiyeleri ekle.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki basın bültenini / şirket duyurusunu sosyal medyada yayınlanmaya hazır, profesyonel kalitede paylaşımlara dönüştür.

Şirket Adı: ${companyName}

Duyuru / Bülten Metni:
${bultenText}

Senden Şunları İstiyorum:
1. "LinkedIn Gönderisi" (Profesyonel, vizyoner, çalışanların ve paydaşların gururla paylaşacağı derinlikte, uygun satır aralıkları, sınırlı sayıda kurumsal emoji ve etkileşim sorusu/CTA barındıran metin).
2. "Twitter/X Tweet Zinciri (Thread)" (Karakter sınırına uygun, birbirini bağlayan çarpıcı 3-4 tweetlik akıcı bir seri).
3. "Kurumsal Web Sitesi & Şirket İçi Duyuru Metni" (Şirket intranetinde veya blogda yayınlanacak, ekibe başarıyı kutlatan motivasyonel kısa bildirim).

Ekstra İsterler:
${extraInstructions}

Her bir paylaşıma uygun popüler ve profesyonel etiketleri (hashtags) eklemeyi unutma.`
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-fuchsia-900/40 border border-fuchsia-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-purple-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.3)] relative group overflow-hidden">
              <Share2 className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Sosyal Medya PR Kiti
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  PR bülteninizi LinkedIn, Twitter/X ve şirket içi portallar için optimize edilmiş profesyonel sosyal paylaşımlara uyarlayın.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-purple-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                  Şirket / Kurum İsmi
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Örn: Meteor Girişimcilik Hub"
                  className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                />
              </div>

              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Sosyal Medyaya Taşınacak Bülten veya Duyuru Metni
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Şirket duyurusunu veya bülten taslağınızı buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="space-y-2 flex-shrink-0">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[42px]">
                  <button
                    type="button"
                    onClick={() => setStoryFormat(!storyFormat)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${storyFormat ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <BookOpen className="w-3 h-3" /> Hikaye Dili
                  </button>
                  <button
                    type="button"
                    onClick={() => setFounderMode(!founderMode)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${founderMode ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <UserCircle className="w-3 h-3" /> Kurucu Ağzı
                  </button>
                  <button
                    type="button"
                    onClick={() => setDataHighlight(!dataHighlight)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${dataHighlight ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <BarChart className="w-3 h-3" /> Veri Odaklı
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisualBrief(!visualBrief)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${visualBrief ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <ImageIcon className="w-3 h-3" /> Görsel Brif
                  </button>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!bultenText.trim() || !companyName.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-4.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Share2 className="w-5 h-5" />}
                  {loading ? 'Duyuru Kampanyası Hazırlanıyor...' : 'Sosyal Medya Paylaşımlarını Oluştur'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-fuchsia-400 uppercase tracking-widest">Sosyal Medya Dağıtım Kiti</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SosyalMedyaPr;
