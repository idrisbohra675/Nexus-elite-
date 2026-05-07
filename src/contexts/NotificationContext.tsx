import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { io, Socket } from 'socket.io-client';
import { useToast } from '@/hooks/useToast';

export interface Notification {
  id: string;
  type: 'system' | 'message' | 'update';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  sendTestNotification: (title: string, message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const socketRef = React.useRef<Socket | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    // Connect to the same host as the window
    if (!socketRef.current) {
      const newSocket = io(window.location.origin);
      socketRef.current = newSocket;

      newSocket.on('notification', (data: Omit<Notification, 'read'>) => {
        const newNotif: Notification = { ...data, read: false };
        setNotifications(prev => [newNotif, ...prev].slice(0, 50)); // Keep last 50
        
        // Also show as toast for visibility
        showToast(newNotif.title, 'info');
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.off('notification');
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [showToast]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const sendTestNotification = useCallback((title: string, message: string) => {
    if (socketRef.current) {
      socketRef.current.emit('send_notification', {
        type: 'update',
        title,
        message
      });
    }
  }, []);

  const value = useMemo(() => ({ 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    clearNotifications,
    sendTestNotification
  }), [notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications, sendTestNotification]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
