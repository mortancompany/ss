import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import {
  Send, Plus, Trash2, MessageSquare, MessageCircle, ArrowLeft, Zap, Loader2, Globe, Clock,
  Home, AppWindow, Grid, Star, PlusSquare, Crown, Printer, Download, X, Edit2, Check
} from 'lucide-react';
import OzetOlusturucu from '@/components/apps/OzetOlusturucu';
import DosyaOzet from '@/components/apps/DosyaOzet';
import UrlOzet from '@/components/apps/UrlOzet';
import KarsilastirmaOzet from '@/components/apps/KarsilastirmaOzet';
import SablonOzet from '@/components/apps/SablonOzet';
import KariyerPlanlayici from '@/components/apps/KariyerPlanlayici';
import RoportajSimilasyonu from '@/components/apps/RoportajSimilasyonu';
import EtikKararRehberi from '@/components/apps/EtikKararRehberi';
import HaberDiliGelistirici from '@/components/apps/HaberDiliGelistirici';
import HaberKaynagiAnalizi from '@/components/apps/HaberKaynagiAnalizi';
import HaberFikriUretici from '@/components/apps/HaberFikriUretici';
import KoseTaslakOlusturucu from '@/components/apps/KoseTaslakOlusturucu';
import ArgumanGuclendirici from '@/components/apps/ArgumanGuclendirici';
import ElestirelOkuma from '@/components/apps/ElestirelOkuma';
import MetaforUretici from '@/components/apps/MetaforUretici';
import KoseBaslikUretici from '@/components/apps/KoseBaslikUretici';
import AlintiVeAnekdotBulucu from '@/components/apps/AlintiVeAnekdotBulucu';
import TersPiramit from '@/components/apps/TersPiramit';
import SpotUretici from '@/components/apps/SpotUretici';
import BultenCevirici from '@/components/apps/BultenCevirici';
import SeoBaslikUretici from '@/components/apps/SeoBaslikUretici';
import RoportajDuzenleyici from '@/components/apps/RoportajDuzenleyici';
import ArkaPlanDerleyici from '@/components/apps/ArkaPlanDerleyici';
import SosyalMedyaHaber from '@/components/apps/SosyalMedyaHaber';
import VeriHaberlestirici from '@/components/apps/VeriHaberlestirici';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy, addDoc, doc, updateDoc } from 'firebase/firestore';

import AkademikVeriTarama from '@/components/apps/AkademikVeriTarama';
import ArastirmaSorusu from '@/components/apps/ArastirmaSorusu';
import VeriGorsellestirmeFikir from '@/components/apps/VeriGorsellestirmeFikir';
import HaberDosyasiKurgucu from '@/components/apps/HaberDosyasiKurgucu';
import UluslararasiKaynakTarama from '@/components/apps/UluslararasiKaynakTarama';
import UzmanGorusBulucu from '@/components/apps/UzmanGorusBulucu';
import TarihselArsivTaramasi from '@/components/apps/TarihselArsivTaramasi';
import ZamanCizelgesiOlusturucu from '@/components/apps/ZamanCizelgesiOlusturucu';

import MerakUyandiranManset from '@/components/apps/MerakUyandiranManset';
import SoruManset from '@/components/apps/SoruManset';
import ListeManset from '@/components/apps/ListeManset';
import KisaManset from '@/components/apps/KisaManset';
import SeoKlasikManset from '@/components/apps/SeoKlasikManset';
import ZitlikManset from '@/components/apps/ZitlikManset';
import KelimeOyunuManset from '@/components/apps/KelimeOyunuManset';
import AlintiOdakliManset from '@/components/apps/AlintiOdakliManset';

import BultenYazici from '@/components/apps/BultenYazici';
import BultenBasligi from '@/components/apps/BultenBasligi';
import BultenKisaltici from '@/components/apps/BultenKisaltici';
import GazeteciEpostasi from '@/components/apps/GazeteciEpostasi';
import SosyalMedyaPr from '@/components/apps/SosyalMedyaPr';
import MedyaHukukuveTelif from '@/components/apps/MedyaHukukuveTelif';
import KreatifBlokKirici from '@/components/apps/KreatifBlokKirici';
import AntitezCurutucu from '@/components/apps/AntitezCurutucu';
import KoseYazariUslupDonusturucu from '@/components/apps/KoseYazariUslupDonusturucu';
import BultenEtkiDenetimi from '@/components/apps/BultenEtkiDenetimi';
import BultenMedyaHedefleme from '@/components/apps/BultenMedyaHedefleme';
import BultenRaporu from '@/components/apps/BultenRaporu';

import VeriDogrulama from '@/components/apps/VeriDogrulama';
import GorselTeyit from '@/components/apps/GorselTeyit';
import AlintiTeyidi from '@/components/apps/AlintiTeyidi';
import SiyasiDemecTeyidi from '@/components/apps/SiyasiDemecTeyidi';
import BilimselHaberTeyidi from '@/components/apps/BilimselHaberTeyidi';
import SoylentiAnalizi from '@/components/apps/SoylentiAnalizi';
import DeepfakeAnalizi from '@/components/apps/DeepfakeAnalizi';
import TarihiOlayTeyidi from '@/components/apps/TarihiOlayTeyidi';

import SesKaydiDesifresi from '@/components/apps/SesKaydiDesifresi';
import VideoRoportajDesifresi from '@/components/apps/VideoRoportajDesifresi';
import ToplantiNotuCikarici from '@/components/apps/ToplantiNotuCikarici';
import DesifreTemizleyici from '@/components/apps/DesifreTemizleyici';
import ZamanDamgaliDesifre from '@/components/apps/ZamanDamgaliDesifre';
import YabanciDilDesifre from '@/components/apps/YabanciDilDesifre';
import KonusmaciAyirici from '@/components/apps/KonusmaciAyirici';
import SesliMakaleOkuyucu from '@/components/apps/SesliMakaleOkuyucu';

import PodcastMetni from '@/components/apps/PodcastMetni';
import RadyoHaberMetni from '@/components/apps/RadyoHaberMetni';
import VideoHaberMetni from '@/components/apps/VideoHaberMetni';
import KisaReelsMetni from '@/components/apps/KisaReelsMetni';
import BelgeselMetni from '@/components/apps/BelgeselMetni';
import SesliKoseYazisi from '@/components/apps/SesliKoseYazisi';
import MasalHikayeMetni from '@/components/apps/MasalHikayeMetni';
import AnonsReklamMetni from '@/components/apps/AnonsReklamMetni';

