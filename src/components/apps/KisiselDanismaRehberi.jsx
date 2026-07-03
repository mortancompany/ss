import React, { useState } from 'react';
import { BookOpen, CheckCircle, Target, Users, Scale, PenTool, Search, Sparkles, Upload, Filter, List, Tag, Settings, SlidersHorizontal, Settings2 } from 'lucide-react';

const KisiselDanismaRehberi = () => {
  const [activeFilter, setActiveFilter] = useState('tumu');

  const filters = [
    { id: 'tumu', label: 'Tümü' },
    { id: 'analiz', label: 'Analiz & Teyit' },
    { id: 'gelisim', label: 'Kariyer & Gelişim' },
    { id: 'icerik', label: 'İçerik & Üslup' },
  ];

  const features = [
    {
      id: "kariyer",
      category: "gelisim",
      title: "Kariyer Planlayıcı",
      icon: <Target className="w-6 h-6 text-blue-600" />,
      iconBg: "bg-blue-100 shadow-blue-500/20",
      borderColor: "border-blue-100",
      usageBorder: "border-blue-500",
      usageBg: "bg-blue-50/70",
      description: "Mevcut pozisyonunuz, deneyiminiz, yetkinlikleriniz ve uzun vadeli hedeflerinize göre size özel, adım adım bir kariyer yol haritası çıkarır. Sadece yol göstermekle kalmaz; sektördeki dijital dönüşüme ayak uydurmanız için yeni nesil beceriler (örneğin veri gazeteciliği, OSINT, yapay zeka araçları) edinmeniz konusunda vizyon sunar. Ayrıca potansiyel engelleri ve bu engelleri aşmak için uygulayabileceğiniz B planlarını da listeler.",
      usage: "Kendi yetkinliklerinizi, mevcut durumunuzu ve ulaşmak istediğiniz konumu (ör: '3 yıl içinde dijital medya direktörü olmak istiyorum') detaylıca belirtin. Yapay zeka size zaman çizelgesine bölünmüş bir eylem planı sunacaktır.",
      modules: ["Zaman Çizelgesi Planlaması", "Sertifikasyon Önerileri", "Risk & Engel Analizi", "CV Optimizasyonu"],
      options: ["Hedef Pozisyon", "Hedeflenen Süre", "Sektör Odaklılık"]
    },
    {
      id: "roportaj",
      category: "gelisim",
      title: "Röportaj Simülasyonu",
      icon: <Users className="w-6 h-6 text-amber-600" />,
      iconBg: "bg-amber-100 shadow-amber-500/20",
      borderColor: "border-amber-100",
      usageBorder: "border-amber-500",
      usageBg: "bg-amber-50/70",
      description: "Kritik veya zorlu bir röportaj öncesi sanal bir pratik sahası oluşturur. Karşınızdaki kişinin (örneğin; soruları geçiştiren bir politikacı, ketum bir bürokrat veya kriz anındaki bir şirket yöneticisi) profiline bürünerek sizinle gerçek zamanlı diyaloga girer. Bu sayede olası kaçamak yanıtlara, manipülasyon girişimlerine ve stresli anlara önceden hazırlık yapabilir, alternatif sorularınızı önceden test edebilirsiniz.",
      usage: "Konuyu, röportajın amacını ve röportaj yapacağınız kişinin karakteristik özelliklerini (örneğin 'gergin ve konuyu değiştirmeye çalışan bir dernek başkanı') tanımlayarak diyaloğu başlatın ve mülakatı yönlendirin.",
      modules: ["Karakter Canlandırması", "Zorlayıcı Senaryo Testi", "Reaksiyon Ölçümü", "Kaçamak Cevap Simülasyonu"],
      options: ["Profil Seçimi", "Gerginlik Seviyesi", "Konu Konteks"]
    },
    {
      id: "etik",
      category: "analiz",
      title: "Etik Karar Rehberi",
      icon: <Scale className="w-6 h-6 text-emerald-600" />,
      iconBg: "bg-emerald-100 shadow-emerald-500/20",
      borderColor: "border-emerald-100",
      usageBorder: "border-emerald-500",
      usageBg: "bg-emerald-50/70",
      description: "Haber üretim sürecinde karşılaştığınız hassas ikilemlerde (örneğin; kaynağı gizli tutma zorunluluğu, kişisel hakların ihlali ile kamu yararı arasındaki ince çizgi, sansasyonellik sınırları vs.) uluslararası gazetecilik etik kodlarına dayanarak tarafsız bir yönlendirme sağlar. Sizi yargılamaz, aksine etik çerçeveler üzerinden olası sonuçları analiz ederek en doğru ve profesyonel kararı vermenize yardımcı olur.",
      usage: "Haber sürecindeki 'sorunlu' veya 'ikilemde kaldığınız' noktayı sansürsüz bir şekilde yazın. İlgili etik prensipler baz alınarak detaylı analiz edilmesini isteyin.",
      modules: ["SPJ Kodları Referansı", "Kamu Yararı Analizi", "Taraf/Hak Dengesi", "Zarar Minimizasyonu"],
      options: ["İkilem Tipi", "Haber Kategorisi", "Hassasiyet Seviyesi"]
    },
    {
      id: "uslup",
      category: "icerik",
      title: "Yazı Dili Geliştirici",
      icon: <PenTool className="w-6 h-6 text-purple-600" />,
      iconBg: "bg-purple-100 shadow-purple-500/20",
      borderColor: "border-purple-100",
      usageBorder: "border-purple-500",
      usageBg: "bg-purple-50/70",
      description: "Kaleme aldığınız metinlerin üslubunu, tonunu ve akıcılığını derinlemesine analiz eder. Metninizi, hedef kitlenize uygun olarak 'daha editoryal', 'daha nötr', 'daha çarpıcı' veya 'ajans diline uygun' formatlara dönüştürmeniz için pratik geri bildirimler verir. Gereksiz tekrarları ayıklar, karmaşık cümleleri yalınlaştırır ve uzman bir editörün süzgecinden geçmiş hissiyatı katar.",
      usage: "Mevcut metninizi (veya henüz kaba halde olan taslağınızı) kutuya yapıştırın. Metnin hangi hedefe ulaşmasını istediğinizi veya hangi duygu/ton'a uyarlanmasını talep ettiğinizi belirtin.",
      modules: ["Ton ve Üslup Analizi", "Karmaşık Cümle Sadeleştirme", "Redaksiyon Önerileri", "Hedef Kitle Adaptasyonu"],
      options: ["Hedef Ton", "Cümle Uzunluğu Limitleri", "Jargon Kullanımı"]
    },
    {
      id: "kaynak",
      category: "analiz",
      title: "Kaynak Analizi",
      icon: <Search className="w-6 h-6 text-rose-600" />,
      iconBg: "bg-rose-100 shadow-rose-500/20",
      borderColor: "border-rose-100",
      usageBorder: "border-rose-500",
      usageBg: "bg-rose-50/70",
      description: "Gelen bir ihbarın veya kaynağı belirsiz bir haberin güvenilirliğini ölçmek için stratejik bir kontrol listesi sunar. Dijital ayak izi taramasından çapraz doğrulama tekniklerine, belge incelemesinden arka plan araştırmasına kadar OSINT (Açık Kaynak İstihbaratı) yöntemlerini nasıl kullanacağınıza dair yönlendirmeler yapar. Sahte haber ve manipülasyon risklerini minimize etmeniz için pratik yollar gösterir.",
      usage: "Elinizdeki bilginin, belgenin, fotoğrafın veya doğrulamak istediğiniz kaynağın niteliğini asistanla paylaşın. Asistan size adım adım teyit ve stratejik araştırma yöntemlerini listelesin.",
      modules: ["OSINT Araç Yönlendirmeleri", "Çapraz Doğrulama Listesi", "Ayak İzi Taraması", "Teyit Organizasyon Mantığı"],
      options: ["Kaynak Formatı (Görsel/Metin vb.)", "İddia Türü", "Aciliyet"]
    }
  ];

  const filteredFeatures = activeFilter === 'tumu' 
    ? features 
    : features.filter(f => f.category === activeFilter);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-gradient-to-br from-[#faf8f5] via-[#fffdfa] to-[#f5f2eb] p-4 sm:p-6 lg:p-10 w-full animate-fade-in dashboard-scroll relative">
      
      {/* Subtle texture overlay for the dirty white / grainy effect */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none mix-blend-multiply"></div>
      
      {/* Soft background light glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/40 rounded-full blur-[120px] pointer-events-none opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50/50 rounded-full blur-[100px] pointer-events-none opacity-60"></div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-8 pb-10">
        
        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-xl border border-amber-200/50 rounded-[2rem] p-8 lg:p-10 shadow-[0_8px_30px_rgba(212,175,55,0.1)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 opacity-90"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner border border-amber-200/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-200/40 via-transparent to-yellow-100/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <BookOpen className="w-10 h-10 text-amber-600 drop-shadow-sm relative z-10" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-amber-100 to-yellow-50 text-amber-700 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3 border border-amber-200/60 shadow-sm shadow-amber-500/10">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Premium Kullanım Rehberi
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1a1410] mb-2 tracking-tight">Kişisel Danışma Asistanı <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-500">VIP</span></h2>
              <p className="text-[#5c4a30] text-[15px] lg:text-[17px] leading-relaxed max-w-3xl font-medium">
                Medya profesyonellerinin kariyer, etik kararlar, içerik üslubu ve mesleki gelişim süreçlerine aktif destek olmak üzere tasarlanmış detaylı lüks araç seti.
              </p>
            </div>
          </div>
        </div>

        {/* Filters and Search Bar Area */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-3 rounded-2xl border border-amber-200/40 shadow-sm shadow-amber-900/5">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <div className="px-2 pr-4 border-r border-amber-200 flex items-center text-amber-700">
              <Filter className="w-4 h-4 mr-2" />
              <span className="text-sm font-bold">Filtrele</span>
            </div>
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  activeFilter === filter.id 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/30' 
                    : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-700 border border-transparent hover:border-amber-200/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          
          {/* Active Items Count */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-2 rounded-xl text-sm font-bold text-amber-800 flex items-center gap-2 border border-amber-200/60 hidden md:flex shadow-sm">
            <List className="w-4 h-4 text-amber-600" />
            {filteredFeatures.length} Modül Görüntüleniyor
          </div>
        </div>

        {/* Features List Section */}
        <div className="space-y-6">
          {filteredFeatures.map((feature) => (
            <div key={feature.id} className="bg-gradient-to-br from-white/90 to-amber-50/30 backdrop-blur-xl border border-amber-100/80 rounded-[1.5rem] p-6 md:p-8 shadow-[0_4px_25px_rgba(212,175,55,0.04)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] hover:border-amber-300/50 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-3xl group-hover:bg-amber-400/10 transition-colors pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row gap-8 relative z-10">
                {/* Icon & Specs Column */}
                <div className="flex flex-col items-center md:items-start md:w-48 shrink-0">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg ${feature.iconBg} border border-white/50 group-hover:scale-105 transition-transform duration-500 ease-out mb-6 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {feature.icon}
                  </div>
                  
                  <div className="w-full space-y-4">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#a88655] mb-2 flex items-center gap-1.5">
                        <Settings className="w-3 h-3" /> Core Modüller
                      </h4>
                      <div className="space-y-1.5">
                        {feature.modules.map((mod, idx) => (
                          <div key={idx} className="flex items-start gap-2 bg-gradient-to-r from-[#fffbf5] to-[#fffdfa] p-2 rounded-lg border border-amber-100/50 shadow-sm shadow-amber-900/5 group-hover:border-amber-200/60 transition-colors">
                             <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0 shadow-[0_0_5px_rgba(251,191,36,0.5)]"></div>
                             <span className="text-xs font-semibold text-[#5c4a30] leading-tight">{mod}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Main Content Column */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold text-[#2a1d13] tracking-tight">{feature.title}</h3>
                    <span className="text-[10px] font-bold bg-gradient-to-r from-amber-100 to-yellow-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200/80 shadow-sm">
                      ID: {feature.id}
                    </span>
                  </div>
                  
                  <p className="text-[#5c4a30]/80 leading-relaxed text-[15px] font-medium mb-6">
                    {feature.description}
                  </p>
                  
                  {/* Parameter Options tags */}
                  <div className="mb-6 border-b border-amber-100/60 pb-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#a88655] mb-3 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3 h-3" /> Özelleştirilebilir Parametreler
                    </h4>
                    <div className="flex flex-wrap gap-2">
                       {feature.options.map((opt, idx) => (
                         <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#705a3b] text-xs font-bold border border-amber-200/60 hover:bg-amber-50 hover:border-amber-300 transition-colors cursor-default shadow-sm shadow-amber-900/5">
                           <Settings2 className="w-3 h-3 text-amber-500 opacity-70" />
                           {opt}
                         </span>
                       ))}
                    </div>
                  </div>
                  
                  {/* Usage Instructions Box */}
                  <div className={`p-5 rounded-2xl border ${feature.usageBg} ${feature.usageBorder} relative overflow-hidden backdrop-blur-sm shadow-inner`}>
                    {/* Background faint icon */}
                    <div className="absolute right-0 top-0 opacity-[0.04] pointer-events-none transform translate-x-3 -translate-y-3 scale-150">
                      {feature.icon}
                    </div>
                    
                    <div className="flex items-start gap-4 relative z-10">
                      <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 text-slate-800 opacity-60`} />
                      <div>
                        <span className="block font-bold text-slate-800 mb-1.5 text-xs uppercase tracking-widest">Örnek Kullanım & Prompt Şablonu</span>
                        <span className="text-slate-700/90 text-sm leading-relaxed font-medium block whitespace-pre-line">{feature.usage}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredFeatures.length === 0 && (
            <div className="p-10 text-center text-[#5c4a30] font-medium">Bu kategori için modül bulunamadı.</div>
          )}
        </div>
        
        {/* PDF Upload / Resources section */}
        <div className="bg-gradient-to-br from-[#1a1410] via-[#211a14] to-[#120e0a] rounded-[2rem] p-8 lg:p-12 text-[#f0e6d2] shadow-2xl shadow-amber-900/20 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 justify-between mt-10 border border-[#3b2314]">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
          {/* Faint color splashes for depth */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl font-bold mb-4 tracking-tight text-white flex items-center gap-3">
              <div className="p-2.5 bg-[#2a1d13] rounded-xl backdrop-blur-md shadow-inner border border-[#3b2314]">
                <BookOpen className="w-6 h-6 text-[#d4af37]" />
              </div>
              Kapsamlı Rehberi İndir & Yükle
            </h3>
            <p className="text-[#b09886] text-[15px] leading-relaxed mb-4 font-medium">
              Platform genel kullanım yönergelerinin, modül detaylarının ve asistanları efektif çalıştırma prompt haritasının (parametre şablonları ile) yer aldığı kurumsal PDF dosyasını indirebilir veya takımınız için yeni bir rehber PDF ekleyebilirsiniz.
            </p>
          </div>
          
          <div className="relative z-10 shrink-0 flex flex-col items-center gap-3 w-full md:w-auto">
            <a href="#" className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_-3px_rgba(245,158,11,0.4)] hover:shadow-[0_8px_20px_-3px_rgba(245,158,11,0.5)] group">
              <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform" /> PDF İndir
            </a>
            <label className="w-full cursor-pointer bg-[#2a1d13] hover:bg-[#322316] border border-[#3b2314] backdrop-blur-md px-7 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 text-[#e8d5c4] group">
              <Upload className="w-4 h-4 text-[#d4af37] group-hover:-translate-y-0.5 transition-transform" /> PDF Yükle
              <input type="file" accept=".pdf" className="hidden" />
            </label>
          </div>
        </div>

      </div>
    </div>
  );
};

export default KisiselDanismaRehberi;
