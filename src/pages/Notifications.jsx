import React, { useState } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Settings, 
  Calendar, 
  Users, 
  MessageSquare, 
  Award, 
  Heart, 
  MapPin, 
  Trash2 
} from 'lucide-react';

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('all');

  const seedNotifications = [
    {
      id: 1,
      category: 'events',
      type: 'icon',
      icon: Calendar,
      iconColor: 'text-blue-500',
      title: 'New Event In Your Area',
      description: 'Community Leadership Workshop is happening tomorrow',
      time: '5 minutes ago',
      unread: true,
    },
    {
      id: 2,
      category: 'social',
      type: 'avatar',
      avatarUrl: 'https://i.pravatar.cc/150?img=47',
      title: 'Sarah Johnson followed you',
      description: 'Started following your community activities',
      time: '1 hour ago',
      unread: true,
    },
    {
      id: 3,
      category: 'messages',
      type: 'avatar',
      avatarUrl: 'https://i.pravatar.cc/150?img=11',
      title: 'New Message',
      description: 'Alex Martinez sent you a message about volunteering',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: 4,
      category: 'social',
      type: 'icon',
      icon: Award,
      iconColor: 'text-yellow-500',
      title: 'Achievement Unlocked!',
      description: 'You earned the "Community Helper" badge',
      time: '3 hours ago',
      unread: false,
    },
    {
      id: 5,
      category: 'events',
      type: 'icon',
      icon: Calendar,
      iconColor: 'text-blue-500',
      title: 'Event Reminder',
      description: 'Future of AI in Business Meetup starts in 2 days',
      time: '5 hours ago',
      unread: false,
    },
    {
      id: 6,
      category: 'social',
      type: 'icon',
      icon: Heart,
      iconColor: 'text-red-500',
      title: 'Volunteer Hours Updated',
      description: "You've reached 25 volunteer hours this month!",
      time: '1 day ago',
      unread: false,
    },
    {
      id: 7,
      category: 'events',
      type: 'icon',
      icon: MapPin,
      iconColor: 'text-purple-500',
      title: 'New Event Near You',
      description: '3 new events added in San Francisco',
      time: '2 days ago',
      unread: false,
    },
  ];
  const [notifications, setNotifications] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    const iconMap = { Calendar, Users, MessageSquare, Award, Heart, MapPin };
    const restored = stored.map((n) => ({
      ...n,
      icon: n.icon || iconMap[n.iconName] || Bell,
    }));
    return [...restored, ...seedNotifications];
  });

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    const updated = notifications.map(n => ({ ...n, unread: false }));
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated.map((n) => ({ ...n, icon: undefined }))));
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated.map((n) => ({ ...n, icon: undefined }))));
  };

  const filteredNotifications = notifications.filter(n => 
    activeTab === 'all' ? true : n.category === activeTab
  );

  const tabs = [
    { id: 'all', label: 'All', icon: null },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'social', label: 'Social', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 min-h-[calc(100vh-5rem)] bg-[#f4f7fb] dark:bg-gray-950">
      {/* Header section */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#8b5cf6] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
            <Bell size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {unreadCount} unread notifications
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 mt-2">
          <button 
            onClick={markAllRead}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            <CheckCheck size={18} />
            Mark All Read
          </button>
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 border-b border-gray-200 dark:border-gray-700 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 pb-4 text-sm font-medium transition-all relative ${
              activeTab === tab.id 
                ? 'text-[#8b5cf6] border-b-2 border-[#8b5cf6]' 
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 border-b-2 border-transparent'
            }`}
          >
            {tab.icon && <tab.icon size={18} />}
            {tab.label}
            {tab.id === 'all' && unreadCount > 0 && (
              <span className={`ml-1 text-xs px-2 py-0.5 rounded-full ${activeTab === 'all' ? 'bg-[#8b5cf6] text-white' : 'bg-gray-200 text-gray-600'}`}>
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-4">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`group relative flex items-start gap-4 p-5 rounded-2xl border transition-all ${
                notif.unread 
                  ? 'bg-purple-50/50 border-purple-100 dark:bg-purple-900/10 dark:border-purple-900/30' 
                  : 'bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700'
              }`}
            >
              {/* Avatar / Icon */}
              <div className="shrink-0 mt-1">
                {notif.type === 'avatar' ? (
                  <img src={notif.avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className={`${notif.iconColor}`}>
                    <notif.icon size={24} strokeWidth={1.5} />
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="flex-1 pr-12">
                <h3 className={`text-base ${notif.unread ? 'font-semibold text-gray-900 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-200'}`}>
                  {notif.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {notif.description}
                </p>
                <span className="text-xs font-medium text-gray-400 mt-2 block">
                  {notif.time}
                </span>
              </div>

              {/* Unread Dot */}
              {notif.unread && (
                <div className="absolute top-6 right-6 w-2.5 h-2.5 bg-[#8b5cf6] rounded-full"></div>
              )}

              {/* Hover Delete Action */}
              <button 
                onClick={() => deleteNotification(notif.id)}
                className="absolute bottom-5 right-5 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Delete notification"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No notifications in this category.
          </div>
        )}
      </div>
    </div>
  );
}