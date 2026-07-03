import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Loader2, Sparkles, AlertTriangle, FileText, CheckCircle2, Copy, Search } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

const BultenEtkiDenetimi = ({ assistantId, appName, onConversationCreated }) => {
  const { deductCredits } = useAuth();
  const [bultenText, setBultenText] = useState('');
  const [industry, setIndustry] = useState('Genel Kurumsal');
  const [check5W1H, setCheck5W1H] = useState(true);
  const [checkBoilerplate, setCheckBoilerplate] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!bultenText.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let checkDirectives = "";
    if (check5W1H) {
      checkDirectives += " - Metinde klasik habercilikteki 5N1K (Ne, Nerede, Ne Zaman, Nasıl, Neden, Kim) öğelerinin hangilerinin bulunup hangilerinin eksik olduğunu açıkça listele.\n";
    }
    if (checkBoilerplate) {
      checkDirectives += " - PR bültenlerinin olmazsa olmazı olan şirket hakkındaki bilgi metni (boilerplate / 'X Hakkında') ve medya ilişkileri iletişim bilgilerinin yer alıp almadığını kontrol et.\n";
    }

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: `Aşağıdaki basın bülteni veya haber taslağını profesyonel PR (Halkla İlişkiler) ve gazetecilik kriterlerine göre denetle. Bu metnin bir haber editörü/gazeteci tarafından doğrudan çöp kutusuna atılma riskini en aza indirmek ve haber değeri gücünü artırmak amacıyla tarafsız bir editoryal denetim raporu hazırla.

Haber / Bülten Metni:
"${bultenText}"

Sektörel Bağlam: ${industry}

Gerçekleştireceğin Denetim Kapsamı:
${checkDirectives}
- Metinde yer alan aşırı reklam kokan, gazetecileri irite eden abartılı sıfatları (örn: 'benzersiz', 'alanında en iyi', 'çığır açan', 'devrim niteliğinde') tespit et ve bunların temizlenmesini öner.
- Arama motorlarında (SEO) daha üstte çıkması için metnin anahtar kelime yerleşimini ve başlık hiyerarşisini kontrol et.

Lütfen bana raporu şu başlıklar altında sun:
1. 📊 EDİTORYAL ETKİ SKORU (Metne 100 üzerinden bir haber değeri skoru ver ve nedenini, artı-eksi yönleriyle kısaca açıkla)
2. 🎯 YAPISAL ÖĞELER VE 5N1K ANALİZİ (Giriş paragrafı analizi, tırnak içi demeçlerin gücü ve 5N1K sorularının mevcudiyeti)
3. ⛔ REKLAMSAL HYPE SÖZCÜK VE SPAM FİLTRESİ (Gazeteciyi kaçıran reklamsal dolgu ifadeleri ve bunların yerine kullanılabilecek nesnel alternatifler)
4. 📈 SEO VE OKUNABİLİRLİK RAPORU (Daha dinamik ve taranabilir olması için paragraf yapılandırmaları ve önerilen SEO anahtar kelimeleri)`
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
      await deductCredits(2);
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Premium Banner Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-emerald-900/30 border border-emerald-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-emerald-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(16,185,129,0.25)] relative group overflow-hidden">
              <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Bülten Etki & SEO Denetimi
                </h1>
                <p className="text-xs sm:text-sm font-body text-emerald-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Bülteninizi haber merkezlerine göndermeden önce 5N1K eksiksizliği, aşırı reklam dili ve SEO gücüyle test edin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Base Grid Layout */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-teal-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Textarea Section */}
              <div className="space-y-2.5 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Basın Bülteni Taslağınız
                </label>
                <div className="relative group flex-1 flex flex-col">
                  <div className="absolute top-3.5 left-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors pointer-events-none">
                    <FileText className="w-5 h-5" />
                  </div>
                  <textarea
                    value={bultenText}
                    onChange={(e) => setBultenText(e.target.value)}
                    placeholder="Analiz edilmesini ve haber editörlüğü kriterlerine göre onaylanmasını istediğiniz basın bülteni taslak metnini buraya girin..."
                    className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[125px]"
                  />
                </div>
              </div>

              <div className="space-y-2 flex flex-col">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  Sektörel Yayın Alanı
                </label>
                <div className="relative group">
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                  >
                    <option value="Genel Kurumsal" className="bg-slate-800">Genel Kurumsal / Şirket Haberleri</option>
                    <option value="Teknoloji & Startup" className="bg-slate-800">Teknoloji, İnovasyon & Girişimcilik</option>
                    <option value="Finans & Yatırım" className="bg-slate-800">Finans, Yatırım & Ekonomi</option>
                    <option value="Kültür, Sanat & Yaşam" className="bg-slate-800">Kültür, Sanat, Yaşam & Sosyal Sorumluluk</option>
                    <option value="Sağlık & Bilim" className="bg-slate-800">Sağlık, Tıp & Bilimsel Araştırmalar</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Ekstra Denetim Kriterleri</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setCheck5W1H(!check5W1H)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${check5W1H ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${check5W1H ? 'text-emerald-400' : 'text-slate-500'}`} /> 5N1K Öğelerini Çözümle
                  </button>
                  <button
                    onClick={() => setCheckBoilerplate(!checkBoilerplate)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${checkBoilerplate ? 'bg-teal-500/10 border-teal-400/50 text-teal-300 shadow-[0_0_15px_rgba(20,184,166,0.15)]' : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    <Search className={`w-4 h-4 ${checkBoilerplate ? 'text-teal-400' : 'text-slate-500'}`} /> Boilerplate & İletişim Var mı?
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!bultenText.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {loading ? 'Bülten Detaylı Analiz Ediliyor...' : 'Medya ve SEO Denetimi Başlat'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {/* Results Component */}
          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Kapsamlı PR & SEO Analiz Raporu</h3>
                    <p className="text-sm text-slate-400 font-body mt-0.5">Editör masalarından geçiş onaylarını ve SEO zenginliğini optimize eden tavsiyeler.</p>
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
              <div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-emerald whitespace-pre-wrap leading-relaxed">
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

export default BultenEtkiDenetimi;
