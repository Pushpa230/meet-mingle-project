import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Navigation, List, MapPin } from 'lucide-react';

export default function Map() {
  const navigate = useNavigate();
  const [coords, setCoords] = useState({ lat: 19.076, lng: 72.8777 });
  const [mapQuery, setMapQuery] = useState('');
  const [error, setError] = useState('');

  const useMyLocation = () => {
    setError('');
    if (!navigator.geolocation) {
      setError('Geolocation not supported in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => setError('Unable to fetch your location. Allow location permissions.'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const targetQuery = mapQuery.trim() ? encodeURIComponent(mapQuery.trim()) : `${coords.lat},${coords.lng}`;

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] w-full relative">
      
      {/* Top Toolbar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex flex-col sm:flex-row justify-between items-center gap-4 z-10 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search location..." 
            value={mapQuery}
            onChange={(e) => setMapQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button onClick={useMyLocation} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-brand-purple text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
            <Navigation size={18} /> Use My Location
          </button>
          <button onClick={() => navigate('/events')} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <List size={18} /> List View
          </button>
        </div>
      </div>

      {/* Real Google Maps Embed */}
      <div className="flex-1 relative bg-purple-50/50 dark:bg-gray-900 overflow-hidden">
        <iframe
          title="Google Map"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${targetQuery}&z=13&output=embed`}
        />

        {/* Event Categories Legend */}
        <div className="absolute bottom-6 left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 z-20">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">Event Categories</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"></span> Workshop</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-600"></span> Conference</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Formal</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500"></span> Volunteer</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500"></span> Festival</div>
          </div>
        </div>
        {error && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-100 text-red-700 text-sm px-3 py-2 rounded-lg border border-red-200 z-20">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}