import {
  MansetResmi,
  CokluKare,
  CiltPro,
  SosyalMedyaGorseli,
  InfografikTasarimi,
  StoryboardTasarimi,
  StilTransferi,
  UrunCekimi
} from '@/components/apps/GorselAletleri';
import KisiselDanismaRehberi from '@/components/apps/KisiselDanismaRehberi';
import KoseYazariRehberi from '@/components/apps/KoseYazariRehberi';
import HaberYazmaRehberi from '@/components/apps/HaberYazmaRehberi';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// App configs per assistant
const ASSISTANT_APPS = {
  'arastirma': [
    { id: 'akademik-veri', label: 'Akademik Veri Tarayıcı', component: AkademikVeriTarama },
    { id: 'arastirma-sorusu', label: 'Araştırma Sorusu Jeneratörü', component: ArastirmaSorusu },
    { id: 'veri-gorsellestirme', label: 'Veri Görselleştirme Fikirleri', component: VeriGorsellestirmeFikir },
    { id: 'haber-dosyasi', label: 'Haber Dosyası Kurgucu', component: HaberDosyasiKurgucu },
    { id: 'uluslararasi-kaynak', label: 'Uluslararası Kaynak Tarayıcı', component: UluslararasiKaynakTarama },
    { id: 'uzman-gorus', label: 'Uzman Görüş Profilleyici', component: UzmanGorusBulucu },
    { id: 'tarihsel-arsiv', label: 'Tarihsel Arşiv Bağlamı', component: TarihselArsivTaramasi },
    { id: 'zaman-cizelgesi', label: 'Zaman Çizelgesi Oluşturucu', component: ZamanCizelgesiOlusturucu }
  ],
  'dogruluk-kontrolu': [
    { id: 'veri-dogrulama', label: 'Veri & İstatistik Teyidi', component: VeriDogrulama },
    { id: 'gorsel-teyit', label: 'Görsel & Video Rehberi', component: GorselTeyit },
    { id: 'siyasi-demec', label: 'Siyasi Demeç Kontrolü', component: SiyasiDemecTeyidi },
    { id: 'alinti-teyit', label: 'Alıntı & Kaynak Doğrulama', component: AlintiTeyidi },
    { id: 'bilim-saglik', label: 'Bilim & Sağlık Teyidi', component: BilimselHaberTeyidi },
    { id: 'soylenti', label: 'İnternet Söylentisi Analizi', component: SoylentiAnalizi },
    { id: 'deepfake', label: 'Deepfake & YZ Analizi', component: DeepfakeAnalizi },
    { id: 'tarih-teyit', label: 'Tarihi Olay Doğrulama', component: TarihiOlayTeyidi }
  ],
  'ozet-motoru': [
    { id: 'ozet', label: 'Metin Özetleyici', component: OzetOlusturucu },
    { id: 'dosya-ozet', label: 'Dosyadan Özet', component: DosyaOzet },
    { id: 'url-ozet', label: 'Bağlantı (URL) Özeti', component: UrlOzet },
    { id: 'karsilastirma-ozet', label: 'Karşılaştırmalı Özet', component: KarsilastirmaOzet },
    { id: 'sablon-ozet', label: 'Şablonlu Özet', component: SablonOzet },
    { id: 'bulten-kisaltici', label: 'Bülten Kısaltıcı', component: BultenKisaltici },
    { id: 'ters-piramit', label: 'Ters Piramit Çevirici', component: TersPiramit },
    { id: 'elestirel-okuma', label: 'Eleştirel Okuma Özeti', component: ElestirelOkuma }
  ],
  'kisisel-danisma': [
    { id: 'rehber', label: 'Bu Bölüm Ne İşe Yarar?', component: KisiselDanismaRehberi },
    { id: 'kariyer', label: 'Kariyer Planlayıcı', component: KariyerPlanlayici },
    { id: 'roportaj', label: 'Röportaj Simülasyonu', component: RoportajSimilasyonu },
    { id: 'etik', label: 'Etik Karar Rehberi', component: EtikKararRehberi },
    { id: 'uslup', label: 'Yazı Dili Geliştirici', component: HaberDiliGelistirici },
    { id: 'teyit', label: 'Kaynak Analizi', component: HaberKaynagiAnalizi },
    { id: 'fikir', label: 'Haber Fikri Üretici', component: HaberFikriUretici },
    { id: 'medya-hukuku', label: 'Medya Hukuku & Telif', component: MedyaHukukuveTelif },
    { id: 'kreatif-blok', label: 'Kreatif Blok Kırıcı', component: KreatifBlokKirici }
  ],
  'haber-yazma': [
    { id: 'rehber', label: 'Premium Kullanım Rehberi', component: HaberYazmaRehberi },
    { id: 'ters-piramit', label: '5N1K / Ters Piramit', component: TersPiramit },
    { id: 'spot-uretici', label: 'Spot ve Giriş Üretici', component: SpotUretici },
    { id: 'bulten-cevirici', label: 'Bülten & Haber Dönüştürücü', component: BultenCevirici },
    { id: 'seo-baslik', label: 'SEO Başlık Üretici', component: SeoBaslikUretici },
    { id: 'roportaj-duzenleyici', label: 'Deşifre & Alıntı Düzenleyici', component: RoportajDuzenleyici },
    { id: 'arka-plan', label: 'Arka Plan & Bağlam Derleyici', component: ArkaPlanDerleyici },
    { id: 'veri-haberlestirici', label: 'Veri Gazeteciliği Çevirmeni', component: VeriHaberlestirici },
    { id: 'sosyal-medya-haber', label: 'Sosyal Medya Formatı', component: SosyalMedyaHaber }
  ],
  'kose-yazari': [
    { id: 'rehber', label: 'Premium Kullanım Rehberi', component: KoseYazariRehberi },
    { id: 'kose-taslak', label: 'Yazı Taslağı', component: KoseTaslakOlusturucu },
    { id: 'arguman', label: 'Argüman Güçlendirici', component: ArgumanGuclendirici },
    { id: 'elestiri', label: 'Eleştirel Okuma', component: ElestirelOkuma },
    { id: 'metafor', label: 'Metafor Üretici', component: MetaforUretici },
    { id: 'manset', label: 'Manşet Jeneratörü', component: KoseBaslikUretici },
    { id: 'alinti', label: 'Alıntı ve Anekdot Bulucu', component: AlintiVeAnekdotBulucu },
    { id: 'antitez', label: 'Antitez & Karşıt Görüş', component: AntitezCurutucu },
    { id: 'uslup-persona', label: 'Üslup & Persona Dönüştürücü', component: KoseYazariUslupDonusturucu }
  ],
  'manset-uretici': [
    { id: 'merak-manset', label: 'Duygusal & Merak Uyandıran', component: MerakUyandiranManset },
    { id: 'soru-manset', label: 'Soru Formu Başlıklar', component: SoruManset },
    { id: 'liste-manset', label: 'Rakam & Liste Başlıkları', component: ListeManset },
    { id: 'kisa-manset', label: 'Kısa & Çarpıcı Manşetler', component: KisaManset },
    { id: 'seo-klasik', label: 'SEO & Klasik Gazete', component: SeoKlasikManset },
    { id: 'zitlik-manset', label: 'Zıtlık & Çelişki Başlıkları', component: ZitlikManset },
    { id: 'kelime-oyunu-manset', label: 'Kelime Oyunu & Nükte', component: KelimeOyunuManset },
    { id: 'alinti-odakli-manset', label: 'Alıntı & Çarpıcı Söz', component: AlintiOdakliManset }
  ],
  'basin-bulteni': [
    { id: 'bulten-cevirici', label: 'Bülten / Haber Dönüştürücü', component: BultenCevirici },
    { id: 'bulten-yazici', label: 'Basın Bülteni Yazarı', component: BultenYazici },
    { id: 'bulten-basligi', label: 'Başlık & Konu Optimize Et', component: BultenBasligi },
    { id: 'bulten-kisaltici', label: 'Asansör Cümlesi & Özet', component: BultenKisaltici },
    { id: 'gazeteci-epostasi', label: 'Gazeteci Pitch E-postası', component: GazeteciEpostasi },
    { id: 'sosyal-medya-pr', label: 'Sosyal Medya PR Kiti', component: SosyalMedyaPr },
    { id: 'bulten-etki-denetimi', label: 'Bülten Etki & SEO Denetimi', component: BultenEtkiDenetimi },
    { id: 'bulten-medya-hedefleme', label: 'Medya Hedefleme & Desk Seçimi', component: BultenMedyaHedefleme },
    { id: 'bulten-raporu', label: 'Otomatik Bülten Raporu', component: BultenRaporu }
  ],
  'haber-desifre': [
    { id: 'ses-kaydi-desifresi', label: 'Ses Kaydı Deşifreleyici', component: SesKaydiDesifresi },
    { id: 'video-roportaj-desifresi', label: 'Video Röportaj Deşifresi', component: VideoRoportajDesifresi },
    { id: 'toplanti-notu', label: 'Toplantı Notu Çıkarıcı', component: ToplantiNotuCikarici },
    { id: 'desifre-temizleyici', label: 'Deşifre Temizleyici', component: DesifreTemizleyici },
    { id: 'zaman-damgali-desifre', label: 'Zaman Damgalı Deşifre', component: ZamanDamgaliDesifre },
    { id: 'yabanci-dil-desifre', label: 'Yabancı Dil Çevirici', component: YabanciDilDesifre },
    { id: 'konusmaci-ayirici', label: 'Konuşmacı Ayırıcı', component: KonusmaciAyirici },
    { id: 'sesli-makale-okuyucu', label: 'Makale Format Düzenleyici', component: SesliMakaleOkuyucu }
  ],
  'gorsel-uretim': [
    { id: 'manset-resmi', label: 'Manşet Resmi Oluşturucu', component: MansetResmi },
    { id: 'coklu-kare', label: 'Çoklu Kare Görseli', component: CokluKare },
    { id: 'portre-pro', label: 'Cilt ve Portre İyileştirici', component: CiltPro },
    { id: 'sosyal-medya', label: 'Sosyal Medya Şablonu', component: SosyalMedyaGorseli },
    { id: 'infografik', label: 'İnfografik Tasarımı', component: InfografikTasarimi },
    { id: 'storyboard', label: 'Hikaye Panosu (Storyboard)', component: StoryboardTasarimi },
    { id: 'stil-transferi', label: 'Sanatsal Stil Aktarımı', component: StilTransferi },
    { id: 'urun-cekimi', label: 'Ürün Kurgu Fotoğrafçısı', component: UrunCekimi }
  ],
  'metin-seslendirme': [
    { id: 'podcast-metni', label: 'Podcast Metni Oluşturucu', component: PodcastMetni },
    { id: 'radyo-haber', label: 'Radyo Haber Bülteni', component: RadyoHaberMetni },
    { id: 'video-haber', label: 'Video / YouTube Anlatım Metni', component: VideoHaberMetni },
    { id: 'kisa-reels', label: 'Kısa Format Seslendirme', component: KisaReelsMetni },
    { id: 'belgesel-metni', label: 'Belgesel Seslendirme Metni', component: BelgeselMetni },
    { id: 'sesli-kose', label: 'Sesli Köşe Yazısı', component: SesliKoseYazisi },
    { id: 'masal-hikaye', label: 'Masal ve Hikaye Anlatım Metni', component: MasalHikayeMetni },
    { id: 'anons-reklam', label: 'Anons ve Reklam Seslendirme', component: AnonsReklamMetni }
  ]
};

