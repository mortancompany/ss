const fs = require('fs');
let code = fs.readFileSync('src/pages/WorkspacePage.jsx', 'utf8');

const target = `      {/* Sidebar Folders */}
      <div className="w-full sm:w-72 bg-white  border-r border-[#E5E7EB]  flex flex-col shadow-sm z-10 hidden sm:flex transition-colors duration-300">
        <div className="p-5 border-b border-[#E5E7EB]  flex items-center justify-between">
          <h2 className="font-bold text-slate-800  text-sm uppercase tracking-widest flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-indigo-500 " /> Çalışma Alanı
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <button 
            onClick={() => setActiveFolderId(null)}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all \${!activeFolderId ? 'bg-indigo-50  text-indigo-700  shadow-sm' : 'text-slate-600  hover:bg-slate-50 '}\`}
          >
            <div className={\`p-1.5 rounded-lg \${!activeFolderId ? 'bg-indigo-100  text-indigo-600 ' : 'bg-slate-100  text-slate-500 '}\`}>
              <FolderOpen className="w-4 h-4" />
            </div>
            Tüm İçerikler
            <span className={\`ml-auto text-xs px-2 py-0.5 rounded-full \${!activeFolderId ? 'bg-indigo-100  text-indigo-600 ' : 'bg-slate-100  text-slate-500 '}\`}>{items.length}</span>
          </button>
          
          <button 
            onClick={() => setActiveFolderId('favorites')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all \${activeFolderId === 'favorites' ? 'bg-amber-50  text-amber-700  shadow-sm' : 'text-slate-600  hover:bg-slate-50 '}\`}
          >
             <div className={\`p-1.5 rounded-lg \${activeFolderId === 'favorites' ? 'bg-amber-100/80  text-amber-600 ' : 'bg-slate-100  text-slate-500 '}\`}>
                <Star className={\`w-4 h-4 \${activeFolderId === 'favorites' ? 'fill-current' : ''}\`} />
             </div>
            Favoriler
            <span className={\`ml-auto text-xs px-2 py-0.5 rounded-full \${activeFolderId === 'favorites' ? 'bg-amber-100  text-amber-700 ' : 'bg-slate-100  text-slate-500 '}\`}>{items.filter(i => i.is_favorite).length}</span>
          </button>

          <div className="pt-6 pb-2">
            <div className="flex flex-col mb-3 px-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-400  uppercase tracking-widest pl-1">Klasörler</span>
                <button 
                  onClick={() => setShowNewFolder(!showNewFolder)}
                  className="p-1.5 hover:bg-slate-100  rounded-md text-slate-500  transition-colors bg-white  border border-slate-200  shadow-sm"
                  title="Yeni Klasör"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              
              {showNewFolder && (
                <form onSubmit={handleCreateFolder} className="mb-2 flex items-center gap-1.5 mt-1 relative">
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="Klasör adı..."
                    className="flex-1 text-sm bg-slate-50  border border-slate-200  rounded-lg pl-3 pr-8 py-2 outline-none focus:border-indigo-400  focus:bg-white  transition-colors "
                    autoFocus
                  />
                  <button type="submit" className="absolute right-1 top-1 bottom-1 aspect-square bg-indigo-600 hover:bg-indigo-700   text-white flex items-center justify-center rounded-md transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-1">
              {folders.map(f => {
                 const folderItemCount = items.filter(i => i.folder_id === f.folder_id).length;
                 return (
                  <button 
                    key={f.folder_id}
                    onClick={() => setActiveFolderId(f.folder_id)}
                    className={\`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-left transition-all group \${activeFolderId === f.folder_id ? 'bg-indigo-50  text-indigo-700  font-medium shadow-sm' : 'text-slate-600  hover:bg-slate-50  font-medium'}\`}
                  >
                    <div className={\`p-1.5 rounded-lg \${activeFolderId === f.folder_id ? 'bg-indigo-100  text-indigo-600 ' : 'bg-slate-100  text-slate-400 group-hover:text-indigo-500  transition-colors'}\`}>
                      <FolderIcon className="w-4 h-4" />
                    </div>
                    <span className="flex-1 truncate">{f.name}</span>
                    <span className={\`text-[10px] px-1.5 py-0.5 rounded-full \${activeFolderId === f.folder_id ? 'bg-indigo-100 ' : 'bg-slate-100  text-slate-400 group-hover:bg-slate-200  group-hover:text-slate-600 '}\`}>
                      {folderItemCount}
                    </span>
                    <span 
                      onClick={(e) => handleDeleteFolder(f.folder_id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-100  hover:text-red-600  rounded-md text-slate-400 transition-all ml-1 -mr-1"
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
      </div>`;

