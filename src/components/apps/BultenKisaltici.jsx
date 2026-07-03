import React, { useState } from 'react';
import { Maximize2, ChevronRight, Loader2, Sparkles, HelpCircle, Copy, List, Twitter, Quote, Baby } from 'lucide-react';
import axios from 'axios';

const BultenKisaltici = ({ assistantId, appName, onConversationCreated }) => {
  const [bultenText, setBultenText] = useState('');
  const [bulletFormat, setBulletFormat] = useState(false);
  const [tweetSize, setTweetSize] = useState(false);
  const [quotableFormat, setQuotableFormat] = useState(false);
  const [laymanTerms, setLaymanTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!bultenText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (bulletFormat) extraInstructions += "- Özeti düz metin veya paragraf yerine, çok çarpıcı 5-6 maddelik kısa bir liste halinde ver.\n";
    if (tweetSize) extraInstructions += "- Asansör cümlesini bir X (Twitter) gönderisi boyutunda ve paylaşmaya hazır (gerekirse popüler etiketlerle) şekilde formatla.\n";
    if (quotableFormat) extraInstructions += "- Yöneticinin basına verebileceği tek cümlelik, manşete çekilmeye uygun, vurucu ve çarpıcı bir 'basın demeci (quote)' alternatifi ekle.\n";
    if (laymanTerms) extraInstructions += "- Uzmanlık gerektiren jargon ve teknik kelimeleri tamamen ayıklayarak halkın veya çocukların bile anlayabileceği kadar basit bir dil kullan.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Sana verilen uzun veya detaylı basın bültenini, hızlı okunabilir pitch kiti formlarına dönüştür.

Ekstra Opsiyonlar:
${extraInstructions}

Bülten Metni:
${bultenText}

Senden Şunları İstiyorum:
1. "Asansör Cümlesi (Elevator Pitch)" - Tüm bülteni tek bir çarpıcı, merak uyandırıcı, aksiyon odaklı cümlede topla (max 25 kelime).
2. "3 Kritik Nokta (Key Takeaways)" - Haberin gazeteciler tarafından bilinmesi gereken en önemli 3 verisini veya olgusunu maddeler halinde özetle.
3. "Yönetici Özeti (Executive Summary)" - Bültenin en can alıcı kısımlarını anlatan akıcı tek bir paragraf (max 100 kelime).

Açık, anlaşılır ve haber değerini en üst düzeye çıkaran profesyonel bir üslup kullan.`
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
              <Maximize2 className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
              <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                Asansör Cümlesi & Özet
              </h1>
              <p className="text-[10px] sm:text-xs font-body text-fuchsia-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                Uzun bültenleri tek cümleye, 3 maddeye ve kısa yönetici özetine damıtarak meşgul editörlerin kalbini kazanın.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-purple-500/50"></div>
            <div className="space-y-6 flex-1 flex flex-col">
              
              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Uzun Basın Bülteni Metni
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Özetlemek ve asansör cümleleri üretmek istediğiniz basın bülteni metnini buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="space-y-2 flex-shrink-0">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[42px]">
                  <button
                    type="button"
                    onClick={() => setBulletFormat(!bulletFormat)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${bulletFormat ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <List className="w-3 h-3" /> Madde Formatı
                  </button>
                  <button
                    type="button"
                    onClick={() => setTweetSize(!tweetSize)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${tweetSize ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Twitter className="w-3 h-3" /> Tweet Modu
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuotableFormat(!quotableFormat)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${quotableFormat ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Quote className="w-3 h-3" /> Demeç Ekle
                  </button>
                  <button
                    type="button"
                    onClick={() => setLaymanTerms(!laymanTerms)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${laymanTerms ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Baby className="w-3 h-3" /> Sade Dil
                  </button>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!bultenText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-4.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {loading ? 'Kısaltılıyor ve Süzülüyor...' : 'Asansör Cümlesi ve Özet Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-fuchsia-400 uppercase tracking-widest">Özet ve Pitch Kit Çıktısı</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner flex-1 overflow-y-auto thin-scrollbar">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BultenKisaltici;
