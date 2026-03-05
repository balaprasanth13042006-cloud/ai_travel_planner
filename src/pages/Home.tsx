import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Compass, MapPin, DollarSign, Calendar } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f5f0] font-serif text-[#1a1a1a]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000" 
            alt="Travel Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-light mb-6 tracking-tight"
          >
            AI Travel <span className="italic">Planner</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-light text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Crafting budget-friendly, student-focused adventures using the power of AI. Your next journey starts here.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              to="/planner" 
              className="inline-block bg-[#5A5A40] text-white px-10 py-4 rounded-full text-lg hover:bg-[#4a4a35] transition-colors shadow-lg"
            >
              Plan My Trip
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <Compass className="text-[#5A5A40]" />
            </div>
            <h3 className="text-2xl font-medium">Smart Itineraries</h3>
            <p className="text-gray-600 leading-relaxed">AI-generated plans tailored to student budgets and preferences.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <MapPin className="text-[#5A5A40]" />
            </div>
            <h3 className="text-2xl font-medium">Local Gems</h3>
            <p className="text-gray-600 leading-relaxed">Discover hidden spots and authentic local food suggestions.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <DollarSign className="text-[#5A5A40]" />
            </div>
            <h3 className="text-2xl font-medium">Budget Friendly</h3>
            <p className="text-gray-600 leading-relaxed">Optimized routes and activities that won't break the bank.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
