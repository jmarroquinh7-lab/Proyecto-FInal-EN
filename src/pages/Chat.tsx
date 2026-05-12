import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Image as ImageIcon, 
  MapPin, 
  Phone, 
  MoreVertical,
  ChevronLeft,
  Search
} from 'lucide-react';
import { ChatMessage } from '../types';
import { professionals } from '../data';

interface ChatProps {
  activeChatId: string | null;
  onSetActiveChat: (id: string) => void;
}

export const Chat = ({ activeChatId, onSetActiveChat }: ChatProps) => {
  const initialChats = professionals.slice(0, 5).map(p => ({
    id: p.id,
    name: p.name,
    role: p.title,
    messages: [
      { id: `m1-${p.id}`, senderId: p.id, text: `Hola, soy ${p.name}. ¿En qué puedo ayudarte hoy?`, timestamp: '10:00 AM', type: 'text' },
      { id: `m2-${p.id}`, senderId: 'client', text: `Hola! Necesito una consulta sobre un servicio de ${p.title.toLowerCase()}.`, timestamp: '10:05 AM', type: 'text' },
    ] as ChatMessage[]
  }));

  const [chats, setChats] = useState(initialChats);
  const currentChatId = activeChatId || chats[0]?.id;
  const currentChat = chats.find(c => c.id === currentChatId) || chats[0];
  
  const [inputValue, setInputValue] = useState('');

  const sendMessage = () => {
    if (!inputValue.trim()) return;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'client',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };
    
    setChats(prev => prev.map(chat => 
      chat.id === currentChatId 
      ? { ...chat, messages: [...chat.messages, newMessage] } 
      : chat
    ));
    setInputValue('');

    // Auto-response simulation
    setTimeout(() => {
      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: currentChat.id,
        text: '¡Entendido! Déjame revisar mi agenda y te confirmo en unos minutos.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      setChats(prev => prev.map(chat => 
        chat.id === currentChatId 
        ? { ...chat, messages: [...chat.messages, response] } 
        : chat
      ));
    }, 1500);
  };

  return (
    <div className="pt-20 h-screen flex flex-col bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full flex-grow flex shadow-2xl bg-white border-x border-slate-100 overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:flex flex-col w-96 border-r border-slate-100">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-2xl font-bold text-brand-blue mb-4">Mensajes</h2>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar conversación..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all"
              />
            </div>
          </div>
          <div className="flex-grow overflow-y-auto">
            {chats.map((chat) => (
              <div 
                key={chat.id} 
                onClick={() => onSetActiveChat(chat.id)}
                className={`p-6 flex gap-4 cursor-pointer hover:bg-slate-50 transition-colors ${chat.id === currentChatId ? 'bg-cyan-50/50 border-r-4 border-brand-turquoise' : ''}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-brand-blue shrink-0">
                   {chat.name[0]}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-brand-blue truncate">{chat.name}</h3>
                    <span className="text-[10px] text-slate-400 uppercase font-bold shrink-0">10:05 AM</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mb-1 truncate">{chat.role}</p>
                  <p className="text-xs text-slate-400 line-clamp-1">{chat.messages[chat.messages.length - 1]?.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-grow flex flex-col relative h-full">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-4">
              <button className="md:hidden p-2 hover:bg-slate-100 rounded-xl">
                 <ChevronLeft size={20} />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 flex items-center justify-center text-brand-blue font-bold">
                 {currentChat.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-brand-blue">{currentChat.name}</h3>
                <p className="text-xs text-green-500 font-bold flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> En línea
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-brand-turquoise rounded-2xl transition-all">
                <Phone size={20} />
              </button>
              <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-brand-turquoise rounded-2xl transition-all">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {currentChat.messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex ${msg.senderId === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] p-4 rounded-3xl text-sm font-medium shadow-sm ${
                  msg.senderId === 'client' 
                  ? 'bg-brand-blue text-white rounded-tr-none' 
                  : 'bg-white text-brand-blue border border-slate-100 rounded-tl-none'
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-2 font-bold ${msg.senderId === 'client' ? 'text-white/60' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-brand-blue rounded-2xl transition-all">
                   <ImageIcon size={20} />
                </button>
                <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-brand-blue rounded-2xl transition-all">
                   <MapPin size={20} />
                </button>
              </div>
              <div className="flex-grow relative">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Escribe un mensaje..."
                  className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all font-medium"
                />
                <button 
                  onClick={sendMessage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-brand-blue text-white rounded-xl hover:bg-brand-turquoise transition-all shadow-lg shadow-brand-blue/20"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
