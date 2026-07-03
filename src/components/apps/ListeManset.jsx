import React, { useState } from 'react';
import { List, ChevronRight, Loader2, Hash, Copy, Target, Activity, Zap, HelpCircle } from 'lucide-react';
import axios from 'axios';

const ListeManset = ({ assistantId, appName, onConversationCreated }) => {
  const [text, setText] = useState('');
  const [count, setCount] = useState('5');
  const [emotion, setEmotion] = useState('Pragmatik / Fayda Odaklı');
  const [targetAudience, setTargetAudience] = useState('Genel Okuyucu');
  const [listType, setListType] = useState('Sayısal Liste (Örn: 5 Madde)');
  
  const [includeQuestion, setIncludeQuestion] = useState(false);
  const [includeContrast, setIncludeContrast] = useState(false);
  const [includeAction, setIncludeAction] = useState(false);
  const [includeCuriosity, setIncludeCuriosity] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let extraInstructions = "";
    if (includeQuestion) extraInstructions += " Liste başlığı sonunda veya başında tartışma açacak bir soru olsun ('Peki neden?').\n";
    if (includeContrast) extraInstructions += " İki zıt fikri veya nesneyi barındıran karşılaştırmalı ('vs') bir liste yap.\n";
    if (includeAction) extraInstructions += " Okuyucuyu hemen o listeyi okuyarak harekete geçmeye teşvik et (Örn: 'Hemen yapmanız gereken').\n";
    if (includeCuriosity) extraInstructions += " Listenin maddelerinden birini sır gibi gizle (Örn: '3. madde sizi şaşırtacak').\n";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki konu veya metinden yola çıkarak, listeleme veya rakamsal verilere odaklanan ${count} adet ilgi çekici liste tarzı (listicle) manşet alternatifi üret.

Duygu Tonu: ${emotion}
Hedef Kitle: ${targetAudience}
Format Tipi: ${listType}

Konu/Metin:
${text}

Kurallar:
- "5 Önemli Nokta", "3 Adımda...", "10 Gizli Gerçek" gibi sayısal ifadeler, maddeler veya metodolojiler içermelidir.
- Listeyi okuma isteği uyandıracak, rasyonel ve güçlü editoryal başlıklar olsun.
- Sadece doğrudan başlıkları listele, ön giriş veya açıklama yazma.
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-fuchsia-900/40 border border-fuchsia-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-fuchsia-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(217,70,239,0.3)] relative group overflow-hidden">
              <List className="w-7 h-7 sm:w-8 sm:h-8 text-fuchsia-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm truncate">
                  Rakam & Liste Başlıkları
                </h1>
                <p className="text-xs sm:text-sm font-body text-fuchsia-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Maddelerin ve verilerin açıklayıcı netliğinden faydalanarak yapılandırılmış "Liste" manşetleri oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-violet-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Konu veya Ham Metin
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors pointer-events-none">
                    <Hash className="w-4 h-4" />
                  </div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Liste formatında manşete dönüştürmek istediğiniz konuyu yazın..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Duygu Tonu</label>
                  <div className="relative group">
                    <select
                      value={emotion}
                      onChange={(e) => setEmotion(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Pragmatik / Fayda Odaklı" className="bg-slate-800">Fayda Odaklı (Nasıl Yapılır)</option>
                      <option value="Karamsar / Uyarıcı" className="bg-slate-800">Uyarıcı (Yapılmaması Gerekenler)</option>
                      <option value="Şaşırtıcı / Gizemli" className="bg-slate-800">Şaşırtıcı / Gizemli</option>
                      <option value="Motivasyonel / İlham Verici" className="bg-slate-800">Motivasyonel</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Kitle</label>
                  <div className="relative group">
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Öğrenciler / Gençler" className="bg-slate-800">Öğrenciler / Gençler</option>
                      <option value="İş Dünyası / Girişimciler" className="bg-slate-800">İş Dünyası / Girişimciler</option>
                      <option value="Tüketiciler / Müşteriler" className="bg-slate-800">Tüketiciler / Müşteriler</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Format Tipi</label>
                  <div className="relative group">
                    <select
                      value={listType}
                      onChange={(e) => setListType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sayısal Liste (Örn: 5 Madde)" className="bg-slate-800">Sayısal Liste (Örn: 5 Madde)</option>
                      <option value="Adım Adım Kılavuz (Örn: 3 Adımda)" className="bg-slate-800">Adım Adım Kılavuz</option>
                      <option value="Sıralama (Örn: En İyi 10)" className="bg-slate-800">Sıralama / Top 10</option>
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
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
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
                    onClick={() => setIncludeQuestion(!includeQuestion)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeQuestion ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <HelpCircle className={`w-3.5 h-3.5 ${includeQuestion ? 'text-indigo-400' : 'text-slate-500'}`} /> Soru Sor
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeContrast(!includeContrast)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeContrast ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Activity className={`w-3.5 h-3.5 ${includeContrast ? 'text-orange-400' : 'text-slate-500'}`} /> Karşılaştır
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeAction(!includeAction)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeAction ? 'bg-rose-500/10 border-rose-400/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Zap className={`w-3.5 h-3.5 ${includeAction ? 'text-rose-400' : 'text-slate-500'}`} /> Eyleme Çağır
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeCuriosity(!includeCuriosity)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeCuriosity ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Target className={`w-3.5 h-3.5 ${includeCuriosity ? 'text-emerald-400' : 'text-slate-500'}`} /> Gizem Ekle
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!text.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <List className="w-5 h-5" />}
                  {loading ? 'Manşetler Üretiliyor...' : 'Manşet Seçeneklerini Getir'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-fuchsia-400 uppercase tracking-widest">Sonuçlar</span>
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

export default ListeManset;
