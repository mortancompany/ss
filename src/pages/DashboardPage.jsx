import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import AssistantView from '@/components/AssistantView';
import WorkspacePage from '@/pages/WorkspacePage';
import AskAssistant from '@/components/AskAssistant';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import DonatePage from './DonatePage';
import VipMembershipPage from './VipMembershipPage';
import MortanasJournalPage from './MortanasJournalPage';
import { 
  LogOut, 
  Zap,
  PenTool,
  MessageCircle,
  BookOpen,
  Newspaper,
  Megaphone,
  ShieldCheck,
  Search,
  FileText,
  Image,
  Video,
  Volume2,
  FileAudio,
  CalendarDays,
  StickyNote,
  Library,
  HelpCircle,
  ChevronsLeft,
  ChevronsRight,
  Globe,
  Settings,
  Shield,
  LayoutDashboard,
  Lock,
  Send,
  Loader2,
  Brain,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Palette,
  History,
  FolderOpen,
  Crown,
  Star,
  Pin,
  PinOff,
  Heart,
  Gift,
  AppWindow
} from 'lucide-react';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeToolId, setActiveToolId] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [pinnedTools, setPinnedTools] = useState([]);
  const [contextMenu, setContextMenu] = useState(null);
  const [collapsedCategories, setCollapsedCategories] = useState({});
  const [isFlatTheme, setIsFlatTheme] = useState(false);
  
  const [stats, setStats] = useState({
    itemsCount: 0,
    uniqueAssistants: 0,
    timeSpent: '0s',
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const qItems = query(collection(db, 'items'), where('userId', '==', user.user_id));
        const itemsSnap = await getDocs(qItems);
        
        const items = itemsSnap.docs.map(doc => doc.data());
        const count = items.length;
        
        // Count unique assistants (types)
        const types = new Set();
        items.forEach(item => {
          if (item.type) types.add(item.type);
        });
        
        // Rough estimate: 12.4s per generation
        const totalSeconds = count * 12.4;
        let timeStr = '0s';
        if (totalSeconds < 60) {
          timeStr = totalSeconds.toFixed(1) + 's';
        } else if (totalSeconds < 3600) {
          timeStr = (totalSeconds / 60).toFixed(1) + 'm';
        } else {
          timeStr = (totalSeconds / 3600).toFixed(1) + 'h';
        }

        let growth = '+0%';
        if (count > 0) {
           // mock growth logic
           growth = '+12%';
        }

        setStats({
          itemsCount: count,
          uniqueAssistants: types.size,
          timeSpent: timeStr,
          growth: growth,
          loading: false
        });
      } catch (err) {
        console.error("Stats error", err);
        setStats(s => ({ ...s, loading: false }));
      }
    };
    
    fetchStats();
  }, [user]);

  useEffect(() => {
    if (user?.user_id) {
      const saved = localStorage.getItem(`pinnedTools_${user.user_id}`);
      if (saved) {
        try {
          setPinnedTools(JSON.parse(saved));
        } catch (e) {
          console.error('Error parsing pinned tools', e);
        }
      }
    }
  }, [user?.user_id]);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const togglePin = (toolId) => {
    let newList;
    if (pinnedTools.includes(toolId)) {
      newList = pinnedTools.filter(id => id !== toolId);
    } else {
      newList = [...pinnedTools, toolId];
    }
    setPinnedTools(newList);
    if (user?.user_id) {
      localStorage.setItem(`pinnedTools_${user.user_id}`, JSON.stringify(newList));
    }
    setContextMenu(null);
  };

  const handleToolClick = (toolId) => {
    setActiveToolId(toolId);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/giris', { replace: true });
  };

  const categories = [
    {
      name: '👑 VIP ARAÇLAR',
      isVipCategory: true,
      tools: [
        { id: 'prompt-kutuphanesi', icon: Library, title: 'Prompt Kütüphanesi Asistanı', credits: 5 },
      ]
    },
    {
      name: 'YAZI & METİN ARAÇLARI',
      isVipCategory: true,
      tools: [
        { id: 'basin-bulteni', icon: Megaphone, title: 'Basın Bülteni Asistanı', credits: 4 },
        { id: 'kose-yazari', icon: PenTool, title: 'Köşe Yazarı Asistanı', credits: 2 },
        { id: 'haber-yazma', icon: FileText, title: 'Haber Yazma Asistanı', credits: 2 },
        { id: 'manset-uretici', icon: Newspaper, title: 'Manşet Üretici Asistanı', credits: 1 },
        { id: 'ozet-motoru', icon: BookOpen, title: 'Özet Motoru Asistanı', credits: 1 },
      ]
    },
    {
      name: 'ARAŞTIRMA & MEDYA',
      isVipCategory: true,
      tools: [
        { id: 'dogruluk-kontrolu', icon: ShieldCheck, title: 'Doğruluk Kontrolü Asistanı', credits: 3 },
        { id: 'arastirma', icon: Search, title: 'Araştırma Asistanı', credits: 4 },
        { id: 'gorsel-uretim', icon: Image, title: 'Görsel Üretim Asistanı', credits: 5 },
        { id: 'video-haber', icon: Video, title: 'Video Haber Asistanı', credits: 6 },
        { id: 'metin-seslendirme', icon: Volume2, title: 'Metin Seslendirme Asistanı', credits: 3 },
        { id: 'haber-desifre', icon: FileAudio, title: 'Haber Deşifre Asistanı', credits: 3 },
      ]
    },
    {
      name: 'PLANLAMA & KİŞİSEL',
      isVipCategory: true,
      tools: [
        { id: 'is-planlama', icon: CalendarDays, title: 'İş Planlama Asistanı', credits: 2 },
        { id: 'gorev-not', icon: StickyNote, title: 'Görev Not Asistanı', credits: 1 },
        { id: 'kisisel-danisma', icon: MessageCircle, title: 'Kişisel Danışma Asistanı', credits: 1 },
      ]
    }
  ];

  const activeTool = null; // Removed - now using AssistantView

  const allTools = categories.reduce((acc, cat) => [...acc, ...cat.tools], []);
  const displayedPinnedTools = pinnedTools.map(id => allTools.find(t => t.id === id)).filter(Boolean);

  const filteredCategories = categories.map(cat => ({
    ...cat,
    tools: cat.tools.filter(t => !pinnedTools.includes(t.id))
  })).filter(cat => cat.tools.length > 0);

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <aside 
        data-testid="sidebar"
        className={`flex flex-col bg-[#0f0f14] bg-gradient-to-b from-[#1c1c28] via-[#0f0f14] to-[#0a0a0f] text-white transition-all duration-300 ${
          sidebarCollapsed ? 'w-16' : 'w-72'
        } flex-shrink-0 h-screen sticky top-0`}
      >
        {/* Brand */}
        <div className={`p-2 ${sidebarCollapsed ? 'px-2' : 'px-2'}`}>
          <div 
            data-testid="sidebar-brand"
            className={`flex items-center gap-2 bg-[#1a1a24] rounded-lg p-2 ${sidebarCollapsed ? 'justify-center px-1' : ''}`}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center flex-shrink-0">
              <Globe className="w-3.5 h-3.5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <h1 className="font-body text-sm font-semibold text-white truncate leading-tight">GazeteciAI</h1>
                <p className="text-[10px] text-[#71717A] font-body leading-tight">AI Stüdyo</p>
              </div>
            )}
            {!sidebarCollapsed && (
              <button 
                onClick={() => setIsFlatTheme(!isFlatTheme)} 
                className="p-1.5 hover:bg-[#2a2a3a] rounded-md transition-colors group"
                title="Tasarımı Değiştir"
              >
                <Palette className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 overflow-y-auto px-2 pb-2 sidebar-scroll space-y-1 pt-1">
          
          <div className="space-y-0.5">
            <button
              onClick={() => setActiveToolId('donate')}
              title={sidebarCollapsed ? 'Bağış Yap' : undefined}
              className={`w-full flex items-center gap-3 rounded-md text-left transition-colors font-bold ${
                sidebarCollapsed ? 'justify-center p-2' : 'px-3 py-0.5'
               } ${
                activeToolId === 'donate'
                  ? 'bg-rose-500 text-white shadow-sm border border-rose-600'
                  : 'text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/10 transition-colors duration-200'
              }`}
            >
              <Heart className={`w-4 h-4 flex-shrink-0 ${activeToolId === 'donate' ? 'animate-pulse' : ''}`} />
              {!sidebarCollapsed && (
                <span className="text-[14px] font-body truncate drop-shadow-sm">Bağış Yap</span>
              )}
            </button>
            <button
              onClick={() => setActiveToolId(null)}
              title={sidebarCollapsed ? 'Genel Bakış' : undefined}
              className={`w-full flex items-center gap-3 rounded-md text-left transition-colors ${
                sidebarCollapsed ? 'justify-center p-1.5' : 'px-3 py-1'
               } ${
                activeToolId === null
                  ? 'bg-[#4f46e5] text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a24]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-[14px] font-body font-medium truncate">Genel Bakış</span>
              )}
            </button>
            <button
              onClick={() => setActiveToolId('workspace')}
              title={sidebarCollapsed ? 'Haber / Taslak Arşivi' : undefined}
              className={`w-full flex items-center gap-3 rounded-md text-left transition-colors ${
                sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
               } ${
                activeToolId === 'workspace'
                  ? 'bg-[#4f46e5] text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a24]'
              }`}
            >
              <FolderOpen className="w-4 h-4 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-[14px] font-body font-medium truncate">Haber / Taslak Arşivi</span>
              )}
            </button>
            <button
              onClick={() => setActiveToolId('ask-assistant')}
              title={sidebarCollapsed ? 'Asistana Sor' : undefined}
              className={`w-full flex items-center gap-3 rounded-md text-left transition-colors ${
                sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
               } ${
                activeToolId === 'ask-assistant'
                  ? 'bg-[#4f46e5] text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a24]'
              }`}
            >
              <MessageCircle className="w-4 h-4 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-[14px] font-body font-medium truncate">Asistana Sor</span>
              )}
            </button>
            <button
              onClick={() => setActiveToolId('mortanas-journal')}
              title={sidebarCollapsed ? 'Mortanas Journal' : undefined}
              className={`w-full flex items-center gap-3 rounded-md text-left transition-colors ${
                sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
               } ${
                activeToolId === 'mortanas-journal'
                  ? 'bg-[#4f46e5] text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a24]'
              }`}
            >
              <AppWindow className="w-4 h-4 flex-shrink-0 text-violet-400" />
              {!sidebarCollapsed && (
                <span className="text-[14px] font-body font-medium text-violet-300 truncate">Mortanas Journal</span>
              )}
            </button>
          </div>

          {displayedPinnedTools.length > 0 && (
            <div className="mt-2">
              {!sidebarCollapsed && (
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white px-2 mb-0.5 mt-0.5 font-body flex items-center gap-1.5">
                  <Pin className="w-3 h-3 text-[#4f46e5]" /> Sabitlenenler
                </p>
              )}
              {sidebarCollapsed && (
                <div className="border-t border-[#1f1f2e] my-1"></div>
              )}
              <div className="space-y-0">
                {displayedPinnedTools.map((tool) => {
                  const isActive = activeToolId === tool.id;
                  return (
                    <button
                      key={`pinned-${tool.id}`}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setContextMenu({ x: e.clientX, y: e.clientY, toolId: tool.id });
                      }}
                      onClick={() => setActiveToolId(tool.id)}
                      title={sidebarCollapsed ? tool.title : undefined}
                      className={`w-full flex items-center gap-3 rounded-md text-left transition-colors relative group ${
                        sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
                      } ${
                        isActive
                          ? 'bg-[#4f46e5] text-white'
                          : 'text-zinc-300 hover:text-zinc-100 hover:bg-[#1a1a24]'
                      }`}
                    >
                      <tool.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? '' : 'text-[#a1a1aa] group-hover:text-white transition-colors'}`} />
                      {!sidebarCollapsed && (
                        <div className="flex items-center flex-1 justify-between truncate pr-2">
                          <span className="text-[14px] font-body font-medium truncate">{tool.title}</span>
                          {tool.credits > 0 && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#2a2a3a] text-[#d4af37] px-1.5 py-0.5 rounded flex items-center leading-none flex-shrink-0 ml-2">
                              <Crown className="w-3 h-3 mr-1" /> VIP
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredCategories.map((category, catIndex) => {
            const isFirstVip = category.isVipCategory && filteredCategories.findIndex(c => c.isVipCategory) === catIndex;
            return (
            <React.Fragment key={catIndex}>
              {isFirstVip && (
                <div className="mb-1 mt-1">
                  {!sidebarCollapsed && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#a78bfa] px-2 mb-0.5 font-body flex items-center gap-1.5">
                      <Star className="w-3 h-3" /> AYRICALIKLAR
                    </p>
                  )}
                  <button
                    onClick={() => setActiveToolId('vip_membership')}
                    title={sidebarCollapsed ? (user?.is_vip ? 'Kredi Yükle' : 'VIP Üye Ol') : undefined}
                    className={`w-full flex items-center gap-3 rounded-md text-left transition-colors font-bold ${
                      sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
                    } ${
                      activeToolId === 'vip_membership'
                        ? 'bg-[#1a1a24] text-[#a78bfa] shadow-sm border border-[#8b5cf6]/30'
                        : 'text-[#a78bfa]/80 hover:text-[#a78bfa] hover:bg-[#1a1a24] border border-transparent hover:border-[#8b5cf6]/10 transition-colors duration-200'
                    }`}
                  >
                    <Crown className={`w-4 h-4 flex-shrink-0 ${activeToolId === 'vip_membership' ? 'animate-pulse' : ''}`} />
                    {!sidebarCollapsed && (
                      <span className="text-[14px] font-body truncate drop-shadow-sm">
                        {user?.is_vip ? 'Kredi Yükle' : 'VIP Üye Ol'}
                      </span>
                    )}
                  </button>
                  {sidebarCollapsed && <div className="border-t border-[#1f1f2e] my-1"></div>}
                </div>
              )}
              <div className="mb-0.5" key={catIndex}>
                {!sidebarCollapsed && (
                  <button 
                    data-testid={`category-header-${catIndex}`}
                    onClick={() => setCollapsedCategories(prev => ({...prev, [category.name]: !prev[category.name]}))}
                    className="w-full flex items-center justify-between text-left hover:bg-[#1a1a24] rounded px-2 py-0.5 transition-colors group"
                  >
                    <span className={`text-[11px] font-bold uppercase tracking-[0.15em] font-body ${category.isVipCategory ? 'text-[#a78bfa]' : category.isFreeCategory ? 'text-indigo-400' : 'text-[#71717A]'}`}>
                      {category.name}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-[#71717A] group-hover:text-zinc-300 transition-transform duration-200 ${collapsedCategories[category.name] ? '-rotate-90' : ''}`} />
                  </button>
                )}
              {sidebarCollapsed && (catIndex > 0 || displayedPinnedTools.length > 0) && (
                <div className="border-t border-[#1f1f2e] my-1"></div>
              )}
              {(!collapsedCategories[category.name] || sidebarCollapsed) && (
                <div className="space-y-0">
                  {category.tools.map((tool) => {
                  const isActive = activeToolId === tool.id;
                  
                  let buttonClasses = '';
                  if (isFlatTheme) {
                    buttonClasses = isActive
                      ? 'bg-[#4f46e5] text-white'
                      : 'text-zinc-300 hover:text-zinc-100 hover:bg-[#1a1a24] transition-colors duration-200';
                  } else {
                    buttonClasses = isActive
                      ? 'bg-[#27272a] text-zinc-100 font-medium shadow-sm border-[0.5px] border-zinc-800'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a24] border-[0.5px] border-transparent transition-colors duration-200';
                      
                    if (category.isVipCategory) {
                      buttonClasses = isActive
                        ? 'bg-[#1a1a24] text-[#a78bfa] font-medium shadow-sm border-[0.5px] border-[#8b5cf6]/20'
                        : 'text-zinc-400 hover:text-[#a78bfa] hover:bg-[#1a1a24] border-[0.5px] border-transparent hover:border-[#8b5cf6]/0 transition-colors duration-200';
                    } else if (category.isFreeCategory) {
                      buttonClasses = isActive
                        ? 'bg-[#1a1a24] text-indigo-400 font-medium shadow-sm border-[0.5px] border-indigo-500/20'
                        : 'text-zinc-400 hover:text-indigo-400 hover:bg-[#1a1a24] border-[0.5px] border-transparent hover:border-indigo-500/0 transition-colors duration-200';
                    }
                  }

                  return (
                    <button
                      key={tool.id}
                      data-testid={`tool-${tool.id}`}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setContextMenu({ x: e.clientX, y: e.clientY, toolId: tool.id });
                      }}
                      onClick={() => setActiveToolId(tool.id)}
                      title={sidebarCollapsed ? tool.title : undefined}
                      className={`w-full flex items-center gap-3 rounded-md text-left transition-colors ${
                        sidebarCollapsed ? 'justify-center p-1.5' : 'px-2 py-0.5'
                      } ${buttonClasses}`}
                    >
                      <tool.icon className={`w-4 h-4 flex-shrink-0 ${
                        isFlatTheme 
                          ? (isActive ? '' : 'text-[#a1a1aa] group-hover:text-white transition-colors') 
                          : (category.isVipCategory && !isActive ? 'text-[#a78bfa]/80 group-hover:text-[#a78bfa]' : category.isFreeCategory && !isActive ? 'text-indigo-500/80 group-hover:text-indigo-400' : '')
                      }`} />
                      {!sidebarCollapsed && (
                        <div className="flex items-center flex-1 justify-between truncate pr-2">
                          <span className={`text-[14px] font-body font-medium truncate ${(!isFlatTheme && (category.isVipCategory || category.isFreeCategory) && !isActive) ? 'drop-shadow-sm' : ''}`}>{tool.title}</span>
                          {tool.credits > 0 ? (
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center leading-none flex-shrink-0 ml-2 ${
                              isFlatTheme 
                                ? (isActive ? 'bg-white/20 text-white' : 'bg-[#2a2a3a] text-zinc-300')
                                : category.isVipCategory 
                                  ? (isActive ? 'bg-black/10 text-white border border-white/20' : 'bg-[#8b5cf6]/10 text-[#a78bfa] border border-[#8b5cf6]/20') 
                                  : 'bg-[#2a2a3a] text-[#a78bfa]'
                            }`}>
                              <Crown className="w-3 h-3 mr-1" /> VIP
                            </span>
                          ) : category.isFreeCategory ? (
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center leading-none flex-shrink-0 ml-2 ${
                              isFlatTheme
                                ? (isActive ? 'bg-white/20 text-white' : 'bg-[#2a2a3a] text-zinc-300')
                                : isActive ? 'bg-black/10 text-black border border-black/20' : 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20'
                            }`}>
                              ÜCRETSİZ
                            </span>
                          ) : null}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              )}
            </div>
          </React.Fragment>
          );})}
        </nav>

        {/* Bottom Section - Compact */}
        <div className="border-t border-[#1f1f2e] px-2 py-1 flex flex-wrap items-center gap-2">
          <button 
            data-testid="settings-button"
            title="Ayarlar"
            onClick={() => navigate('/ayarlar')}
            className="text-[#52525B] hover:text-zinc-300 transition-colors p-1"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          {!sidebarCollapsed && <span className="text-[12px] font-body text-[#52525B] cursor-pointer hover:text-zinc-300 transition-colors" onClick={() => navigate('/ayarlar')}>Ayarlar</span>}
          <div className="mx-1"></div>
          <button 
            data-testid="help-button"
            title="Yardım"
            className="text-[#52525B] hover:text-zinc-300 transition-colors p-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>
          {!sidebarCollapsed && <span className="text-[12px] font-body text-[#52525B] cursor-pointer hover:text-zinc-300 transition-colors">Yardım</span>}
          
          {(user?.role === 'admin' || user?.email === 'admin@gazete.com' || user?.email === 'mortanasweb@gmail.com') && (
            <>
              <div className="mx-1"></div>
              <button 
                title="Admin Paneli"
                onClick={() => navigate('/admin')}
                className="text-amber-500 hover:text-amber-400 transition-colors p-1"
              >
                <Shield className="w-3.5 h-3.5" />
              </button>
              {!sidebarCollapsed && <span className="text-[12px] font-body text-amber-500 cursor-pointer hover:text-amber-400 transition-colors" onClick={() => navigate('/admin')}>Admin</span>}
            </>
          )}
        </div>

        <div className="border-t border-[#1f1f2e] px-2 py-1.5 flex items-center gap-2">
          {user?.picture ? (
            <img 
              src={user.picture} 
              alt={user.name} 
              className="w-6 h-6 rounded-full object-cover border border-[#2a2a3a] flex-shrink-0"
              data-testid="user-avatar"
            />
          ) : (
            <div 
              data-testid="user-avatar-placeholder"
              className="w-6 h-6 rounded-full bg-[#b8a94e] text-[#0f0f14] flex items-center justify-center text-[11px] font-bold font-body flex-shrink-0"
            >
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) || 'U'}
            </div>
          )}
          {!sidebarCollapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p data-testid="user-name" className="text-[13px] font-body font-medium text-white truncate leading-tight">{user?.name}</p>
                <button data-testid="logout-button" onClick={handleLogout} className="text-[11px] font-body text-[#D90429] hover:text-[#ff1744] transition-colors leading-tight">Çıkış Yap</button>
              </div>
              <div data-testid="credit-badge" className="flex items-center gap-1 text-[12px] font-body text-[#a1a1aa] flex-shrink-0">
                <Zap className="w-3 h-3 text-[#D90429]" />
                <span data-testid="credit-amount" className="text-white font-semibold">{user?.credits ?? 0}</span>
              </div>
            </>
          )}
          <button
            data-testid="collapse-sidebar-button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-[#52525B] hover:text-white transition-colors p-0.5 flex-shrink-0 ml-auto"
            title={sidebarCollapsed ? 'Genişlet' : 'Daralt'}
          >
            {sidebarCollapsed ? <ChevronsRight className="w-3.5 h-3.5" /> : <ChevronsLeft className="w-3.5 h-3.5" />}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main 
        data-testid="main-content"
        className="flex-1 min-h-screen relative max-h-screen overflow-hidden"
      >
        {activeToolId === 'workspace' ? (
          <WorkspacePage />
        ) : activeToolId === 'ask-assistant' ? (
          <AskAssistant />
        ) : activeToolId === 'mortanas-journal' ? (
          <MortanasJournalPage />
        ) : activeToolId === 'vip_membership' ? (
          <VipMembershipPage />
        ) : activeToolId === 'donate' ? (
          <DonatePage />
        ) : activeToolId ? (
          <AssistantView 
            assistantId={activeToolId} 
            onBack={() => setActiveToolId(null)} 
            onShowVipModal={() => setShowVipModal(true)}
          />
        ) : (
          /* Welcome / Dashboard Overview */
          <div className="h-full flex flex-col bg-gradient-to-br from-[#FAFAFA] via-[#f4f4f6] to-[#ececf0] w-full overflow-hidden">
            {/* Header */}
            <div className="px-8 py-8 sm:px-10 shrink-0 bg-white border-b border-[#E5E7EB] flex flex-col md:flex-row md:items-end justify-between gap-6 z-10 shadow-sm relative">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#09090B] tracking-tight leading-tight mb-2">
                  Genel Bakış
                </h2>
                <p className="text-[#52525B] font-body text-sm">
                  Merhaba {user?.name?.split(' ')[0]}, senin için hazırlanan araçları keşfet.
                </p>
              </div>
              <div className="flex items-center gap-4 bg-[#FAFAFA] rounded-2xl px-6 py-3 border border-[#E5E7EB] flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#D90429]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] mb-0.5">Kredi Bakiyeniz</p>
                  <p className="text-xl font-bold text-[#09090B] leading-none" data-testid="credit-balance-display">{user?.credits ?? 0}</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden p-6 sm:p-8 flex flex-col gap-6 w-full mx-auto max-w-[1600px]">
              
              {/* Dashboard Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm flex flex-col justify-between group hover:border-[#6366f1] transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-blue-500" />
                    </div>
                    <span className="text-[11px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {stats.loading ? '...' : stats.growth || '+0%'}</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] mb-1">Üretilen Haber</p>
                    <p className="text-xl font-bold text-[#09090B] leading-none mb-0.5">
                      {stats.loading ? <span className="opacity-50">...</span> : stats.itemsCount}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm flex flex-col justify-between group hover:border-[#6366f1] transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                      <Brain className="w-4 h-4 text-[#4f46e5]" />
                    </div>
                    <span className="text-[11px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full flex items-center gap-1">Aktif</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] mb-1">Kullanılan Asistan</p>
                    <p className="text-xl font-bold text-[#09090B] leading-none mb-0.5">
                      {stats.loading ? <span className="opacity-50">...</span> : stats.uniqueAssistants}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm flex flex-col justify-between group hover:border-[#6366f1] transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
                      <History className="w-4 h-4 text-amber-500" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1">Toplam</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] mb-1">Tahmini Süre</p>
                    <p className="text-xl font-bold text-[#09090B] leading-none mb-0.5">
                      {stats.loading ? <span className="opacity-50">...</span> : stats.timeSpent}
                    </p>
                  </div>
                </div>

                <div 
                  className="bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] border-transparent text-white rounded-2xl p-4 shadow-inner flex flex-col justify-between cursor-pointer hover:shadow-lg transition-all relative overflow-hidden" 
                  onClick={() => navigate('/ayarlar?tab=kredi')}
                >
                  <div className="absolute -top-4 -right-4 p-4 opacity-10">
                     <Zap className="w-20 h-20" />
                  </div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200 mb-0.5">VIP PAKETLER</p>
                      <h3 className="font-bold text-base leading-tight">Sınırları Kaldırın</h3>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/20 pt-2 mt-2">
                      <p className="text-[11px] text-blue-100 font-medium">Tüm asistanları aç</p>
                      <ChevronRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Categories Grid - Flexible Area containing scrollable columns */}
              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-2">
                {categories.map((cat, i) => (
                  <div key={i} className={`flex flex-col h-full bg-white border ${cat.isVipCategory ? 'border-[#d4af37]/40 hover:border-[#d4af37]/60' : cat.isFreeCategory ? 'border-indigo-200/60 hover:border-indigo-300/80' : 'border-[#E5E7EB] hover:border-[#6366f1]'} rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow`}>
                    <div className={`${cat.isVipCategory ? 'bg-gradient-to-r from-[#fefcf5] to-[#fcf6d6] border-[#d4af37]/40' : cat.isFreeCategory ? 'bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200/60' : 'bg-[#FAFAFA] border-[#E5E7EB]'} border-b p-3.5 shrink-0 flex items-center justify-between`}>
                       <h3 className={`text-[12px] font-bold uppercase tracking-[0.15em] ${cat.isVipCategory ? 'bg-gradient-to-r from-[#b49020] via-[#d4af37] to-[#b49020] bg-clip-text text-transparent drop-shadow-sm font-extrabold' : cat.isFreeCategory ? 'bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent drop-shadow-sm font-extrabold' : 'text-[#52525B]'} flex items-center gap-2`}>
                         {cat.isVipCategory && <Crown className="w-4 h-4 text-[#d4af37] animate-pulse" />}
                         {cat.isFreeCategory && <Gift className="w-4 h-4 text-indigo-500 animate-bounce cursor-default" />}
                         {cat.name === 'YAZI & METİN ARAÇLARI' && <PenTool className="w-3.5 h-3.5 text-indigo-500" />}
                         {cat.name === 'ARAŞTIRMA & MEDYA' && <Globe className="w-3.5 h-3.5 text-blue-500" />}
                         {cat.name === 'PLANLAMA & KİŞİSEL' && <CalendarDays className="w-3.5 h-3.5 text-teal-500" />}
                         {cat.name.replace('👑 ', '').replace('🎈 ', '')}
                       </h3>
                       <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${cat.isVipCategory ? 'bg-[#d4af37]/20 text-[#8a7224]' : cat.isFreeCategory ? 'bg-indigo-200 text-indigo-800' : 'bg-[#E5E7EB] text-[#52525B]'}`}>{cat.tools.length}</span>
                    </div>
                    <div className={`flex-1 overflow-y-auto p-3 dashboard-scroll ${cat.isVipCategory ? 'bg-[#d4af37]/5 space-y-3.5' : cat.isFreeCategory ? 'bg-indigo-50/10 space-y-3.5' : 'space-y-2'}`}>
                      {cat.tools.map((tool, j) => (
                        <button
                          key={j}
                          onClick={() => handleToolClick(tool.id)}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            setContextMenu({ x: e.clientX, y: e.clientY, toolId: tool.id });
                          }}
                          className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all duration-300 text-left group relative ${
                            cat.isVipCategory 
                              ? 'bg-gradient-to-r from-[#fefcf5]/80 to-[#fcf6d6]/60 border-[0.5px] border-[#d4af37]/30 hover:border-[#d4af37]/50 hover:from-[#fcf6d6] hover:to-[#fefcf5] hover:shadow-[0_4px_15px_-3px_rgba(212,175,55,0.3)]' 
                              : cat.isFreeCategory
                              ? 'bg-gradient-to-r from-indigo-100/40 to-blue-50/20 border-[0.5px] border-indigo-200/50 hover:border-indigo-300/60 hover:from-indigo-200/60 hover:to-blue-100/60 hover:shadow-[0_4px_15px_-3px_rgba(79,70,229,0.3)]'
                              : 'border bg-white border-[#E5E7EB] hover:border-[#6366f1] hover:shadow-sm'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors flex-shrink-0 ${
                            cat.isVipCategory 
                              ? 'bg-gradient-to-br from-[#d4af37]/30 to-[#d4af37]/20 group-hover:from-[#d4af37]/50 group-hover:to-[#d4af37]/40 shadow-sm shadow-[#d4af37]/20' 
                              : cat.isFreeCategory
                              ? 'bg-gradient-to-br from-indigo-200 to-indigo-100 group-hover:from-indigo-300 group-hover:to-indigo-200 shadow-sm shadow-indigo-200/50'
                              : 'bg-[#f4f4f5] group-hover:bg-[#eef2ff]'
                          }`}>
                            <tool.icon className={`w-4 h-4 ${
                              cat.isVipCategory 
                                ? 'text-[#8a7224] group-hover:text-[#b49020] drop-shadow-sm' 
                                : cat.isFreeCategory ? 'text-indigo-700 group-hover:text-indigo-800 drop-shadow-sm'
                                : 'text-[#52525B] group-hover:text-[#6366f1]'
                            }`} />
                          </div>
                          <div className="flex-1 min-w-0 pr-6">
                            <h4 className={`text-xs font-bold mb-0.5 transition-colors truncate ${
                              cat.isVipCategory 
                                ? 'text-[#5a4a18] group-hover:text-[#3a3010] drop-shadow-sm' 
                                : cat.isFreeCategory ? 'text-indigo-900 group-hover:text-indigo-950 drop-shadow-sm'
                                : 'text-[#09090B] group-hover:text-[#6366f1]'
                            }`}>{tool.title}</h4>
                            <p className={`text-[10px] font-semibold ${cat.isVipCategory ? 'text-[#8a7224]/80' : cat.isFreeCategory ? 'text-indigo-700/80' : 'text-[#71717A]'}`}>
                              {tool.credits > 0 ? `${tool.credits} KREDI` : 'ÜCRETSİZ'}
                            </p>
                          </div>
                          {tool.credits > 0 ? (
                            <div className="absolute top-1/2 -translate-y-1/2 right-2">
                              <span className={`text-[10px] font-bold p-1 rounded-md flex items-center shadow-sm ${
                                cat.isVipCategory 
                                  ? 'bg-gradient-to-br from-[#d4af37] to-[#b49020] text-white shadow-[#d4af37]/40 border border-[#d4af37]/50' 
                                  : 'bg-[#d4af37]/10 text-[#d4af37]'
                              }`} title="VIP Aracı">
                                <Crown className="w-3 h-3" />
                              </span>
                            </div>
                          ) : cat.isFreeCategory ? (
                            <div className="absolute top-1/2 -translate-y-1/2 right-2">
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center shadow-sm bg-gradient-to-br from-indigo-400 to-indigo-500 text-white shadow-indigo-500/40 border border-indigo-400/50`} title="Ücretsiz Araç">
                                <Gift className="w-3 h-3" />
                              </span>
                            </div>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIP Modal */}
        {showVipModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative">
              <div className="bg-[#1a1a24] p-8 text-center relative overflow-hidden">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 font-heading">Bu araç VIP üyeler içindir</h3>
                <p className="text-[#a1a1aa] text-sm">Haber üretimi, SEO başlık, bülten dönüştürme, röportaj hazırlığı ve gelişmiş medya araçlarını kullanmak için VIP üyeliğe geçmeniz gerekir.</p>
              </div>
              <div className="p-8 text-center">
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => { setShowVipModal(false); navigate('/ayarlar?tab=kredi'); }}
                    className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg"
                  >
                    Paketleri Gör
                  </button>
                  <button 
                    onClick={() => setShowVipModal(false)}
                    className="w-full bg-transparent hover:bg-[#f4f4f5] text-[#71717A] font-bold py-3.5 rounded-xl transition-all"
                  >
                    Belki Sonra
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Context Menu */}
        {contextMenu && (
          <div 
            className="fixed z-[100] bg-[#1a1a24] border border-[#2a2a3a] rounded-lg shadow-xl py-1 w-48 overflow-hidden animate-in fade-in zoom-in-95 duration-100"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => togglePin(contextMenu.toolId)}
              className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#2a2a3a] flex items-center gap-2 transition-colors"
            >
              {pinnedTools.includes(contextMenu.toolId) ? (
                <>
                  <PinOff className="w-4 h-4 text-[#a1a1aa]" />
                  Pinden Çıkar
                </>
              ) : (
                <>
                  <Pin className="w-4 h-4 text-[#4f46e5]" />
                  Pinle
                </>
              )}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
