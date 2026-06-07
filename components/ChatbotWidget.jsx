'use client';
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles, ClipboardCheck } from 'lucide-react';

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL + '/api' });
api.interceptors.request.use(cfg => {
  const t = Cookies.get('token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

const WELCOME = 'Halo! 👋 Saya asisten LaporIn. Saya bisa bantu kamu mengisi laporan kerusakan fasilitas umum. Ceritakan apa yang ingin kamu laporkan?';

export default function ChatbotWidget({ onFormFill }) {
  const [open, setOpen]         = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME }]);
  const [input, setInput]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [formReady, setFormReady] = useState(null);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', {
        messages: newHistory.map(m => ({ role: m.role, content: m.content })),
      });

      const { message, form_data } = data.data;
      setMessages(prev => [...prev, { role: 'assistant', content: message }]);

      if (form_data) {
        setFormReady(form_data);
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan. Coba lagi ya! 🙏',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const applyToForm = () => {
    if (formReady && onFormFill) {
      onFormFill(formReady);
      setOpen(false);
      setFormReady(null);
    }
  };

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: WELCOME }]);
    setFormReady(null);
  };

  return (
    <>
      {/* Floating Button */}
      <button onClick={() => setOpen(o => !o)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg flex items-center justify-center
                    transition-all z-50 ${open ? 'bg-gray-700 rotate-0' : 'bg-blue-600 hover:bg-blue-700 hover:scale-105'}`}>
        {open
          ? <X className="w-6 h-6 text-white" />
          : <MessageCircle className="w-6 h-6 text-white" />
        }
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 flex flex-col overflow-hidden"
          style={{ height: '480px' }}>

          {/* Header */}
          <div className="bg-blue-600 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Asisten LaporIn</p>
              <p className="text-blue-200 text-xs">AI · Online</p>
            </div>
            <button onClick={resetChat} className="text-blue-200 hover:text-white text-xs">Reset</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  m.role === 'user' ? 'bg-blue-600' : 'bg-white border border-gray-200'
                }`}>
                  {m.role === 'user'
                    ? <User className="w-3.5 h-3.5 text-white" />
                    : <Bot className="w-3.5 h-3.5 text-blue-600" />
                  }
                </div>
                <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                  <div className="flex gap-1 items-center">
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Apply to Form Banner */}
          {formReady && (
            <div className="mx-3 mb-2 bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3">
              <ClipboardCheck className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-green-800">Form siap diisi!</p>
                <p className="text-xs text-green-600">Data laporan sudah lengkap</p>
              </div>
              <button onClick={applyToForm}
                className="bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-green-700 font-medium">
                Terapkan
              </button>
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-gray-100 bg-white flex gap-2">
            <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              placeholder="Ketik pesan..."
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            <button onClick={sendMessage} disabled={!input.trim() || loading}
              className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-40">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
