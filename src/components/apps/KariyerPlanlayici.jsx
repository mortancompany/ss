import React, { useState } from 'react';
import { Target, Zap, ChevronRight, Loader2, Award, Briefcase, TrendingUp, Star, Compass, Building, BriefcaseBusiness, Sparkles, CheckCircle, Globe } from 'lucide-react';
import axios from 'axios';

const KariyerPlanlayici = ({ assistantId, appName, onConversationCreated }) => {
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('6_ay');
  const [level, setLevel] = useState('junior');
  const [skills, setSkills] = useState('');
  const [industry, setIndustry] = useState('');
  const [workModel, setWorkModel] = useState('hybrid');
  const [careerType, setCareerType] = useState('dikey');
  const [weeklyHours, setWeeklyHours] = useState('10-20');
  const [certsCheck, setCertsCheck] = useState(true);
  const [riskAnalysis, setRiskAnalysis] = useState(false);
  const [interviewPrep, setInterviewPrep] = useState(false);
  const [cvAdvice, setCvAdvice] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!goal.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    let promptInfo = `Kariyer hedefim: ${goal}.\n`;
    promptInfo += `Mevcut deneyim seviyem: ${level}. Hedeflenen süre: ${timeline}. Tercih edilen çalışma modeli: ${workModel}.\n`;
    promptInfo += `Yol Haritası Türü: ${careerType}. Gelişime ayrılabilecek zaman: ${weeklyHours} saat/hafta.\n`;
    if (skills.trim()) promptInfo += `Güçlü yönlerim/yetkinliklerim: ${skills}.\n`;
    if (industry.trim()) promptInfo += `İlgilendiğim sektör/alan: ${industry}.\n`;
    
    promptInfo += `\nBenim için adım adım kariyer yol haritası, stratejik hamleler, gelişim adımları ve özel tavsiyeler içeren profesyonel bir kariyer planı oluştur. Lütfen profesyonel, yapıcı ve uygulanabilir bir tonda olsun.\n`;
    
    if (certsCheck) promptInfo += "- EN ÖNEMLİ EĞİTİM & SERTİFİKALAR: Bu hedefe ulaşmam için en çok talep gören uluslararası sertifikaları, online eğitim yollarını ve gerekli teknik eğitimleri listele.\n";
    if (riskAnalysis) promptInfo += "- RİSK & ENGEL ANALİZİ: Karşılaşabileceğim olası kariyer engellerini, riskleri ve bu engelleri aşmak için alternatif B planı / risk azaltma stratejileri sun.\n";
    if (interviewPrep) promptInfo += "- MÜLAKAT HAZIRLIK SORULARI: Bu pozisyon/hedef için girilebilecek mülakatlarda sorulması en muhtemel 3 zorlu mülakat sorusunu ve ideal cevaplama stratejilerini ekle.\n";
    if (cvAdvice) promptInfo += "- CV & LINKEDIN OPTİMİZASYONU: CV ve LinkedIn profilimi optimize etmek, işe alım profesyonellerinin dikkatini çekmek ve fark yaratmak için spesifik anahtar kelimeler ve içerik önerileri yaz.\n";

    promptInfo += "\nLütfen çıktıyı doğrudan markdown formatında ve okunabilir şekilde (H2, H3 alt başlıkları kullanarak, listeler halinde) ver.";

    try {
      const cRes = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/conversations`, {
        assistant_id: 'kisisel-danisma',
        title: `Kariyer: ${goal.substring(0, 30)}...`
      }, { withCredentials: true });
      const convId = cRes.data.conversation_id;

      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        message: promptInfo
      }, { withCredentials: true });

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
      if (onConversationCreated) onConversationCreated(convId, false);
    } catch (err) {
      setError(err.response?.data?.detail || 'Bir hata oluştu, plan oluşturulamadı.');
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
              <Target className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Kariyer Strateji Merkezi
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Adım adım uygulanabilir profesyonel kariyer yol haritanızı oluşturun.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            <div className="space-y-5 flex-1 flex flex-col">
                {/* Textarea Section */}
                <div className="space-y-1 mt-1 flex flex-col flex-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Kariyer Hedefiniz (Nereye ulaşmak istiyorsunuz?)
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-2.5 left-3 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                      <Target className="w-4 h-4" />
                    </div>
                    <textarea
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="Örn: Ulusal bir kanalda savaş muhabiri olmak veya üst düzey analist olmak..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner hover:border-white/20 min-h-[64px]"
                    />
                  </div>
                </div>

                {/* Split Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex items-center justify-between">
                      <span>Güçlü Yönler / Yetkinlikler</span>
                      <span className="text-[9px] px-1.5 py-0 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 lowercase tracking-normal">virgülle ayırın</span>
                    </label>
                    <div className="relative group">
                      <div className="absolute top-1/2 -translate-y-1/2 left-3 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                        <Award className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="Veri analizi, kriz yönetimi, liderlik..."
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner hover:bg-slate-900/60 hover:border-white/20"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex items-center justify-between">
                      <span>Hedef Sektör / Alan</span>
                    </label>
                    <div className="relative group">
                      <div className="absolute top-1/2 -translate-y-1/2 left-3 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none">
                        <Compass className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        placeholder="Medya, Finans, E-ticaret, Yapay Zeka..."
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner hover:bg-slate-900/60 hover:border-white/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Dropdowns Multi-Column Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 mt-1">
                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Deneyim</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <select
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="öğrenci" className="bg-slate-800">Yeni Mezun</option>
                        <option value="junior" className="bg-slate-800">Junior (1-3 Yıl)</option>
                        <option value="mid" className="bg-slate-800">Mid-Level (3-7 Yıl)</option>
                        <option value="senior" className="bg-slate-800">Senior (7+ Yıl)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Hedef Süre</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <Star className="w-4 h-4" />
                      </div>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="3_ay" className="bg-slate-800">Kısa (3 Ay)</option>
                        <option value="6_ay" className="bg-slate-800">Orta (6 Ay)</option>
                        <option value="1_yil" className="bg-slate-800">Uzun (1 Yıl)</option>
                        <option value="3_yil" className="bg-slate-800">Stratejik (3-5 Yıl)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Çalışma</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <Globe className="w-4 h-4" />
                      </div>
                      <select
                        value={workModel}
                        onChange={(e) => setWorkModel(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="remote" className="bg-slate-800">Remote</option>
                        <option value="hybrid" className="bg-slate-800">Hibrit</option>
                        <option value="office" className="bg-slate-800">Ofis</option>
                        <option value="freelance" className="bg-slate-800">Freelance</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Rota/Tip</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <select
                        value={careerType}
                        onChange={(e) => setCareerType(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="dikey" className="bg-slate-800">Dikey (Terfi)</option>
                        <option value="yatay" className="bg-slate-800">Yatay Saha</option>
                        <option value="girisimsel" className="bg-slate-800">Serbest</option>
                        <option value="akademik" className="bg-slate-800">Araştırma</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 col-span-2 md:col-span-1">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Zaman</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <Zap className="w-4 h-4" />
                      </div>
                      <select
                        value={weeklyHours}
                        onChange={(e) => setWeeklyHours(e.target.value)}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs sm:text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                      >
                        <option value="1-5" className="bg-slate-800">1-5 sa/Hafta</option>
                        <option value="5-10" className="bg-slate-800">5-10 sa/Hafta</option>
                        <option value="10-20" className="bg-slate-800">10-20 sa/Hafta</option>
                        <option value="20-40" className="bg-slate-800">20-40 sa/Hafta</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional criteria selection */}
                <div className="space-y-1.5 pt-1 mt-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest ml-1">Ekstra Seçenekler</label>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setCertsCheck(!certsCheck)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${certsCheck ? 'bg-blue-500/10 border-blue-400/50 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-black/20 border-white/5 text-slate-400 hover:border-white/10'}`}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${certsCheck ? 'text-blue-400' : 'text-slate-500'}`} /> Sertifika & Eğitim
                    </button>
                    <button
                      type="button"
                      onClick={() => setRiskAnalysis(!riskAnalysis)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${riskAnalysis ? 'bg-indigo-500/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-black/20 border-white/5 text-slate-400 hover:border-white/10'}`}
                    >
                      <Globe className={`w-3.5 h-3.5 ${riskAnalysis ? 'text-indigo-400' : 'text-slate-500'}`} /> Risk & B Planı
                    </button>
                    <button
                      type="button"
                      onClick={() => setInterviewPrep(!interviewPrep)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${interviewPrep ? 'bg-amber-500/10 border-amber-400/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]' : 'bg-black/20 border-white/5 text-slate-400 hover:border-white/10'}`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${interviewPrep ? 'text-amber-400' : 'text-slate-500'}`} /> Mülakat Hazırlığı
                    </button>
                    <button
                      type="button"
                      onClick={() => setCvAdvice(!cvAdvice)}
                      className={`flex items-center justify-center gap-1.5 px-1.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${cvAdvice ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-black/20 border-white/5 text-slate-400 hover:border-white/10'}`}
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${cvAdvice ? 'text-emerald-400' : 'text-slate-500'}`} /> CV & LinkedIn
                    </button>
                  </div>
                </div>

                <div className="pt-2 mt-auto">
                  <button
                    onClick={handleGenerate}
                    disabled={!goal.trim() || loading}
                    className="w-full group relative flex items-center justify-center gap-2 bg-white text-black hover:bg-slate-200 py-2.5 rounded-xl font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out"></div>
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <TrendingUp className="w-4 h-4" />}
                    {loading ? 'Plan Hesaplanıyor...' : 'Stratejik Planı Oluştur'}
                  </button>
                  {error && <p className="text-xs text-red-500 font-medium text-center mt-2">{error}</p>}
                </div>
              </div>
            </div>

            {/* Results Component */}
            {result && (
              <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 h-[635px] flex flex-col">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                <div className="flex items-center gap-4 mb-8 shrink-0">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Kariyer Mimariniz İş Başında</h3>
                    <p className="text-sm text-slate-400 font-body mt-1">Belirttiğiniz parametrelere göre hesaplanan özel strateji.</p>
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

export default KariyerPlanlayici;