import React, { useState } from 'react';
import { Quote, ChevronRight, Loader2, Hash, Copy, MessageSquare, Flame, Sparkles, AlertTriangle, Zap, Target } from 'lucide-react';
import axios from 'axios';

const AlintiOdakliManset = ({ assistantId, appName, onConversationCreated }) => {
  const [statement, setStatement] = useState('');
  const [speakerInfo, setSpeakerInfo] = useState('');
  const [count, setCount] = useState('5');
  const [format, setFormat] = useState('Doğrudan Tırnak İçi Alıntı');
  
  const [tone, setTone] = useState('Dramatik / Sansasyonel');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  
  const [includeItalics, setIncludeItalics] = useState(false);
  const [includeEllipsis, setIncludeEllipsis] = useState(false);
  const [includeShock, setIncludeShock] = useState(false);
  const [includeQuestion, setIncludeQuestion] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!statement.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeItalics) extraInstructions += " En vurucu kelimenin altını çiz veya italik (*kelime*) yapılarak vurgula.\n";
    if (includeEllipsis) extraInstructions += " Cümlenin can alıcı kısmını gizleyerek veya yarım bırakarak üç nokta (...) kullan.\n";
    if (includeShock) extraInstructions += " Açıklamanın en sert ve şok edici kısmını merkeze al, tavizsiz bir dil kullan.\n";
    if (includeQuestion) extraInstructions += " Alıntının hemen sonuna okuyucuyu sorgulatacak bir soru cümlesi ekle.\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir gazeteciyim ve bir kişinin yaptığı açıklamaları manşete taşımak istiyorum. Aşağıdaki ifadeden yola çıkarak çarpıcı manşet alternatifi üret.

Açıklama / Söylenen Söz: "${statement}"
Sözü Söyleyen Kişi / Makam: "${speakerInfo}"

Duygu Tonu: ${tone}
Hedef Kitle: ${targetAudience}
Manşet Format Türü: ${format}
Öneri Sayısı: ${count}

Kurallar:
- Söylenen sözün en dramatik, en tartışmalı, en haber değeri taşıyan püf noktasını yakala.
- Tırnak işareti, iki nokta üst üste veya doğrudan etkili diyalog vurgusunu ustaca kullan.
- Sansasyonel olmaya çalışırken bağlamı tamamen bozma; fakat can alıcı kısımları sivri bir dille öne çıkar.
- Sadece doğrudan başlıkları listele, açıklama veya paragraf yazma.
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

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-yellow-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-amber-900/40 border border-amber-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-amber-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(245,158,11,0.3)] relative group overflow-hidden">
              <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm truncate">
                  Alıntı & Can Alıcı Söz Manşetleri
                </h1>
                <p className="text-xs sm:text-sm font-body text-amber-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Röportaj veya açıklamaların en can alıcı kısımlarını çarpıcı tırnak içi demeç manşetlerine dönüştürün.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/50 to-yellow-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Söylenen Ham Söz, İfade veya Açıklama
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-amber-400 transition-colors pointer-events-none">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    value={statement}
                    onChange={(e) => setStatement(e.target.value)}
                    placeholder="Manşete çekilecek konuşma metnini, açıklama paragrafını veya sözleri buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Sözü Söyleyen (İsteğe Bağlı)
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-3 flex items-center text-slate-500 pointer-events-none">
                      <Hash className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      value={speakerInfo}
                      onChange={(e) => setSpeakerInfo(e.target.value)}
                      placeholder="Örn: Sağlık Bakanı, CEO, Tanığ"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Duygu Tonu</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Dramatik / Sansasyonel" className="bg-slate-800">Dramatik / Sansasyonel</option>
                      <option value="Ağırbaşlı / Resmi" className="bg-slate-800">Ağırbaşlı / Resmi</option>
                      <option value="Provokatif / Tartışmalı" className="bg-slate-800">Provokatif / Tartışmalı</option>
                      <option value="Duygusal / Trajik" className="bg-slate-800">Duygusal / Trajik</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Manşet Formatı</label>
                  <div className="relative group">
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Doğrudan Tırnak İçi Alıntı" className="bg-slate-800">Doğrudan Tırnak İçi</option>
                      <option value="İki Noktalı Söyleyen Vurgusu" className="bg-slate-800">İki Nokta: X kişisi</option>
                      <option value="Dolaylı Meydan Okuyan Alıntı" className="bg-slate-800">Dolaylı Meydan Okuma</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Öneri Sayısı</label>
                  <div className="relative group">
                    <select
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="5" className="bg-slate-800">5 Öneri</option>
                      <option value="10" className="bg-slate-800">10 Öneri</option>
                      <option value="15" className="bg-slate-800">15 Öneri</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Optimizasyonlar</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeItalics(!includeItalics)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeItalics ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${includeItalics ? 'text-indigo-400' : 'text-slate-500'}`} /> İtalik Vurgu
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeEllipsis(!includeEllipsis)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeEllipsis ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <AlertTriangle className={`w-3.5 h-3.5 ${includeEllipsis ? 'text-orange-400' : 'text-slate-500'}`} /> Yarım Bırak (...)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeShock(!includeShock)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeShock ? 'bg-rose-500/10 border-rose-400/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Zap className={`w-3.5 h-3.5 ${includeShock ? 'text-rose-400' : 'text-slate-500'}`} /> Şok Edici Ton
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeQuestion(!includeQuestion)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeQuestion ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Target className={`w-3.5 h-3.5 ${includeQuestion ? 'text-emerald-400' : 'text-slate-500'}`} /> Soruyla Bitiş
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!statement.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Quote className="w-5 h-5" />}
                  {loading ? 'Demeç Manşetleri Üretiliyor...' : 'Demeç Odaklı Manşetleri Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest">Önerilen Demeç Manşetleri</span>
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

export default AlintiOdakliManset;
