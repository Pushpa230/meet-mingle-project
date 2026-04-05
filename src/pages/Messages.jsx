import React, { useEffect, useMemo, useState } from 'react';
import { Search, Send } from 'lucide-react';
import StatsRow from '../components/StatsRow';
import { getApiBaseUrl } from '../lib/api';

export default function Messages() {
  const [threads, setThreads] = useState([]);
  const [selectedThreadId, setSelectedThreadId] = useState('');
  const [messageText, setMessageText] = useState('');
  const [error, setError] = useState('');
  const apiBaseUrl = getApiBaseUrl();
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const response = await fetch(`${apiBaseUrl}/messages/threads`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.location.href = "/login";
          return;
        }
        if (!response.ok) throw new Error(data.message || 'Unable to load messages.');
        setThreads(data.threads || []);
        if (data.threads?.[0]?._id) setSelectedThreadId(data.threads[0]._id);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchThreads();
  }, [apiBaseUrl]);

  const selectedThread = useMemo(
    () => threads.find((thread) => thread._id === selectedThreadId),
    [threads, selectedThreadId],
  );

  const selectedOtherUser = useMemo(() => {
    if (!selectedThread) return null;
    return selectedThread.participants.find((p) => p._id !== currentUser._id) || null;
  }, [selectedThread, currentUser._id]);

  const sendMessage = async () => {
    if (!messageText.trim()) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${apiBaseUrl}/messages/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(
          selectedThreadId
            ? { threadId: selectedThreadId, text: messageText.trim() }
            : { recipientId: currentUser._id, text: messageText.trim() },
        ),
      });
      const data = await response.json();
      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
        return;
      }
      if (!response.ok) throw new Error(data.message || 'Unable to send message.');
      setThreads((prev) => {
        const exists = prev.some((thread) => thread._id === data.thread._id);
        if (!exists) return [data.thread, ...prev];
        return prev.map((thread) => (thread._id === data.thread._id ? data.thread : thread));
      });
      setSelectedThreadId(data.thread._id);
      setMessageText('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex h-[calc(100vh-70px)] bg-white dark:bg-gray-900 w-full">
      {/* Left Sidebar - Chat List */}
      <div className="w-[350px] border-r border-gray-200 dark:border-gray-800 flex flex-col bg-white dark:bg-gray-900 flex-shrink-0">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Messages</h2>
          <div className="mb-4">
            <StatsRow className="sm:grid-cols-1" />
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-9 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple dark:text-white"
            />
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {threads.map((thread) => {
            const other = thread.participants.find((p) => p._id !== currentUser._id);
            const lastMessage = thread.messages?.[thread.messages.length - 1];
            return (
              <div
                key={thread._id}
                onClick={() => setSelectedThreadId(thread._id)}
                className={`p-4 border-b border-gray-50 dark:border-gray-800 cursor-pointer flex items-center gap-3 ${
                  selectedThreadId === thread._id
                    ? 'border-l-4 border-brand-purple bg-purple-50/50 dark:bg-gray-800/50'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <div className="relative">
                  <img src={other?.image || 'https://i.pravatar.cc/150?u=default'} alt="avatar" className="w-12 h-12 rounded-full" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{other?.name || 'Conversation'}</h4>
                    <span className="text-xs text-gray-500">{lastMessage ? new Date(lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{lastMessage?.text || 'No messages yet'}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Side - Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 h-full">
        {/* Chat Header */}
        <div className="h-16 px-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 flex-shrink-0">
          <img src={selectedOtherUser?.image || 'https://i.pravatar.cc/150?u=default'} alt="avatar" className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{selectedOtherUser?.name || 'Select a conversation'}</h3>
            <p className="text-xs text-green-500 font-medium">Active now</p>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {selectedThread?.messages?.map((message, idx) => {
            const mine = !message.isBot && (message.sender?._id || message.sender) === currentUser._id;
            return (
              <div key={`${message._id || idx}`} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                <div>
                  <div className={`${mine ? 'bg-brand-purple text-white rounded-tr-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-tl-sm'} p-4 rounded-2xl max-w-lg text-[15px]`}>
                    {message.text}
                  </div>
                  <p className={`text-xs text-gray-400 mt-1 ${mine ? 'text-right' : 'text-left'}`}>
                    {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })}
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
          <div className="flex items-center gap-2 max-w-4xl mx-auto">
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 bg-gray-50 dark:bg-gray-800 border border-transparent py-3.5 px-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple dark:text-white"
            />
            <button disabled={!currentUser?._id} onClick={sendMessage} className={`w-12 h-12 rounded-xl flex items-center justify-center text-white transition-colors flex-shrink-0 ${currentUser?._id ? 'bg-brand-purple hover:bg-purple-700' : 'bg-gray-400 cursor-not-allowed'}`}>
              <Send size={20} className="ml-1" />
            </button>
          </div>
          {!selectedThreadId && (
            <p className="text-xs text-gray-500 mt-2">
              No conversation selected yet. Send a message to start your personal thread.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}