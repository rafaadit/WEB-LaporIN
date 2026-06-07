'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { connectSocket, disconnectSocket, getSocket } from '@/lib/socket';
import { getToken, getUser } from '@/lib/auth';
import { notificationsAPI } from '@/lib/api';
import toast from 'react-hot-toast';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount]     = useState(0);

  // Fetch notif dari DB saat pertama load
  const fetchNotifications = useCallback(async () => {
    try {
      const { data } = await notificationsAPI.getAll();
      setNotifications(data.data);
      setUnreadCount(data.unread_count);
    } catch { /* belum login, skip */ }
  }, []);

  const markAllRead = async () => {
    try {
      await notificationsAPI.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
      setUnreadCount(0);
    } catch {}
  };

  const markOneRead = async (id) => {
    try {
      await notificationsAPI.markOneRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch {}
  };

  useEffect(() => {
    const token = getToken();
    const user  = getUser();
    if (!token || !user) return;

    fetchNotifications();

    // Connect socket
    const socket = connectSocket(token);

    // ── Terima notifikasi real-time ─────────────────────────────
    socket.on('notification', (notif) => {
      setNotifications(prev => [notif, ...prev]);
      setUnreadCount(prev => prev + 1);

      // Toast berdasarkan tipe
      const icons = { status_change: '🔄', new_comment: '💬', new_report: '📋' };
      toast(`${icons[notif.type] || '🔔'} ${notif.title}\n${notif.message}`, {
        duration: 5000,
        style: { maxWidth: '360px', fontSize: '13px' },
      });
    });

    return () => {
      socket.off('notification');
      disconnectSocket();
    };
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, fetchNotifications, markAllRead, markOneRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);