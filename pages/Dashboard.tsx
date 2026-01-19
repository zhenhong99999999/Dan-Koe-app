
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, Bot } from 'lucide-react';
import { startSocraticChat } from '../services/geminiService';
import { GenerateContentResponse } from "@google/genai";

const SocraticChat: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: '告诉我，你目前在建立自己的“一人公司”过程中，遇到的最大认知阻碍是什么？' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      if (!chatRef.current) {
        chatRef.current = startSocraticChat();
      }

      const result = await chatRef.current.sendMessageStream({ message: userMsg });
      let botResponse = '';
      
      setMessages(prev => [...prev, { role: 'bot', text: '' }]);

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        botResponse += c.text;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].text = botResponse;
          return updated;
        });
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: '系统连接受阻，请检查认知网络配置。' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[550px] card-blur border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-700">
      <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <Bot size={16} className="text-white/70" />
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white/90">思维终端</h4>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Active System</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
            <div className={`max-w-[85%] p-4 md:p-5 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
              ? 'bg-white text-black font-semibold rounded-tr-none shadow-xl' 
              : 'bg-white/5 text-gray-300 border border-white/10 rounded-tl-none'
            }`}>
              {msg.text}
              {msg.text === '' && loading && <Loader2 size={16} className="animate-spin text-white/40" />}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 md:p-8 bg-white/5 border-t border-white/5">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入你的想法或困惑..."
            className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-white/30 transition-all text-white placeholder:text-gray-700"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="absolute right-2 p-2.5 rounded-lg bg-white text-black hover:bg-gray-200 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-16 animate-in fade-in duration-1000">
      {/* Dan Koe Profile */}
      <section className="text-center space-y-8">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-white blur-[100px] opacity-10 -z-10" />
          <img 
            src="https://thedankoe.com/wp-content/uploads/2024/11/pfp23.jpg" 
            alt="Dan Koe" 
            className="w-28 h-28 md:w-36 md:h-36 rounded-full border border-white/10 mx-auto shadow-2xl object-cover"
          />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white">Dan Koe</h1>
          <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed max-w-md mx-auto italic">
            "你可以通过一人公司、深度工作与明确的愿景，构建一个主权个体的人生系统。"
          </p>
        </div>
      </section>

      {/* Socratic Console */}
      <section className="space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2 text-gray-600">
          <Sparkles size={14} className="opacity-50" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Socratic Mindset OS</span>
        </div>
        <SocraticChat />
      </section>

      {/* Minimal Footer */}
      <footer className="pt-8 text-center">
        <p className="text-[9px] text-gray-800 uppercase font-black tracking-[0.5em]">
          Mastery is the byproduct of focused iteration
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
