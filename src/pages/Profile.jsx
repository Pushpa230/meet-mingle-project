import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getApiBaseUrl } from "../lib/api";
import profileImage from "../../profile.jpg"; 
import {
  MapPin,
  Calendar,
  Star,
  Trophy,
  Users,
  ShieldCheck,
  Zap,
  Heart,
  Award,
  Settings,
  TrendingUp,
  Crown,
  Clock
} from "lucide-react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const apiBaseUrl = getApiBaseUrl();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    image: "",
    bio: "",
  });
  const [formData, setFormData] = useState(profile);
  const [joinedCommunities, setJoinedCommunities] = useState([]);
  const [joinedEvents, setJoinedEvents] = useState([]);

  const tabs = ["Overview", "Impact", "Achievements", "Events", "About"];

  useEffect(() => {
    const syncProfile = async () => {
      const fallbackUser = JSON.parse(localStorage.getItem("user") || "{}");
      if (fallbackUser?._id) {
        setProfile((prev) => ({ ...prev, ...fallbackUser }));
        setFormData((prev) => ({ ...prev, ...fallbackUser }));
      }

      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const response = await fetch(`${apiBaseUrl}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        setProfile(data.user);
        setFormData(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));

        const summaryResponse = await fetch(`${apiBaseUrl}/auth/me/summary`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const summaryData = await summaryResponse.json();
        if (summaryResponse.ok) {
          setJoinedCommunities(summaryData.communities || []);
          setJoinedEvents(summaryData.events || []);
        }
      } catch (err) {
        setError(err.message);
      }
    };

    syncProfile();
  }, [apiBaseUrl]);

  const saveProfile = async () => {
    setIsSaving(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please login first.");
      }

      const response = await fetch(`${apiBaseUrl}/auth/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          image: formData.image,
          bio: formData.bio,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile.");
      }

      setProfile(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Reusable Badge Component to keep code clean
  const BadgeCard = ({ icon: Icon, title, type, color, bg, iconColor }) => (
    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-700 text-center flex flex-col items-center hover:shadow-md transition-shadow">
      <div className={`w-16 h-16 rounded-full ${bg} flex items-center justify-center mb-3`}>
        <Icon size={28} className={iconColor} />
      </div>
      <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-2">{title}</h4>
      <span className={`px-3 py-1 ${color} text-white text-[10px] font-bold rounded-full uppercase tracking-wider`}>
        {type}
      </span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* PROFILE HEADER CARD */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 mb-8 relative">
           <button onClick={() => setIsEditing((prev) => !prev)} className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Settings size={16} /> Edit Profile
           </button>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="relative shrink-0">
              {/* ✅ Dynamically load image here */}
              <img
                src={profile.image || profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-md object-cover"
              />
              <div className="absolute -bottom-2 -left-2 bg-brand-purple text-white text-xs font-bold px-2 py-1 rounded-full border-2 border-white dark:border-gray-800 shadow-sm flex items-center gap-1">
                 Level <span className="text-base">12</span>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                  {/* ✅ Dynamically load name here */}
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {profile.name || "Sarah Johnson"}
                  </h1>
                  <span className="flex items-center gap-1 px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full border border-green-200 dark:border-green-800">
                      <ShieldCheck size={14} /> Background Check
                  </span>
              </div>

              <p className="text-gray-500 dark:text-gray-400 text-base">
                @{profile.name ? profile.name.toLowerCase().replace(/\s/g, '') : 'sarahjohnson'}
              </p>

              <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-300 text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-gray-400" /> San Francisco, CA
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={16} className="text-gray-400" /> Joined January 2024
                </span>
                <span className="flex items-center gap-1.5 text-orange-500 font-medium">
                  <Zap size={16} fill="currentColor"/> 45 day streak
                </span>
              </div>

              <p className="text-gray-700 dark:text-gray-300 text-sm max-w-2xl mt-2 leading-relaxed">
                {profile.bio ||
                  "Community organizer, tech enthusiast, and volunteer coordinator. Passionate about bringing people together and making a positive impact in our local community."}
              </p>

              {isEditing && (
                <div className="mt-4 space-y-3 bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                  <input
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  />
                  <input
                    value={formData.image || ""}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="Profile image URL"
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    capture="user"
                    onChange={handlePhotoUpload}
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  />
                  <textarea
                    value={formData.bio || ""}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Bio"
                    rows={3}
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  />
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <button
                    onClick={saveProfile}
                    disabled={isSaving}
                    className="bg-brand-purple text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                  >
                    {isSaving ? "Saving..." : "Save Profile"}
                  </button>
                </div>
              )}
              
              <div className="mt-4 max-w-md">
                 <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">
                     <span>Level 12 Progress</span>
                     <span>15,420 / 16,000 XP</span>
                 </div>
                 <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                     <div className="bg-brand-purple h-2 rounded-full" style={{ width: '90%' }}></div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
                 <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">
                     <ShieldCheck size={16} className="text-brand-purple" /> Trust & Verification
                 </h3>
                 <div className="flex items-center gap-4">
                     <div className="w-14 h-14 rounded-full border-4 border-green-500 flex items-center justify-center font-bold text-lg text-green-600">
                         92
                     </div>
                     <div className="space-y-1">
                         <div className="flex gap-1">
                              {[1, 2, 3, 4].map(i => <Star key={i} size={14} className="text-brand-purple fill-brand-purple" />)}
                              <Star size={14} className="text-gray-300" />
                         </div>
                         <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">4.9 (54 reviews)</p>
                     </div>
                 </div>
            </div>

            {[
                { label: "Events Joined", value: String(joinedEvents.length), color: "text-brand-purple" },
                { label: "Communities", value: String(joinedCommunities.length), color: "text-brand-purple" },
                { label: "Total Points", value: "15,420", color: "text-gray-900 dark:text-white" },
            ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center flex flex-col justify-center items-center">
                   <h2 className={`text-3xl font-bold mb-2 ${stat.color}`}>
                       {stat.value}
                   </h2>
                   <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                       {stat.label}
                   </p>
                </div>
            ))}
        </div>

        {/* TABS */}
        <div className="flex bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`flex-1 min-w-[120px] px-6 py-3 text-sm font-semibold rounded-xl transition-all ${
                activeTab === tab.toLowerCase()
                  ? "bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-50/50 dark:hover:bg-gray-700/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div className="mt-6">

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                  <Trophy size={20} className="text-gray-400"/> Recent Achievements
                </h2>

                <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-600">
                         <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
                             <Heart size={20} className="text-red-500" />
                         </div>
                         <div>
                             <h4 className="font-semibold text-gray-900 dark:text-white text-sm">100 Hours Volunteered</h4>
                             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">2 days ago</p>
                         </div>
                    </div>
                    
                    <div className="flex items-start gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-600">
                         <div className="w-10 h-10 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center shrink-0">
                             <Trophy size={20} className="text-yellow-500" />
                         </div>
                         <div>
                             <h4 className="font-semibold text-gray-900 dark:text-white text-sm">20th Event Hosted</h4>
                             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">1 week ago</p>
                         </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-600">
                         <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center shrink-0">
                             <Zap size={20} className="text-orange-500" fill="currentColor"/>
                         </div>
                         <div>
                             <h4 className="font-semibold text-gray-900 dark:text-white text-sm">30-Day Streak</h4>
                             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">2 weeks ago</p>
                         </div>
                    </div>
                </div>
              </div>

              {/* Badges & Achievements */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                     <Award size={20} className="text-gray-400"/> Badges & Achievements
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <BadgeCard icon={Trophy} title="Super Host" type="Legendary" color="bg-orange-500" bg="bg-orange-50 dark:bg-orange-900/20" iconColor="text-orange-500" />
                      <BadgeCard icon={ShieldCheck} title="Verified Volunteer" type="Epic" color="bg-brand-purple" bg="bg-green-50 dark:bg-green-900/20" iconColor="text-green-500" />
                      <BadgeCard icon={Star} title="Community Leader" type="Epic" color="bg-brand-purple" bg="bg-purple-50 dark:bg-purple-900/20" iconColor="text-brand-purple" />
                      <BadgeCard icon={Award} title="Early Adopter" type="Rare" color="bg-blue-500" bg="bg-blue-50 dark:bg-blue-900/20" iconColor="text-blue-500" />
                      <BadgeCard icon={TrendingUp} title="Rising Star" type="Epic" color="bg-brand-purple" bg="bg-orange-50 dark:bg-orange-900/20" iconColor="text-orange-500" />
                      <BadgeCard icon={Crown} title="Event Master" type="Legendary" color="bg-orange-500" bg="bg-yellow-50 dark:bg-yellow-900/20" iconColor="text-yellow-500" />
                  </div>
              </div>

              {/* Skills & Interests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">Skills Offered</h2>
                    <div className="flex flex-wrap gap-2">
                        {["Event Planning", "Public Speaking", "Team Leadership", "Social Media", "Fundraising"].map((skill, i) => (
                            <span key={i} className="px-3 py-1.5 bg-purple-50 dark:bg-purple-900/20 text-brand-purple dark:text-purple-400 text-sm font-medium rounded-lg">
                                {skill}
                            </span>
                        ))}
                    </div>
                 </div>

                 <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">Interests</h2>
                    <div className="flex flex-wrap gap-2">
                        {["Technology", "Environment", "Education", "Health & Wellness"].map((interest, i) => (
                            <span key={i} className="px-3 py-1.5 bg-purple-50 dark:bg-purple-900/20 text-brand-purple dark:text-purple-400 text-sm font-medium rounded-lg">
                                {interest}
                            </span>
                        ))}
                    </div>
                 </div>
              </div>

              {/* Upcoming Events */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                 <h2 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Upcoming Events</h2>
                 <div className="space-y-0">
                     <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-gray-700 last:border-0">
                         <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Tech for Good Workshop</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                                <Calendar size={14}/> March 29, 2026 &nbsp;&nbsp; <span className="font-medium">Organizer</span>
                            </p>
                         </div>
                         <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                             <Users size={16} /> <span className="text-sm font-medium">45</span>
                         </div>
                     </div>
                     <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-gray-700 last:border-0">
                         <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Community Cleanup Day</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                                <Calendar size={14}/> April 5, 2026 &nbsp;&nbsp; <span className="font-medium">Volunteer</span>
                            </p>
                         </div>
                         <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                             <Users size={16} /> <span className="text-sm font-medium">120</span>
                         </div>
                     </div>
                 </div>
              </div>
            </motion.div>
          )}

           {/* IMPACT TAB */}
           {activeTab === "impact" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
               
               <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                      <Heart size={20} className="text-brand-purple fill-brand-purple" /> Impact Profile
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="border border-gray-100 dark:border-gray-700 rounded-xl p-6 text-center">
                          <h3 className="text-4xl font-bold text-brand-purple mb-2">156</h3>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Hours</p>
                          <p className="text-xs text-green-500 mt-2 flex items-center justify-center gap-1 font-medium">
                              <TrendingUp size={14} /> +12 this month
                          </p>
                      </div>
                      <div className="border border-gray-100 dark:border-gray-700 rounded-xl p-6 text-center">
                          <h3 className="text-4xl font-bold text-brand-purple mb-2">1200</h3>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300">People Helped</p>
                          <p className="text-xs text-green-500 mt-2 flex items-center justify-center gap-1 font-medium">
                              <TrendingUp size={14} /> Growing impact
                          </p>
                      </div>
                      <div className="border border-gray-100 dark:border-gray-700 rounded-xl p-6 text-center">
                          <h3 className="text-4xl font-bold text-brand-purple mb-2">8</h3>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Organizations</p>
                          <p className="text-xs text-gray-500 mt-2 font-medium">Supported</p>
                      </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8">
                      {profile.name || "Sarah"} has been an exceptional volunteer, consistently contributing to community projects and demonstrating leadership in coordinating volunteer efforts. Her dedication has made a significant impact across multiple organizations, touching over 1,200 lives through various community initiatives.
                  </p>

                  {/* Monthly Volunteer Hours Chart */}
                  <h3 className="font-bold text-gray-900 dark:text-white mb-6">Monthly Volunteer Hours</h3>
                  <div className="h-48 flex items-end gap-2 md:gap-4">
                      {[
                        { month: 'Sep', height: '40%' },
                        { month: 'Oct', height: '55%' },
                        { month: 'Nov', height: '35%' },
                        { month: 'Dec', height: '60%' },
                        { month: 'Jan', height: '70%', label: '22h' },
                        { month: 'Feb', height: '50%' },
                        { month: 'Mar', height: '85%', label: '28h' },
                      ].map((data, i) => (
                          <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
                             {data.label && <span className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">{data.label}</span>}
                             <div 
                                className="w-full bg-brand-purple rounded-t-md hover:bg-purple-700 transition-colors" 
                                style={{ height: data.height }}
                             ></div>
                             <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">{data.month}</span>
                          </div>
                      ))}
                  </div>
               </div>
            </motion.div>
          )}

          {/* ACHIEVEMENTS TAB */}
          {activeTab === "achievements" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
               <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                      <Trophy size={20} className="text-gray-400"/> All Achievements
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <BadgeCard icon={Trophy} title="Super Host" type="Legendary" color="bg-orange-500" bg="bg-orange-50 dark:bg-orange-900/20" iconColor="text-orange-500" />
                      <BadgeCard icon={ShieldCheck} title="Verified Volunteer" type="Epic" color="bg-brand-purple" bg="bg-green-50 dark:bg-green-900/20" iconColor="text-green-500" />
                      <BadgeCard icon={Star} title="Community Leader" type="Epic" color="bg-brand-purple" bg="bg-purple-50 dark:bg-purple-900/20" iconColor="text-brand-purple" />
                      <BadgeCard icon={Award} title="Early Adopter" type="Rare" color="bg-blue-500" bg="bg-blue-50 dark:bg-blue-900/20" iconColor="text-blue-500" />
                      <BadgeCard icon={TrendingUp} title="Rising Star" type="Epic" color="bg-brand-purple" bg="bg-orange-50 dark:bg-orange-900/20" iconColor="text-orange-500" />
                      <BadgeCard icon={Crown} title="Event Master" type="Legendary" color="bg-orange-500" bg="bg-yellow-50 dark:bg-yellow-900/20" iconColor="text-yellow-500" />
                  </div>
               </div>
            </motion.div>
          )}

          {/* EVENTS TAB */}
          {activeTab === "events" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
               <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                 <h2 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Event History</h2>
                 
                 <div className="space-y-0">
                     <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-gray-700">
                         <div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-lg">Winter Charity Gala</h4>
                            <div className="flex items-center gap-4 mt-2">
                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                    <Calendar size={14}/> February 14, 2026
                                </p>
                                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">Organizer</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-1 text-yellow-500 font-bold text-lg">
                             <Star className="fill-current" size={20} /> 5
                         </div>
                     </div>

                     <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-gray-700">
                         <div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-lg">Youth Mentorship Program</h4>
                            <div className="flex items-center gap-4 mt-2">
                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                    <Calendar size={14}/> January 20, 2026
                                </p>
                                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">Volunteer</span>
                                <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1"><Clock size={14}/> 12h</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-1 text-yellow-500 font-bold text-lg">
                             <Star className="fill-current" size={20} /> 4.8
                         </div>
                     </div>
                 </div>

               </div>
            </motion.div>
          )}

          {/* ABOUT TAB */}
          {activeTab === "about" && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 space-y-6">
                    <h2 className="font-bold text-lg text-gray-900 dark:text-white">About Me</h2>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        I believe in the power of community to solve local challenges. For the past two years, I've been actively involved in organizing tech workshops and mentoring programs. My goal is to make technology education accessible to everyone in our community.
                    </p>
                </div>
             </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}