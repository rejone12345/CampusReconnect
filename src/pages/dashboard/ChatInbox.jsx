import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector }            from 'react-redux';
import { Send, Search, Phone, Video, MoreHorizontal, Circle } from 'lucide-react';
import {
  selectConversations, selectMessages, selectActiveConvId,
  setActiveConv, sendMessage, markConvRead,
} from '../../store/slices/chatSlice';
import useAuth        from '../../hooks/useAuth';
import { timeAgo }   from '../../utils/helpers';

const ChatInbox = () => {
  const dispatch    = useDispatch();
  const { user }    = useAuth();
  const convs       = useSelector(selectConversations);
  const activeId    = useSelector(selectActiveConvId);
  const activeConv  = convs.find((c) => c.id === activeId);
  const messages    = useSelector(selectMessages(activeId ?? ''));
  const [input, setInput] = useState('');
  const bottomRef   = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSelect = (id) => { dispatch(setActiveConv(id)); dispatch(markConvRead(id)); };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || !activeId) return;
    dispatch(sendMessage({ convId: activeId, message: { id: 'm' + Date.now(), senderId: user.id, text: input.trim(), createdAt: new Date().toISOString() } }));
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      {/* ─── Conversation List ─────────────────────────────── */}
      <div className="w-72 flex-shrink-0 flex flex-col border-r border-gray-100 dark:border-gray-800">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Messages</h2>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-8 text-sm h-9" placeholder="Search conversations…" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {convs.map((conv) => (
            <button
              key={conv.id}
              onClick={() => handleSelect(conv.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors ${activeId === conv.id ? 'bg-primary-50 dark:bg-primary-900/10' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <img src={conv.participant.avatar} alt={conv.participant.name} className="avatar-md" />
                {conv.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold truncate ${activeId === conv.id ? 'text-primary-700 dark:text-primary-400' : 'text-gray-900 dark:text-white'}`}>{conv.participant.name}</p>
                  <span className="text-[11px] text-gray-400 flex-shrink-0 ml-1">{timeAgo(conv.lastMessageAt).replace('about', '')}</span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{conv.lastMessage}</p>
                  {conv.unread > 0 && <span className="w-5 h-5 bg-primary-600 text-white text-[10px] rounded-full flex items-center justify-center flex-shrink-0 ml-1">{conv.unread}</span>}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ─── Chat Window ───────────────────────────────────── */}
      {activeConv ? (
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={activeConv.participant.avatar} alt="" className="avatar-md" />
                {activeConv.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{activeConv.participant.name}</p>
                <p className="text-xs text-green-500">{activeConv.online ? 'Online' : 'Offline'}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="btn-icon"><Phone size={17} /></button>
              <button className="btn-icon"><Video size={17} /></button>
              <button className="btn-icon"><MoreHorizontal size={17} /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-3">
            {messages.map((msg) => {
              const isMine = msg.senderId === user?.id;
              return (
                <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                  {!isMine && <img src={activeConv.participant.avatar} alt="" className="avatar-sm mr-2 self-end flex-shrink-0" />}
                  <div className={`max-w-xs sm:max-w-sm lg:max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isMine ? 'bg-primary-700 text-white rounded-br-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm'}`}>
                    {msg.text}
                    <span className={`block text-[10px] mt-1 ${isMine ? 'text-white/60' : 'text-gray-400'}`}>{timeAgo(msg.createdAt)}</span>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="flex items-end gap-3 px-5 py-4 border-t border-gray-100 dark:border-gray-800">
            <textarea
              className="input flex-1 resize-none min-h-[44px] max-h-28 leading-relaxed py-2.5"
              placeholder="Write a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={1}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } }}
            />
            <button type="submit" disabled={!input.trim()} className="btn-primary p-2.5 flex-shrink-0 rounded-xl disabled:opacity-50">
              <Send size={18} />
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Send size={28} />
            </div>
            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Your Messages</p>
            <p className="text-sm">Select a conversation to start chatting.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInbox;
