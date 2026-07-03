const fs = require('fs');
let code = fs.readFileSync('src/components/AssistantView.jsx', 'utf8');

const target = `      {/* Inner Sidebar - Conversations */}
      <div 
        data-testid="conversation-sidebar"
        className="w-56 bg-[#0f0f14] border-r border-[#1f1f2e] flex flex-col flex-shrink-0 h-full"
      >
        {/* Assistant Header */}
        <div className="p-3 border-b border-[#1f1f2e]">
          <div className="flex items-center gap-2.5 mb-3">
            <button
              data-testid="assistant-back-button"
              onClick={onBack}
              className="text-[#52525B] hover:text-white transition-colors p-1"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-body font-semibold text-white truncate">{config?.name}</p>
              <p className="text-[9px] text-[#52525B] font-body flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 text-[#D90429]" /> {config?.credit_cost} kredi/kullanım
              </p>
            </div>
          </div>

            {/* Navigation Buttons */}
            <div className="space-y-0.5 mb-[20px] overflow-y-auto max-h-[45vh] pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
              {/* Welcome Screen */}
              <button
                data-testid="nav-welcome"
                onClick={() => { setViewMode('welcome'); setActiveConvId(null); setMessages([]); }}
                className={\`w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[11px] sm:text-xs font-body font-medium transition-colors \${
                  viewMode === 'welcome' && !activeConvId ? 'bg-[#1a1a24] text-white' : 'text-[#a1a1aa] hover:bg-[#1a1a24] hover:text-white'
                }\`}
              >
                <Home className="w-3.5 h-3.5 flex-shrink-0" /> <span className="truncate">Karşılama Ekranı</span>
              </button>

              {/* App Buttons */}
              {appList.map((app) => (
                <button
                  key={app.id}
                  data-testid={\`nav-app-\${app.id}\`}
                  onClick={() => { setViewMode(\`app-\${app.id}\`); setActiveConvId(null); setMessages([]); }}
                  className={\`w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[11px] sm:text-xs font-body font-medium transition-colors \${
                    viewMode === \`app-\${app.id}\` ? 'bg-[#4f46e5] text-white' : 'text-[#a1a1aa] hover:bg-[#1a1a24] hover:text-white'
                  }\`}
                >
                  <AppWindow className="w-3.5 h-3.5 flex-shrink-0" /> <span className="truncate">{app.label}</span>
                </button>
              ))}
            </div>

          {/* New Chat Button */}
          <button
            data-testid="new-conversation-button"
            onClick={() => { handleNewConversation(); setViewMode('chat'); }}
            className="w-full flex items-center gap-2 bg-[#4f46e5] text-white rounded-md px-3 py-2 text-xs font-body font-medium hover:bg-[#4338ca] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Yeni Sohbet
          </button>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {conversations.length > 0 ? (
            conversations.map(conv => (
              <div
                key={conv.conversation_id}
                className={\`group flex items-center gap-2 rounded-md px-2.5 py-2 cursor-pointer transition-colors \${
                  activeConvId === conv.conversation_id ? 'bg-[#1a1a24] text-white' : 'text-[#a1a1aa] hover:bg-[#1a1a24] hover:text-white'
                }\`}
                onClick={() => { setActiveConvId(conv.conversation_id); setViewMode('chat'); }}
              >
                <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 opacity-50" />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-body truncate">{conv.title}</p>
                  <p className="text-[9px] text-[#52525B] font-body">{formatTime(conv.updated_at)}</p>
                </div>
                <button
                  data-testid={\`delete-conv-\${conv.conversation_id}\`}
                  onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.conversation_id); }}
                  className="opacity-0 group-hover:opacity-100 text-[#52525B] hover:text-red-400 transition-all p-0.5"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 px-2">
              <Clock className="w-6 h-6 text-[#2a2a3a] mx-auto mb-2" />
              <p className="text-[10px] text-[#52525B] font-body">Geçmiş sohbet bulunmuyor.</p>
            </div>
          )}
        </div>
      </div>`;