const replacement = `      {/* Sidebar Folders */}
      <div className="w-full sm:w-[300px] bg-slate-50/40   border-r border-slate-200/60  flex flex-col z-10 hidden sm:flex transition-colors duration-300 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/30 via-transparent to-indigo-50/20 pointer-events-none"></div>
        <div className="p-6 border-b border-white/50  flex items-center justify-between relative z-10">
          <h2 className="font-bold text-slate-800  text-[13px] uppercase tracking-widest flex items-center gap-2.5">
            <div className="bg-white p-1.5 rounded-lg shadow-sm border border-slate-100">
              <LayoutGrid className="w-4 h-4 text-sky-500" />
            </div>
            Çalışma Alanı
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-2 relative z-10 thin-scrollbar">
          <button 
            onClick={() => setActiveFolderId(null)}
            className={\`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[14px] font-semibold text-left transition-all border border-transparent \${!activeFolderId ? 'bg-white text-sky-600 shadow-[0_2px_10px_-4px_rgba(14,165,233,0.2)] border-sky-100' : 'text-slate-600 hover:bg-white/60 hover:text-slate-800 hover:border-slate-200/50'}\`}
          >
            <div className={\`p-1.5 rounded-[10px] transition-colors \${!activeFolderId ? 'bg-sky-50 text-sky-500' : 'bg-slate-100/80 text-slate-400'}\`}>
              <FolderOpen className="w-4 h-4" />
            </div>
            Tüm İçerikler
            <span className={\`ml-auto text-[11px] font-bold px-2.5 py-0.5 rounded-full \${!activeFolderId ? 'bg-sky-50 text-sky-600' : 'bg-slate-100/80 text-slate-500'}\`}>{items.length}</span>
          </button>
          
          <button 
            onClick={() => setActiveFolderId('favorites')}
            className={\`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[14px] font-semibold text-left transition-all border border-transparent \${activeFolderId === 'favorites' ? 'bg-white text-amber-600 shadow-[0_2px_10px_-4px_rgba(245,158,11,0.2)] border-amber-100' : 'text-slate-600 hover:bg-white/60 hover:text-slate-800 hover:border-slate-200/50'}\`}
          >
             <div className={\`p-1.5 rounded-[10px] transition-colors \${activeFolderId === 'favorites' ? 'bg-amber-50 text-amber-500' : 'bg-slate-100/80 text-slate-400'}\`}>
                <Star className={\`w-4 h-4 \${activeFolderId === 'favorites' ? 'fill-current' : ''}\`} />
             </div>
            Favoriler
            <span className={\`ml-auto text-[11px] font-bold px-2.5 py-0.5 rounded-full \${activeFolderId === 'favorites' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100/80 text-slate-500'}\`}>{items.filter(i => i.is_favorite).length}</span>
          </button>

          <div className="pt-8 pb-3 relative">
            <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
            
            <div className="flex flex-col mb-4 px-1.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Klasörler</span>
                <button 
                  onClick={() => setShowNewFolder(!showNewFolder)}
                  className="p-1.5 hover:bg-white rounded-[10px] text-slate-400 hover:text-slate-600 transition-colors bg-white/50 border border-slate-200/60 shadow-sm"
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
                    className="flex-1 text-[13px] font-medium bg-white border border-slate-200 rounded-[12px] pl-3.5 pr-9 py-2.5 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm"
                    autoFocus
                  />
                  <button type="submit" className="absolute right-1 top-1 bottom-1 aspect-square bg-indigo-500 hover:bg-indigo-600 text-white flex items-center justify-center rounded-[10px] transition-colors shadow-sm">
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-1.5 relative z-10">
              {folders.length === 0 && !showNewFolder && (
                 <div className="text-center px-4 py-6 border border-dashed border-slate-200 rounded-[16px] bg-slate-50/50">
                    <FolderIcon className="w-6 h-6 text-slate-300 mx-auto mb-2" />
                    <p className="text-[12px] font-medium text-slate-400">Henüz klasör yok</p>
                 </div>
              )}
              {folders.map(f => {
                 const folderItemCount = items.filter(i => i.folder_id === f.folder_id).length;
                 return (
                  <button 
                    key={f.folder_id}
                    onClick={() => setActiveFolderId(f.folder_id)}
                    className={\`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-[13px] text-left transition-all group border border-transparent \${activeFolderId === f.folder_id ? 'bg-white text-indigo-700 font-semibold shadow-[0_2px_8px_-3px_rgba(99,102,241,0.15)] border-indigo-100' : 'text-slate-600 hover:bg-white/60 font-medium hover:border-slate-200/50'}\`}
                  >
                    <div className={\`p-1.5 rounded-[8px] transition-colors \${activeFolderId === f.folder_id ? 'bg-indigo-50 text-indigo-500' : 'bg-slate-100/80 text-slate-400 group-hover:text-indigo-400 group-hover:bg-white'}\`}>
                      <FolderIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="flex-1 truncate">{f.name}</span>
                    <span className={\`text-[10px] font-bold px-2 py-0.5 rounded-[6px] \${activeFolderId === f.folder_id ? 'bg-indigo-50 text-indigo-500' : 'bg-slate-100/80 text-slate-400 group-hover:bg-white group-hover:text-slate-500'}\`}>
                      {folderItemCount}
                    </span>
                    <span 
                      onClick={(e) => handleDeleteFolder(f.folder_id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 hover:text-red-500 rounded-[8px] text-slate-300 transition-all ml-1 -mr-1"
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
      </div>`;

if(code.indexOf(target) !== -1) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/pages/WorkspacePage.jsx', code);
  console.log('Update successful');
} else {
  console.log('Target not found!');
}
