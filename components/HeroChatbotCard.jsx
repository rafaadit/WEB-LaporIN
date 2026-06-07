'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Cookies from 'js-cookie';
import { Bot, User, Send, Sparkles, Loader2, ClipboardCheck, ArrowRight } from 'lucide-react';
import { isAuthenticated } from '@/lib/auth';

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL + '/api' });
api.interceptors.request.use((cfg) => {
  const t = Cookies.get('token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

const WELCOME = 'Halo! 👋 Saya asisten LaporIn. Ceritakan kerusakan fasilitas umum yang ingin kamu laporkan, saya bantu isi formnya.';

export default function HeroChatbotCard({ onFormReady }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [formReady, setFormReady] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    setLoggedIn(isAuthenticated());
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const redirectToLogin = () => {
    router.push('/login?redirect=/home');
  };

  const handleInputFocus = () => {
    if (mounted && !loggedIn) redirectToLogin();
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    if (!loggedIn) {
      redirectToLogin();
      return;
    }

    const userMsg = { role: 'user', content: input.trim() };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', {
        messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
      });

      const { message, form_data } = data.data;
      setMessages((prev) => [...prev, { role: 'assistant', content: message }]);

      if (form_data) setFormReady(form_data);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Maaf, terjadi kesalahan. Coba lagi ya! 🙏' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative max-w-lg mx-auto w-full">
      <div className="absolute -top-5 -right-5 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl rotate-12 opacity-80 shadow-lg pointer-events-none" />
      <div className="absolute -bottom-3 -left-3 w-14 h-14 bg-gradient-to-br from-indigo-300 to-indigo-500 rounded-xl -rotate-12 opacity-60 pointer-events-none" />

      <div className="relative bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-blue-500/10 overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 pt-6 pb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Asisten LaporIn</p>
            <p className="text-xs text-blue-600">AI · {loggedIn ? 'Online' : 'Masuk untuk chat'}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="px-4 mx-2 mb-3 bg-gray-50 rounded-2xl overflow-y-auto space-y-3" style={{ height: '220px' }}>
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                m.role === 'user' ? 'bg-blue-600' : 'bg-white border border-gray-200'
              }`}>
                {m.role === 'user'
                  ? <User className="w-3 h-3 text-white" />
                  : <Bot className="w-3 h-3 text-blue-600" />
                }
              </div>
              <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                m.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-sm'
                  : 'bg-white text-gray-700 border border-gray-100 rounded-tl-sm shadow-sm'
              }`}>
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                <Bot className="w-3 h-3 text-blue-600" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm">
                <Loader2 className="w-3.5 h-3.5 text-gray-400 animate-spin" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {formReady && onFormReady && (
          <div className="mx-4 mb-3 bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3">
            <ClipboardCheck className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xs font-semibold text-green-800">Form siap diisi!</p>
              <p className="text-xs text-green-600">Data laporan sudah lengkap</p>
            </div>
            <button
              onClick={() => onFormReady(formReady)}
              className="flex items-center gap-1 bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-green-700 font-medium"
            >
              Lanjut <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Input */}
        <div className="px-4 pb-5">
          {!loggedIn && mounted ? (
            <button
              onClick={redirectToLogin}
              className="w-full flex items-center gap-2 border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-400 hover:border-blue-300 hover:bg-blue-50/50 transition-colors text-left"
            >
              <span className="flex-1">Ketik laporanmu di sini...</span>
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                <Send className="w-3.5 h-3.5 text-white" />
              </div>
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={handleInputFocus}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Ketik laporanmu di sini..."
                className="flex-1 border border-gray-200 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
