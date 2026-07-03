import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, Lightbulb, Compass, Sparkles, Hash, Globe, CheckCircle, HelpCircle, FileText, Database, BookOpen } from 'lucide-react';
import axios from 'axios';

const HaberFikriUretici = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [focus, setFocus] = useState('genel');
  const [targetAudience, setTargetAudience] = useState('Ulusal Okuyucu / Ana Akım');
  const [researchMethod, setResearchMethod] = useState('Açık Veri & Resmi Raporlar');
  const [storyTone, setStoryTone] = useState('Büyük Hikaye & Edebi Gazetecilik');
  const [geographicFocus, setGeographicFocus] = useState('Ulusal');
  const [storyFormat, setStoryFormat] = useState('Dosya Haber / İnceleme');
  const [timeliness, setTimeliness] = useState('Sıcak Gündem / Güncel');
  const [suggestHeadlines, setSuggestHeadlines] = useState(true);
  const [includeMultimedia, setIncludeMultimedia] = useState(false);
  const [includeQuestions, setIncludeQuestions] = useState(false);
  const [includeFoiaDraft, setIncludeFoiaDraft] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (suggestHeadlines) extraInstructions += " Her fikir için en az 3 adet dikkat çekici, potansiyel manşet (clickbait olmayan ama merak uyandıran) önerisi de sun.";
    if (includeMultimedia) extraInstructions += " Bu haberin dijitalde veya sosyal medyada nasıl sunulabileceğine dair multimedya, video, infografik veya podcast destekleyici format önerilerini de ekle.";
    if (includeQuestions) extraInstructions += " Her fikir için konunun uzmanlarına, kamu sorumlularına veya muhataplara yöneltilmesi gereken 3 adet can alıcı, sarsıcı soru listesi (Kritik Uzman / Muhatap Soruları) hazırla.";
    if (includeFoiaDraft) extraInstructions += " Bu haber çerçevesinde ilgili resmi kurumlara (örneğin CİMER veya ilgili kurumlar) yapılabilecek bilgi edinme hakkı başvurusu veya resmi soru dilekçesi taslağı/şablonu (FOIA/CİMER taslağı) sun.";

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Fikir: ${topic.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: `Ben bir gazeteciyim ve "${topic}" konu başlığında özel bir dosya haber veya araştırma haberi hazırlamak istiyorum. 
        
Odak Noktası (Kategori): ${focus}
Hedef Kitle: ${targetAudience}
Tercih Edilen Araştırma Metodu / Veri Kaynağı: ${researchMethod}
Anlatım Tarzı ve Tonu: ${storyTone}
Coğrafi Kapsam / Bölge: ${geographicFocus}
Haber Formatı: ${storyFormat}
Güncellik Seviyesi / Zaman: ${timeliness}

Lütfen bana bu konuda daha önce az işlenmiş, dikkat çekici ve derinlemesine araştırılabilecek 5 farklı, çarpıcı haber açısı (angle) veya dosya haber fikri ver. Her fikir için olası haber kaynaklarını ve nasıl bir araştırma stratejisi izlemem gerektiğini kısaca açıkla.
${extraInstructions}`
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
              <Lightbulb className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Özel Haber Fikri Üretici
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Gündemdeki veya ilgi duyduğunuz konulardan özgün özel haber fikirleri üretin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              {/* Textarea Section */}
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  İlgilendiğiniz Konu Başlığı veya Sektör
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                    <Compass className="w-4 h-4" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Örnek: Yapay Zeka Suçları, Yerel Emlak Krizi, Eğitimde Fırsat Eşitsizliği, Yeni Beslenme Trendleri..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              {/* Parameters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {/* Haberin Odak Noktası */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Haberin Odak Noktası
                  </label>
                  <div className="relative group">
                    <select
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="İnsan Hikayesi (Human Interest)" className="bg-slate-800">İnsan Hikayesi</option>
                      <option value="Veri ve Analiz (Veri Gazeteciliği)" className="bg-slate-800">Veri ve Analiz</option>
                      <option value="Soruşturma ve Skandal (Investigative)" className="bg-slate-800">Araştırmacı Gazetecilik</option>
                      <option value="Sistemik Sorunlar (Policy/System)" className="bg-slate-800">Sistemik Sorunlar</option>
                      <option value="Gelecek Vizyonu (Trend/Feature)" className="bg-slate-800">Gelecek ve Trendler</option>
                      <option value="genel" className="bg-slate-800">Genel Perspektif</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Hedef Kitle */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Hedef Kitle
                  </label>
                  <div className="relative group">
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Ulusal Okuyucu / Ana Akım" className="bg-slate-800">Ulusal Okuyucu / Ana Akım</option>
                      <option value="Yerel Halk" className="bg-slate-800">Yerel Halk</option>
                      <option value="Gençler / Z Kuşağı" className="bg-slate-800">Gençler / Z Kuşağı</option>
                      <option value="İş Dünyası / Profesyoneller" className="bg-slate-800">İş Dünyası / Profesyoneller</option>
                      <option value="Politika Karar Vericileri" className="bg-slate-800">Politika Karar Vericileri</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Anlatım Tarzı ve Tonu */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Anlatım Tarzı ve Tonu
                  </label>
                  <div className="relative group">
                    <select
                      value={storyTone}
                      onChange={(e) => setStoryTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Büyük Hikaye & Edebi Gazetecilik" className="bg-slate-800">Büyük Hikaye & Edebi</option>
                      <option value="Keskin & Soruşturmacı Dosya Haber" className="bg-slate-800">Soruşturmacı Dosya</option>
                      <option value="Çözüm Gazeteciliği & Yapıcı" className="bg-slate-800">Çözüm Gazeteciliği</option>
                      <option value="Dramatik & İnsancıl Vurgulu" className="bg-slate-800">Dramatik & İnsancıl</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Coğrafi Kapsam */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Coğrafi Kapsam
                  </label>
                  <div className="relative group">
                    <select
                      value={geographicFocus}
                      onChange={(e) => setGeographicFocus(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Ulusal" className="bg-slate-800">Ulusal (Tüm Ülke)</option>
                      <option value="Bölgesel / Yerel" className="bg-slate-800">Bölgesel / Yerel</option>
                      <option value="Küresel / Uluslararası" className="bg-slate-800">Küresel / Uluslararası</option>
                      <option value="Topluluk Odaklı" className="bg-slate-800">Topluluk Odaklı</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Haber Formatı */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Haber Formatı
                  </label>
                  <div className="relative group">
                    <select
                      value={storyFormat}
                      onChange={(e) => setStoryFormat(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Dosya Haber / İnceleme" className="bg-slate-800">Dosya Haber / İnceleme</option>
                      <option value="Araştırma Serisi" className="bg-slate-800">Araştırma Serisi</option>
                      <option value="Söyleşi / Portre" className="bg-slate-800">Söyleşi / Portre</option>
                      <option value="Multimedya / İnteraktif" className="bg-slate-800">Multimedya / İnteraktif</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Güncellik Seviyesi */}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Güncellik Seviyesi / Zaman
                  </label>
                  <div className="relative group">
                    <select
                      value={timeliness}
                      onChange={(e) => setTimeliness(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sıcak Gündem / Güncel" className="bg-slate-800">Sıcak Gündem / Güncel</option>
                      <option value="Zamansız / Evergreen" className="bg-slate-800">Zamansız / Evergreen</option>
                      <option value="Yaklaşan Trend" className="bg-slate-800">Yaklaşan Trend</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Araştırma Metodu / Veri Kaynağı - "tek satırda olsun" col-span-full */}
                <div className="col-span-1 md:col-span-2 lg:col-span-3 space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    Araştırma Metodu / Veri Kaynağı
                  </label>
                  <div className="relative group">
                    <select
                      value={researchMethod}
                      onChange={(e) => setResearchMethod(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Açık Veri & Resmi Raporlar" className="bg-slate-800">Açık Veri & Raporlar</option>
                      <option value="Saha Görüşmeleri & Canlı Tanıklar" className="bg-slate-800">Saha Görüşmeleri & Tanıklar</option>
                      <option value="Akademik Çalışmalar & Uzman Görüşleri" className="bg-slate-800">Akademik Çalışmalar</option>
                      <option value="Gizli Belgeler / Sızıntı & İhbarlar" className="bg-slate-800">Sızıntı & İhbarlar</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1 flex flex-col">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">Ekstra Geliştirmeler</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setSuggestHeadlines(!suggestHeadlines)}
                    className={`flex items-center justify-center gap-1 px-1 py-1.5 rounded-xl border text-[10px] font-semibold transition-all ${suggestHeadlines ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Hash className={`w-3 h-3 ${suggestHeadlines ? 'text-blue-400' : 'text-slate-500'}`} /> Manşet Önerileri
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeMultimedia(!includeMultimedia)}
                    className={`flex items-center justify-center gap-1 px-1 py-1.5 rounded-xl border text-[10px] font-semibold transition-all ${includeMultimedia ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Globe className={`w-3 h-3 ${includeMultimedia ? 'text-indigo-400' : 'text-slate-500'}`} /> Multimedya
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeQuestions(!includeQuestions)}
                    className={`flex items-center justify-center gap-1 px-1 py-1.5 rounded-xl border text-[10px] font-semibold transition-all ${includeQuestions ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <HelpCircle className={`w-3 h-3 ${includeQuestions ? 'text-blue-400' : 'text-slate-500'}`} /> Kritik Sorular
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeFoiaDraft(!includeFoiaDraft)}
                    className={`flex items-center justify-center gap-1 px-1 py-1.5 rounded-xl border text-[10px] font-semibold transition-all ${includeFoiaDraft ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <FileText className={`w-3 h-3 ${includeFoiaDraft ? 'text-indigo-400' : 'text-slate-500'}`} /> CİMER Şablonu
                  </button>
                </div>
              </div>

                <div className="pt-4 mt-auto">
                  <button
                    onClick={handleGenerate}
                    disabled={!topic.trim() || loading}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
                    {loading ? 'Fikirler Üretiliyor...' : 'Özel Haber Açıları İste'}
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
                    <Lightbulb className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Üretilen Dosya Haber Fikirleri</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">Belirttiğiniz kritere göre hazırlanmış benzersiz fikirler.</p>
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

export default HaberFikriUretici;
