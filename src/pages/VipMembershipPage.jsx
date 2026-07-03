import React, { useState } from 'react';
import { Crown, Zap, ShieldCheck, Check, CreditCard, Sparkles, Star, Rocket } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const VipMembershipPage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Assume user.is_vip can be true/false. For now we use a small fallback.
  // We will display both VIP packages and Credit packages, but emphasize differently based on status.
  const isVip = user?.is_vip || false;

  const vipPackages = [
    { id: 'vip_1_month', title: '1 Aylık VIP', price: '$29', period: '/ ay', credits: '1000 Kredi', desc: 'Deneme ve kısa projelere uygun.', popular: false },
    { id: 'vip_6_months', title: '6 Aylık VIP', price: '$149', period: '/ 6 ay', credits: '7000 Kredi', desc: 'En çok tercih edilen avantajlı paket.', popular: true },
    { id: 'vip_12_months', title: '1 Yıllık VIP', price: '$249', period: '/ yıl', credits: '15000 Kredi', desc: 'Profesyoneller için sınırsız erişim.', popular: false },
  ];

  const creditPackages = [
    { id: 'credit_500', title: '500 Kredi', price: '$10', desc: 'Ekstra üretimler için.' },
    { id: 'credit_2000', title: '2000 Kredi', price: '$35', desc: 'Orta ölçekli projeler.' },
    { id: 'credit_5000', title: '5000 Kredi', price: '$75', desc: 'Yoğun kullanımlar için.' },
    { id: 'credit_15000', title: '15000 Kredi', price: '$150', desc: 'Büyük ölçekli üretim.' },
  ];

  const handlePurchase = async (pkg) => {
    setLoading(true);
    try {
      // Simulate API call for checkout
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
      }, 1500);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="h-full bg-[#f8fafc] w-full p-4 md:p-8 flex items-center justify-center animate-fade-in">
        <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden p-10 text-center">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/10">
            <Check className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">İşleminiz Başarılı!</h2>
          <p className="text-slate-500 text-lg mb-8">
            Satın alma işleminiz başarıyla tamamlandı. Yeni özelliklerinizi ve kredilerinizi hemen kullanmaya başlayabilirsiniz.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all w-full shadow-md hover:shadow-lg"
          >
            Panele Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-[#f8fafc] overflow-y-auto w-full">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 pt-5 pb-8 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="text-left flex-1">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white font-bold text-xs uppercase tracking-wider mb-2 border border-white/30">
              <Star className="w-4 h-4" /> Ayrıcalıklar Dünyası
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">
              VIP Üyeliğe Geçin
            </h1>
            <p className="text-base md:text-lg text-amber-50 font-medium leading-relaxed drop-shadow-sm max-w-2xl">
              Sınırları kaldırın, özel yapay zeka asistanlarına erişin ve üretim gücünüzü katlayın. Üstelik VIP üyeler özel kredi yükleme imkanına sahiptir.
            </p>
          </div>
          <div className="hidden md:flex p-4 bg-white/10 rounded-3xl backdrop-blur-md shadow-2xl border border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <Crown className="w-16 h-16 text-yellow-300 fill-current drop-shadow-lg" />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-6 relative z-20 pb-4">
        
        {/* VIP Packages Section */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> VIP Abonelik Paketleri
            </h2>
            <p className="text-sm md:text-base text-slate-500 mt-1">Daha fazla güç, tam erişim ve özel destek için size en uygun paketi seçin.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {vipPackages.map((pkg) => (
              <div key={pkg.id} className={`bg-white rounded-3xl border-2 transition-all duration-300 relative flex flex-col ${pkg.popular ? 'border-amber-500 shadow-xl shadow-amber-500/10 transform md:-translate-y-2' : 'border-slate-100 hover:border-amber-300 shadow-sm'}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5" /> En Çok Tercih Edilen
                  </div>
                )}
                <div className="p-4 flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-0.5">{pkg.title}</h3>
                  <p className="text-[11px] text-slate-500 mb-3 h-8">{pkg.desc}</p>
                  <div className="flex items-end gap-1 mb-3">
                    <span className="text-2xl font-extrabold text-slate-800">{pkg.price}</span>
                    <span className="text-slate-500 text-xs font-medium mb-1">{pkg.period}</span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-amber-600 font-bold" />
                      </div>
                      <span className="text-xs font-medium text-slate-700">Tüm VIP Asistanlara Erişim</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-amber-600 font-bold" />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{pkg.credits} Hediye</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-amber-600 font-bold" />
                      </div>
                      <span className="text-xs font-medium text-slate-700">Öncelikli Destek</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 pt-0 mt-auto">
                  <button 
                    onClick={() => handlePurchase(pkg)}
                    disabled={loading}
                    className={`w-full py-2 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {loading ? <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div> : 'VIP Ol'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Packages Section (Always visible, but copy changes slightly) */}
        <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-slate-800 flex items-center gap-2 mb-0.5">
                  <Zap className="w-5 h-5 text-indigo-500" /> Kredi Yükle
                </h2>
                <p className="text-sm text-slate-500 max-w-lg">
                  Kredileriniz mi bitti? Hiç sorun değil! Sadece VIP üyelerin yararlanabileceği indirimli kredi paketleri ile üretmeye hız kesmeden devam edin.
                </p>
              </div>
              {!isVip && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2 rounded-xl flex items-center gap-3 max-w-sm">
                  <ShieldCheck className="w-5 h-5 flex-shrink-0 text-amber-500" />
                  <span className="text-[11px] font-semibold leading-relaxed">Bu kredi paketlerini satın alabilmek için öncelikle VIP üye olmanız gerekmektedir.</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {creditPackages.map((pkg) => (
                <div key={pkg.id} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl hover:border-indigo-300 hover:bg-white transition-all group overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-100 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{pkg.title}</h4>
                  <div className="text-lg font-extrabold text-slate-800 mb-1.5">{pkg.price}</div>
                  <p className="text-[10px] text-slate-500 mb-3 font-medium">{pkg.desc}</p>
                  <button 
                    onClick={() => handlePurchase(pkg)}
                    disabled={loading}
                    className="w-full bg-white border border-slate-200 text-slate-700 py-1.5 rounded-xl font-bold text-[11px] hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    <CreditCard className="w-4 h-4" /> Yükle
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default VipMembershipPage;
