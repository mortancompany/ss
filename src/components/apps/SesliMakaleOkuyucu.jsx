import React, { useState } from 'react';
import { Loader2, Copy, FileAudio, ChevronRight } from 'lucide-react';
import axios from 'axios';

const SesliMakaleOkuyucu = ({ assistantId, appName, onConversationCreated }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const promptInfo = `Sesli Makale Okuyucu (Metin Düzenleme) olarak şu metni/içeriği işle:\n\n${input}\n\nBu metni bilgisayar veya AI tarafından seslendirilmek üzere telaffuz dostu, akıcı ve radyo/podcast anlatım dökümü formunda düzenle. Kısaltmaları aç, zor okunacak yerleri düzelt.`;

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

  return (
    <div className="flex-1 overflow-y-auto relative bg-[#0a0a0f] flex justify-center px-6 sm:px-10 py-10 overflow-x-hidden">
      <div className="w-full max-w-5xl relative z-10">
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/80 via-slate-900/80 to-blue-900/40 border border-blue-500/20 rounded-[20px] p-4 mb-5 shadow-2xl backdrop-blur-xl group/banner">
          <div className="flex flex-col md:flex-row items-center gap-5 relative z-10 w-full">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center shadow-lg relative group overflow-hidden">
              <FileAudio className="w-7 h-7 text-blue-300 relative z-10 transition-transform group-hover:scale-110" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-1">
                Sesli Makale Okuyucu (Metin Düzenleme)
              </h1>
              <p className="text-sm text-blue-100/70">
                Metinleri seslendirilmeye en uygun formata dönüştürür.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col">
          <div className="space-y-6 flex-1 flex flex-col">
            <div className="space-y-3 flex flex-col flex-1">
              <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                Girdi (Metin / Notlar)
              </label>
              <div className="relative group flex-1 flex flex-col">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="İçeriğinizi buraya yapıştırın..."
                  className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl p-4 text-sm text-slate-200 focus:border-blue-500/50 outline-none resize-none transition-all min-h-[120px]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleGenerate}
                disabled={!input.trim() || loading}
                className="w-full bg-white text-black hover:bg-slate-200 py-3.5 rounded-xl font-bold transition-all disabled:opacity-50 flex items-center gap-2 justify-center"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                {loading ? 'İşleniyor...' : 'Çalıştır & İşle'}
              </button>
              {error && <p className="text-sm text-red-500 font-medium text-center mt-3">{error}</p>}
            </div>
          </div>
        </div>

        {result && (
          <div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-10 shadow-2xl relative overflow-hidden mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white tracking-tight">Sonuç</h3>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="Kopyala"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
            <div className="prose prose-sm sm:prose-base max-w-none prose-invert whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default SesliMakaleOkuyucu;
