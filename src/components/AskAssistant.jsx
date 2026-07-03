import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, User, Bot, Loader2, MessageSquare, Plus, Trash2, Edit2, Check, X, PanelLeftClose, PanelLeftOpen, Copy, PlusSquare, RefreshCw, Sparkles, Paperclip, Mic, AppWindow } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy, addDoc, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const globalAskConversationsCache = [];
const globalAskMessagesCache = new Map();

const AskAssistant = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState(globalAskConversationsCache);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editingConvId, setEditingConvId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [showExternalApp, setShowExternalApp] = useState(false);
  const [tone, setTone] = useState('normal');
  const [lengthLength, setLengthLength] = useState('auto');
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [useDeepResearch, setUseDeepResearch] = useState(false);
  
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Adjust textarea height when input clears
  useEffect(() => {
    if (input === '' && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [input]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    // Optional: show a toast or temporary check icon
  };

  const handleSaveToWorkspace = async (content) => {
    try {
      if (!user) return;
      await addDoc(collection(db, 'items'), {
        userId: user.user_id,
        folderId: null,
        title: 'Asistan Çıktısı',
        content: content,
        is_favorite: false,
        type: 'note',
        createdAt: new Date().toISOString()
      });
      alert('Haber / Taslak Arşivine kaydedildi!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegenerate = async () => {
    if (messages.length < 2 || loading || !activeConvId) return;
    
    // Find the last user message
    let lastUserIndex = messages.length - 1;
    while (lastUserIndex >= 0 && messages[lastUserIndex].role !== 'user') {
        lastUserIndex--;
    }
    
    if (lastUserIndex < 0) return;
    
    const userMsg = messages[lastUserIndex].content;
    const previousMessages = messages.slice(0, lastUserIndex + 1);
    
    setMessages(previousMessages);
    setLoading(true);

    try {
      const auth = getAuth();
      const token = await auth.currentUser?.getIdToken();

      const response = await fetch('/api/ask-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          messages: previousMessages,
          tone,
          length: lengthLength,
          useWebSearch,
          useDeepResearch
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.detail || 'Bir hata oluştu');
      }
      
      await addDoc(collection(db, 'conversations', activeConvId, 'messages'), {
        sender: 'assistant',
        content: data.reply,
        created_at: new Date().toISOString()
      });

      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: `Üzgünüm, bir hata oluştu: ${error.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const allPrompts = [
    "Bana röportaj soruları hazırla",
    "Son dakika haberleri için taslak oluştur",
    "Bu konuyu tarafsız bir dille açıkla...",
    "Ekonomi haberleri için dikkat çekici manşetler yaz",
    "Elimdeki metindeki dilbilgisi hatalarını düzelt",
    "Araştırmacı gazetecilik bağlamında ipuçları ver"
  ];

  // We can randomize 3 prompts from the list
  const [examplePrompts, setExamplePrompts] = useState([]);

  useEffect(() => {
    const shuffled = [...allPrompts].sort(() => 0.5 - Math.random());
    setExamplePrompts(shuffled.slice(0, 3));
  }, []);

  const handlePromptClick = (prompt) => {
    setInput(prompt);
    // Use a small timeout to let the state update before submitting
    setTimeout(() => {
      const syntheticEvent = { preventDefault: () => {} };
      const currentInput = prompt; // Use prompt directly instead of state which might not be updated
      if (!currentInput.trim() || loading || !activeConvId) return;

      const userMsg = currentInput.trim();
      setInput('');
      const newMessages = [...messages, { role: 'user', content: userMsg }];
      setMessages(newMessages);
      setLoading(true);

      const processPrompt = async () => {
        try {
          addDoc(collection(db, 'conversations', activeConvId, 'messages'), {
            sender: 'user',
            content: userMsg,
            created_at: new Date().toISOString()
          }).catch(console.error);

          const auth = getAuth();
          let token = null;
          try {
             token = await auth.currentUser?.getIdToken();
          } catch(e) { console.error("getIdToken error", e); }

          const response = await fetch('/api/ask-assistant', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            },
            body: JSON.stringify({
              messages: newMessages,
              tone,
              length: lengthLength,
              useWebSearch,
              useDeepResearch
            }),
          });

          const data = await response.json();
          if (!response.ok) {
            throw new Error(data.error || data.detail || 'Bir hata oluştu');
          }
          
          addDoc(collection(db, 'conversations', activeConvId, 'messages'), {
            sender: 'assistant',
            content: data.reply,
            created_at: new Date().toISOString()
          }).catch(console.error);

          setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
          
          const currentConv = conversations.find(c => c.conversation_id === activeConvId);
          if (currentConv && currentConv.title === 'Yeni Sohbet') {
            const newTitle = userMsg.length > 30 ? userMsg.substring(0, 30) + '...' : userMsg;
            updateDoc(doc(db, 'conversations', activeConvId), { title: newTitle }).then(() => loadConversations()).catch(console.error);
          }
        } catch (error) {
          console.error(error);
          setMessages(prev => [...prev, { role: 'assistant', content: `Üzgünüm, bir hata oluştu: ${error.message}` }]);
        } finally {
          setLoading(false);
        }
      };
      
      processPrompt();
    }, 50);
  };

  // Load conversations
  const loadConversations = useCallback(async () => {
    if (!user) return;
    try {
      const q = query(collection(db, 'conversations'), where('assistantId', '==', 'ask-assistant'), where('userId', '==', user.user_id));
      const snap = await getDocs(q);
      const convs = snap.docs.map(doc => ({ conversation_id: doc.id, ...doc.data() })).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      // Update cache
      globalAskConversationsCache.length = 0;
      globalAskConversationsCache.push(...convs);
      
      setConversations(convs);
      
      if (convs.length > 0 && !activeConvId) {
        setActiveConvId(convs[0].conversation_id);
      } else if (convs.length === 0) {
        handleNewConversation();
      }
    } catch (err) {
      console.error("Error loading conversations", err);
    }
  }, [user, activeConvId]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Load messages
  useEffect(() => {
    if (!activeConvId || !user) { setMessages([]); return; }
    
    if (globalAskMessagesCache.has(activeConvId)) {
      setMessages(globalAskMessagesCache.get(activeConvId));
    } else {
      setMessages([]);
    }

    const loadMessages = async () => {
      try {
        const q = query(collection(db, 'conversations', activeConvId, 'messages'), orderBy('created_at', 'asc'));
        const snap = await getDocs(q);
        const loadedMessages = snap.docs.map(doc => {
            const data = doc.data();
            return { role: data.sender === 'user' ? 'user' : 'assistant', content: data.content };
        });
        
        const finalMessages = loadedMessages.length === 0
          ? [{ role: 'assistant', content: 'Merhaba! Ben GazeteciAI Asistanı. Size nasıl yardımcı olabilirim?' }]
          : loadedMessages;
          
        globalAskMessagesCache.set(activeConvId, finalMessages);
        setMessages(finalMessages);
      } catch (err) {
        console.error("Error loading messages", err);
      }
    };
    loadMessages();
  }, [activeConvId, user]);

  const handleNewConversation = async () => {
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, 'conversations'), {
        userId: user.user_id,
        assistantId: 'ask-assistant',
        title: 'Yeni Sohbet',
        createdAt: new Date().toISOString()
      });
      setActiveConvId(docRef.id);
      setMessages([{ role: 'assistant', content: 'Merhaba! Ben GazeteciAI Asistanı. Size nasıl yardımcı olabilirim?' }]);
      loadConversations();
    } catch (err) {
      console.error("Failed to create conversation", err);
    }
  };

  const handleDeleteConversation = async (e, convId) => {
    e.stopPropagation();
    if (!window.confirm("Sohbeti silmek istediğinize emin misiniz?")) return;
    try {
      await deleteDoc(doc(db, 'conversations', convId));
      if (activeConvId === convId) setActiveConvId(null);
      loadConversations();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTitle = async (convId) => {
    try {
      await updateDoc(doc(db, 'conversations', convId), { title: editTitle.trim() || 'Sohbet' });
      setEditingConvId(null);
      loadConversations();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setLoading(true);

    let convId = activeConvId;

    try {
      if (!convId) {
        // Create conversation dynamically!
        const newDocRef = doc(collection(db, 'conversations'));
        convId = newDocRef.id;
        setDoc(newDocRef, {
          userId: user.user_id,
          assistantId: 'ask-assistant',
          title: userMsg.length > 25 ? userMsg.substring(0, 25) + '...' : userMsg,
          createdAt: new Date().toISOString()
        }).then(() => loadConversations()).catch(console.error);
        setActiveConvId(convId);
      }

      const newMessages = [...messages, { role: 'user', content: userMsg }];
      setMessages(newMessages);
      globalAskMessagesCache.set(convId, newMessages);

      // Save user message
      addDoc(collection(db, 'conversations', convId, 'messages'), {
        sender: 'user',
        content: userMsg,
        created_at: new Date().toISOString()
      }).catch(console.error);

      const auth = getAuth();
      let token = null;
      try {
         token = await auth.currentUser?.getIdToken();
      } catch(e) { console.error("getIdToken error", e); }

      const response = await fetch('/api/ask-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          messages: newMessages,
          tone,
          length: lengthLength,
          useWebSearch,
          useDeepResearch
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || data.detail || 'Bir hata oluştu');
      }
      
      // Save assistant message
      addDoc(collection(db, 'conversations', convId, 'messages'), {
        sender: 'assistant',
        content: data.reply,
        created_at: new Date().toISOString()
      }).catch(console.error);

      setMessages(prev => {
        const updated = [...prev, { role: 'assistant', content: data.reply }];
        globalAskMessagesCache.set(convId, updated);
        return updated;
      });
      
      // If title is "Yeni Sohbet" and it's the first real message, we could update the title
      const currentConv = conversations.find(c => c.conversation_id === convId);
      if (currentConv && currentConv.title === 'Yeni Sohbet') {
          const newTitle = userMsg.length > 30 ? userMsg.substring(0, 30) + '...' : userMsg;
          updateDoc(doc(db, 'conversations', convId), { title: newTitle }).then(() => loadConversations()).catch(console.error);
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: `Üzgünüm, bir hata oluştu: ${error.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full bg-gradient-to-br from-blue-50/60 to-sky-100/60 relative overflow-hidden font-body text-slate-800">
      
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-20 md:hidden transition-all" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* History Sidebar */}
      <div 
        className={`absolute md:static inset-y-0 left-0 w-[280px] bg-white border-r border-slate-200/60 flex flex-col z-30 transition-transform duration-300 ease-in-out shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] md:shadow-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:hidden'
        } ${!sidebarOpen ? 'md:w-0 md:border-none' : ''}`}
      >
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-blue-100 flex items-center justify-center text-blue-600">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
            Sohbet Geçmişi
          </h3>
          <div className="flex items-center gap-1">
             <button onClick={handleNewConversation} className="p-1.5 hover:bg-blue-50 rounded-lg text-slate-400 hover:text-blue-600 transition-colors" title="Yeni Sohbet">
                <Plus className="w-4 h-4" />
             </button>
             <button onClick={() => setSidebarOpen(false)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors md:hidden">
                <X className="w-4 h-4" />
             </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
          {conversations.map(conv => (
            <div 
              key={conv.conversation_id}
              onClick={() => setActiveConvId(conv.conversation_id)}
              className={`w-full group rounded-xl transition-all flex items-center justify-between cursor-pointer border ${
                activeConvId === conv.conversation_id
                  ? 'bg-blue-50 border-blue-100 shadow-sm'
                  : 'bg-transparent border-transparent hover:bg-slate-50 hover:border-slate-200/50'
              }`}
            >
              {editingConvId === conv.conversation_id ? (
                 <div className="flex items-center gap-1.5 w-full p-2">
                    <input 
                      type="text" 
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      autoFocus
                      onKeyDown={(e) => { if (e.key === 'Enter') handleUpdateTitle(conv.conversation_id) }}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleUpdateTitle(conv.conversation_id) }} className="text-emerald-600 hover:bg-emerald-50 hover:shadow-sm p-1.5 rounded-md transition-all">
                       <Check className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setEditingConvId(null) }} className="text-slate-400 hover:bg-slate-100 hover:text-slate-600 p-1.5 rounded-md transition-all">
                       <X className="w-3.5 h-3.5" />
                    </button>
                 </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 p-3 flex-1 overflow-hidden">
                    <MessageSquare className={`w-3.5 h-3.5 shrink-0 transition-colors ${activeConvId === conv.conversation_id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-500'}`} />
                    <span className={`text-[13px] truncate transition-colors ${activeConvId === conv.conversation_id ? 'text-blue-900 font-semibold' : 'text-slate-600 group-hover:text-slate-900 font-medium'}`}>
                      {conv.title}
                    </span>
                  </div>
                  <div className={`hidden group-hover:flex items-center pr-2.5 gap-0.5 ${activeConvId === conv.conversation_id ? 'flex' : ''}`}>
                    <button 
                       onClick={(e) => { e.stopPropagation(); setEditingConvId(conv.conversation_id); setEditTitle(conv.title); }}
                       className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-100/50 rounded-md transition-all"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button 
                       onClick={(e) => handleDeleteConversation(e, conv.conversation_id)}
                       className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-slate-50/30 relative min-w-0">
        {/* Header */}
        <div className="border-b border-slate-200/70 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between bg-white/70 backdrop-blur-xl z-10 shrink-0 sticky top-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {sidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
            </button>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-600 shadow-md shadow-sky-500/20 flex items-center justify-center hidden sm:flex text-white">
              <Bot className="w-4 h-4 sm:w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[14px] sm:text-[15px] font-bold text-slate-800 tracking-tight leading-tight">GazeteciAI Asistanı</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                 <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 uppercase tracking-wider">Çevrimiçi</p>
              </div>
            </div>
          </div>
          
          {/* Header Actions */}
          <div className="flex items-center gap-2">

            <div className="hidden sm:flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
              <button className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white shadow-sm border border-slate-200 text-slate-700">Gemini 1.5 Pro</button>
              <button className="px-2.5 py-1 text-[11px] font-semibold rounded-md text-slate-500 hover:text-slate-700 transition-colors">Flash</button>
            </div>
            <button 
              onClick={() => {
                if (window.confirm('Sohbet geçmişini temizlemek istediğinize emin misiniz?')) {
                  setMessages([{ role: 'assistant', content: 'Merhaba! Ben GazeteciAI Asistanı. Size nasıl yardımcı olabilirim?' }]);
                }
              }}
              title="Sohbeti Temizle"
              className="p-2 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all font-medium"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8 bg-transparent">
          <div className="max-w-3xl mx-auto space-y-8 pb-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 sm:gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center flex-shrink-0 mt-auto mb-1">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  </div>
                )}
                <div className={`flex flex-col gap-2 max-w-[85%] sm:max-w-[80%] group ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div 
                    className={`px-5 py-4 rounded-2xl text-[14.5px] leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-br from-blue-600 to-sky-600 text-white rounded-br-sm shadow-md shadow-sky-500/10 whitespace-pre-wrap' 
                        : 'bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-sm prose prose-sm max-w-none prose-slate prose-p:my-2 prose-headings:my-3'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    ) : (
                      msg.content
                    )}
                  </div>
                  {msg.role === 'assistant' && idx > 0 && ( /* idx>0 to avoid showing actions on the initial greeting */
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity px-1">
                      <button 
                        onClick={() => handleCopy(msg.content)} 
                        className="p-1.5 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-700 transition-colors"
                        title="Kopyala"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleSaveToWorkspace(msg.content)} 
                        className="p-1.5 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-700 transition-colors"
                        title="Arşive Kaydet"
                      >
                        <PlusSquare className="w-3.5 h-3.5" />
                      </button>
                      {idx === messages.length - 1 && (
                        <button 
                          onClick={handleRegenerate} 
                          className="p-1.5 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-700 transition-colors"
                          title="Yeniden Oluştur"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center flex-shrink-0 mt-auto mb-1">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Quick Prompts area only if just one message (the intro) */}
            {messages.length === 1 && (
              <div className="w-full flex justify-start pl-[52px] sm:pl-[56px] pt-4">
                <div className="flex flex-wrap gap-2">
                  {examplePrompts.map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => handlePromptClick(prompt)}
                      className="px-3.5 py-2 text-[13px] bg-sky-50/50 hover:bg-sky-100 text-sky-700 border border-sky-100 rounded-xl transition-colors flex items-center gap-1.5 font-medium"
                    >
                      <Sparkles className="w-3 h-3 text-sky-500" />
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex gap-3 sm:gap-4 justify-start">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center flex-shrink-0 mt-auto mb-1">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
                <div className="px-5 py-4 rounded-2xl max-w-[85%] bg-white border border-slate-100 text-slate-500 rounded-bl-sm flex items-center shadow-sm">
                  <span className="text-[13.5px] font-medium tracking-wide">Yanıtlıyor...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </div>

        {/* Input */}
        <div className="p-4 sm:p-6 bg-white/80 backdrop-blur-md shrink-0 border-t border-slate-200/50 shadow-[0_-4px_24px_-12px_rgba(0,0,0,0.05)]">
          <div className="max-w-3xl mx-auto flex flex-col gap-2 relative">
            <div className="flex items-center justify-between w-full opacity-70 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1 px-1">
                <select 
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="text-[11px] font-semibold text-slate-500 bg-transparent hover:bg-slate-100 px-2.5 py-1.5 rounded-lg outline-none cursor-pointer transition-colors border border-transparent hover:border-slate-200 appearance-none"
                >
                  <option value="normal">Varsayılan Ton</option>
                  <option value="professional">Profesyonel</option>
                  <option value="casual">Samimi</option>
                  <option value="academic">Akademik</option>
                </select>
                <div className="w-px h-3 bg-slate-300 mx-1"></div>
                <select 
                  value={lengthLength}
                  onChange={(e) => setLengthLength(e.target.value)}
                  className="text-[11px] font-semibold text-slate-500 bg-transparent hover:bg-slate-100 px-2.5 py-1.5 rounded-lg outline-none cursor-pointer transition-colors border border-transparent hover:border-slate-200 appearance-none"
                >
                  <option value="auto">Otomatik Uzunluk</option>
                  <option value="short">Kısa Yanıt</option>
                  <option value="long">Detaylı Yanıt</option>
                </select>
              </div>
              <div className="flex items-center gap-3 pr-1">
                <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-semibold text-slate-500 hover:text-slate-700">
                  <input 
                    type="checkbox" 
                    checked={useWebSearch || useDeepResearch} 
                    onChange={(e) => setUseWebSearch(e.target.checked)} 
                    disabled={useDeepResearch} 
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50" 
                  />
                  <span className={useDeepResearch ? "opacity-55 font-medium" : ""}>Google Arama <span className="text-[9px] text-[#ef4444]">+3 Kredi</span></span>
                </label>
                <div className="w-px h-3 bg-slate-300"></div>
                <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-bold text-amber-600 hover:text-amber-700 bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">
                  <input 
                    type="checkbox" 
                    checked={useDeepResearch} 
                    onChange={(e) => {
                      setUseDeepResearch(e.target.checked);
                    }} 
                    className="rounded border-amber-300 text-amber-600 focus:ring-amber-500" 
                  />
                  <span className="flex items-center gap-0.5">🔍 Derin Araştırma <span className="text-[9px] text-[#ef4444]">+15 Kredi</span></span>
                </label>
              </div>
            </div>
            <div className="relative group">
              <form onSubmit={handleSubmit} className="relative flex items-center shadow-sm rounded-2xl transition-all focus-within:shadow-md focus-within:shadow-blue-500/10">
                <button
                  type="button"
                  title="Dosya Ekle (Yakında)"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                  onClick={() => alert("Dosya yükleme yakında eklenecek")}
                >
                  <Paperclip className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </button>
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px';
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  placeholder="Ask-Assistant'a bir soru sorun..."
                  className="w-full pl-[56px] pr-[104px] py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all text-[14.5px] resize-none overflow-y-auto max-h-[150px] leading-relaxed"
                  disabled={loading}
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button
                    type="button"
                    title="Sesli Yazma (Yakında)"
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                    onClick={() => alert("Sesli yazma yakında eklenecek")}
                  >
                    <Mic className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center ml-1"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
              </form>
              <div className="text-center mt-3.5 opacity-80">
                 <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">AI Stüdyo Modelleri hata yapabilir, sonuçları doğrulayın.</span>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default AskAssistant;
