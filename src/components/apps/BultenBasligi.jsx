import React, { useState } from 'react';
import { Heading, ChevronRight, Loader2, Sparkles, HelpCircle, Copy, Heart, Hash, Scissors, SplitSquareVertical } from 'lucide-react';
import axios from 'axios';

const BultenBasligi = ({ assistantId, appName, onConversationCreated }) => {
  const [bultenText, setBultenText] = useState('');
  const [targetMedia, setTargetMedia] = useState('Teknoloji & İş Dünyası');
  const [emotionFocus, setEmotionFocus] = useState(false);
  const [dataDriven, setDataDriven] = useState(false);
  const [shortPunchy, setShortPunchy] = useState(false);
  const [abTestFormat, setAbTestFormat] = useState(false);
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
    if (emotionFocus) extraInstructions += "- Başlıkların bazılarında okuyucuda merak, heyecan, şaşkınlık veya gurur gibi güçlü duygusal tetikleyiciler kullan.\n";
    if (dataDriven) extraInstructions += "- Mümkün olan tüm başlıklara bültendeki veri, yüzde veya sayısal istatistikleri dahil et.\n";
    if (shortPunchy) extraInstructions += "- E-posta ve mobil okuma için başlıkları olabildiğince kısa, net ve vurucu tut (maksimum 4-6 kelime).\n";
    if (abTestFormat) extraInstructions += "- Başlık setlerini 'A/B Testi' yapacak pazarlama ekipleri için tezat yaklaşımlarla (ör: rasyonel ton vs duygusal ton) sun.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Sana verilen basın bülteni veya haber taslağı için; gazetecilerin e-posta kutusunda dikkatini çekecek, açılma ve yayınlanma ihtimalini en üst düzeye çıkaracak başlık ve konu alternatifleri oluştur.

Hedef Medya / Sektör: ${targetMedia}

Ekstra İsterler:
${extraInstructions}

Bülten Metni / Özeti:
${bultenText}

Çıktıda Şunları Sun:
1. "Resmi Bülten Başlığı" (Bültenin en üstünde yer alacak, 5 adet alternatif)
2. "Gazeteci E-Posta Konu Başlığı" (Gazeteciye atılacak pitch mailinin subject satırı için, 5 adet merak uyandırıcı alternatif)
3. "Arama Motoru Uyumlu (SEO) Bülten Başlığı" (Web sitelerinde yayınlandığında yüksek index alması için, 3 adet alternatif)

Tüm başlıkların habercilik kurallarına uygun, saygın, merak uyandıran ve sektörel jargona yakışan kalitede olmasını sağla.`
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
              <Heading className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  PR Başlık & Konu Optimize Et
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  E-posta kutularında kaybolmayan, bülteninizin okunma ve haberleşme oranını ikiye katlayan çarpıcı başlıklar.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-purple-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="grid grid-cols-1 gap-3">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                    Hedef Medya / Sektör Segmenti
                  </label>
                  <div className="relative">
                    <select
                      value={targetMedia}
                      onChange={(e) => setTargetMedia(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Teknoloji & İş Dünyası" className="bg-slate-800">Teknoloji, Ekonomi & İş Dünyası</option>
                      <option value="Kültür & Sanat" className="bg-slate-800">Kültür, Sanat & Yaşam</option>
                      <option value="Genel Ulusal Medya" className="bg-slate-800">Ulusal Popüler Basın / Gazeteler</option>
                      <option value="Sektörel / Niş B2B Medya" className="bg-slate-800">Sektörel Dergiler & B2B Portalları</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Bülten Metni veya Haber Detayı
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Başlıklar üretilecek basın bültenini veya ana noktaları buraya yazın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="space-y-2 flex-shrink-0">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Opsiyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 h-[42px]">
                  <button
                    type="button"
                    onClick={() => setEmotionFocus(!emotionFocus)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${emotionFocus ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Heart className="w-3 h-3" /> Duygu Odaklı
                  </button>
                  <button
                    type="button"
                    onClick={() => setDataDriven(!dataDriven)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${dataDriven ? 'bg-cyan-500/10 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Hash className="w-3 h-3" /> Veri İçeren
                  </button>
                  <button
                    type="button"
                    onClick={() => setShortPunchy(!shortPunchy)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${shortPunchy ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Scissors className="w-3 h-3" /> Kısa & Vurucu
                  </button>
                  <button
                    type="button"
                    onClick={() => setAbTestFormat(!abTestFormat)}
                    className={`flex items-center justify-center gap-1.5 px-1 py-1 rounded-xl border text-[10px] font-semibold transition-all ${abTestFormat ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <SplitSquareVertical className="w-3 h-3" /> A/B Testi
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
                  {loading ? 'Başlıklar Optimize Ediliyor...' : 'Alternatif Başlıkları Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-fuchsia-400 uppercase tracking-widest">Önerilen Başlık Kombinasyonları</span>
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

export default BultenBasligi;
