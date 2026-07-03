import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, Sparkles, Type, Wand2, Hash, CheckCircle, Globe } from 'lucide-react';
import axios from 'axios';

const HaberDiliGelistirici = ({ assistantId, appName, onConversationCreated }) => {
  const [text, setText] = useState('');
  const [tone, setTone] = useState('Çarpıcı ve Dikkat Çekici');
  const [style, setStyle] = useState('Modern Gazetecilik');
  const [hedefKitle, setHedefKitle] = useState('Genel Okuyucu');
  const [uzunluk, setUzunluk] = useState('Aynı Uzunlukta Kalsın');
  const [creativity, setCreativity] = useState('Dengeli');
  const [targetLanguage, setTargetLanguage] = useState('Türkçe');
  const [keywords, setKeywords] = useState('');
  const [grammarCheck, setGrammarCheck] = useState(true);
  const [seoOptimize, setSeoOptimize] = useState(false);
  const [addSubheadings, setSubheadings] = useState(false);
  const [extractSummary, setExtractSummary] = useState(false);
  const [generateSocialPost, setGenerateSocialPost] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let promptInfo = `Şu haberi veya paragrafı "${tone}" bir tonda ve "${style}" bir üslupla, hedef kitlesi "${hedefKitle}" olacak şekilde ve "${uzunluk}" formatında yeniden yazar mısın?\n`;
    promptInfo += `Hedef Dil: ${targetLanguage}\n`;
    promptInfo += `Yaratıcılık Seviyesi: ${creativity} (Sadık Kal: Metne olabildiğince sadık kalarak sadece düzeltir; Dengeli: Metni akıcılaştırır ve geliştirir; Yüksek: Metni yaratıcı bir şekilde yeniden yazar/kurgular).\n`;
    
    if (grammarCheck) promptInfo += "- Dil bilgisi, yazım ve imla kurallarına eksiksiz uy ve profesyonel kalitede bir çıktı üret.\n";
    if (seoOptimize) promptInfo += "- Metni arama motorlarında (SEO) daha üst sıralarda okutacak şekilde optimize et (uygun yerlerde anahtar kelime dağılımı, arama niyetine uygunluk vb).\n";
    if (addSubheadings) promptInfo += "- Geliştirilen metne mantıksal geçişleri sağlayan, çarpıcı ve profesyonel alt başlıklar (H2, H3 formatında) ekle.\n";
    if (extractSummary) promptInfo += "- Metnin sonuna '📌 ÖZET BİLGİ KARTI' başlığı altında 2-3 maddelik çok kısa bir özet ekle.\n";
    if (generateSocialPost) promptInfo += "- En sona '📱 SOSYAL MEDYA PAYLAŞIMI' başlığı altında, metni sosyal medyada (X/LinkedIn vb.) paylaşmak için uygun birer cümlelik, hashtag'li ve emojili alternatif taslaklar ekle.\n";
    if (keywords.trim()) promptInfo += `- İçerikte özellikle şu odak kelimeleri/etiketleri kullanmaya özen göster: ${keywords}\n`;

    promptInfo += `\nLütfen çıktıyı sadece geliştirilen yeni metin (ve varsa talep edilen alt başlık, özet ve sosyal medya paylaşımları) olacak şekilde doğrudan markdown formatında ver. Ek açıklamalar veya 'İşte metin:' gibi kelimeler yazma.`;

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Dil: ${text.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `${promptInfo}\n\nİşte metin: \n\n${text}`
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
              <Wand2 className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Yazı Dili Geliştirici
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Medyadaki taslak metinlerinizi daha akıcı ve çarpıcı hale getirin.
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
                  Taslak Metin
                </label>
                <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                      <Type className="w-5 h-5" />
                    </div>
                    <textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Yeniden yazılmasını istediğiniz metni buraya yapıştırın..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                    />
                  </div>
                </div>

                {/* Dropdowns Multi-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Metin Tonu</label>
                    <div className="relative group">
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Çarpıcı ve Dikkat Çekici" className="bg-slate-800">Çarpıcı ve Dikkat Çekici</option>
                        <option value="Resmi ve Ciddi" className="bg-slate-800">Resmi ve Ciddi</option>
                        <option value="Edebi ve Derinlikli" className="bg-slate-800">Edebi ve Derinlikli</option>
                        <option value="Sade ve Akıcı" className="bg-slate-800">Sade ve Akıcı</option>
                        <option value="Empatik ve Duygusal" className="bg-slate-800">Empatik ve Duygusal</option>
                        <option value="İkna Edici ve Satış Odaklı" className="bg-slate-800">İkna Edici ve Satış Odaklı</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Yazı Tarzı</label>
                    <div className="relative group">
                      <select
                        value={style}
                        onChange={(e) => setStyle(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Modern Gazetecilik Merkezi" className="bg-slate-800">Modern Gazetecilik Merkezi</option>
                        <option value="Geleneksel Ajans Dili" className="bg-slate-800">Geleneksel Ajans Dili</option>
                        <option value="Hikayeleştirme (Storytelling)" className="bg-slate-800">Hikayeleştirme (Storytelling)</option>
                        <option value="Analitik ve Soğukkanlı" className="bg-slate-800">Analitik ve Soğukkanlı</option>
                        <option value="Dikkat Çekici (Magazin/Sosyal)" className="bg-slate-800">Dikkat Çekici (Magazin/Sosyal)</option>
                        <option value="Köşe Yazısı Formatı" className="bg-slate-800">Köşe Yazısı Formatı</option>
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
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu / Kitleler</option>
                        <option value="Uzmanlar / Akademisyenler" className="bg-slate-800">Uzmanlar / Sektör Profesyonelleri</option>
                        <option value="Gençler / Z Kuşağı" className="bg-slate-800">Gençler / Z Kuşağı</option>
                        <option value="Çocuklar" className="bg-slate-800">Çocuklar (Basit Dille)</option>
                        <option value="Sosyal Medya Takipçileri" className="bg-slate-800">Sosyal Medya Takipçileri</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Uzunluk / Format</label>
                    <div className="relative group">
                      <select
                        value={uzunluk}
                        onChange={(e) => setUzunluk(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Aynı Uzunlukta Kalsın" className="bg-slate-800">Aynı Uzunlukta Kalsın</option>
                        <option value="Daha Kısa / Özet" className="bg-slate-800">Daha Kısa / Özet Haline Getir</option>
                        <option value="Daha Uzun / Detaylandır" className="bg-slate-800">Daha Uzun / Detaylandır</option>
                        <option value="Sosyal Medya Flood / Zincir" className="bg-slate-800">Sosyal Medya (Flood / Zincir)</option>
                        <option value="Madde Madde Özet" className="bg-slate-800">Madde Madde Paragraflanmış</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Yaratıcılık Seviyesi</label>
                    <div className="relative group">
                      <select
                        value={creativity}
                        onChange={(e) => setCreativity(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Sadık Kal" className="bg-slate-800">Sadık Kal (Sadece Düzelt)</option>
                        <option value="Dengeli" className="bg-slate-800">Dengeli (Akıcılaştır)</option>
                        <option value="Yüksek Seviye" className="bg-slate-800">Yüksek Seviye (Kreatif Yeniden Kurgu)</option>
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
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="Türkçe" className="bg-slate-800">Türkçe</option>
                        <option value="İngilizce (English)" className="bg-slate-800">İngilizce (English)</option>
                        <option value="Almanca (Deutsch)" className="bg-slate-800">Almanca (Deutsch)</option>
                        <option value="Fransızca (Français)" className="bg-slate-800">Fransızca (Français)</option>
                        <option value="İspanyolca (Español)" className="bg-slate-800">İspanyolca (Español)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional controls and tags */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  <div className="md:col-span-1 space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Odak Kelimeler / Etiketler (Opsiyonel)</label>
                    <div className="relative group">
                      <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                        <Hash className="w-4 h-4" />
                      </div>
                      <input
                        value={keywords}
                        onChange={(e) => setKeywords(e.target.value)}
                        placeholder="Örn: yapay zeka, değişim, anket..."
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Geliştirmeler</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      <button
                        type="button"
                        onClick={() => setGrammarCheck(!grammarCheck)}
                        className={`flex items-center justify-center gap-1 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${grammarCheck ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <CheckCircle className={`w-3.5 h-3.5 ${grammarCheck ? 'text-blue-400' : 'text-slate-500'}`} /> İmla
                      </button>
                      <button
                        type="button"
                        onClick={() => setSeoOptimize(!seoOptimize)}
                        className={`flex items-center justify-center gap-1 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${seoOptimize ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <Globe className={`w-3.5 h-3.5 ${seoOptimize ? 'text-indigo-400' : 'text-slate-500'}`} /> SEO
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubheadings(!addSubheadings)}
                        className={`flex items-center justify-center gap-1 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${addSubheadings ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <CheckCircle className={`w-3.5 h-3.5 ${addSubheadings ? 'text-emerald-400' : 'text-slate-500'}`} /> Başlıklar
                      </button>
                      <button
                        type="button"
                        onClick={() => setExtractSummary(!extractSummary)}
                        className={`flex items-center justify-center gap-1 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${extractSummary ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <CheckCircle className={`w-3.5 h-3.5 ${extractSummary ? 'text-amber-400' : 'text-slate-500'}`} /> Özet
                      </button>
                      <button
                        type="button"
                        onClick={() => setGenerateSocialPost(!generateSocialPost)}
                        className={`col-span-2 sm:col-span-1 flex items-center justify-center gap-1 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${generateSocialPost ? 'bg-fuchsia-500/10 border-fuchsia-400/50 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                      >
                        <Sparkles className={`w-3.5 h-3.5 ${generateSocialPost ? 'text-fuchsia-400' : 'text-slate-500'}`} /> Sosyal
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit button properly positioned at the bottom of the card list */}
                <div className="pt-4">
                  <button
                    onClick={handleGenerate}
                    disabled={!text.trim() || loading}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    {loading ? 'Metin Güzelleştiriliyor...' : 'Metni İyileştir'}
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
                    <Type className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Geliştirilmiş Metin</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">İstediğiniz ton ve tarzda yeniden kaleme alındı.</p>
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

export default HaberDiliGelistirici;
