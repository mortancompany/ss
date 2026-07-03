import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, addDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { 
  FolderOpen, Star, Plus, Trash2, Download, FileText, X,
  Folder as FolderIcon,
  Printer, Globe, Search, ChevronDown, ChevronUp, Clock,
  LayoutGrid, List, ArrowDownAZ, ArrowDownZA, CalendarDays,
  Sun, Moon, Copy, Check
} from 'lucide-react';

const API = `${import.meta.env.VITE_BACKEND_URL || ''}/api`;

let globalWorkspaceFoldersCache = null;
let globalWorkspaceItemsCache = null;

const WorkspacePage = () => {
  const { user } = useAuth();
  const [folders, setFolders] = useState(() => globalWorkspaceFoldersCache || []);
  const [items, setItems] = useState(() => globalWorkspaceItemsCache || []);
  const [activeFolderId, setActiveFolderId] = useState(null);
  const [loading, setLoading] = useState(() => !globalWorkspaceFoldersCache || !globalWorkspaceItemsCache);
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolder, setShowNewFolder] = useState(false);
  
  // Search, View, Sort and Theme
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState({});
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, name-asc, name-desc
  
  const [copiedId, setCopiedId] = useState(null);

  // WordPress Modal State
  const [wpModal, setWpModal] = useState(null);

  const [wpUrl, setWpUrl] = useState('');
  const [wpUser, setWpUser] = useState('');
  const [wpPass, setWpPass] = useState('');
  const [wpLoading, setWpLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [user?.user_id]);

  const fetchData = async () => {
    if (!globalWorkspaceFoldersCache || !globalWorkspaceItemsCache) {
      setLoading(true);
    }
    try {
      if (!user) return;
      
      const qFolders = query(collection(db, 'folders'), where('userId', '==', user.user_id));
      const qItems = query(collection(db, 'items'), where('userId', '==', user.user_id));
      
      const [foldersSnap, itemsSnap] = await Promise.all([
        getDocs(qFolders),
        getDocs(qItems)
      ]);
      
      const foldersData = foldersSnap.docs.map(doc => ({ folder_id: doc.id, ...doc.data() }));
      const itemsData = itemsSnap.docs.map(doc => ({ item_id: doc.id, ...doc.data() }));
      
      globalWorkspaceFoldersCache = foldersData;
      globalWorkspaceItemsCache = itemsData;
      
      setFolders(foldersData);
      setItems(itemsData);
    } catch (err) {
      console.error("Workspace fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFolder = async (e) => {
    e?.preventDefault();
    if (!newFolderName.trim() || !user) return;
    try {
      await addDoc(collection(db, 'folders'), {
        userId: user.user_id,
        name: newFolderName,
        createdAt: new Date().toISOString()
      });
      setNewFolderName('');
      setShowNewFolder(false);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteFolder = async (folderId, e) => {
    e.stopPropagation();
    if (!window.confirm('Bu klasörü silmek istediğinize emin misiniz? İçindeki ögeler klasörden çıkarılır.')) return;
    try {
      await deleteDoc(doc(db, 'folders', folderId));
      
      // Detach items
      const qItems = query(collection(db, 'items'), where('folderId', '==', folderId));
      const snaps = await getDocs(qItems);
      await Promise.all(snaps.docs.map(i => updateDoc(doc(db, 'items', i.id), { folderId: null })));

      if (activeFolderId === folderId) setActiveFolderId(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleFavorite = async (item) => {
    try {
      await updateDoc(doc(db, 'items', item.item_id), { is_favorite: !item.is_favorite });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Bu içeriği silmek istediğinize emin misiniz?')) return;
    try {
      await deleteDoc(doc(db, 'items', itemId));
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportText = (item) => {
    const defaultTitle = item.title || 'Icerik';
    const contentHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>${defaultTitle}</title></head>
      <body>
        <h1>${defaultTitle}</h1>
        <p style="white-space: pre-wrap;">${item.content || ''}</p>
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

  const handleExportPDF = (item) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${item.title}</title>
          <style>
            body { font-family: sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; color: #333; line-height: 1.6; }
            h1 { color: #111; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
            pre { white-space: pre-wrap; font-family: inherit; font-size: 1rem; }
          </style>
        </head>
        <body>
          <h1>${item.title || 'İçerik'}</h1>
          <pre>${item.content}</pre>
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
    if (!wpUrl || !wpUser || !wpPass) return alert("Lütfen tüm alanları doldurun.");
    setWpLoading(true);
    try {
      const url = wpUrl.replace(/\/$/, '') + '/wp-json/wp/v2/posts';
      const credentials = btoa(`${wpUser}:${wpPass}`);
      
      const formattedContent = wpModal.content.split('\n').filter(p => p.trim()).map(p => `<p>${p}</p>`).join('');

      await axios.post(url, {
        title: wpModal.title || 'Başlıksız',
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

  // filter & sort
  let filteredItems = activeFolderId === 'favorites' 
    ? items.filter(i => i.is_favorite)
    : activeFolderId
      ? items.filter(i => i.folder_id === activeFolderId)
      : items;

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filteredItems = filteredItems.filter(i => 
      (i.title && i.title.toLowerCase().includes(q)) || 
      (i.content && i.content.toLowerCase().includes(q))
    );
  }

  // Sort logic
  filteredItems.sort((a, b) => {
    let dateA = new Date(a.created_at || a.createdAt || 0).getTime();
    let dateB = new Date(b.created_at || b.createdAt || 0).getTime();
    let nameA = (a.title || '').toLowerCase();
    let nameB = (b.title || '').toLowerCase();

    switch (sortBy) {
      case 'date-desc': return dateB - dateA;
      case 'date-asc': return dateA - dateB;
      case 'name-asc': return nameA.localeCompare(nameB);
      case 'name-desc': return nameB.localeCompare(nameA);
      default: return dateB - dateA;
    }
  });

  

  const handleCopyContent = (id, content) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleExpand = (id) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) return (
    <div className={`h-full flex items-center justify-center bg-slate-50`}>
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className={`h-full flex flex-col sm:flex-row bg-slate-50 overflow-hidden text-slate-800 font-body transition-colors duration-300`}>
      {/* WordPress Modal */}
      {wpModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm">
          <div className="bg-white rounded-[24px] w-full max-w-md p-8 shadow-xl border border-slate-200 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent pointer-events-none"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg font-heading tracking-tight">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-indigo-600" />
                </div>
                WordPress'e Gönder
              </h3>
              <button onClick={() => setWpModal(null)} className="text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 p-2 rounded-lg transition-colors border border-transparent"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed relative z-10">İçeriği <strong>WordPress</strong> sitenize taslak olarak gönderebilirsiniz. Sitenizde <strong>Uygulama Şifreleri</strong> aktif olmalıdır.</p>
            
            <form onSubmit={handleWpExport} className="space-y-4 relative z-10">
              <div>
                <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Site Adresi (URL)</label>
                <input type="url" placeholder="https://site.com" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-400" value={wpUrl} onChange={(e) => setWpUrl(e.target.value)} required />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kullanıcı Adı</label>
                <input type="text" placeholder="admin" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-400" value={wpUser} onChange={(e) => setWpUser(e.target.value)} required />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Uygulama Şifresi</label>
                <input type="password" placeholder="xxxx xxxx xxxx xxxx" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-400" value={wpPass} onChange={(e) => setWpPass(e.target.value)} required />
              </div>
              <button disabled={wpLoading} type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 mt-4">
                {wpLoading ? <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></div> : <Globe className="w-4 h-4" />}
                Taslak Olarak Gönder
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar Folders */}
      <div className="w-full sm:w-[280px] bg-white border-r border-slate-200 flex flex-col z-10 hidden sm:flex relative shrink-0 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)] md:shadow-none">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between relative z-10 shrink-0">
          <h2 className="font-heading font-bold text-slate-900 text-[14px] uppercase tracking-widest flex items-center gap-3">
             <div className="bg-indigo-50 border border-indigo-100 p-2 rounded-lg text-indigo-600">
               <FolderOpen className="w-4 h-4" />
             </div>
             Haber / Taslak Arşivi
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 relative z-10">
          <button 
            onClick={() => setActiveFolderId(null)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-left transition-all border border-transparent ${!activeFolderId ? 'bg-indigo-50 border-indigo-100 shadow-sm text-indigo-900' : 'text-slate-600 hover:bg-slate-50 hover:border-slate-200/50 hover:text-slate-900'}`}
          >
            <div className={`p-1.5 rounded-lg ${!activeFolderId ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 border border-slate-200 text-slate-500'}`}>
              <FolderOpen className="w-4 h-4" />
            </div>
            Tüm İçerikler
            <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-md ${!activeFolderId ? 'bg-indigo-600 text-white' : 'bg-slate-100 border border-slate-200 text-slate-500'}`}>{items.length}</span>
          </button>
          
          <button 
            onClick={() => setActiveFolderId('favorites')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-left transition-all border border-transparent ${activeFolderId === 'favorites' ? 'bg-amber-50 border-amber-100 shadow-sm text-amber-900' : 'text-slate-600 hover:bg-slate-50 hover:border-slate-200/50 hover:text-slate-900'}`}
          >
             <div className={`p-1.5 rounded-lg ${activeFolderId === 'favorites' ? 'bg-amber-100 text-amber-500' : 'bg-slate-100 border border-slate-200 text-slate-500'}`}>
                <Star className={`w-4 h-4 ${activeFolderId === 'favorites' ? 'fill-current' : ''}`} />
             </div>
            Favoriler
            <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-md ${activeFolderId === 'favorites' ? 'bg-amber-500 text-white' : 'bg-slate-100 border border-slate-200 text-slate-500'}`}>{items.filter(i => i.is_favorite).length}</span>
          </button>

          <div className="pt-8 pb-3 relative">
            <div className="absolute top-0 left-4 right-4 h-px bg-slate-100"></div>
            
            <div className="flex flex-col mb-4 px-1">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-2">
                    <FolderIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[12px] font-bold text-slate-500 uppercase tracking-widest font-heading">Klasörler</span>
                 </div>
                <button 
                  onClick={() => setShowNewFolder(!showNewFolder)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-900 transition-colors border border-transparent"
                  title="Yeni Klasör"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              
              {showNewFolder && (
                <form onSubmit={handleCreateFolder} className="mb-3 flex items-center gap-2 mt-2 relative">
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="Klasör adı..."
                    className="flex-1 text-[14px] font-medium bg-white border border-slate-200 text-slate-900 rounded-xl pl-3.5 pr-9 py-2.5 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400"
                    autoFocus
                  />
                  <button type="submit" className="absolute right-1 top-1 bottom-1 aspect-square bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center rounded-[9px] transition-colors shadow-sm">
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-1.5 relative z-10">
              {folders.length === 0 && !showNewFolder && (
                 <div className="text-center px-4 py-8 border border-dashed border-slate-200 rounded-2xl bg-slate-50 mt-2">
                    <FolderIcon className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                    <p className="text-[13px] font-medium text-slate-500">Henüz klasör yok</p>
                 </div>
              )}
              {folders.map(f => {
                 const folderItemCount = items.filter(i => i.folder_id === f.folder_id).length;
                 return (
                  <button 
                    key={f.folder_id}
                    onClick={() => setActiveFolderId(f.folder_id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] text-left transition-all group border border-transparent ${activeFolderId === f.folder_id ? 'bg-indigo-50 border-indigo-100 shadow-sm text-indigo-900 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:border-slate-200/50 font-medium'}`}
                  >
                    <div className={`p-1.5 rounded-lg transition-colors ${activeFolderId === f.folder_id ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 border border-slate-200 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100'}`}>
                      <FolderIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="flex-1 truncate">{f.name}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${activeFolderId === f.folder_id ? 'bg-indigo-600 text-white' : 'bg-slate-100 border border-slate-200 text-slate-500'}`}>
                      {folderItemCount}
                    </span>
                    <span 
                      onClick={(e) => handleDeleteFolder(f.folder_id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-slate-400 transition-all ml-1 -mr-1"
                      title="Klasörü Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                 );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative transition-colors duration-300 bg-slate-50/50">
        {/* Top Action Bar */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-slate-200/70 px-6 sm:px-8 py-5 flex-shrink-0 z-10 sticky top-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="max-w-6xl mx-auto w-full flex flex-col gap-4">
             {/* Header Title */}
             <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-xl">
                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-tight font-extrabold tracking-tight text-slate-900 font-heading flex items-center gap-3">
                    {activeFolderId === 'favorites' ? (
                      <><Star className="w-8 h-8 text-amber-500 fill-amber-500" /> Favorilerim</>
                    ) : activeFolderId ? (
                      <><FolderIcon className="w-8 h-8 text-indigo-500" /> {folders.find(f => f.folder_id === activeFolderId)?.name || 'Klasör'}</>
                    ) : (
                      <><FolderOpen className="w-8 h-8 text-indigo-500" /> Tüm İçerikler</>
                    )}
                  </h2>
                  <p className="text-slate-500 text-[16px] leading-relaxed">
                    Geçmişte ürettiğiniz analizler, metinler ve dosyalar. Hızlıca arayın, indirin veya WordPress'e gönderin.
                  </p>
                </div>
                
                <div className="flex items-center gap-3 self-start sm:self-end">
                   <div className="font-mono text-[14px] px-4 py-2 bg-slate-100 border border-slate-200 text-slate-600 rounded-xl font-medium">
                      {filteredItems.length} Öğe
                   </div>
                </div>
             </div>
             
             {/* Controls Bar */}
             <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 sm:mt-4 bg-white border border-slate-200 p-2 rounded-2xl w-full shadow-sm">
                {/* Search */}
                <div className="relative group flex-1 w-full shrink-0">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    placeholder="İçeriklerde ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium hover:border-slate-300"
                  />
                </div>

                {/* Sort & View Toggles */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-3 flex-shrink-0">
                  <select 
                     value={sortBy}
                     onChange={(e) => setSortBy(e.target.value)}
                     className="bg-slate-50 border text-[14px] border-slate-200 text-slate-600 font-medium rounded-xl px-4 py-2.5 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 transition-colors cursor-pointer appearance-none pr-9 relative"
                     style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center'
                     }}
                  >
                     <option value="date-desc">En Yeni</option>
                     <option value="date-asc">En Eski</option>
                     <option value="name-asc">İsim (A-Z)</option>
                     <option value="name-desc">İsim (Z-A)</option>
                  </select>

                  <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200">
                     <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:text-slate-800 hover:bg-white'}`}
                        title="Izgara Görünümü"
                     >
                        <LayoutGrid className="w-4 h-4" />
                     </button>
                     <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:text-slate-800 hover:bg-white'}`}
                        title="Liste Görünümü"
                     >
                        <List className="w-4 h-4" />
                     </button>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 relative">
          <div className="max-w-6xl mx-auto w-full">
            {filteredItems.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-[32px] border border-slate-200 border-dashed max-w-2xl mx-auto mt-8 shadow-sm">
                <div className="w-24 h-24 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  {searchQuery ? <Search className="w-10 h-10 text-indigo-500" /> : <FolderIcon className="w-10 h-10 text-indigo-500 transform -rotate-6" />}
                </div>
                <h3 className="text-slate-800 font-extrabold text-2xl mb-3 tracking-tight font-heading">
                  {searchQuery ? 'Aramanıza Uygun Sonuç Bulunamadı' : 'Arşiv Boş'}
                </h3>
                <p className="text-slate-500 text-[16px] max-w-md mx-auto leading-relaxed">
                  {searchQuery 
                    ? `"${searchQuery}" anahtar kelimesiyle hiçbir içerik bulunamadı. Lütfen aramanızı kontrol edin.` 
                    : 'Burada görüntülenecek herhangi bir kayıt bulunamadı. Yapay zeka asistanı ile ürettiğiniz metinleri ve analizleri buraya kaydedebilirsiniz.'}
                </p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-5"}>
                {filteredItems.map(item => (
                  <div 
                     key={item.item_id} 
                     className={`bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden group hover:shadow-md hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-300 flex flex-col ${expandedItems[item.item_id] && viewMode === 'grid' ? 'md:col-span-2 lg:col-span-3' : ''}`}
                  >
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 relative z-10 gap-3">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                          {item.type === 'analiz' || item.type === 'report' ? (
                             <FileText className="w-5 h-5 text-indigo-600" />
                          ) : (
                             <FileText className="w-5 h-5 text-violet-600" />
                          )}
                        </div>
                        <div className="min-w-0 pr-2">
                          <h4 className="font-bold text-slate-800 font-heading text-[16px] leading-tight mb-1 tracking-tight truncate group-hover:text-indigo-600 transition-colors">{item.title || 'Başlıksız Belge'}</h4>
                          <span className="text-[12px] text-slate-500 font-semibold uppercase tracking-widest flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {new Date(item.created_at || item.createdAt || Date.now()).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity bg-white p-1 rounded-xl shadow-sm border border-slate-200 shrink-0">
                        <button 
                          onClick={() => handleToggleFavorite(item)}
                          className={`p-2 rounded-lg transition-colors ${item.is_favorite ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                          title={item.is_favorite ? "Favorilerden Çıkar" : "Favorilere Ekle"}
                        >
                          <Star className={`w-4 h-4 ${item.is_favorite ? 'fill-current' : ''}`} />
                        </button>
                        <div className="h-4 w-[1px] bg-slate-200 my-auto"></div>
                        <button 
                          onClick={() => handleCopyContent(item.item_id, item.content)}
                          className="p-2 rounded-lg text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                          title="İçeriği Kopyala"
                        >
                          {copiedId === item.item_id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => handleExportPDF(item)}
                          className="p-2 rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          title="Yazdır / PDF"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleExportText(item)}
                          className="p-2 rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          title="Word (.doc) İndir"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setWpModal(item)}
                          className="p-2 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
                          title="WordPress'e Taslak Gönder"
                        >
                          <Globe className="w-4 h-4" />
                        </button>
                        <div className="h-4 w-[1px] bg-slate-200 my-auto"></div>
                        <button 
                          onClick={() => handleDeleteItem(item.item_id)}
                          className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                          title="Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 p-5 lg:p-6 bg-white relative flex flex-col">
                      <div className={`prose prose-sm prose-p:text-slate-600 prose-headings:text-slate-900 prose-a:text-indigo-600 prose-strong:text-slate-900 whitespace-pre-wrap leading-relaxed transition-all duration-300 overflow-hidden relative flex-1 ${!expandedItems[item.item_id] ? (viewMode === 'grid' ? 'max-h-[160px]' : 'max-h-[120px]') : ''}`}>
                        {item.content || <em className="text-slate-400">İçerik boş...</em>}
                        
                        {!expandedItems[item.item_id] && (item.content?.length > (viewMode === 'grid' ? 300 : 400)) && (
                          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                        )}
                      </div>
                      
                      {(item.content?.length > (viewMode === 'grid' ? 300 : 400)) && (
                        <div className="pt-4 mt-auto border-t border-slate-100">
                           <button 
                              onClick={() => toggleExpand(item.item_id)}
                              className="flex items-center justify-center gap-2 w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 text-[13px] font-bold tracking-wider uppercase py-2.5 rounded-xl transition-all active:scale-[0.99]"
                           >
                              {expandedItems[item.item_id] ? (
                                 <>Daralt <ChevronUp className="w-4 h-4" /></>
                              ) : (
                                 <>Okumaya Devam Et <ChevronDown className="w-4 h-4" /></>
                              )}
                           </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePage;


