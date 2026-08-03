import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, RefreshCw, User } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const INITIAL = [
  {
    id: 'init',
    role: 'assistant',
    text: "Hello! I'm your AI Research Assistant for CampusReConnect. I can help you:\n\n• Summarize research papers\n• Suggest related literature\n• Find collaboration opportunities\n• Draft research proposals\n• Answer methodology questions\n\nWhat can I help you with today?",
    time: new Date().toISOString(),
  },
];

const SUGGESTIONS = [
  'Summarize the latest NLP research trends',
  'Suggest collaborators for quantum computing research',
  'Help me write an abstract for my paper',
  'What are the top journals for economics?',
];

const AIChatAssistant = () => {
  const { user }     = useAuth();
  const [messages, setMessages] = useState(INITIAL);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef  = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { id: 'u' + Date.now(), role: 'user', text: text.trim(), time: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1400));
    const replies = [
      `Great question! Based on your research interests in ${user?.researchInterests?.[0] ?? 'your field'}, I suggest exploring recent publications from Nature, IEEE, and arXiv. Would you like me to pull specific papers?`,
      `I found 3 researchers at the University of Dhaka working on similar topics. Dr. Arif Hossain (CSE) and Dr. Nadia Rahman (Physics) might be excellent collaborators. Shall I draft a collaboration request?`,
      `Here's a suggested abstract framework for your research: Start with the problem statement, followed by your methodology, key findings, and impact. Would you like me to generate a complete draft?`,
      `The top journals in this area include: (1) Nature Machine Intelligence, (2) IEEE TPAMI, (3) Journal of Machine Learning Research. The average impact factor is 12.5. Need submission guidelines?`,
    ];

    const aiMsg = {
      id: 'a' + Date.now(),
      role: 'assistant',
      text: replies[Math.floor(Math.random() * replies.length)],
      time: new Date().toISOString(),
    };
    setMessages((m) => [...m, aiMsg]);
    setLoading(false);
  };

  const handleSubmit = (e) => { e.preventDefault(); sendMessage(input); };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="card p-5 mb-4 flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <Bot size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            CampusReConnect AI Assistant
            <span className="badge-green text-[11px]">Online</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Powered by academic research intelligence</p>
        </div>
        <button onClick={() => setMessages(INITIAL)} className="btn-icon ml-auto" title="New conversation">
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="card flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot size={15} className="text-white" />
              </div>
            )}
            <div className={`max-w-lg rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user'
              ? 'bg-primary-700 text-white rounded-br-sm'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm'}`}>
              {msg.text}
            </div>
            {msg.role === 'user' && (
              <img src={user?.avatar} alt="" className="avatar-sm flex-shrink-0 mt-1" />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center flex-shrink-0">
              <Bot size={15} className="text-white" />
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1.5 items-center">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 mt-3 flex-wrap">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => sendMessage(s)} className="text-xs bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-full text-gray-600 dark:text-gray-400 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
            <Sparkles size={11} className="inline mr-1 text-violet-400" />{s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-3">
        <input
          className="input flex-1"
          placeholder="Ask anything about research, collaboration, or academic writing…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={!input.trim() || loading} className="btn-primary px-4 flex-shrink-0 disabled:opacity-50">
          <Send size={17} />
        </button>
      </form>
    </div>
  );
};

export default AIChatAssistant;