// Global cache for assistant view data to achieve instant transitions between tools
const globalAssistantConfigCache = new Map();
const globalAssistantConversationsCache = new Map();
const globalAssistantMessagesCache = new Map();

const AssistantView = ({ assistantId, onBack, onShowVipModal }) => {
  const { user, refreshUser, deductCredits } = useAuth();
  const [config, setConfig] = useState(() => globalAssistantConfigCache.get(assistantId) || null);
  const [conversations, setConversations] = useState(() => globalAssistantConversationsCache.get(assistantId) || []);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [viewMode, setViewMode] = useState('welcome'); // 'welcome' | 'app' | 'chat'
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(() => !globalAssistantConfigCache.has(assistantId));
  const [editingConvId, setEditingConvId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // WordPress Modal State
  const [wpModal, setWpModal] = useState(null);
  const [wpUrl, setWpUrl] = useState('');
  const [wpUser, setWpUser] = useState('');
  const [wpPass, setWpPass] = useState('');
  const [wpLoading, setWpLoading] = useState(false);

  // Load config + conversations
  useEffect(() => {
    const hasCache = globalAssistantConfigCache.has(assistantId);
    if (!hasCache) {
      setLoading(true);
    } else {
      setLoading(false);
      setConfig(globalAssistantConfigCache.get(assistantId));
      if (globalAssistantConversationsCache.has(assistantId)) {
        setConversations(globalAssistantConversationsCache.get(assistantId));
      }
    }

    const load = async () => {
      try {
        let configData = globalAssistantConfigCache.get(assistantId);
        if (!configData) {
          const configRes = await axios.get(`${API}/assistant/config/${assistantId}`, { withCredentials: true });
          configData = configRes.data;
          globalAssistantConfigCache.set(assistantId, configData);
          setConfig(configData);
        }
        
        if (user) {
          const q = query(collection(db, 'conversations'), where('assistantId', '==', assistantId), where('userId', '==', user.user_id));
          const snap = await getDocs(q);
          const conversationsData = snap.docs.map(doc => ({ conversation_id: doc.id, ...doc.data() }));
          globalAssistantConversationsCache.set(assistantId, conversationsData);
          setConversations(conversationsData);
        }
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error('Failed to load assistant:', err);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [assistantId, user?.user_id]);

  // Load messages when conversation changes
  useEffect(() => {
    if (!activeConvId || !user) { setMessages([]); return; }

    if (globalAssistantMessagesCache.has(activeConvId)) {
      setMessages(globalAssistantMessagesCache.get(activeConvId));
    } else {
      setMessages([]);
    }

    const loadMessages = async () => {
      try {
        const q = query(collection(db, 'conversations', activeConvId, 'messages'), orderBy('created_at', 'asc'));
        const snap = await getDocs(q);
        const loadedMessages = snap.docs.map(doc => ({ message_id: doc.id, ...doc.data() }));
        globalAssistantMessagesCache.set(activeConvId, loadedMessages);
        setMessages(loadedMessages);
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error(err);
        }
      }
    };
    loadMessages();
  }, [activeConvId, assistantId, user?.user_id]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const refreshConversations = useCallback(async () => {
    try {
      if (!user) return;
      const q = query(collection(db, 'conversations'), where('assistantId', '==', assistantId), where('userId', '==', user.user_id));
      const snap = await getDocs(q);
      setConversations(snap.docs.map(doc => ({ conversation_id: doc.id, ...doc.data() })));
    } catch {}
  }, [assistantId, user?.user_id]);

  const handleNewConversation = async () => {
    try {
      if (!user) return;
      const docRef = await addDoc(collection(db, 'conversations'), {
        userId: user.user_id,
        assistantId: assistantId,
        title: 'Yeni Sohbet',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      setActiveConvId(docRef.id);
      setMessages([]);
      await refreshConversations();
    } catch {}
  };

  const handleSaveToWorkspace = async (content, isFavorite = true) => {
    try {
      if (!user) return;
      await addDoc(collection(db, 'items'), {
        userId: user.user_id,
        folderId: null,
        title: config?.name || 'Asistan Çıktısı',
        content: content,
        type: 'text',
        is_favorite: isFavorite,
        createdAt: new Date().toISOString()
      });
      // Optional: non-intrusive feedback
      const el = document.getElementById('toast');
      if (el) {
        el.textContent = "Haber / Taslak Arşivine kaydedildi!";
        el.style.opacity = '1';
        setTimeout(() => { el.style.opacity = '0'; }, 2000);
      } else {
        alert("Haber / Taslak Arşivine kaydedildi!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportText = (content) => {
    const defaultTitle = config?.name || 'Icerik';
    const contentHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>${defaultTitle}</title></head>
      <body>
        <h1>${defaultTitle}</h1>
        <p style="white-space: pre-wrap;">${content || ''}</p>
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff', contentHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${defaultTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = (content) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${config?.name || 'İçerik'}</title>
          <style>
            body { font-family: sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; color: #333; line-height: 1.6; }
            h1 { color: #111; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
            pre { white-space: pre-wrap; font-family: inherit; font-size: 1rem; }
          </style>
        </head>
        <body>
          <h1>${config?.name || 'İçerik'}</h1>
          <pre>${content}</pre>
          <script>
            window.onload = function() { window.print(); window.close(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleWpExport = async (e) => {
    e.preventDefault();
    if (!wpUrl || !wpUser || !wpPass || !wpModal) return alert("Lütfen tüm alanları doldurun.");
    setWpLoading(true);
    try {
      const url = wpUrl.replace(/\/$/, '') + '/wp-json/wp/v2/posts';
      const credentials = btoa(`${wpUser}:${wpPass}`);
      
      const formattedContent = wpModal.split('\n').filter(p => p.trim()).map(p => `<p>${p}</p>`).join('');

      await axios.post(url, {
        title: config?.name || 'Başlıksız',
        content: formattedContent,
        status: 'draft'
      }, {
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Content-Type': 'application/json'
        }
      });
      alert('Başarıyla WordPress\'e taslak olarak kaydedildi!');
      setWpModal(null);
    } catch (err) {
      alert('WordPress\'e gönderilirken hata oluştu. URL veya bilgileri kontrol edin.\n\nDetay: ' + (err.response?.data?.message || err.message));
    } finally {
      setWpLoading(false);
    }
  };

  const handleSend = async (text) => {
    // If VIP required, block
    const isFreeUser = !user?.membership || user?.membership === 'free';
    const isVipTool = config?.credit_cost > 0 && assistantId !== 'free_chat_session';
    if (isFreeUser && isVipTool) {
      if (onShowVipModal) onShowVipModal();
      return;
    }

    const messageText = text || inputText.trim();
    if (!messageText || sending) return;

    let convId = activeConvId;

    // Create conversation if needed
    if (!convId) {
      try {
        const res = await axios.post(`${API}/assistant/conversations`, {
          assistant_id: assistantId,
          title: 'Yeni Sohbet'
        }, { withCredentials: true });
        convId = res.data.conversation_id;
        setActiveConvId(convId);
      } catch { return; }
    }

    setInputText('');
    setSending(true);

    // Optimistic user message
    const tempUserMsg = {
      message_id: 'temp_user',
      role: 'user',
      content: messageText,
      created_at: new Date().toISOString()
    };
    setMessages(prev => {
      const updated = [...prev, tempUserMsg];
      globalAssistantMessagesCache.set(convId, updated);
      return updated;
    });

    try {
      const res = await axios.post(`${API}/assistant/chat`, {
        message: messageText,
        conversation_id: convId
      }, { withCredentials: true });

      setMessages(prev => {
        const filtered = prev.filter(m => m.message_id !== 'temp_user');
        const updated = [...filtered, res.data.user_message, res.data.assistant_message];
        globalAssistantMessagesCache.set(convId, updated);
        return updated;
      });

      if (config?.credit_cost > 0) {
          await deductCredits(config.credit_cost);
      }

      await refreshConversations();
    } catch (err) {
      const errMsg = err.response?.data?.detail || 'Bir hata oluştu';
      setMessages(prev => {
        const filtered = prev.filter(m => m.message_id !== 'temp_user');
        const updated = [...filtered, tempUserMsg, {
          message_id: 'error',
          role: 'assistant',
          content: errMsg,
          created_at: new Date().toISOString(),
          isError: true
        }];
        globalAssistantMessagesCache.set(convId, updated);
        return updated;
      });
    } finally {
      setSending(false);
    }
  };

  const handleDeleteConversation = async (convId) => {
    try {
      await axios.delete(`${API}/assistant/conversations/${convId}`, { withCredentials: true });
      if (activeConvId === convId) {
        setActiveConvId(null);
        setMessages([]);
      }
      await refreshConversations();
    } catch {}
  };

  const handleUpdateTitle = async (convId, newTitle) => {
    try {
      await axios.put(`${API}/assistant/conversations/${convId}`, { title: String(newTitle).trim() || 'Sohbet' }, { withCredentials: true });
      try {
        await updateDoc(doc(db, 'conversations', convId), { title: String(newTitle).trim() || 'Sohbet' });
      } catch (e) {}
      await refreshConversations();
    } catch {}
    setEditingConvId(null);
  };

  const categorizeConversations = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const categories = [
      { label: 'Bugün', items: [] },
      { label: 'Dün', items: [] },
      { label: 'Önceki 7 Gün', items: [] },
      { label: 'Daha Eski', items: [] }
    ];

    conversations.forEach(conv => {
      let d;
      if (conv.created_at) {
        d = new Date(conv.created_at);
      } else if (conv.createdAt?.toDate) {
        d = conv.createdAt.toDate();
      } else {
        d = conv.createdAt ? new Date(conv.createdAt) : new Date();
      }
      
      if (d >= today) categories[0].items.push(conv);
      else if (d >= yesterday) categories[1].items.push(conv);
      else if (d >= lastWeek) categories[2].items.push(conv);
      else categories[3].items.push(conv);
    });

    return categories.filter(c => c.items.length > 0);
  };


  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (title) => {
    handleSend(title);
  };

  const formatTime = (d) => {
    if (!d) return '';
    try {
      const date = new Date(d);
      const now = new Date();
      const diff = now - date;
      if (diff < 60000) return 'Az önce';
      if (diff < 3600000) return `${Math.floor(diff/60000)}dk önce`;
      if (diff < 86400000) return `${Math.floor(diff/3600000)}sa önce`;
      return date.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' });
    } catch { return ''; }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full bg-[#FAFAFA]">
        <Loader2 className="w-6 h-6 text-[#4f46e5] animate-spin" />
      </div>
    );
  }

  const showWelcome = !activeConvId || messages.length === 0;

  const appList = ASSISTANT_APPS[assistantId] || [];
  const activeApp = appList.find(app => `app-${app.id}` === viewMode) || null;

  return (
    <div className="flex h-screen relative">
      {/* WordPress Modal */}
      {wpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="bg-[#1a1a24] border border-[#2a2a3a] rounded-2xl w-full max-w-md p-6 shadow-2xl relative z-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-indigo-400"/> WordPress'e Gönder</h3>
              <button onClick={() => setWpModal(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-400 mb-6">İçeriği <strong>WordPress</strong> sitenize taslak olarak gönderebilirsiniz. Bunun için WordPress sitenizde <strong>Uygulama Şifreleri</strong> oluşturmalısınız.</p>
            
            <form onSubmit={handleWpExport} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Site Adresi (URL)</label>
                <input type="url" placeholder="https://site.com" className="w-full bg-[#0f0f14] border border-[#2a2a3a] rounded-lg px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none" value={wpUrl} onChange={(e) => setWpUrl(e.target.value)} required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Kullanıcı Adı</label>
                <input type="text" placeholder="admin" className="w-full bg-[#0f0f14] border border-[#2a2a3a] rounded-lg px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none" value={wpUser} onChange={(e) => setWpUser(e.target.value)} required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Uygulama Şifresi</label>
                <input type="password" placeholder="xxxx xxxx xxxx xxxx" className="w-full bg-[#0f0f14] border border-[#2a2a3a] rounded-lg px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none" value={wpPass} onChange={(e) => setWpPass(e.target.value)} required />
              </div>
              <button disabled={wpLoading} type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-50">
                {wpLoading ? <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div> : <Globe className="w-4 h-4" />}
                Taslak Olarak Gönder
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Inner Sidebar - Conversations */}

      <div 
        data-testid="conversation-sidebar"
        className="w-[280px] border-r border-[#3b2d1c] flex flex-col flex-shrink-0 h-full relative overflow-hidden bg-[#0f0f14] bg-gradient-to-b from-[#1c1c28] via-[#0f0f14] to-[#0a0a0f]"
      >
        {/* Assistant Header */}
        <div className="p-4 border-b border-[#3b2d1c]/50 relative z-10 flex-shrink-0">
          <div className="flex items-start gap-3 mb-5">
            <button
              data-testid="assistant-back-button"
              onClick={onBack}
              className="text-[#c4a985] hover:text-[#f0d4ab] bg-[#1a120c] hover:bg-[#2d1c10] border border-[#5c4024]/40 rounded-lg transition-all p-1.5 mt-0.5 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-heading font-bold text-[#f0e6d2] leading-tight mb-2 tracking-tight">{config?.name}</h3>
              <div className="flex items-center gap-1.5 bg-[#1a1410] border border-[#d4af37]/30 shadow-[0_0_12px_-2px_rgba(212,175,55,0.15)] rounded-md px-1.5 py-1 w-max">
                <div className="flex items-center justify-center">
                  <Zap className="w-3 h-3 text-[#d4af37]" />
                </div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-[#d4af37] opacity-100">{config?.credit_cost} KREDİ</p>
              </div>
            </div>
          </div>

            {/* Navigation Buttons */}
            <div className="space-y-1.5 mb-[16px] overflow-y-auto max-h-[50vh] pr-1 scrollbar-thin scrollbar-thumb-[#3b2d1c] scrollbar-track-transparent">
              <button
                data-testid="nav-welcome"
                onClick={() => { setViewMode('welcome'); setActiveConvId(null); setMessages([]); }}
                className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-body transition-all border ${
                  viewMode === 'welcome' && !activeConvId ? 'bg-[#261d16] border-[#b08745]/50 text-[#f0e6d2] shadow-[0_2px_10px_-2px_rgba(212,175,55,0.15)]' : 'bg-transparent border-transparent text-[#b09886] hover:bg-[#1f1610] hover:border-[#4a2e1d]/50 hover:text-[#e8d5c4]'
                }`}
              >
                <div className={`p-1 rounded-md shadow-inner flex-shrink-0 flex items-center justify-center w-5 h-5 transition-colors ${viewMode === 'welcome' && !activeConvId ? 'bg-gradient-to-br from-[#d4af37] to-[#8c672b] text-white shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'bg-[#211a14] text-[#8c7462]'}`}><Home className="w-3 h-3 flex-shrink-0" /></div>
                <span className="truncate font-bold tracking-wide">Karşılama Ekranı</span>
              </button>

              {/* App Buttons */}
              {appList.map((app) => {
                const isRehber = app.id === 'rehber';
                return (
                <button
                  key={app.id}
                  data-testid={`nav-app-${app.id}`}
                  onClick={() => { setViewMode(`app-${app.id}`); setActiveConvId(null); setMessages([]); }}
                  className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-body transition-all border ${
                    isRehber 
                      ? (viewMode === `app-${app.id}` ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/5 text-amber-100 shadow-[0_0_12px_-2px_rgba(251,191,36,0.3)] border-amber-400/60' : 'bg-gradient-to-r from-amber-500/5 to-yellow-500/5 text-amber-500/90 border-amber-500/30 shadow-sm hover:from-amber-500/10 hover:to-yellow-500/10 hover:border-amber-400/60 hover:text-amber-400 hover:shadow-[0_0_8px_rgba(251,191,36,0.1)]')
                      : (viewMode === `app-${app.id}` ? 'bg-[#261d16] border-[#b08745]/50 text-[#f0e6d2] shadow-[0_2px_10px_-2px_rgba(212,175,55,0.15)]' : 'bg-transparent border-transparent text-[#b09886] hover:bg-[#1f1610] hover:border-[#4a2e1d]/50 hover:text-[#e8d5c4]')
                  }`}
                >
                  <div className={`p-1 rounded-md shadow-inner flex-shrink-0 flex items-center justify-center w-5 h-5 transition-colors ${
                    isRehber
                      ? (viewMode === `app-${app.id}` ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-[#1a1410] shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'bg-amber-500/10 text-amber-500')
                      : (viewMode === `app-${app.id}` ? 'bg-gradient-to-br from-[#d4af37] to-[#8c672b] text-white shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'bg-[#211a14] text-[#8c7462]')
                  }`}><AppWindow className="w-3 h-3 flex-shrink-0" /></div>
                  <span className={`truncate font-bold tracking-wide ${isRehber ? 'drop-shadow-sm' : ''}`}>{app.label}</span>
                </button>
                );
              })}
            </div>

          {/* New Chat Button */}
          <button
            data-testid="new-conversation-button"
            onClick={() => { handleNewConversation(); setViewMode('chat'); }}
            className="w-full relative group overflow-hidden bg-gradient-to-br from-[#1a1410] to-[#120e0c] border border-[#d4af37]/40 rounded-lg p-[1px] shadow-[0_2px_12px_-2px_rgba(212,175,55,0.15)] transition-all hover:shadow-[0_4px_16px_-4px_rgba(212,175,55,0.3)] hover:border-[#d4af37]/80"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="relative flex items-center gap-2 justify-center bg-gradient-to-r from-[#c09733] to-[#8a6823] px-3 py-1.5 rounded-[7px] text-[#ffffff] font-body text-[11px] font-bold tracking-wide group-hover:from-[#d4af37] group-hover:to-[#a88231] transition-all text-shadow">
               <Plus className="w-3 h-3 text-[#ffeecc]" /> <span className="text-[#ffeecc]">YENİ SOHBET</span>
             </div>
          </button>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 relative z-10 scrollbar-thin scrollbar-thumb-[#3b2d1c] scrollbar-track-transparent">
          {conversations.length > 0 ? (
            categorizeConversations().map((cat, i) => (
              <div key={i} className="mb-4">
                <div className="flex items-center gap-2 mb-2 pl-1 group cursor-default">
                  <Clock className="w-3.5 h-3.5 text-[#d4af37]/60 group-hover:text-[#d4af37] transition-colors" />
                  <h4 className="text-[10px] font-bold text-[#c4a985] uppercase tracking-widest font-heading drop-shadow-sm">{cat.label}</h4>
                </div>
                <div className="space-y-1">
                  {cat.items.map(conv => (
                    <div
                      key={conv.conversation_id}
                      className={`group flex items-center gap-2 rounded-md px-1.5 py-1.5 cursor-pointer transition-all border ${
                        activeConvId === conv.conversation_id ? 'bg-gradient-to-r from-[#1a1410] to-[#120e0c] border-[#d4af37]/50 shadow-[0_2px_8px_-2px_rgba(212,175,55,0.15)] backdrop-blur-sm' : 'border-transparent hover:bg-[#15120f] hover:border-[#d4af37]/20'
                      }`}
                      onClick={() => { setActiveConvId(conv.conversation_id); setViewMode('chat'); }}
                    >
                      <div className={`p-1.5 rounded-md shadow-inner ${activeConvId === conv.conversation_id ? 'bg-gradient-to-br from-[#d4af37]/30 to-[#d4af37]/10 text-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.3)]' : 'bg-[#1a1410] border border-[#3b2d1c] text-[#8c7a6b] group-hover:text-[#c4a985]'}`}>
                        <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-center relative">
                        {editingConvId === conv.conversation_id ? (
                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <input
                              autoFocus
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleUpdateTitle(conv.conversation_id, editTitle);
                                if (e.key === 'Escape') setEditingConvId(null);
                              }}
                              className="w-full bg-[#0c0806] border border-[#d4af37]/50 text-[#f0e6d2] text-[11px] rounded px-1 py-0.5 outline-none"
                            />
                            <button
                              onClick={(e) => { e.stopPropagation(); handleUpdateTitle(conv.conversation_id, editTitle); }}
                              className="text-[#d4af37] hover:text-[#f0e6d2] p-0.5"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setEditingConvId(null); }}
                              className="text-[#8c7a6b] hover:text-[#e8d5c4] p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <p className={`text-[12px] font-body font-semibold truncate leading-tight ${activeConvId === conv.conversation_id ? 'text-[#f0e6d2]' : 'text-[#a68a73] group-hover:text-[#e8d5c4]'}`}>{conv.title}</p>
                        )}
                      </div>
                      {editingConvId !== conv.conversation_id && (
                        <div className="opacity-0 group-hover:opacity-100 flex items-center pr-1 gap-0.5 transition-all">
                          <button
                            data-testid={`edit-conv-${conv.conversation_id}`}
                            onClick={(e) => { e.stopPropagation(); setEditTitle(conv.title); setEditingConvId(conv.conversation_id); }}
                            className="text-[#5c4a3b] hover:text-[#d4af37] hover:bg-[#d4af37]/10 transition-all p-1.5 rounded flex-shrink-0"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            data-testid={`delete-conv-${conv.conversation_id}`}
                            onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.conversation_id); }}
                            className="text-[#5c4a3b] hover:text-red-400 hover:bg-red-400/10 transition-all p-1.5 rounded flex-shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 px-4 mt-2 rounded-[16px] border border-dashed border-[#d4af37]/30 bg-[#120e0c]/60 relative overflow-hidden group hover:border-[#d4af37]/50 transition-colors">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#d4af37]/10 to-transparent pointer-events-none"></div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a1410] to-[#0c0a09] border border-[#d4af37]/40 flex items-center justify-center mx-auto mb-4 shadow-[0_4px_16px_-4px_rgba(212,175,55,0.2)] relative z-10 inner-shadow-sm group-hover:shadow-[0_4px_24px_-4px_rgba(212,175,55,0.3)] transition-shadow">
                 <MessageSquare className="w-5 h-5 text-[#d4af37]/80" />
              </div>
              <p className="text-[13px] text-[#c4a985] font-body font-medium leading-relaxed relative z-10 drop-shadow-sm">Henüz sohbet<br/>geçmişi bulunmuyor.</p>
              <p className="text-[11px] text-[#8c7a6b] mt-2 font-body relative z-10">Yeni bir mesajla başlayın.</p>
            </div>
          )}
        </div>
      </div>

{/* Main Content Area */}

      <div className="flex-1 flex flex-col h-full bg-gradient-to-b from-[#1c110a] via-[#0a0604] to-[#050302] text-[#e8d5c4] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiLz4KPC9zdmc+')] opacity-20 pointer-events-none z-0 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#3a1d0d]/30 via-transparent to-transparent pointer-events-none z-0"></div>
        {/* VIP Premium Banner */}
        {config?.credit_cost > 0 && (
          <div className="absolute top-4 right-4 z-50 group flex justify-end">
            <div className={`backdrop-blur-xl border rounded-full p-1.5 flex items-center shadow-2xl transition-all duration-300 cursor-default max-w-[48px] hover:max-w-xs overflow-hidden h-12 ${
              user?.membership && user.membership !== 'free'
                ? 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20'
                : 'bg-[#1a1a24]/80 border-[#2a2a3a] hover:bg-[#1a1a24] hover:border-amber-500/30 hover:shadow-amber-500/10'
            }`}>
              
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0 shadow-inner">
                <Crown className="w-5 h-5 text-white" />
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100 flex items-center pl-3 pr-1 whitespace-nowrap">
                <div className="flex flex-col mr-3">
                  <span className="text-amber-400 text-[12px] font-bold uppercase tracking-wider leading-tight">
                    {user?.membership && user.membership !== 'free' ? 'VIP ÜYESİNİZ' : 'VIP Önizleme'}
                  </span>
                  <span className={`${user?.membership && user.membership !== 'free' ? 'text-amber-200' : 'text-slate-400'} text-[10px] uppercase tracking-wide`}>
                    {user?.membership && user.membership !== 'free' ? 'Sınırsız Erişim' : 'İnceleme Modu'}
                  </span>
                </div>
                {(!user?.membership || user?.membership === 'free') && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); if(onShowVipModal) onShowVipModal(); }}
                    className="bg-amber-500 hover:bg-amber-400 text-white px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors shadow-sm ml-auto"
                  >
                    VIP'e Geç
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* App Mode */}
        {activeApp ? (
          <div 
            className="flex-1 h-full w-full flex flex-col min-h-0"
            onClickCapture={(e) => {
              const isFreeUser = !user?.membership || user?.membership === 'free';
              const isVipTool = config?.credit_cost > 0 && assistantId !== 'free_chat_session';
              
              if (isFreeUser && isVipTool) {
                const btn = e.target.closest('button');
                if (btn) {
                  const text = btn.innerText.toLowerCase();
                  const isCopyOrSelect = /(kopyala|indir|paylaş|seç|değiştir|ekle|temizle)/.test(text) && !text.includes('oluştur');
                  if (btn.type === 'button' && isCopyOrSelect) return; // Let secondary actions pass maybe? Actually prompt says block just the creation.
                  
                  const isPrimaryAction = /(üret|oluştur|hazırla|analiz|dönüştür|başla|çıkar|yaz|bul|hesapla|özetle|getir|kontrol|yap|geliştir)/.test(text);
                  const isPrimaryStyling = btn.className.includes('bg-white text-black') || btn.className.includes('bg-gradient-to-r') || btn.className.includes('bg-[#4f46e5]') || btn.className.includes('w-full group relative');

                  if (isPrimaryAction || isPrimaryStyling || btn.type === 'submit') {
                    e.preventDefault();
                    e.stopPropagation();
                    if (onShowVipModal) onShowVipModal();
                  }
                }
              }
            }}
            onSubmitCapture={(e) => {
              const isFreeUser = !user?.membership || user?.membership === 'free';
              const isVipTool = config?.credit_cost > 0 && assistantId !== 'free_chat_session';
              if (isFreeUser && isVipTool) {
                e.preventDefault();
                e.stopPropagation();
                if (onShowVipModal) onShowVipModal();
              }
            }}
          >
            <activeApp.component 
              assistantId={assistantId}
              appName={activeApp.label}
              onConversationCreated={async (convId, navigateToChat = false) => {
              await refreshConversations();
              await refreshUser();
              if (convId && navigateToChat) {
                setActiveConvId(convId);
                setViewMode('chat');
              }
            }} />
          </div>
        ) : viewMode === 'welcome' && !activeConvId ? (
          /* Welcome Screen */
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 flex flex-col items-center justify-center p-6 py-10 sm:p-8">
            {/* Ambient Warm Lights */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-700/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-800/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center max-w-2xl relative z-10 w-full">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a1410] to-[#0c0a09] border border-[#2d241c] flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <Globe className="w-8 h-8 text-[#d97736]" />
              </div>
              <h2 
                data-testid="assistant-welcome-title"
                className="font-heading text-3xl font-bold text-[#e8d5c4] tracking-tight mb-2"
              >
                {config?.name}
              </h2>
              <p className="text-base text-[#a68a73] font-body mb-8">Size nasıl yardımcı olabilirim?</p>

              {/* App/Suggestions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 mb-6">
                {appList.length > 0 ? (
                  appList.map((app) => {
                    const isRehber = app.id === 'rehber';
                    return (
                    <button
                      key={app.id}
                      onClick={() => { setViewMode(`app-${app.id}`); setActiveConvId(null); setMessages([]); }}
                      className={`text-left backdrop-blur-md border relative flex flex-row items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 group overflow-hidden ${
                        isRehber 
                          ? 'bg-pink-500/10 border-pink-500/30 hover:border-pink-500/50 hover:bg-pink-500/20 shadow-sm shadow-pink-500/5' 
                          : 'bg-gradient-to-br from-blue-900/10 to-[#1a1410]/20 border-[#3b2314]/20 hover:border-blue-500/30 hover:from-blue-800/20 hover:to-[#1a1410]/40'
                       }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isRehber ? 'from-pink-500/0 via-transparent to-pink-500/10' : 'from-blue-500/0 via-transparent to-blue-500/10'}`}></div>
                      <div className={`w-6 h-6 rounded flex items-center justify-center group-hover:scale-105 transition-transform duration-200 flex-shrink-0 z-10 ${isRehber ? 'text-pink-400' : 'text-blue-400 group-hover:text-blue-300'}`}>
                        <AppWindow className="w-4 h-4 opacity-80 group-hover:opacity-100" />
                      </div>
                      <h4 className={`font-body text-[12px] font-medium transition-colors leading-tight z-10 truncate ${isRehber ? 'text-pink-300 group-hover:text-pink-200' : 'text-[#c4a993] group-hover:text-[#e8d5c4]'}`}>{app.label}</h4>
                    </button>
                    );
                  })
                ) : (
                  config?.suggestions?.map((s, i) => (
                    <button
                      key={i}
                      data-testid={`suggestion-${i}`}
                      onClick={() => { setViewMode('chat'); handleSuggestionClick(s.title); }}
                      className="text-left bg-[#1a1410]/20 backdrop-blur-md border relative flex flex-row items-center gap-2.5 border-[#3b2314]/20 hover:border-[#d97736]/20 px-3 py-2 rounded-lg transition-all duration-200 group overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#d97736]/0 via-transparent to-[#d97736]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="w-6 h-6 rounded flex items-center justify-center text-[#d97736] group-hover:scale-105 transition-transform duration-200 flex-shrink-0 z-10">
                        <MessageCircle className="w-4 h-4 opacity-80 group-hover:opacity-100" />
                      </div>
                      <h4 className="font-body text-[12px] font-medium text-[#c4a993] group-hover:text-[#e8d5c4] transition-colors leading-tight z-10 truncate">{s.title}</h4>
                    </button>
                  ))
                )}
              </div>

              {/* Welcome Screen Chat Input Area */}
              <div className="w-full mt-4">
                <div className="relative group/input">
                  <textarea
                    data-testid="welcome-chat-input"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        setViewMode('chat');
                        handleSend();
                      }
                    }}
                    placeholder={config?.input_placeholder || 'Mesajınızı yazın...'}
                    rows={1}
                    className="w-full border-2 border-[#3b2314]/60 bg-[#1a1410]/80 backdrop-blur-md px-5 py-4 pr-16 text-sm font-body text-[#e8d5c4] focus:border-[#d97736]/50 focus:bg-[#211a14]/80 focus:outline-none resize-none transition-all placeholder:text-[#705e4f] rounded-2xl shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)]"
                    style={{ maxHeight: '120px', minHeight: '56px' }}
                  />
                  <button
                    onClick={() => {
                        setViewMode('chat');
                        handleSend();
                    }}
                    disabled={!inputText.trim() || sending}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-br from-[#d97736] to-[#a65620] text-white hover:from-[#e88847] hover:to-[#b76228] rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(217,119,54,0.4)]"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
                <p className="inline-flex text-[11px] text-[#705e4f] font-body text-center mt-6 items-center justify-center gap-2 z-10 relative bg-[#1a1410]/40 py-1.5 px-4 rounded-full border border-[#2d241c]/50 backdrop-blur-sm">
                  <Zap className="w-3 h-3 text-[#d97736]" />
                  Her mesaj {config?.credit_cost || 0} kredi harcar. Kalan: <span className="text-[#c4a993] font-bold tracking-wide">{user?.credits ?? 0}</span> kredi
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Chat Mode */
          <div className="flex-1 flex flex-col h-full bg-transparent relative z-10">
            {/* Ambient Warm Glows */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#d97736]/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a65620]/5 rounded-full blur-[100px] pointer-events-none" />

            {(messages.length === 0 && !sending) ? (
              <div className="flex-1 flex items-center justify-center p-8 relative z-10">
                <div className="text-center bg-[#1a1410]/40 p-10 rounded-[32px] border border-[#2d241c]/50 backdrop-blur-md max-w-sm w-full mx-auto shadow-[0_16px_40px_-10px_rgba(0,0,0,0.6)]">
                  <div className="w-20 h-20 rounded-[20px] bg-gradient-to-br from-[#2a1d13] to-[#120e0c] border border-[#3b2314] flex items-center justify-center mx-auto mb-6 shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#d97736]/10 to-transparent"></div>
                    <Globe className="w-10 h-10 text-[#d97736] relative z-10" />
                  </div>
                  <p className="text-[15px] font-medium text-[#c4a993] font-body leading-relaxed">Mesajınızı yazarak<br/>sohbete başlayın.</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 relative z-10 scrollbar-thin scrollbar-thumb-[#2d241c] scrollbar-track-transparent">
                {messages.map((msg, i) => (
                  <div
                    key={msg.message_id || i}
                    data-testid={`message-${msg.role}-${i}`}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] sm:max-w-[75%] rounded-[24px] px-6 py-4 shadow-xl relative group ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-[#b35d24] to-[#8c471b] text-[#fdede0] rounded-br-[6px] shadow-[0_8px_30px_-10px_rgba(179,93,36,0.3)]'
                        : msg.isError
                          ? 'bg-red-900/20 text-red-300 border border-red-900/30 rounded-bl-[6px]'
                          : 'bg-[#15100c]/90 backdrop-blur-md text-[#e8d5c4] border border-[#2d241c] rounded-bl-[6px] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.5)]'
                    }`}>
                      {msg.role === 'assistant' && !msg.isError && <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[24px] pointer-events-none"></div>}
                      <div className="text-[14px] font-body whitespace-pre-wrap leading-relaxed relative z-10">{msg.content}</div>
                      <div className="flex items-center justify-between mt-3.5 relative z-10">
                        <p className={`text-[10px] uppercase font-bold tracking-wider ${
                          msg.role === 'user' ? 'text-[#fdede0]/60' : msg.isError ? 'text-red-400/80' : 'text-[#705e4f]'
                        } font-body`}>{formatTime(msg.created_at)}</p>
                        
                        {msg.role === 'assistant' && !msg.isError && (
                          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => handleSaveToWorkspace(msg.content, false)}
                              title="Arşive Kaydet"
                              className="p-1.5 hover:bg-[#2d241c] rounded-lg text-[#8c7a6b] hover:text-[#d97736] transition-colors"
                            >
                              <PlusSquare className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleExportPDF(msg.content)}
                              title="PDF Olarak Çıktı Al"
                              className="p-1.5 hover:bg-[#2d241c] rounded-lg text-[#8c7a6b] hover:text-[#e8d5c4] transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleExportText(msg.content)}
                              title="Word (.doc) Olarak İndir"
                              className="p-1.5 hover:bg-[#2d241c] rounded-lg text-[#8c7a6b] hover:text-[#e8d5c4] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => setWpModal(msg.content)}
                              title="WordPress'e Gönder"
                              className="p-1.5 hover:bg-[#2d241c] rounded-lg text-[#8c7a6b] hover:text-sky-400 transition-colors"
                            >
                              <Globe className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {sending && (
                  <div className="flex justify-start">
                    <div className="bg-[#15100c]/90 backdrop-blur-md border border-[#2d241c] rounded-[24px] rounded-bl-[6px] px-6 py-4 flex items-center gap-3 shadow-xl">
                      <div className="w-5 h-5 rounded-full border-2 border-[#3b2314] border-t-[#d97736] animate-spin"></div>
                      <span className="text-[13px] text-[#a68a73] font-body font-medium">Asistan düşünüyor...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Input Area */}
            <div className="border-t border-[#2d241c]/50 px-4 sm:px-6 py-4 sm:py-5 bg-[#0a0807]/95 backdrop-blur-xl relative z-10 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.8)]">
              <div className="flex items-end gap-3 max-w-4xl mx-auto">
                <div className="flex-1 relative group">
                  <textarea
                    data-testid="chat-input"
                    ref={textareaRef}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={config?.input_placeholder || 'Mesajınızı yazın...'}
                    rows={1}
                    className="w-full border-2 border-[#2d241c] bg-[#120e0c] px-5 py-3.5 pr-14 text-sm font-body text-[#e8d5c4] focus:border-[#a65620]/60 focus:bg-[#1a1410] focus:outline-none resize-none transition-all placeholder:text-[#5c4a3b] rounded-2xl shadow-inner scrollbar-thin scrollbar-thumb-[#2d241c] scrollbar-track-transparent"
                    style={{ maxHeight: '150px', minHeight: '52px' }}
                  />
                  <div className="absolute inset-0 rounded-2xl pointer-events-none border border-transparent group-focus-within:border-[#d97736]/20 transition-colors"></div>
                </div>
                <button
                  data-testid="send-button"
                  onClick={() => handleSend()}
                  disabled={!inputText.trim() || sending}
                  className="p-3.5 bg-gradient-to-br from-[#b35d24] to-[#8c471b] text-white hover:from-[#c86829] hover:to-[#a3521f] rounded-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_4px_14px_-4px_rgba(179,93,36,0.6)] flex-shrink-0"
                >
                  <Send className="w-5 h-5 ml-0.5" />
                </button>
              </div>
              <div className="flex justify-center mt-3 sm:mt-4">
                 <p className="text-[10px] uppercase tracking-widest text-[#705e4f] font-body flex items-center gap-1.5 font-semibold bg-[#120e0c] py-1 px-3.5 rounded-full border border-[#211a14]">
                   <Zap className="w-3 h-3 text-[#d97736]" />
                   Mesaj Başı {config?.credit_cost || 0} Kredi <span className="text-[#3b2314] mx-0.5">•</span> Kalan: <span className="text-[#c4a993]">{user?.credits ?? 0}</span>
                 </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssistantView;
