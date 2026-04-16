import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CyberPattern from '@/components/CyberPattern';
import ElegantButton from '@/components/ElegantButton';
import { messageStorage, Message } from '@/utils/messageStorage';

const MessagesTab: React.FC<{ showNotification: (message: string) => void }> = ({ showNotification }) => {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    setMessages(messageStorage.getMessages());
  }, []);

  const refreshMessages = () => {
    setMessages(messageStorage.getMessages());
  };

  const handleMarkAsRead = (id: string) => {
    messageStorage.markAsRead(id);
    refreshMessages();
    showNotification('Message marked as read');
  };

  const handleDelete = (id: string) => {
    messageStorage.deleteMessage(id);
    refreshMessages();
    showNotification('Message deleted');
  };

  const handleMarkAllAsRead = () => {
    messageStorage.markAllAsRead();
    refreshMessages();
    showNotification('All messages marked as read');
  };

  const handleExport = () => {
    const data = messageStorage.exportMessages();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'messages.json';
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Messages exported');
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-light text-[#f5f5f5] mb-6">Contact Messages</h3>
        <div className="flex gap-2">
          <ElegantButton 
            variant="dark" 
            onClick={handleMarkAllAsRead}
            disabled={messages.filter(m => !m.read).length === 0}
          >
            Mark All Read
          </ElegantButton>
          <ElegantButton variant="dark" onClick={handleExport}>
            Export
          </ElegantButton>
        </div>
      </div>

      <div className="bg-[#1a1a1a] p-4 rounded-lg border border-[#333]">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gold text-lg">
            {messages.length} Total Messages
          </span>
          <span className="text-sm text-[#a0a0a0]">
            {messages.filter(m => !m.read).length} Unread
          </span>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="bg-[#1a1a1a] p-12 rounded-lg border border-[#333] text-center">
          <p className="text-[#a0a0a0] text-lg">No messages yet</p>
          <p className="text-[#666] text-sm mt-2">Contact form submissions will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-[#1a1a1a] p-6 rounded-lg border ${
                message.read ? 'border-[#333]' : 'border-gold'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-light text-[#f5f5f5]">
                      {message.name}
                    </h4>
                    {!message.read && (
                      <span className="px-2 py-1 bg-gold text-[#0a0a0a] text-xs rounded">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#666]">
                    {formatDate(message.timestamp)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!message.read && (
                    <button
                      onClick={() => handleMarkAsRead(message.id)}
                      className="text-xs px-3 py-1 border border-[#444] text-[#a0a0a0] hover:border-gold hover:text-gold transition-colors"
                    >
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(message.id)}
                    className="text-xs px-3 py-1 border border-[#444] text-[#a0a0a0] hover:border-red-500 hover:text-red-500 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="border-t border-[#333] pt-4">
                <p className="text-[#f5f5f5] leading-relaxed whitespace-pre-wrap">
                  {message.message}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [notification, setNotification] = useState('');

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'dashboard' },
    { id: 'messages', label: 'Messages', icon: 'mail' },
    { id: 'analytics', label: 'Analytics', icon: 'chart' },
    { id: 'projects', label: 'Projects', icon: 'folder' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'messages':
        return <MessagesTab showNotification={showNotification} />;
      case 'overview':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-light text-[#f5f5f5] mb-6">System Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                <h4 className="text-gold text-lg mb-2">Total Visitors</h4>
                <p className="text-3xl font-light text-[#f5f5f5]">1,234</p>
                <p className="text-sm text-[#a0a0a0] mt-2">+12% from last month</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                <h4 className="text-gold text-lg mb-2">Active Projects</h4>
                <p className="text-3xl font-light text-[#f5f5f5]">4</p>
                <p className="text-sm text-[#a0a0a0] mt-2">1 in development</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                <h4 className="text-gold text-lg mb-2">Uptime</h4>
                <p className="text-3xl font-light text-[#f5f5f5]">99.9%</p>
                <p className="text-sm text-[#a0a0a0] mt-2">Last 30 days</p>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-light text-[#f5f5f5] mb-6">Analytics Dashboard</h3>
            <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
              <h4 className="text-gold text-lg mb-4">Traffic Sources</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f5f5]">Direct</span>
                  <span className="text-gold">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f5f5]">GitHub</span>
                  <span className="text-gold">30%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f5f5]">Search</span>
                  <span className="text-gold">25%</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'projects':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-light text-[#f5f5f5] mb-6">Project Management</h3>
            <div className="space-y-4">
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-gold text-lg">OsteoGuard-AI</h4>
                    <p className="text-sm text-[#a0a0a0]">Active Development</p>
                  </div>
                  <span className="px-3 py-1 bg-green-900 text-green-300 text-sm rounded">Live</span>
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-[#f5f5f5] text-lg">Analytics Dashboard</h4>
                    <p className="text-sm text-[#a0a0a0]">Coming Soon</p>
                  </div>
                  <span className="px-3 py-1 bg-yellow-900 text-yellow-300 text-sm rounded">Pending</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-light text-[#f5f5f5] mb-6">Settings</h3>
            <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
              <h4 className="text-gold text-lg mb-4">Ghost Entry Settings</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f5f5]">Secret Password</span>
                  <span className="text-sm text-[#a0a0a0]">admin@mehul123</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f5f5]">Activation Hotkey</span>
                  <span className="text-sm text-[#a0a0a0">Ctrl+Shift+X</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen section-dark relative overflow-hidden">
      <CyberPattern />
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#f5f5f5] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Admin Portal
            </h1>
            <div className="elegant-divider mx-auto mb-6" />
            <p className="text-[#a0a0a0] text-lg">Welcome back, Mehul</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-[#1a1a1a] rounded-lg border border-[#333] p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-gold text-[#0a0a0a]'
                          : 'text-[#a0a0a0] hover:text-[#f5f5f5] hover:bg-[#2a2a2a]'
                      }`}
                    >
                      <span className="capitalize">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <ElegantButton href="/" variant="dark">
              Back to Portfolio
            </ElegantButton>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-4 right-4 bg-gold text-[#0a0a0a] px-6 py-3 rounded-lg z-50"
        >
          {notification}
        </motion.div>
      )}
    </div>
  );
};

export default Admin;
