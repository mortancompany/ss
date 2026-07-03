import React, { useState } from 'react';
import { AlignLeft, ChevronRight, Loader2, Edit3, Type, CheckCircle, Search, Share2, Pointer, MessageSquare } from 'lucide-react';
import axios from 'axios';

const TersPiramit = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [who, setWho] = useState('');
  const [what, setWhat] = useState('');
  const [where, setWhere] = useState('');
  const [when, setWhen] = useState('');
  const [why, setWhy] = useState('');
  const [how, setHow] = useState('');
  
  const [tone, setTone] = useState('Objektif ve Resmi (Ajans Dili)');
  const [length, setLength] = useState('Orta (2-3 Paragraf)');
  const [audience, setAudience] = useState('Genel Okuyucu');
  
  const [includeSeo, setIncludeSeo] = useState(false);
  const [includeSocial, setIncludeSocial] = useState(false);
  const [includeClickbait, setIncludeClickbait] = useState(false);
  const [includeQuotes, setIncludeQuotes] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let promptInfo = `Ana Konu: ${topic}\n`;
    if (who) promptInfo += `Kim: ${who}\n`;
    if (what) promptInfo += `Ne: ${what}\n`;
    if (where) promptInfo += `Nerede: ${where}\n`;
    if (when) promptInfo += `Ne Zaman: ${when}\n`;
    if (why) promptInfo += `Neden: ${why}\n`;
    if (how) promptInfo += `Nasıl: ${how}\n`;
    
    let extraInstructions = "";
    if (includeSeo) extraInstructions += " Haberin arama motorlarında iyi performans göstermesi için SEO dostu (anahtar kelime odaklı) bir şekilde yaz ve haberin sonuna SEO etiketleri ekle.";
    if (includeSocial) extraInstructions += " Haberin sonuna sosyal medya platformlarında (Twitter/LinkedIn) paylaşım için kısa ve dikkat çekici bir post formatı ekle.";
    if (includeClickbait) extraInstructions += " Haber için 2-3 adet merak uyandırıcı, tıklama getirecek (clickbait-vari ama yanıltıcı olmayan) editoryal başlık seçeceği sun.";
    if (includeQuotes) extraInstructions += " Metnin içine, okuyucunun bağ kurmasını sağlayacak veya habere derinlik katacak potansiyel (veya olası) uzman/kişi görüşü kısımları (örneğin '[Yetkili İsmi]: ...' şeklinde yer tutucular) yerleştir.";

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Ben bir haber muhabiriyim. Aşağıdaki bilgileri kullanarak "Ters Piramit" kuralına (en önemli bilgiden en aza doğru) ve 5N1K prensibine uygun bir haber metni taslağı oluştur:
        
${promptInfo}

Haber Dili: ${tone}
Uzunluk: ${length}
Hedef Kitle: ${audience}

Lütfen başlık, spot (giriş paragrafı), gelişme ve sonuç paragrafları şeklinde profesyonel ve editoryal bir formatta sun.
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

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-slate-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-blue-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-slate-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <AlignLeft className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  5N1K & Ters Piramit Haber Taslağı
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Olayın temel bilgilerini girin, profesyonel standartlarda yapılandırılmış bir haber taslağı elde edin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-slate-500/50"></div>
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5 flex flex-col flex-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Olayın Özeti / Ana Konu *
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3 left-4 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Habere konu olan olayı kısaca özetleyin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[80px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Kim?</label>
                  <input
                    type="text"
                    value={who}
                    onChange={(e) => setWho(e.target.value)}
                    placeholder="Kişi / kurum"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Ne Oldu?</label>
                  <input
                    type="text"
                    value={what}
                    onChange={(e) => setWhat(e.target.value)}
                    placeholder="Asıl eylem"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Nerede?</label>
                  <input
                    type="text"
                    value={where}
                    onChange={(e) => setWhere(e.target.value)}
                    placeholder="Olay yeri"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Ne Zaman?</label>
                  <input
                    type="text"
                    value={when}
                    onChange={(e) => setWhen(e.target.value)}
                    placeholder="Tarih / saat"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Neden?</label>
                  <input
                    type="text"
                    value={why}
                    onChange={(e) => setWhy(e.target.value)}
                    placeholder="Olay nedeni"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Nasıl?</label>
                  <input
                    type="text"
                    value={how}
                    onChange={(e) => setHow(e.target.value)}
                    placeholder="Oluş biçimi"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-600 group-hover:border-white/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">Haber Dili</label>
                  <div className="relative group">
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Objektif ve Resmi (Ajans Dili)" className="bg-slate-800">Objektif ve Resmi</option>
                      <option value="Canlı ve Akıcı (Web Haberi)" className="bg-slate-800">Canlı ve Web Haberi</option>
                      <option value="Araştırmacı ve Detaycı" className="bg-slate-800">Detaycı ve Araştırmacı</option>
                      <option value="Kısa ve Vurucu (Son Dakika)" className="bg-slate-800">Son Dakika</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">Uzunluk</label>
                  <div className="relative group">
                    <select
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Kısa (1 Paragraf Spot)" className="bg-slate-800">Kısa (1 Paragraf Spot)</option>
                      <option value="Orta (2-3 Paragraf)" className="bg-slate-800">Orta (2-3 Paragraf)</option>
                      <option value="Uzun ve Detaylı" className="bg-slate-800">Uzun (Detaylı Haber)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                      <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">Hedef Kitle</label>
                  <div className="relative group">
                    <select
                      value={audience}
                      onChange={(e) => setAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Genel Okuyucu" className="bg-slate-800">Genel Okuyucu</option>
                      <option value="Sektör Profesyonelleri" className="bg-slate-800">Sektör Profesyonelleri</option>
                      <option value="Z Kuşağı / Sosyal Medya" className="bg-slate-800">Sosyal Medya Kullanıcıları</option>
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
                    onClick={() => setIncludeSeo(!includeSeo)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeSeo ? 'bg-green-500/10 border-green-400/50 text-green-300 shadow-[0_0_15px_rgba(34,197,94,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Search className={`w-3.5 h-3.5 ${includeSeo ? 'text-green-400' : 'text-slate-500'}`} /> SEO Metni
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeSocial(!includeSocial)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeSocial ? 'bg-sky-500/10 border-sky-400/50 text-sky-300 shadow-[0_0_15px_rgba(14,165,233,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Share2 className={`w-3.5 h-3.5 ${includeSocial ? 'text-sky-400' : 'text-slate-500'}`} /> Sosyal Medya Özeti
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeClickbait(!includeClickbait)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeClickbait ? 'bg-orange-500/10 border-orange-400/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Pointer className={`w-3.5 h-3.5 ${includeClickbait ? 'text-orange-400' : 'text-slate-500'}`} /> Alternatif Başlıklar
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeQuotes(!includeQuotes)}
                    className={`flex items-center justify-center gap-1.5 px-1.5 py-2 rounded-xl border text-[11px] font-semibold transition-all ${includeQuotes ? 'bg-purple-500/10 border-purple-400/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <MessageSquare className={`w-3.5 h-3.5 ${includeQuotes ? 'text-purple-400' : 'text-slate-500'}`} /> Uzman Görüşü Ekle
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Type className="w-5 h-5" />}
                  {loading ? 'Taslak Oluşturuluyor...' : 'Haber Taslağını Üret'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <div className="flex items-center gap-4 mb-8 shrink-0">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <AlignLeft className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Üretilen Haber Taslağı</h3>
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

export default TersPiramit;
