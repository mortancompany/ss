const fs = require("fs");
let code = fs.readFileSync("src/components/AssistantView.jsx", "utf8");
let splitted = code.split("{/* Inner Sidebar - Conversations */}");
let after = splitted[1].split("{/* Main Content Area */}");
let replacement = `
      <div 
        data-testid="conversation-sidebar"
        className="w-[280px] border-r border-[#3b2d1c] flex flex-col flex-shrink-0 h-full relative overflow-hidden bg-[#0c0806]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a0f]/40 via-[#0c0806]/50 to-[#0c0806] pointer-events-none"></div>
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
                className={\`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-body transition-all border \${
                  viewMode === 'welcome' && !activeConvId ? 'bg-gradient-to-r from-[#2a1d13] to-[#1a120c] border-[#d4af37]/60 text-[#f0e6d2] shadow-[0_2px_12px_-2px_rgba(212,175,55,0.2)]' : 'bg-gradient-to-r from-[#1a1410]/80 to-[#120e0c]/80 border-[#3b2314]/60 text-[#b09886] shadow-sm hover:border-[#d4af37]/40 hover:text-[#f0e6d2] hover:shadow-[0_2px_8px_-2px_rgba(212,175,55,0.1)]'
                }\`}
              >
                <div className={\`p-1 rounded-md shadow-inner \${viewMode === 'welcome' && !activeConvId ? 'bg-gradient-to-br from-[#d4af37] to-[#8c672b] text-white shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'bg-[#211a14] text-[#b09886]'}\`}><Home className="w-3 h-3 flex-shrink-0" /></div>
                <span className="truncate font-bold tracking-wide">Karşılama Ekranı</span>
              </button>

              {/* App Buttons */}
              {appList.map((app) => (
                <button
                  key={app.id}
                  data-testid={\`nav-app-\${app.id}\`}
                  onClick={() => { setViewMode(\`app-\${app.id}\`); setActiveConvId(null); setMessages([]); }}
                  className={\`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-body transition-all border \${
                    viewMode === \`app-\${app.id}\` ? 'bg-gradient-to-r from-[#2a1d13] to-[#1a120c] border-[#d4af37]/60 text-[#f0e6d2] shadow-[0_2px_12px_-2px_rgba(212,175,55,0.2)]' : 'bg-gradient-to-r from-[#1a1410]/80 to-[#120e0c]/80 border-[#3b2314]/60 text-[#b09886] shadow-sm hover:border-[#d4af37]/40 hover:text-[#f0e6d2] hover:shadow-[0_2px_8px_-2px_rgba(212,175,55,0.1)]'
                  }\`}
                >
                  <div className={\`p-1 rounded-md shadow-inner \${viewMode === \`app-\${app.id}\` ? 'bg-gradient-to-br from-[#d4af37] to-[#8c672b] text-white shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'bg-[#211a14] text-[#b09886]'}\`}><AppWindow className="w-3 h-3 flex-shrink-0" /></div>
                  <span className="truncate font-bold tracking-wide">{app.label}</span>
                </button>
              ))}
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
          <div className="flex items-center gap-2 mb-2 pl-1 group cursor-default">
             <Clock className="w-3.5 h-3.5 text-[#d4af37]/60 group-hover:text-[#d4af37] transition-colors" />
             <h4 className="text-[10px] font-bold text-[#c4a985] uppercase tracking-widest font-heading drop-shadow-sm">Geçmiş Sohbetler</h4>
          </div>
          {conversations.length > 0 ? (
            conversations.map(conv => (
              <div
                key={conv.conversation_id}
                className={\`group flex items-center gap-2 rounded-md px-1.5 py-1 cursor-pointer transition-all border \${
                  activeConvId === conv.conversation_id ? 'bg-gradient-to-r from-[#1a1410] to-[#120e0c] border-[#d4af37]/50 shadow-[0_2px_8px_-2px_rgba(212,175,55,0.15)] backdrop-blur-sm' : 'border-transparent hover:bg-[#15120f] hover:border-[#d4af37]/20'
                }\`}
                onClick={() => { setActiveConvId(conv.conversation_id); setViewMode('chat'); }}
              >
                <div className={\`p-1 rounded-md shadow-inner \${activeConvId === conv.conversation_id ? 'bg-gradient-to-br from-[#d4af37]/30 to-[#d4af37]/10 text-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.3)]' : 'bg-[#1a1410] border border-[#3b2d1c] text-[#8c7a6b] group-hover:text-[#c4a985]'}\`}>
                   <MessageSquare className="w-3 h-3 flex-shrink-0" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <p className={\`text-[11px] font-body font-semibold truncate leading-tight \${activeConvId === conv.conversation_id ? 'text-[#f0e6d2]' : 'text-[#a68a73] group-hover:text-[#e8d5c4]'}\`}>{conv.title}</p>
                </div>
                <button
                  data-testid={\`delete-conv-\${conv.conversation_id}\`}
                  onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.conversation_id); }}
                  className="opacity-0 group-hover:opacity-100 text-[#5c4a3b] hover:text-red-400 hover:bg-red-400/10 transition-all p-1 rounded flex-shrink-0"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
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
\n`
fs.writeFileSync("src/components/AssistantView.jsx", splitted[0] + "{/* Inner Sidebar - Conversations */}\n" + replacement + "{/* Main Content Area */}\n" + after[1]);
