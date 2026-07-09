import { useEffect, useRef, useState } from 'react';
import TopNavbar from './components/TopNavbar';
import LeftSidebar from './components/LeftSidebar';
import ChatArea from './components/ChatArea';
import RightSidebar from './components/RightSidebar';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import { motion } from 'motion/react';
import api from '../api/api';

type Page = 'chat' | 'profile' | 'login';

const createFreshChat = () => ({
  id: Date.now(),
  title: 'New Chat',
  time: 'Just now',
  messages: [],
  pinned: false,
  backendConversationId: null as number | null,
});

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !!window.localStorage.getItem('accessToken');
  });
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    if (typeof window === 'undefined') return 'chat';
    return window.localStorage.getItem('accessToken') ? 'chat' : 'login';
  });
  const [showHistory, setShowHistory] = useState(true);
  const [showLeftSidebar, setShowLeftSidebar] = useState(true);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (window.localStorage.getItem('themeMode') as 'light' | 'dark' | null) ?? 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', themeMode === 'dark');
    window.localStorage.setItem('themeMode', themeMode);
  }, [themeMode]);

  // On mount, if there's no access token, show login page
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const token = window.localStorage.getItem('accessToken');
    if (!token) setCurrentPage('login');
  }, []);

  useEffect(() => {
    function onLogout() {
      try { window.localStorage.removeItem('accessToken'); } catch (e) {}
      setIsLoggedIn(false);
      setCurrentPage('login');
    }
    window.addEventListener('app:logout', onLogout);
    return () => window.removeEventListener('app:logout', onLogout);
  }, []);

  // Centralized chat state
  const [chats, setChats] = useState(() => [
    createFreshChat(),
    { id: 1, title: 'Explain Quadratic Equations', time: '2 hours ago', messages: [], backendConversationId: null },
    { id: 2, title: 'Machine Learning Basics', time: 'Yesterday', messages: [], backendConversationId: null },
    { id: 3, title: 'Data Structures Tutorial', time: '2 days ago', messages: [], backendConversationId: null },
  ]);
  const [selectedChatId, setSelectedChatId] = useState<number | null>(chats[0]?.id ?? null);
  const chatsRef = useRef(chats);

  useEffect(() => {
    chatsRef.current = chats;
  }, [chats]);

  function toSessionId(chatId: number) {
    return chatId.toString(16).padStart(24, '0').slice(-24);
  }

  function updateAiMessage(chatId: number, updater: (existing: any | null) => string | null) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChats((prev) => {
      const mapped = prev.map((c) => {
        if (c.id !== chatId) return c;
        const messages = [...(c.messages ?? [])];
        const last = messages[messages.length - 1];
        const isLastAi = last && last.type === 'ai';
        const nextContent = updater(isLastAi ? last : null);
        if (nextContent == null) return c;
        if (isLastAi) {
          messages[messages.length - 1] = { ...last, content: nextContent, time };
        } else {
          messages.push({ type: 'ai', content: nextContent, time });
        }
        return { ...c, messages, time: 'Just now' };
      });
      return mapped;
    });
  }

  const handleNewChat = () => {
    const newChat = createFreshChat();
    const newId = newChat.id;
    setChats((s) => [newChat, ...s]);
    setSelectedChatId(newId);
    setShowHistory(false);
  };

  const handleTogglePin = (id: number) => {
    setChats((prev) => {
      const updated = prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c));
      // keep pinned chats at the top
      const pinned = updated.filter((c) => c.pinned);
      const others = updated.filter((c) => !c.pinned);
      return [...pinned, ...others];
    });
  };

  const handleSelectChat = (id: number) => {
    setSelectedChatId(id);
  };

  const handleSendMessage = async (chatId: number | null, text: string) => {
    if (!chatId || !text.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const generateTitle = (t: string) => {
      const trimmed = t.trim();
      const firstSentence = trimmed.split(/[.?!]\s|\n/)[0] || trimmed;
      const words = firstSentence.split(/\s+/).slice(0, 6).join(' ');
      return words.length > 0 ? words.charAt(0).toUpperCase() + words.slice(1) : 'New Chat';
    };

    setChats((prev) => {
      const newChats = prev.map((c) => {
        if (c.id !== chatId) return c;
        const wasEmpty = !(c.messages && c.messages.length > 0);
        const newMessages = [...(c.messages ?? []), { type: 'user', content: text, time }];
        const newTitle = wasEmpty ? generateTitle(text) : c.title;
        return { ...c, title: newTitle, messages: newMessages, time: 'Just now' };
      });

      const updated = newChats.find((c) => c.id === chatId);
      if (!updated) return newChats;
      const others = newChats.filter((c) => c.id !== chatId);
      return [updated, ...others];
    });

    updateAiMessage(chatId, () => 'Thinking...');

    try {
      const currentChat = chatsRef.current.find((c) => c.id === chatId);
      const response = await api.post('/chat/text', {
        conversation_id: currentChat?.backendConversationId ?? null,
        message: text,
      });

      const content = response.data?.data?.response?.content;
      const structuredText = content?.markdown || content?.text || 'Response received.';
      const backendConversationId = response.data?.data?.conversation?.id ?? currentChat?.backendConversationId ?? null;
      if (backendConversationId) {
        setChats((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, backendConversationId } : chat)));
      }
      updateAiMessage(chatId, () => structuredText);
    } catch (error: any) {
      updateAiMessage(chatId, () => `AI error: ${error?.message || 'Unable to respond right now.'}`);
    }
  };

  const handleSendMedia = async (chatId: number | null, kind: 'image' | 'audio' | 'upload', files: File[]) => {
    if (!chatId || files.length === 0) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const currentChat = chatsRef.current.find((chat) => chat.id === chatId);
    const names = files.map((file) => file.name).join(', ');

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [
                ...(chat.messages ?? []),
                {
                  type: 'user',
                  content: kind === 'upload' ? `Attached file(s): ${names}` : `Attached ${kind}: ${names}`,
                  time,
                },
              ],
              time: 'Just now',
            }
          : chat,
      ),
    );

    updateAiMessage(chatId, () => 'Analyzing attachment...');

    try {
      const formData = new FormData();
      const file = files[0];
      formData.append('file', file);
      formData.append('conversation_id', String(currentChat?.backendConversationId ?? ''));

      const endpoint = kind === 'image' ? '/chat/image' : kind === 'audio' ? '/chat/audio' : '/upload';
      const response = await api.post(endpoint, formData);

      const backendConversationId = response.data?.data?.conversation?.id ?? currentChat?.backendConversationId ?? null;
      if (backendConversationId) {
        setChats((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, backendConversationId } : chat)));
      }

      if (kind === 'upload') {
        const uploaded = response.data?.data?.filename || file.name;
        updateAiMessage(chatId, () => `Uploaded ${uploaded} successfully.`);
        return;
      }

      const content = response.data?.data?.response?.content;
      const structuredText = content?.markdown || content?.text || response.data?.data?.transcript || response.data?.data?.analysis || 'Response received.';
      updateAiMessage(chatId, () => structuredText);
    } catch (error: any) {
      updateAiMessage(chatId, () => `AI error: ${error?.message || 'Unable to process attachment right now.'}`);
    }
  };

  if (currentPage === 'login') {
    return (
      <LoginPage
        themeMode={themeMode}
        onLogin={() => {
          setIsLoggedIn(true);
          setCurrentPage('chat');
        }}
      />
    );
  }

  if (currentPage === 'profile') {
    return (
      <div className="size-full flex flex-col relative overflow-hidden bg-[#f8fafc] text-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-200/45 via-transparent to-indigo-100/40" />
        <div className="relative z-10 flex flex-col h-full">
          <ProfilePage
            onBack={() => setCurrentPage('chat')}
            themeMode={themeMode}
            onThemeChange={setThemeMode}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`size-full flex flex-col relative overflow-hidden ${themeMode === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`absolute inset-0 ${themeMode === 'dark' ? 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-blue-900/20' : 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-200/50 via-transparent to-indigo-100/40'}`} />

      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${themeMode === 'dark' ? 'bg-purple-500/20' : 'bg-sky-500/20'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className={`absolute top-20 right-20 w-96 h-96 rounded-full blur-[120px] animate-pulse ${themeMode === 'dark' ? 'bg-purple-600/10' : 'bg-sky-400/10'}`} />
      <div className={`absolute bottom-20 left-20 w-96 h-96 rounded-full blur-[120px] animate-pulse ${themeMode === 'dark' ? 'bg-blue-600/10' : 'bg-indigo-400/10'}`} style={{ animationDelay: '1s' }} />

        <div className="relative z-10 flex flex-col h-full">
        <TopNavbar
          onProfileClick={() => setCurrentPage('profile')}
          themeMode={themeMode}
          onToggleLeft={() => setShowLeftSidebar((s) => !s)}
          onToggleRight={() => setShowRightSidebar((s) => !s)}
          showLeft={showLeftSidebar}
          showRight={showRightSidebar}
        />

        <div className="flex-1 flex overflow-hidden">
          {showLeftSidebar && (
            <LeftSidebar
              chats={chats}
              onNewChat={handleNewChat}
              onSelectChat={handleSelectChat}
              onRenameChat={(id, newTitle) => {
                setChats((prev) => prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c)));
              }}
              onRemoveChat={(id) => {
                setChats((prev) => {
                  const updated = prev.filter((c) => c.id !== id);
                  setSelectedChatId((prevSel) => (prevSel === id ? (updated[0]?.id ?? null) : prevSel));
                  return updated;
                });
              }}
              onPinChat={handleTogglePin}
              selectedChatId={selectedChatId}
              hideHistory={!showHistory}
              onShowHistory={() => setShowHistory(true)}
              themeMode={themeMode}
            />
          )}

          <ChatArea
            chat={chats.find((c) => c.id === selectedChatId) ?? null}
            onSendMessage={(text) => handleSendMessage(selectedChatId, text)}
            onSendMedia={(kind, files) => handleSendMedia(selectedChatId, kind, files)}
            themeMode={themeMode}
          />

          {showRightSidebar && <RightSidebar themeMode={themeMode} />}
        </div>
      </div>
    </div>
  );
}
