import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { generateItinerary, ItineraryResponse, TripPlan } from '../services/geminiService';
import { MapPin, Utensils, Navigation, DollarSign, ArrowLeft, Loader2, Calendar } from 'lucide-react';

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const tripPlan = location.state as TripPlan;

  useEffect(() => {
    if (!tripPlan) {
      navigate('/planner');
      return;
    }

    async function fetchItinerary() {
      try {
        setLoading(true);
        const data = await generateItinerary(tripPlan);
        setItinerary(data);
      } catch (err) {
        console.error(err);
        setError("Failed to generate itinerary. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchItinerary();
  }, [tripPlan, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-center font-serif p-6">
        <Loader2 className="w-12 h-12 text-[#5A5A40] animate-spin mb-6" />
        <h2 className="text-3xl font-light italic">Crafting your adventure...</h2>
        <p className="text-gray-500 mt-2 font-sans">Finding the best student-friendly spots in {tripPlan?.destination}</p>
      </div>
    );
  }

  if (error || !itinerary) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-center font-serif p-6">
        <h2 className="text-3xl font-light mb-4">Oops!</h2>
        <p className="text-gray-600 mb-8">{error}</p>
        <button 
          onClick={() => navigate('/planner')}
          className="bg-[#5A5A40] text-white px-8 py-3 rounded-full"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] py-12 px-6 font-serif">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/planner')}
          className="flex items-center gap-2 text-gray-500 hover:text-[#5A5A40] transition-colors mb-8 font-sans"
        >
          <ArrowLeft size={20} /> Back to Planner
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-light">
              Your Trip to <span className="italic">{tripPlan.destination}</span>
            </h1>
            <div className="flex items-center justify-center gap-6 text-gray-500 font-sans uppercase tracking-widest text-sm">
              <span className="flex items-center gap-1"><Calendar size={14} /> {tripPlan.days} Days</span>
              <span className="flex items-center gap-1"><DollarSign size={14} /> {itinerary.totalEstimatedCost}</span>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-64 bg-gray-200 rounded-[32px] overflow-hidden relative group">
            <img 
              src={`https://images.unsplash.com/photo-1524850041227-615c8804e3fe?auto=format&fit=crop&q=80&w=1200`} 
              alt="Map Placeholder" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full flex items-center gap-2 shadow-xl">
                <MapPin size={18} className="text-[#5A5A40]" />
                <span className="font-sans font-medium">{tripPlan.destination}</span>
              </div>
            </div>
          </div>

          {/* Itinerary Days */}
          <div className="space-y-8">
            {itinerary.itinerary.map((day, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[32px] p-8 shadow-sm border border-black/5"
              >
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-6xl font-light text-[#5A5A40]/20">0{day.day}</span>
                  <h3 className="text-2xl font-medium uppercase tracking-widest">Day Plan</h3>
                </div>

                <div className="space-y-6">
                  {day.activities.map((act, aIdx) => (
                    <div key={aIdx} className="flex gap-6 group">
                      <div className="w-20 pt-1 text-sm text-gray-400 font-sans shrink-0">{act.time}</div>
                      <div className="space-y-1">
                        <h4 className="text-xl font-medium group-hover:text-[#5A5A40] transition-colors">{act.activity}</h4>
                        <p className="text-gray-500 font-sans text-sm flex items-center gap-1">
                          <MapPin size={12} /> {act.location} • <span className="text-[#5A5A40]">{act.cost}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {day.foodSuggestions.length > 0 && (
                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <h5 className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-400 font-sans font-semibold mb-4">
                      <Utensils size={14} /> Food Suggestions
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {day.foodSuggestions.map((food, fIdx) => (
                        <span key={fIdx} className="bg-gray-50 px-4 py-1 rounded-full text-sm font-sans text-gray-600">
                          {food}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Extra Info */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#5A5A40] text-white rounded-[32px] p-8 shadow-lg">
              <h3 className="flex items-center gap-2 text-sm uppercase tracking-widest opacity-60 font-sans font-semibold mb-6">
                <Navigation size={18} /> Travel Route Suggestions
              </h3>
              <p className="text-lg leading-relaxed font-light italic">
                "{itinerary.travelRouteSuggestions}"
              </p>
            </div>

            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-black/5">
              <h3 className="flex items-center gap-2 text-sm uppercase tracking-widest text-gray-400 font-sans font-semibold mb-6">
                <MapPin size={18} /> Nearby Attractions
              </h3>
              <ul className="space-y-3">
                {itinerary.nearbyAttractions.map((attr, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-lg">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#5A5A40]" />
                    {attr}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
