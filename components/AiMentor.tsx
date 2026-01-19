
import React, { useState, useRef, useEffect } from 'react';
import { startSpiritualChat } from '../services/gemini';
import { ChatMessage } from '../types';

const AiMentor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const initChat = () => {
    const sysPrompt = "You are a wise, compassionate spiritual mentor named 'Disciple Connect'. You provide guidance based on the teachings of Jesus, using scripture for context. You are encouraging, gentle, and always aim to help the user grow in their relationship with God. Keep your answers focused on spiritual growth, peace, and biblical wisdom.";
    chatRef.current = startSpiritualChat(sysPrompt);
  };

  useEffect(() => {
    initChat();
    setMessages([
      { role: 'model', text: "Hello, disciple. I am Disciple Connect. I am here to walk alongside you on your spiritual journey today. What is on your heart?" }
    ]);
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMessage });
      const modelResponse = result.text;
      setMessages(prev => [...prev, { role: 'model', text: modelResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I'm having trouble reflecting right now. Let us pray together instead." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-in zoom-in duration-500 pb-16">
      <div className="px-1 mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-bold text-slate-800 tracking-tight">Disciple Connect</h2>
          <p className="text-slate-500 text-[11px] font-medium uppercase tracking-widest mt-1">Spiritual Guidance</p>
        </div>
        <div className="w-10 h-10 bg-amber-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
      </div>

      <div className="flex-1 space-y-4 mb-6 overflow-y-auto no-scrollbar">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 text-sm shadow-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-amber-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none font-serif text-base'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-[1.5rem] rounded-tl-none px-6 py-4 flex gap-1.5 shadow-sm">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="sticky bottom-0 left-0 right-0 bg-white rounded-[2rem] p-3 shadow-xl border border-slate-100 flex gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Seek spiritual guidance..."
          className="flex-1 bg-slate-50 rounded-[1.5rem] px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
        />
        <button 
          disabled={!input.trim() || isTyping}
          className="bg-amber-600 text-white p-4 rounded-[1.5rem] disabled:opacity-50 transition-all hover:bg-amber-700 shadow-md active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default AiMentor;
