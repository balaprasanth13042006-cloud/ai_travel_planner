import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plane, Calendar, Wallet, Heart, MapPin } from 'lucide-react';

const PREFERENCES = ['Nature', 'Food', 'Adventure', 'Historical', 'Nightlife', 'Shopping'];

export default function Planner() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    destination: '',
    budget: '',
    days: '3',
    preferences: [] as string[]
  });

  const togglePreference = (pref: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter(p => p !== pref)
        : [...prev.preferences, pref]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/result', { state: formData });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] py-12 px-6 font-serif">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-black/5"
        >
          <h2 className="text-4xl font-light mb-8 text-center">Plan Your <span className="italic">Adventure</span></h2>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Destination */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 font-sans font-semibold">
                <MapPin size={16} /> Destination
              </label>
              <input 
                required
                type="text"
                placeholder="Where to?"
                className="w-full bg-gray-50 border-none rounded-2xl p-4 font-sans focus:ring-2 focus:ring-[#5A5A40] outline-none transition-all"
                value={formData.destination}
                onChange={e => setFormData({...formData, destination: e.target.value})}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Budget */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 font-sans font-semibold">
                  <Wallet size={16} /> Budget (e.g. $500)
                </label>
                <input 
                  required
                  type="text"
                  placeholder="Total budget"
                  className="w-full bg-gray-50 border-none rounded-2xl p-4 font-sans focus:ring-2 focus:ring-[#5A5A40] outline-none transition-all"
                  value={formData.budget}
                  onChange={e => setFormData({...formData, budget: e.target.value})}
                />
              </div>

              {/* Days */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 font-sans font-semibold">
                  <Calendar size={16} /> Duration (Days)
                </label>
                <input 
                  required
                  type="number"
                  min="1"
                  max="14"
                  className="w-full bg-gray-50 border-none rounded-2xl p-4 font-sans focus:ring-2 focus:ring-[#5A5A40] outline-none transition-all"
                  value={formData.days}
                  onChange={e => setFormData({...formData, days: e.target.value})}
                />
              </div>
            </div>

            {/* Preferences */}
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500 font-sans font-semibold">
                <Heart size={16} /> Preferences
              </label>
              <div className="flex flex-wrap gap-3">
                {PREFERENCES.map(pref => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => togglePreference(pref)}
                    className={`px-6 py-2 rounded-full font-sans text-sm transition-all border ${
                      formData.preferences.includes(pref)
                        ? 'bg-[#5A5A40] text-white border-[#5A5A40]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-[#5A5A40]'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#5A5A40] text-white py-5 rounded-2xl text-lg font-sans hover:bg-[#4a4a35] transition-all shadow-lg flex items-center justify-center gap-3"
            >
              <Plane size={20} /> Generate Itinerary
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
