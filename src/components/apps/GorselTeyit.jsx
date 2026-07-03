import React, { useState } from 'react';
import { Loader2, Copy, ShieldCheck, Image as ImageIcon, ChevronRight, Info, BookOpen, Upload, X } from 'lucide-react';
import axios from 'axios';

const GorselTeyit = ({ assistantId, appName, onConversationCreated }) => {
  const [topic, setTopic] = useState('');
  const [analysisType, setAnalysisType] = useState('Manipülasyon Tespiti');
  const [targetAudience, setTargetAudience] = useState('Hızlı İpucu (Kısa)');
  const [mediaType, setMediaType] = useState('Fotoğraf');
  const [suspicionSource, setSuspicionSource] = useState('Sosyal Medya');
  const [focusPoint, setFocusPoint] = useState('');
  const [contextInput, setContextInput] = useState('');
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const removePreview = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setPreviewUrl(null);
  };

  const handleGenerate = async () => {
    if (!topic.trim() && !previewUrl) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const promptInfo = `Görsel veya videonun bağlamını, açıklamasını veya şüpheli durumunu inceleyerek teyit analizi yap.
Analiz Türü: ${analysisType}
Rapor Çıktısı: ${targetAudience}
Medya Türü: ${mediaType}
Yayıldığı Kaynak: ${suspicionSource}
Şüpheli Yön: ${focusPoint || 'Belirtilmedi'}
Ek Bağlam: ${contextInput || 'Yok'}

Görselin Bağlamı veya İddia:
${topic}

Lütfen görselin/videonun potansiyel olarak nasıl manipüle edilmiş olabileceğini ve hangi yöntemlerle teyit edilebileceğini adım adım listele. Ayrıca yapay zeka (AI) üretimi olup olmadığını veya bağlamından koparılmış olabileceğini değerlendir.`;

    try {
      const convId = 'app_' + Date.now();
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: promptInfo
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);

      setResult(res.data.assistant_message?.content || 'Yanıt alınamadı.');
    } catch (err) {
      setError(err.response?.data?.detail || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-emerald-900/40 border border-emerald-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-emerald-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 left-1/2 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover/banner:bg-emerald-500/30"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(16,185,129,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
              <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-300 relative z-10 transition-transform group-hover:scale-110 duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  Görsel & Video Teyit Rehberi
                </h1>
                <p className="text-xs sm:text-sm font-body text-emerald-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Şüpheli görsel materyallerin doğruluk analizini ve tersine görsel arama stratejilerini belirleyin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-teal-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="flex flex-col md:flex-row gap-4 flex-1">
                {/* Image Upload Area */}
                <div className="w-full md:w-1/3 xl:w-[200px] flex flex-col space-y-3 flex-shrink-0">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Görsel veya Video
                  </label>
                  <label className="relative flex-1 bg-slate-900/40 border border-white/10 border-dashed rounded-2xl flex items-center justify-center hover:border-emerald-500/50 transition-all overflow-hidden group cursor-pointer min-h-[120px]">
                    <input type="file" accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
                    {previewUrl ? (
                      <>
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                        <button 
                          onClick={removePreview}
                          className="absolute top-2 right-2 bg-black/60 hover:bg-red-500/80 text-white p-1.5 rounded-full backdrop-blur-sm transition-colors z-20"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-500 group-hover:text-emerald-400 p-4 text-center">
                        <Upload className="w-6 h-6 mb-2" />
                        <span className="text-[10px] sm:text-xs font-medium px-2">Görsel Yükle<br/><span className="text-slate-600 font-normal">Sürükle veya Seç</span></span>
                      </div>
                    )}
                  </label>
                </div>

                {/* Text Area */}
                <div className="space-y-3 flex flex-col flex-1">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                    Görselin Bağlamı veya İddia
                  </label>
                  <div className="relative group flex-1 flex flex-col">
                    <div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors pointer-events-none">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <textarea
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Şüpheli görselin ne iddia ettiğini veya detaylarını giriniz..."
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[120px]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Analiz Türü</label>
                  <div className="relative group">
                    <select
                      value={analysisType}
                      onChange={(e) => setAnalysisType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Manipülasyon Tespiti" className="bg-slate-800">Manipülasyon Tespiti</option>
                      <option value="Tersine Görsel Arama Stratejisi" className="bg-slate-800">Tersine Görsel Arama Stratejisi</option>
                      <option value="Bağlam ve Zaman Kontrolü" className="bg-slate-800">Bağlam ve Zaman Kontrolü</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Çıktı Formatı</label>
                  <div className="relative group">
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Hızlı İpucu (Kısa)" className="bg-slate-800">Hızlı İpucu (Kısa)</option>
                      <option value="Detaylı Adım Adım Rehber" className="bg-slate-800">Detaylı Adım Adım Rehber</option>
                      <option value="Uzman Düzeyi Analiz" className="bg-slate-800">Uzman Düzeyi Analiz</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Medya Türü</label>
                  <div className="relative group">
                    <select
                      value={mediaType}
                      onChange={(e) => setMediaType(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Fotoğraf" className="bg-slate-800">Fotoğraf</option>
                      <option value="Video" className="bg-slate-800">Video</option>
                      <option value="Ekran Görüntüsü" className="bg-slate-800">Ekran Görüntüsü</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Şüpheli Yön (Opsiyonel)</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={focusPoint}
                      onChange={(e) => setFocusPoint(e.target.value)}
                      placeholder="Örn: Gölgeler tuhaf, ellerde bozukluk var..."
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Yayıldığı Kaynak</label>
                  <div className="relative group">
                    <select
                      value={suspicionSource}
                      onChange={(e) => setSuspicionSource(e.target.value)}
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all appearance-none cursor-pointer shadow-inner group-hover:border-white/20"
                    >
                      <option value="Sosyal Medya" className="bg-slate-800">Sosyal Medya (X, FB vb.)</option>
                      <option value="Mesajlaşma" className="bg-slate-800">Mesajlaşma (WhatsApp vb.)</option>
                      <option value="Haber Sitesi" className="bg-slate-800">Haber Sitesi</option>
                      <option value="Bilinmiyor" className="bg-slate-800">Bilinmiyor</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Ek Bağlam veya Kaynak</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={contextInput}
                      onChange={(e) => setContextInput(e.target.value)}
                      placeholder="Görsel hangi olay sırasında paylaşıldı?"
                      className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || loading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  {loading ? 'Strateji Bekleniyor...' : 'Teyit Stratejisi Oluştur'}
                </button>
                {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
              </div>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <div className="flex items-center gap-4 mb-8 relative">
                <button onClick={copyToClipboard} className="absolute top-0 right-0 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all flex items-center gap-2">
                  {copied ? <span className="text-emerald-400 text-xs">Kopyalandı!</span> : <Copy className="w-5 h-5" />}
                </button>
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Info className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">Doğrulama Sonucu</h3>
                </div>
              </div>
              <div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-slate whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GorselTeyit;

