import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import { Loader2, Zap, Copy, CheckCircle, Download, Image as ImageIcon, Sparkles, RefreshCcw } from 'lucide-react';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ImageGeneratorBase = ({ appName, type, instruction, aspect = '1:1' }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [description, setDescription] = useState('');
  const [generating, setGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Pollinations handles dimensions
  const getDims = () => {
    switch (aspect) {
      case '16:9': return '&width=1024&height=576';
      case '9:16': return '&width=576&height=1024';
      case '3:4': return '&width=768&height=1024';
      default: return '&width=1024&height=1024'; // 1:1
    }
  };

  const handleGenerate = async () => {
    if (!description.trim()) return;
    setGenerating(true);
    setError('');
    setImageUrl('');
    setGeneratedPrompt('');

    try {
      // 1. Ask LLM to create a prompt
      const systemPrompt = `You are an expert AI image prompt engineer. 
Task: Create a highly detailed, descriptive English prompt for Midjourney/DALL-E based on the user's input.
App Type: ${type}
Style Instruction: ${instruction}
User's Idea: ${description.trim()}

Rules:
1. ONLY return the final English prompt text. 
2. Do not include any conversational text, explanations, or quotes.
3. Be highly descriptive about lighting, camera angle, medium, and mood.`;

      const res = await axios.post(`${API}/assistant/chat`, {
        messages: [{ role: 'user', content: systemPrompt }]
      }, { withCredentials: true });

      let engPrompt = res.data.response || res.data.assistant_message?.content || res.data;
      if (typeof engPrompt === 'object' && engPrompt !== null && engPrompt.length) engPrompt = engPrompt[0]?.content || 'abstract concept';
      
      // Clean quotes if any
      engPrompt = engPrompt.replace(/^['"]|['"]$/g, '').trim();

      setGeneratedPrompt(engPrompt);
      
      // 2. Fetch image from pollinations.ai
      const finalUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(engPrompt)}?nologo=true${getDims()}&seed=${Math.floor(Math.random() * 100000)}`;
      
      // preload image to ensure it loads before showing
      const img = new Image();
      img.onload = () => {
        setImageUrl(finalUrl);
        setGenerating(false);
        deductCredits(2);
      };
      img.onerror = () => {
        setError('Görsel yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
        setGenerating(false);
      };
      img.src = finalUrl;

    } catch (err) {
      setError(err.response?.data?.detail || 'Görsel üretimi başarısız oldu.');
      setGenerating(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden w-full h-full">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-5xl relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-purple-900/40 border border-purple-500/20 rounded-[20px] p-2.5 sm:p-3 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent to-purple-500/5 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 border border-purple-400/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(168,85,247,0.3)] relative group overflow-hidden">
              <ImageIcon className="w-7 h-7 sm:w-8 sm:h-8 text-purple-300 relative z-10" />
            </div>
            
            <div className="flex-1 flex flex-col justify-center min-w-0 w-full overflow-hidden">
              <h1 className="text-lg sm:text-xl md:text-2xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-slate-400 mb-0.5 lg:mb-1 tracking-tight drop-shadow-sm whitespace-normal break-words line-clamp-2">
                {appName}
              </h1>
              <p className="text-[10px] sm:text-xs font-body text-purple-100/80 leading-snug whitespace-normal break-words line-clamp-2 md:line-clamp-none flex-1 mt-0.5">
                Gelişmiş yapay zeka ile profesyonel ve çarpıcı {appName.toLowerCase()} oluşturun.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 pb-6">
          
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden h-[635px] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500/50 to-fuchsia-500/50"></div>
            
            {/* Results Section (Top) */}
            <div className="flex-1 flex flex-col items-center justify-center mb-6 min-h-[300px]">
              {!imageUrl && !generating && (
                <div className="text-center opacity-50 flex flex-col items-center">
                  <ImageIcon className="w-16 h-16 text-slate-500 mb-4 opacity-50" />
                  <p className="text-sm text-slate-400">Üretilen görsel burada görünecektir.</p>
                </div>
              )}

              {generating && (
                <div className="text-center flex flex-col items-center">
                  <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
                  <p className="text-sm font-medium text-purple-200 animate-pulse">YZ Modelinden görsel işleniyor...</p>
                  <p className="text-[11px] text-slate-500 mt-2">Bu işlem birkaç saniye sürebilir.</p>
                </div>
              )}

              {imageUrl && !generating && (
                <div className="w-full flex justify-center fade-in">
                  <img
                    src={imageUrl}
                    alt="AI Generated"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[400px] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10 object-contain"
                  />
                </div>
              )}
            </div>

            {/* Inputs Section (Bottom) */}
            <div className="flex-shrink-0 flex flex-col gap-4">
              <div className="flex flex-col space-y-3">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  Düşüncenizi Tarif Edin
                </label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Nasıl bir görsel istiyorsunuz? Detaylıca anlatın..."
                  className="w-full bg-slate-900/40 border border-white/10 rounded-2xl p-4 text-sm text-slate-200 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 outline-none resize-none transition-all placeholder:text-slate-600 shadow-inner h-[100px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={handleGenerate}
                  disabled={generating || !description.trim()}
                  className="w-full sm:w-auto flex-1 group relative flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 py-[11px] rounded-xl font-bold text-sm sm:text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />}
                  {generating ? 'Görsel Üretiliyor...' : 'Görsel Oluştur'}
                </button>
                <div className="text-[10px] text-slate-500 flex flex-col items-center sm:items-start justify-center">
                  <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-fuchsia-500" /> 1 kredi kullanılır</span>
                  <span className="opacity-80">Kalan: <span className="text-white">{user?.credits ?? 0}</span></span>
                </div>
              </div>
              
              {error && <p className="text-sm text-red-500 font-medium text-center mt-2">{error}</p>}
            </div>

          </div>

          {generatedPrompt && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Kullanılan YZ İstemi (Prompt)</h3>
                <button
                  onClick={handleCopyPrompt}
                  className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors bg-purple-500/10 px-3 py-1.5 rounded-lg border border-purple-500/20"
                >
                  {copied ? <CheckCircle className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
              </div>
              <div className="bg-black/50 rounded-xl p-4 text-xs font-mono text-slate-300 leading-relaxed max-h-[100px] overflow-y-auto custom-scrollbar">
                {generatedPrompt}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ImageGeneratorBase;
