import { Plus, Search, MessageSquare, History, MoreVertical, Share2, Users, Edit3, Folder, Pin, Archive, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

type ChatItem = { id: number; title: string; time: string; pinned?: boolean };

export default function LeftSidebar({
  chats,
  onNewChat,
  onSelectChat,
  selectedChatId,
  onRenameChat,
  onRemoveChat,
  onPinChat,
  hideHistory = false,
  onShowHistory,
  themeMode = 'light',
}: {
  chats: ChatItem[];
  onNewChat: () => void;
  onSelectChat: (id: number) => void;
  selectedChatId: number | null;
  onRenameChat: (id: number, title: string) => void;
  onRemoveChat: (id: number) => void;
  onPinChat?: (id: number) => void;
  hideHistory?: boolean;
  onShowHistory?: () => void;
  themeMode?: 'light' | 'dark';
}) {
  const isDark = themeMode === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [renameId, setRenameId] = useState<number | null>(null);
  const [renameText, setRenameText] = useState('');
  const menuButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [menuPos, setMenuPos] = useState({ left: 0, top: 0, openToLeft: false });
  const [planOpen, setPlanOpen] = useState(false);
  const plans = [
    { id: 'free', title: 'Free Plan', subtitle: 'Free' },
    { id: 'monthly', title: 'Premium Monthly', subtitle: '$5 / month' },
    { id: 'yearly', title: 'Premium Yearly', subtitle: '$50 / year' },
  ];
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  useEffect(() => {
    function handleDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (openMenuId == null) return;
      if (menuRef.current && menuRef.current.contains(target)) return;
      // if click was on the menu button keep it open
      const btns = menuButtonRefs.current;
      for (const k in btns) {
        const b = btns[k as any];
        if (b && b.contains(target)) return;
      }
      setOpenMenuId(null);
      // close plan menu if open and clicked outside
      if (planOpen) {
        // if click is inside profile card area, ignore
        // we'll simply close plan menu on outside click
        setPlanOpen(false);
      }
    }
    window.addEventListener('mousedown', handleDocClick);
    window.addEventListener('scroll', () => setOpenMenuId(null));
    window.addEventListener('resize', () => setOpenMenuId(null));
    return () => {
      window.removeEventListener('mousedown', handleDocClick);
      window.removeEventListener('scroll', () => setOpenMenuId(null));
      window.removeEventListener('resize', () => setOpenMenuId(null));
    };
  }, [openMenuId]);

  // Filter chats based on search query
  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <div className={`w-72 h-full border-r flex flex-col ${isDark ? 'border-purple-500/10 backdrop-blur-xl bg-black/40' : 'border-slate-200 bg-white'}`}>
      <div className="p-4 space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewChat}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-medium shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-indigo-500/30 transition-all"
        >
          <Plus className="w-5 h-5" />
          New Chat
        </motion.button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-lg border focus:outline-none transition-all text-sm ${isDark ? 'bg-white/5 border-white/10 text-zinc-300 placeholder-zinc-500 focus:border-purple-500/30 focus:bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400 focus:bg-white'}`}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-2">
        {!hideHistory && (
          <div className={`flex items-center gap-2 px-2 py-2 text-xs font-medium ${isDark ? 'text-zinc-100' : 'text-slate-500'}`}>
            <History className="w-4 h-4" />
            RECENT CHATS
          </div>
        )}

        {!hideHistory && filteredChats.length > 0 ? (
          filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative"
            >
              <button
                onClick={(e) => onSelectChat(chat.id)}
                className={`w-full p-3 rounded-lg text-left transition-all border-transparent ${
                  selectedChatId === chat.id
                    ? isDark
                      ? 'bg-purple-500/10 border-purple-500/20'
                      : 'bg-indigo-50 border-indigo-200'
                    : isDark
                      ? 'bg-white/5 hover:bg-purple-500/10 hover:border-purple-500/20'
                      : 'bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <MessageSquare className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isDark ? 'text-purple-400' : 'text-indigo-500'}`} />
                  <div className="flex-1 min-w-0">
                      {renameId === chat.id ? (
                        <input
                        autoFocus
                        value={renameText}
                        onChange={(e) => setRenameText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            onRenameChat(chat.id, renameText || chat.title);
                            setRenameId(null);
                            setOpenMenuId(null);
                          } else if (e.key === 'Escape') {
                            setRenameId(null);
                            setOpenMenuId(null);
                          }
                        }}
                        onBlur={() => {
                          if (renameId === chat.id) {
                            onRenameChat(chat.id, renameText || chat.title);
                            setRenameId(null);
                            setOpenMenuId(null);
                          }
                        }}
                        className={`w-full bg-transparent text-sm placeholder-zinc-500 border-b focus:outline-none ${isDark ? 'text-zinc-100 border-white/10' : 'text-slate-900 border-slate-200'}`}
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        {chat.pinned && <Pin className={`w-4 h-4 ${isDark ? 'text-purple-300' : 'text-indigo-500'}`} />}
                        <p className={`text-sm truncate transition-colors ${isDark ? 'text-zinc-100 group-hover:text-purple-300' : 'text-slate-800 group-hover:text-indigo-600'}`}>
                          {chat.title}
                        </p>
                      </div>
                    )}
                    <p className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>{chat.time}</p>
                  </div>
                </div>
              </button>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <button
                  ref={(el) => (menuButtonRefs.current[chat.id] = el)}
                  onClick={(e) => {
                    e.stopPropagation();
                    // calculate menu position and open portal
                    const btn = menuButtonRefs.current[chat.id];
                    if (!btn) {
                      setOpenMenuId(openMenuId === chat.id ? null : chat.id);
                      return;
                    }
                    const rect = btn.getBoundingClientRect();
                    const menuWidth = 224; // w-56
                    const spaceRight = window.innerWidth - rect.right;
                    let left = rect.right + 8 + window.scrollX;
                    let openToLeft = false;
                    if (spaceRight < menuWidth + 16) {
                      left = rect.left - menuWidth - 8 + window.scrollX;
                      openToLeft = true;
                    }
                    const approxTop = rect.top + window.scrollY + rect.height / 2 - 80;
                    const clampedTop = Math.max(8 + window.scrollY, Math.min(approxTop, window.scrollY + window.innerHeight - 200));
                    setMenuPos({ left, top: clampedTop, openToLeft });
                    setOpenMenuId(openMenuId === chat.id ? null : chat.id);
                  }}
                  className={`p-1.5 rounded-md transition-all ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-100' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'}`}
                  aria-label="Open chat menu"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                {openMenuId === chat.id && menuButtonRefs.current[chat.id] &&
                  createPortal(
                    <div
                      ref={menuRef}
                      style={{ position: 'absolute', left: menuPos.left, top: menuPos.top, width: 224, zIndex: 9999 }}
                    >
                      <div className="relative">
                        <div className={`absolute left-1 -translate-x-1/2 -top-2 w-3 h-3 rotate-45 ${isDark ? 'bg-black border-t border-l border-white/8' : 'bg-white border-t border-l border-slate-200'}`} />
                        <div className={`rounded-lg border shadow-2xl overflow-hidden ${isDark ? 'bg-black border-white/8' : 'bg-white border-slate-200'}`}>
                          <div className="px-2 py-2">
                            <button
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md bg-transparent transition-colors ${isDark ? 'text-zinc-100 hover:bg-white/5' : 'text-slate-700 hover:bg-slate-100'}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onPinChat) onPinChat(chat.id);
                                setOpenMenuId(null);
                              }}
                            >
                              <Pin className={`w-4 h-4 ${isDark ? 'text-zinc-200' : 'text-slate-600'}`} />
                              <span className="text-sm">{chat.pinned ? 'Unpin' : 'Pin'}</span>
                            </button>
                          </div>
                          <div className={`h-px mx-2 ${isDark ? 'bg-white/6' : 'bg-slate-200'}`} />
                          <div className="px-2 py-2">
                            <button
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md bg-transparent transition-colors ${isDark ? 'text-zinc-100 hover:bg-white/5' : 'text-slate-700 hover:bg-slate-100'}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setRenameId(chat.id);
                                setRenameText(chat.title);
                                setOpenMenuId(null);
                              }}
                            >
                              <Edit3 className={`w-4 h-4 ${isDark ? 'text-zinc-200' : 'text-slate-600'}`} />
                              <span className="text-sm">Rename</span>
                            </button>
                          </div>
                          <div className={`h-px mx-2 ${isDark ? 'bg-white/6' : 'bg-slate-200'}`} />
                          <div className="px-2 py-2">
                            <button
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md bg-transparent transition-colors ${isDark ? 'text-red-300 hover:bg-red-900/20' : 'text-red-600 hover:bg-red-50'}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('Remove this chat?')) {
                                  onRemoveChat(chat.id);
                                }
                                setOpenMenuId(null);
                              }}
                            >
                              <Trash2 className={`w-4 h-4 ${isDark ? 'text-red-300' : 'text-red-600'}`} />
                              <span className="text-sm">Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>,
                    document.body
                  )}
                </div>
            </motion.div>
          ))
        ) : !hideHistory ? (
          <div className="text-center py-8 px-2">
            <p className={`text-sm ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>No chats found</p>
            {searchQuery && (
              <p className={`text-xs mt-1 ${isDark ? 'text-zinc-600' : 'text-slate-500'}`}>Try a different search term</p>
            )}
          </div>
        ) : (
          <div className="text-center py-8 px-2 space-y-3">
            <p className={`text-sm ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>History is hidden</p>
            <button
              onClick={onShowHistory}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200' : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-700'}`}
            >
              <History className="w-4 h-4" />
              Show History
            </button>
          </div>
        )}
      </div>

      <div className={`p-4 border-t relative ${isDark ? 'border-purple-500/10' : 'border-slate-200'}`}>
        <div
          className={`p-3 rounded-xl border cursor-pointer ${isDark ? 'bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20' : 'bg-gradient-to-br from-indigo-50 to-cyan-50 border-indigo-100'}`}
          onClick={() => {
            if (!planOpen) setSelectedPlanIndex(0);
            setPlanOpen((s) => !s);
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-semibold shadow-lg">
              S
            </div>
            <div className="flex-1">
              <p className={`text-sm font-medium ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Student</p>
              <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>{plans[selectedPlanIndex].title}</p>
            </div>
          </div>
        </div>
        {planOpen && (
          <div className="absolute -top-44 right-4 w-56 z-50">
            <div className={`rounded-lg border shadow-xl overflow-hidden ${isDark ? 'bg-black border-white/8' : 'bg-white border-slate-200'}`}>
              <div className="px-3 py-2">
                {plans.map((p, i) => (
                  <button
                    key={p.id}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors mb-1 ${i === selectedPlanIndex ? (isDark ? 'bg-white/6' : 'bg-indigo-50') : 'bg-transparent'} ${isDark ? 'text-zinc-100 hover:bg-white/5' : 'text-slate-700 hover:bg-slate-100'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlanIndex(i);
                      setPlanOpen(false);
                    }}
                  >
                    <div className="flex justify-between">
                      <span className="text-sm">{p.title}</span>
                      <span className="text-xs text-zinc-400">{p.subtitle}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
