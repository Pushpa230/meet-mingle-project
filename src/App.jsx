import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, Home as HomeIcon, Calendar, Map as MapIcon, Heart, Users, MessageSquare, 
  Moon, Grid, User, Bell
} from 'lucide-react';

// Pages
import Home from './pages/Home';
import Volunteer from './pages/Volunteer';
import Messages from './pages/Messages';
import CreateAccount from './pages/CreateAccount';
import Login from './pages/Login';
import Map from './pages/Map';
import Communities from './pages/Communities';
import Profile from './pages/Profile';
import CreateEvent from './pages/CreateEvent';
import Notifications from './pages/Notifications';
import Events from './pages/Events'; 
import EventDetails from './pages/EventDetails';
import CreateCommunities from './pages/CreateCommunities';
import About from './pages/About';
import Settings from './pages/Settings'; // <-- Added Settings import

function Navbar({ toggleDark, isDark }) {
  const location = useLocation();
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  
  const navItems = [
    { name: 'Home', icon: HomeIcon, path: '/home' },
    { name: 'Events', icon: Calendar, path: '/events' },
    { name: 'Map', icon: MapIcon, path: '/map' },
    { name: 'Volunteer', icon: Heart, path: '/' },
    { name: 'Communities', icon: Users, path: '/communities' },
    { name: 'Messages', icon: MessageSquare, path: '/messages' },
  ];

  return (
    <nav className={`border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50 transition-colors ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white'}`}>
      <div className="flex items-center gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-brand-purple'}`}>MeetMingle</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '');
            return (
              <Link 
                key={item.name}
                to={item.path} 
                className={`flex items-center gap-2 px-3 py-2 rounded-t-lg transition-all border-b-2 ${
                  isActive 
                    ? 'text-brand-purple border-brand-purple bg-purple-50/50 dark:bg-gray-800' 
                    : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'}`
                }`}
              >
                <item.icon size={18} />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button onClick={toggleDark} className={`p-2 rounded-full transition-colors ${isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}>
          <Moon size={20} />
        </button>

        {currentUser ? (
          <button
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              window.location.href = '/login';
            }}
            className="text-brand-purple hover:bg-purple-50 dark:hover:bg-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-brand-purple"
          >
            Logout
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="text-brand-purple hover:bg-purple-50 dark:hover:bg-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-brand-purple"
            >
              Login
            </Link>
            <Link
              to="/create-account"
              className="bg-brand-purple hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Signup
            </Link>
          </div>
        )}

        <Link 
          to="/create-event"
          className="bg-brand-purple hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
        >
          Create Event
        </Link>
        
        <div className="flex items-center gap-3 ml-2 border-l border-gray-200 pl-4 dark:border-gray-700">
          
          {/* Linked the Grid Icon (the one right after Create Event) to /settings */}
          <Link to="/settings" className="group">
            <Grid size={20} className={`transition-colors cursor-pointer ${isDark ? 'text-gray-400 group-hover:text-brand-purple' : 'text-gray-600 group-hover:text-brand-purple'}`} />
          </Link>
          
          <Link to="/profile">
            <User size={20} className={isDark ? 'text-gray-400 hover:text-brand-purple' : 'text-gray-600 hover:text-brand-purple cursor-pointer transition-colors'} />
          </Link>
          
          <Link to="/notifications" className="relative cursor-pointer group">
            <Bell size={20} className={`transition-colors ${isDark ? 'text-gray-400 group-hover:text-brand-purple' : 'text-gray-600 group-hover:text-brand-purple'}`} />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function readStoredTheme() {
  try {
    const v = localStorage.getItem('theme');
    if (v === 'dark') return true;
    if (v === 'light') return false;
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export default function App() {
  const [isDark, setIsDark] = useState(() => readStoredTheme());

  useEffect(() => {
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  return (
    <BrowserRouter>
      <div className={`min-h-screen flex flex-col transition-colors ${isDark ? 'dark bg-gray-900' : 'bg-[#f4f7fb]'}`}>
        <Navbar toggleDark={() => setIsDark(!isDark)} isDark={isDark} />
        
        <div className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Volunteer />} />
            <Route path="/home" element={<Home />} />
            <Route path="/events" element={<Events />} /> 
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/map" element={<Map />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create-event" element={<CreateEvent />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/create-communities" element={<CreateCommunities />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} /> {/* <-- Added Settings Route */}
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}