const replacement = `      {/* Inner Sidebar - Conversations */}
      <div 
        data-testid="conversation-sidebar"
        className="w-56 border-r border-[#1f1a16] flex flex-col flex-shrink-0 h-full relative overflow-hidden bg-[#0c0a09]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#211610]/40 via-transparent to-transparent pointer-events-none"></div>
        {/* Assistant Header */}
        <div className="p-3 border-b border-[#211a14] relative z-10">
          <div className="flex items-center gap-2.5 mb-4">
            <button
              data-testid="assistant-back-button"
              onClick={onBack}
              className="text-[#8c7a6b] hover:text-[#e8d5c4] bg-[#1a1410] hover:bg-[#261f1a] border border-[#2d241c] rounded-md transition-colors p-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-body font-semibold text-[#e8d5c4] truncate">{config?.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="bg-[#d97736]/20 px-1 py-0.5 rounded-[4px] flex items-center justify-center">
                  <Zap className="w-2.5 h-2.5 text-[#d97736]" />
                </div>
                <p className="text-[9px] text-[#a68a73] font-body">{config?.credit_cost} kredi / kullanım</p>
              </div>
            </div>
          </div>

            {/* Navigation Buttons */}
            <div className="space-y-1 mb-[20px] overflow-y-auto max-h-[45vh] pr-1 scrollbar-thin scrollbar-thumb-[#2d241c] scrollbar-track-transparent">
              {/* Welcome Screen */}
              <button
                data-testid="nav-welcome"
                onClick={() => { setViewMode('welcome'); setActiveConvId(null); setMessages([]); }}
                className={\`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs font-body font-medium transition-colors border-l-2 \${
                  viewMode === 'welcome' && !activeConvId ? 'bg-gradient-to-r from-[#2c1d11] to-transparent border-l-[#d97736] text-[#e8d5c4] shadow-sm' : 'text-[#8c7a6b] hover:bg-[#1a1410] hover:text-[#e8d5c4] border-l-transparent'
                }\`}
              >
                <Home className="w-3.5 h-3.5 flex-shrink-0" /> <span className="truncate">Karşılama Ekranı</span>
              </button>

              {/* App Buttons */}
              {appList.map((app) => (
                <button
                  key={app.id}
                  data-testid={\`nav-app-\${app.id}\`}
                  onClick={() => { setViewMode(\`app-\${app.id}\`); setActiveConvId(null); setMessages([]); }}
                  className={\`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs font-body font-medium transition-colors border-l-2 \${
                    viewMode === \`app-\${app.id}\` ? 'bg-gradient-to-r from-[#2c1d11] to-transparent border-l-[#d97736] text-[#e8d5c4] shadow-sm' : 'text-[#8c7a6b] hover:bg-[#1a1410] hover:text-[#e8d5c4] border-l-transparent'
                  }\`}
                >
                  <AppWindow className="w-3.5 h-3.5 flex-shrink-0" /> <span className="truncate">{app.label}</span>
                </button>
              ))}
            </div>

          {/* New Chat Button */}
          <button
            data-testid="new-conversation-button"
            onClick={() => { handleNewConversation(); setViewMode('chat'); }}
            className="w-full flex items-center gap-2 bg-gradient-to-r from-[#b35d24] to-[#8c471b] shadow-lg shadow-black/20 text-[#fdede0] border border-[#d27536]/30 rounded-lg px-3 py-2.5 text-xs font-body font-semibold hover:from-[#c86829] hover:to-[#a3521f] transition-all justify-center focus:outline-none"
          >
            <Plus className="w-3.5 h-3.5" /> Yeni Sohbet
          </button>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5 relative z-10 scrollbar-thin scrollbar-thumb-[#2d241c] scrollbar-track-transparent">
          {conversations.length > 0 ? (
            conversations.map(conv => (
              <div
                key={conv.conversation_id}
                className={\`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 cursor-pointer transition-colors border-l-2 \${
                  activeConvId === conv.conversation_id ? 'bg-gradient-to-r from-[#1f1712] to-transparent border-l-[#a66231] text-[#e8d5c4]' : 'border-transparent text-[#8c7a6b] hover:bg-[#15110e] hover:text-[#e8d5c4]'
                }\`}
                onClick={() => { setActiveConvId(conv.conversation_id); setViewMode('chat'); }}
              >
                <div className={\`p-1 rounded-md \${activeConvId === conv.conversation_id ? 'bg-[#3b2516] text-[#e8d5c4]' : 'bg-[#1a1410] text-[#705e4f] group-hover:text-[#a68a73]'}\`}>
                   <MessageSquare className="w-3 h-3 flex-shrink-0" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-body truncate">{conv.title}</p>
                  <p className="text-[9px] text-[#705e4f] font-body">{formatTime(conv.updated_at)}</p>
                </div>
                <button
                  data-testid={\`delete-conv-\${conv.conversation_id}\`}
                  onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.conversation_id); }}
                  className="opacity-0 group-hover:opacity-100 text-[#705e4f] hover:text-red-400 transition-all p-0.5 rounded-md hover:bg-black/20"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 px-2 max-w-[160px] mx-auto mt-4 rounded-xl border border-dashed border-[#2d241c] bg-[#120e0c]">
              <div className="w-10 h-10 rounded-full bg-[#1a1410] border border-[#2d241c] flex items-center justify-center mx-auto mb-3 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.5)]">
                 <Clock className="w-4 h-4 text-[#5c4a3b]" />
              </div>
              <p className="text-[10px] text-[#705e4f] font-body font-medium leading-relaxed">Geçmiş sohbet bulunmuyor.</p>
            </div>
          )}
        </div>
      </div>`;

if(code.indexOf(target) !== -1) {
  fs.writeFileSync('src/components/AssistantView.jsx', code.replace(target, replacement));
  console.log('Update Complete');
} else {
  console.log('Target not found!');
}
