import React, { useState } from 'react';
import { Heart, CreditCard, Coffee, ShieldCheck, Mail, Sparkles, Building2, Landmark } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DonatePage = () => {
  const { user } = useAuth();
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const amounts = [
    { value: 50, label: '$50', icon: Coffee, desc: 'Destekçi' },
    { value: 100, label: '$100', icon: Heart, desc: 'Süper Destekçi', popular: true },
    { value: 250, label: '$250', icon: Sparkles, desc: 'Bronz Destekçi' },
    { value: 500, label: '$500', icon: Building2, desc: 'Gümüş Destekçi' },
    { value: 1000, label: '$1000', icon: Building2, desc: 'Altın Destekçi' },
    { value: 1500, label: '$1500', icon: Building2, desc: 'Elmas Destekçi' },
    { value: 2500, label: '$2500', icon: Building2, desc: 'Kurumsal Destekçi' },
    { value: 5000, label: '$5000', icon: Building2, desc: 'Platin Destekçi' },
  ];

  const handleDonate = async () => {
    // Determine the actual amount
    const amountToDonate = customAmount ? parseInt(customAmount) : selectedAmount;
    if (!amountToDonate || amountToDonate < 1) return;

    setLoading(true);
    try {
      if (paymentMethod === 'card') {
        const res = await axios.post(`${API}/checkout/create`, {
          package_id: `donation_${amountToDonate}`,
          type: 'donation'
        }, { withCredentials: true });
        
        if (res.data.url) {
          window.location.href = res.data.url;
        }
      } else {
        // Havale / EFT simulate
        setTimeout(() => {
          setLoading(false);
          setSuccess(true);
        }, 1500);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="h-full bg-[#f8fafc] overflow-y-auto w-full p-4 md:p-8 animate-fade-in flex items-center justify-center">
        <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8 text-center bg-gradient-to-br from-indigo-600 to-indigo-800 relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-5 border border-white/30 backdrop-blur-md shadow-lg">
                <Landmark className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Havale / EFT Bilgileri</h2>
              <p className="text-indigo-100 text-base font-medium max-w-xl mx-auto">
                Lütfen aşağıda belirtilen hesaplardan birine bağışınızı ({customAmount ? `$${customAmount}` : `$${selectedAmount}`}) gönderin. Desteğiniz sistemin açık kalmasını sağlıyor!
              </p>
            </div>
          </div>
          
          <div className="p-6 md:p-8 space-y-6">
            {/* TRY Account */}
            <div className="border-2 border-slate-100 rounded-xl p-5 hover:border-indigo-300 transition-colors bg-white">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-3">
                <span className="text-2xl shadow-sm rounded-full overflow-hidden w-8 h-8 flex items-center justify-center bg-slate-100">🇹🇷</span>
                <h3 className="text-lg font-bold text-slate-800">Türkiye — Yurt İçi Havale / EFT (TRY)</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Unvan</span>
                  <span className="font-bold text-slate-800 text-right">Mortanas Yapay Zeka Teknolojileri Sanayi Ticaret Limited Şirketi</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">IBAN</span>
                  <span className="font-bold text-slate-800 font-mono bg-slate-100 px-2 py-1 rounded text-[13px]">TR72 0001 5001 5800 7365 9198 50</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1">
                  <span className="text-slate-500 font-medium">Açıklama Notu</span>
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded text-right">İşleme özel referans (örn. "MRT-2026-MGY-001")</span>
                </div>
              </div>
            </div>

            {/* International Account */}
            <div className="border-2 border-slate-100 rounded-xl p-5 hover:border-indigo-300 transition-colors bg-white">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-3">
                <span className="text-2xl shadow-sm rounded-full overflow-hidden w-8 h-8 flex items-center justify-center bg-slate-100">🇬🇧</span>
                <h3 className="text-lg font-bold text-slate-800">İngiltere — Uluslararası Transfer (USD / GBP / EUR)</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Adı</span>
                  <span className="font-bold text-slate-800 text-right">Mortanas Company Limited</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Banka</span>
                  <span className="font-bold text-slate-800 text-right">Wise Payments Limited</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">IBAN</span>
                  <span className="font-bold text-slate-800 font-mono bg-slate-100 px-2 py-1 rounded text-[13px]">GB71 TRWI 6084 6439 8566 67</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">SWIFT/BIC</span>
                  <span className="font-bold text-slate-800 font-mono">TRWIGB2LXXX</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500 font-medium text-xs">Account No / Sort Code</span>
                  <span className="font-bold text-slate-800 font-mono"><span className="text-slate-400">Acc:</span> 39856667 <span className="text-slate-400 ml-2">Sort:</span> 60-84-64</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-start justify-between py-1">
                  <span className="text-slate-500 font-medium">Banka Adresi</span>
                  <span className="font-medium text-slate-800 text-right max-w-xs leading-snug">Worship Square, 65 Clifton Street, London, EC2A 4JE, United Kingdom</span>
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl flex items-start gap-4 mt-6">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <Mail className="w-5 h-5 text-indigo-600" />
              </div>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Bağış işleminizin ardından dekontunuzu <a href="mailto:destek@gazeteciai.com" className="font-bold text-indigo-600 hover:underline">destek@gazeteciai.com</a> adresine iletebilirsiniz. Ekibimiz transferi onayladıktan sonra bilgilendirileceksiniz.
              </p>
            </div>

            <div className="flex justify-center mt-6 pt-4 border-t border-slate-100">
              <button 
                onClick={() => setSuccess(false)}
                className="bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-700 px-8 py-3.5 rounded-xl font-bold transition-all w-full md:w-auto hover:border-slate-300 active:scale-[0.98]"
              >
                ← Geri Dön
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-[#f8fafc] overflow-y-auto w-full">
      {/* Header Banner - Daha dar (py-12 vs py-24) */}
      <div className="bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#db2777] pt-12 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="text-left flex-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">GazeteciAI'yi Destekleyin</h1>
            <p className="text-lg text-indigo-100 font-medium leading-relaxed drop-shadow-sm max-w-xl">
              Bağımsız ve nitelikli gazetecilik araçlarının destekçisi olun.
            </p>
          </div>
          <div className="hidden md:flex p-3 bg-white/10 rounded-2xl backdrop-blur-md shadow-2xl border border-white/20">
            <Heart className="w-10 h-10 text-pink-300 fill-current" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 -mt-8 relative z-20 pb-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Column - Form */}
          <div className="p-8 lg:p-10 flex-1 border-r border-slate-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
               <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                 1. Bağış Miktarı Seçin
               </h3>
               <div className="relative w-full md:w-48">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <span className="text-slate-500 font-bold">$</span>
                 </div>
                 <input
                   type="number"
                   placeholder="Farklı Miktar"
                   value={customAmount}
                   onChange={(e) => {
                     setCustomAmount(e.target.value);
                     if (e.target.value) setSelectedAmount(null);
                     else setSelectedAmount(50);
                   }}
                   className="w-full pl-8 pr-3 py-2 bg-slate-50 border-2 border-slate-200 rounded-lg text-sm font-bold text-slate-800 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10 transition-all outline-none placeholder:text-slate-400 placeholder:font-normal"
                 />
               </div>
            </div>
            
            {/* Horizontal Grid for Amounts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {amounts.map((amt) => {
                const isSelected = selectedAmount === amt.value && !customAmount;
                return (
                  <div 
                    key={amt.value}
                    onClick={() => { setSelectedAmount(amt.value); setCustomAmount(''); }}
                    className={`relative cursor-pointer rounded-xl p-3 border-2 transition-all duration-200 flex flex-col items-center justify-center min-h-[90px] ${
                      isSelected 
                        ? 'border-indigo-600 bg-indigo-50 shadow-md transform scale-[1.02]' 
                        : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
                    }`}
                  >
                    {amt.popular && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                        Popüler
                      </span>
                    )}
                    <div className={`text-lg font-extrabold ${isSelected ? 'text-indigo-700' : 'text-slate-700'}`}>{amt.label}</div>
                    <div className={`text-[10px] text-center mt-1 font-semibold leading-tight ${isSelected ? 'text-indigo-500' : 'text-slate-500'}`}>{amt.desc}</div>
                  </div>
                )
              })}
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-end">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
                  2. Ödeme Yöntemi
                </h3>

                <div className="space-y-4">
                  <label className={`flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-4 ring-indigo-500/10' : 'border-slate-200 hover:border-indigo-300 bg-white hover:bg-slate-50'}`}>
                    <input type="radio" className="w-5 h-5 text-indigo-600 border-gray-300 focus:ring-indigo-500" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                    <div className="ml-4 flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-xl transition-colors ${paymentMethod === 'card' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-base font-bold text-slate-800">Kredi / Banka Kartı</span>
                        <span className="text-xs text-slate-500 font-medium mt-0.5">Stripe ile güvenli anında ödeme</span>
                      </div>
                    </div>
                  </label>
                  <label className={`flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 ${paymentMethod === 'eft' ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-4 ring-indigo-500/10' : 'border-slate-200 hover:border-indigo-300 bg-white hover:bg-slate-50'}`}>
                    <input type="radio" className="w-5 h-5 text-indigo-600 border-gray-300 focus:ring-indigo-500" name="payment" checked={paymentMethod === 'eft'} onChange={() => setPaymentMethod('eft')} />
                    <div className="ml-4 flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-xl transition-colors ${paymentMethod === 'eft' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                        <Landmark className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-base font-bold text-slate-800">Havale / EFT</span>
                        <span className="text-xs text-slate-500 font-medium mt-0.5">Banka hesabımıza transfer</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex flex-col flex-1 justify-end">
                <button 
                  onClick={handleDonate}
                  disabled={loading || (!selectedAmount && !customAmount) || (customAmount && customAmount < 1)}
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white py-5 px-6 rounded-2xl font-bold text-xl shadow-xl shadow-indigo-600/25 transform transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Heart className="w-6 h-6 fill-current animate-pulse opacity-90" />
                      {customAmount ? `$${customAmount}` : `$${selectedAmount}`} Bağış Yap
                    </>
                  )}
                </button>
                <div className="bg-emerald-50 rounded-xl p-3.5 mt-4 flex items-center justify-center gap-2.5 border border-emerald-100/60 shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" /> 
                  <span className="text-xs font-semibold text-emerald-800">256-bit SSL şifreleme ile %100 güvenli ödeme</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Info */}
          <div className="w-full lg:w-[340px] bg-gradient-to-b from-slate-50 to-slate-100/50 p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-100">
            <div className="space-y-8">
              {/* Monthly Goal Section */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                <div className="flex justify-between items-end mb-3">
                  <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Aylık Sunucu Hedefi</h4>
                  <span className="text-sm font-extrabold text-indigo-600">%74</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full relative" style={{ width: '74%' }}>
                    <div className="absolute top-0 right-0 bottom-0 left-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Bu ayki altyapı giderlerimizi karşılamamıza çok az kaldı. Desteğiniz sistemin açık kalmasını sağlıyor.</p>
              </div>

              {/* Features List */}
              <div>
                <h4 className="font-bold text-slate-800 mb-5 text-xs uppercase tracking-wider flex items-center gap-2">
                  <Heart className="w-4 h-4 text-pink-500" /> Neden Destek Olmalısınız?
                </h4>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 bg-white shadow-sm p-2 rounded-xl text-indigo-600 border border-slate-50">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-[13px] text-slate-800 mb-1">Sürekli Gelişim</strong>
                      <span className="text-[11px] text-slate-500 leading-relaxed block">Daha güçlü ve yeni yapay zeka modelleri eklememizi destekler.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-0.5 bg-white shadow-sm p-2 rounded-xl text-emerald-600 border border-slate-50">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-[13px] text-slate-800 mb-1">Bağımsızlık</strong>
                      <span className="text-[11px] text-slate-500 leading-relaxed block">Sistemin reklamsız, tarafsız ve özgür bir altyapıda kalmasını sağlar.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200/60 pt-6">
              {/* Corporate Contact Section */}
              <div className="bg-indigo-900 rounded-xl p-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                
                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2.5 rounded-lg backdrop-blur-sm border border-white/10 flex-shrink-0">
                      <Building2 className="w-5 h-5 text-indigo-200" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-white text-xs tracking-wide">Kurumsal İşbirlikleri</h4>
                      <p className="text-[10px] text-indigo-200 mt-0.5 leading-tight p-0">Büyük paketler veya özel entegrasyonlar için bize ulaşın.</p>
                    </div>
                  </div>
                  <a 
                    href="mailto:destek@gazeteciai.com" 
                    className="flex items-center gap-2 text-xs text-indigo-900 font-bold bg-white hover:bg-indigo-50 px-4 py-2 rounded-lg justify-center transition-all shadow-sm w-full"
                  >
                    <Mail className="w-3.5 h-3.5" /> destek@gazeteciai.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonatePage;
