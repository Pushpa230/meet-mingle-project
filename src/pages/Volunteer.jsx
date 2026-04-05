import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, Filter, Award, CheckCircle2, MapPin, Clock, Sparkles, Users } from 'lucide-react';
import StatsRow from '../components/StatsRow';
import LocationMap from '../components/LocationMap';

export default function Volunteer() {
  const [appliedTitles, setAppliedTitles] = useState([]);
  const [selectedOpp, setSelectedOpp] = useState(null);
  // Matching the exact cards from your screenshots
  const opportunities = [
    {
      title: "Food Bank Weekend Drive",
      org: "Community Kitchen",
      time: "4 hours",
      location: "Downtown Center",
      impact: "Help feed 200+ families",
      skills: ["No experience needed"],
      badge: { text: "Ending Soon", color: "bg-red-500" },
      verified: true,
      spots: 5,
      image: "/Food Bank Weekend Drive.jpg"
    },
    {
      title: "Youth Mentorship Program",
      org: "NextGen Leaders",
      time: "2-3 hours/week",
      location: "Central High School",
      impact: "Mentor 15 students",
      skills: ["Coaching", "Communication"],
      badge: { text: "New", color: "bg-brand-purple" },
      verified: true,
      spots: 10,
      image: "/Youth Mentorship Program.jpg"
    },
    {
      title: "Community Garden Maintenance",
      org: "Green Spaces Initiative",
      time: "3 hours",
      location: "Riverside Park",
      impact: "Maintain community food source",
      skills: ["Gardening", "Physical work"],
      badge: { text: "Ongoing", color: "bg-gray-600" },
      verified: false,
      spots: 8,
      image: "/Community Garden Maintenance.jpg"
    },
    {
      title: "Elderly Care Companions",
      org: "Silver Hearts Foundation",
      time: "2 hours/week",
      location: "Sunshine Senior Center",
      impact: "Support 30+ seniors",
      skills: ["Empathy", "Communication"],
      badge: { text: "High Priority", color: "bg-red-500" },
      verified: true,
      spots: 12,
      image: "/Elderly Care Companions.jpg"
    },
    {
      title: "Animal Shelter Assistant",
      org: "Paws & Claws Rescue",
      time: "4 hours",
      location: "East Side Shelter",
      impact: "Care for 50+ animals",
      skills: ["Animal care", "Cleaning"],
      badge: { text: "Ongoing", color: "bg-gray-600" },
      verified: false,
      spots: 6,
      image: "/Animal Shelter Assistant.jpg"
    },
    {
      title: "Literacy Tutoring Program",
      org: "Books for All",
      time: "1-2 hours/week",
      location: "Public Library",
      impact: "Help 25 children read",
      skills: ["Teaching", "Patience"],
      badge: { text: "New", color: "bg-brand-purple" },
      verified: true,
      spots: 15,
      image: "/Literacy Tutoring Program.jpg"
    }
  ];

  const applyNow = (title) => {
    if (appliedTitles.includes(title)) return;
    setAppliedTitles((prev) => [...prev, title]);
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications.unshift({
      id: Date.now(),
      category: 'social',
      type: 'icon',
      iconName: 'Heart',
      iconColor: 'text-red-500',
      title: 'Volunteer Application Submitted',
      description: `You applied for "${title}"`,
      time: 'Just now',
      unread: true,
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
  };

  return (
    <div className="pb-0 bg-[#f4f7fb] dark:bg-gray-950 min-h-[calc(100vh-4rem)]">
      {/* Top Banner exactly matching the design */}
      <div className="bg-gradient-to-r from-[#9b2cdd] to-[#e52d88] pt-16 pb-36 px-8 text-center text-white relative">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
            <Heart size={16} /> Make a Difference
          </div>
          <h1 className="text-5xl font-bold mb-4">Volunteer Opportunities</h1>
          <p className="text-lg text-white/90 mb-8 max-w-2xl">
            Browse verified volunteer opportunities and track your impact in the community
          </p>
          
          <div className="w-full max-w-3xl relative">
            <input 
              type="text" 
              placeholder="Search by cause, organization, or location..." 
              className="w-full py-4 pl-6 pr-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-md"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" size={20} />
          </div>
        </div>
      </div>

      {/* Stats Section overlapping */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10 mb-10">
        <StatsRow />
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <div>
              <div className="font-bold text-gray-900 dark:text-white">Volunteer location preview</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {selectedOpp?.location ? `Selected: ${selectedOpp.location}` : "Hover an opportunity to preview its location"}
              </div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Powered by OpenStreetMap</div>
          </div>
          <div className="p-4">
            <LocationMap
              latitude={selectedOpp?.latitude ?? null}
              longitude={selectedOpp?.longitude ?? null}
              address={selectedOpp?.location || ""}
              height={280}
            />
          </div>
        </div>
      </div>

      {/* Opportunities Section */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Sparkles className="text-brand-purple" size={28} /> Available Opportunities
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Showing 6 verified opportunities near you</p>
          </div>
          <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm">
            <Filter size={16} /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
              {/* Card Image Header */}
              <div className="h-48 relative bg-gray-200">
                <img 
                  src={opp.image} 
                  alt={opp.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1593113563332-ce147fc240f1?w=800&q=80" }}
                />
                <div className="absolute top-3 w-full px-3 flex justify-between">
                  <span className={`${opp.badge.color} text-white text-xs font-bold px-2 py-1 rounded shadow-sm`}>
                    {opp.badge.text}
                  </span>
                  {opp.verified && (
                    <span className="bg-[#12b76a] text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                      <CheckCircle2 size={12}/> Verified
                    </span>
                  )}
                </div>
                <div className="absolute bottom-[-15px] right-4 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-center rounded-lg p-2 shadow-md border border-gray-100 dark:border-gray-600 min-w-[60px]">
                  <div className="text-xl font-bold text-brand-purple leading-none">{opp.spots}</div>
                  <div className="text-[10px] text-gray-500">spots left</div>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-6 pb-0 flex-1 flex flex-col">
                <h3 className="font-bold text-xl mb-1 text-gray-900 dark:text-white">{opp.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{opp.org}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Clock size={16} className="text-brand-purple" /> {opp.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <MapPin size={16} className="text-brand-purple" /> {opp.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-900 dark:text-white font-medium pt-1">
                    <Heart size={16} className="text-brand-pink" /> {opp.impact}
                  </div>
                </div>
                
                <div className="mt-2 mb-6">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Skills needed:</p>
                  <div className="flex flex-wrap gap-2">
                    {opp.skills.map((skill, i) => (
                      <span key={i} className="text-xs font-medium text-brand-purple dark:text-purple-300 bg-purple-50 dark:bg-purple-900/40 border border-purple-100 dark:border-purple-800 px-3 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Full width bottom button */}
              <div className="px-6 pb-6 mt-auto">
                <button
                  onMouseEnter={() =>
                    setSelectedOpp({
                      ...opp,
                      // Demo coordinates (replace with real when you connect volunteer opps to events)
                      latitude: 19.076,
                      longitude: 72.8777,
                    })
                  }
                  onClick={() => applyNow(opp.title)}
                  disabled={appliedTitles.includes(opp.title)}
                  className={`w-full text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-opacity ${
                    appliedTitles.includes(opp.title)
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#9b2cdd] to-[#e52d88] hover:opacity-90'
                  }`}
                >
                  {appliedTitles.includes(opp.title) ? 'Applied' : 'Apply Now'} <span className="text-lg leading-none">›</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Track Your Impact Banner */}
      <div className="bg-gradient-to-r from-[#9b2cdd] via-[#d62ba1] to-[#e52d88] py-16 text-center text-white">
        <div className="flex justify-center mb-4">
          <Award size={48} />
        </div>
        <h2 className="text-4xl font-bold mb-3">Track Your Volunteer Impact</h2>
        <p className="text-lg text-white/90 mb-8">
          Sign up to log your volunteer hours, earn badges, and see the difference you're making.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/create-account" className="bg-white text-brand-purple font-bold px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <Sparkles size={18} /> Create Account
          </Link>
          <Link 
            to="/profile"
            className="inline-flex border-2 border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded-lg items-center gap-2 transition-colors"
          >
          View Dashboard <span className="leading-none text-xl">›</span>
        </Link>
        </div>
      </div>
    </div>
  );
}