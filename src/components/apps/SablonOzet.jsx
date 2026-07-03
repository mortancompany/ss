import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import { Loader2, LayoutTemplate, Zap, Copy, CheckCircle, Tag, Newspaper, GraduationCap, Megaphone, Share2, ClipboardList, Mic } from 'lucide-react';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ICON_MAP = {
  'newspaper': Newspaper,
  'graduation-cap': GraduationCap,
  'megaphone': Megaphone,
  'share-2': Share2,
  'clipboard-list': ClipboardList,
  'mic': Mic,
};

const DIL_OPTIONS = [
  { value: 'turkce', label: 'Türkçe' },
  { value: 'ingilizce', label: 'İngilizce' },
  { value: 'almanca', label: 'Almanca' },
  { value: 'fransizca', label: 'Fransızca' },
];

const SablonOzet = ({ onTtsRequest, assistantId, appName, onConversationCreated }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [text, setText] = useState('');
  const [dil, setDil] = useState('turkce');
  const [sonuc, setSonuc] = useState('');
  const [keywords, setKeywords] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API}/summarize/templates`, { withCredentials: true });
        const fetchedTemplates = Array.isArray(res.data) ? res.data : (res.data.templates || []);
        setTemplates(fetchedTemplates);
        if (fetchedTemplates.length > 0) {
          setSelectedTemplate(fetchedTemplates[0]);
        }
      } catch {} finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleGenerate = async () => {
    if (!selectedTemplate || !text.trim()) return;
    setGenerating(true);
    setError('');
    setSonuc('');
    setKeywords([]);
    try {
      const res = await axios.post(`${API}/summarize/from-template`, {
        template_id: selectedTemplate.id,
        text: text.trim(),
        dil
      }, { withCredentials: true });
      setSonuc(res.data.result || res.data.ozet || '');
      setKeywords(res.data.keywords || []);
      await deductCredits(2);
    } catch (err) {
      setError(err.response?.data?.detail || 'Şablon uygulanamadı');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sonuc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return <div className="flex items-center justify-center py-12"><Loader2 className="w-5 h-5 text-[#4f46e5] animate-spin" /></div>;
  }

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10">
        {/* Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-blue-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative group overflow-hidden">
              <LayoutTemplate className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 w-full">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1.5 tracking-tight drop-shadow-sm">
                  {appName || "Şablonlu Özet"}
                </h1>
                <p className="text-xs sm:text-sm font-body text-blue-100/70 max-w-none leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                  Profesyonel şablonlarla metinlerinizi anında formatlayın ve etkili çözümler üretin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-5 lg:p-6 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
            
            <div className="space-y-6 flex-1 flex flex-col">
              
              <div className="space-y-3 flex-shrink-0">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest block">Şablon Seçin</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {templates.map(t => {
                    const Icon = ICON_MAP[t.icon] || LayoutTemplate;
                    const isSelected = selectedTemplate?.id === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTemplate(t)}
                        className={`text-left p-3 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-blue-500/20 border-blue-400/50 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                            : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-tight">{t.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 flex-1 flex flex-col mt-4 border-t border-white/10 pt-6">
                  
                  <div className="space-y-3 flex-shrink-0 flex items-center justify-between">
                     <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">{selectedTemplate ? selectedTemplate.name : 'Metin Formu'} Metni</label>
                     <span className="text-[10px] text-slate-500">{(text || '').trim().split(/\s+/).filter(Boolean).length} kelime</span>
                  </div>

                  <div className="relative group flex-1 flex flex-col">
                    <textarea
                      value={text}
                      onChange={e => setText(e.target.value)}
                      placeholder={selectedTemplate ? `${selectedTemplate.name} metninizi buraya yapıştırın...` : 'Lütfen önce yukarıdan bir şablon seçin ve metninizi buraya yapıştırın...'}
                      className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl p-4 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner group-hover:border-white/20 min-h-[150px]"
                      disabled={!selectedTemplate}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4 flex-shrink-0 items-end">
                    <div className="w-full sm:w-1/3 space-y-2">
                       <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Çıktı Dili</label>
                        <div className="relative">
                          <select value={dil} onChange={e => setDil(e.target.value)} className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none appearance-none cursor-pointer focus:border-blue-500/50 transition-all shadow-inner">
                            {DIL_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                          </select>
                           <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                             <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </div>
                      </div>
                    </div>

                    <div className="w-full sm:w-2/3">
                      <button
                        onClick={handleGenerate}
                        disabled={generating || !text.trim() || !selectedTemplate}
                        className="w-full group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-[14px] rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
                      >
                        {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <LayoutTemplate className="w-5 h-5" />}
                        {generating ? 'Uygulanıyor...' : 'Şablonu Uygula'}
                      </button>
                    </div>
                  </div>
                  {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
                </div>
            </div>
          </div>

          {sonuc && (
            <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
                <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-widest">{selectedTemplate?.name} Çıktısı</span>
                <div className="flex items-center gap-3 flex-wrap">
                  {onTtsRequest && (
                    <button onClick={() => onTtsRequest(sonuc)} className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                      <Mic className="w-3.5 h-3.5" />
                      Seslendir
                    </button>
                  )}
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    {copied ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Kopyalandı' : 'Kopyala'}
                  </button>
                </div>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-2xl p-5 text-sm font-body text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner flex-1 overflow-y-auto thin-scrollbar">
                {sonuc}
              </div>

               {keywords?.length > 0 && (
                 <div className="mt-5 border-t border-white/5 pt-5">
                   <div className="flex items-center gap-2 mb-3">
                     <Tag className="w-4 h-4 text-blue-400" />
                     <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">Anahtar Kelimeler</span>
                   </div>
                   <div className="flex flex-wrap gap-2">
                     {keywords.map((k, i) => (
                       <span key={i} className="bg-blue-500/10 text-blue-300 text-[11px] px-3 py-1.5 rounded-lg border border-blue-500/20 font-medium">
                         {k}
                       </span>
                     ))}
                   </div>
                 </div>
               )}

              <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-500 justify-end">
                <Zap className="w-3.5 h-3.5 text-blue-500" /> 2 kredi kullanıldı | Kalan: <span className="text-white font-medium">{user?.credits ?? 0}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SablonOzet;
