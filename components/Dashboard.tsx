
import React, { useState, useEffect } from 'react';
import { getDailyDevotional, getHomeBranding } from '../services/gemini';
import { Devotional } from '../types';

const Dashboard: React.FC = () => {
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [branding, setBranding] = useState<{heroText: string, focusAreas: string[]} | null>(null);
  const [loading, setLoading] = useState(true);
  const [mood, setMood] = useState('peaceful');

  const fetchData = async (selectedMood: string) => {
    setLoading(true);
    try {
      const [devotData, brandData] = await Promise.all([
        getDailyDevotional(selectedMood),
        getHomeBranding()
      ]);
      setDevotional(devotData);
      setBranding(brandData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(mood);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Hero Section - Reflecting Website Mission */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-amber-900 to-slate-900 text-white shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstripe-dark.png')]"></div>
        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-amber-500 text-amber-950 w-10 h-10 flex items-center justify-center rounded-2xl shadow-lg transform -rotate-3 font-bold text-xl">✝</div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-amber-400">Official App</span>
              <span className="text-xs font-serif italic text-amber-100/60">Disciples of Jesus Christ</span>
            </div>
          </div>
          
          <h2 className="text-3xl font-serif font-bold leading-tight mb-6 tracking-tight">
            {branding?.heroText || "Proclaiming the Gospel of Grace and building true Disciples."}
          </h2>
          
          <div className="flex flex-wrap gap-2">
            {(branding?.focusAreas || ["Missionary Work", "Bible Teaching", "Spiritual Growth"]).map((area, idx) => (
              <span key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Mood/State Section */}
      <section className="px-1">
        <div className="flex items-center justify-between mb-5">
          <div className="flex flex-col">
            <h3 className="text-slate-800 font-bold text-base">Your Spiritual Journey</h3>
            <p className="text-slate-400 text-[10px] font-medium uppercase tracking-widest">How are you feeling today?</p>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar">
          {['Peaceful', 'Anxious', 'Joyful', 'Lost', 'Grateful', 'Seeking'].map((m) => (
            <button 
              key={m}
              onClick={() => {
                setMood(m.toLowerCase());
                fetchData(m.toLowerCase());
              }}
              className={`px-6 py-3 rounded-2xl text-[11px] font-bold whitespace-nowrap transition-all active:scale-95 border ${
                mood === m.toLowerCase() 
                ? 'bg-amber-600 text-white border-amber-500 shadow-lg shadow-amber-200' 
                : 'bg-white text-slate-500 border-slate-100 hover:border-amber-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Loading State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-amber-100 rounded-full"></div>
            <div className="absolute top-0 left-0 w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-slate-400 text-xs font-bold animate-pulse uppercase tracking-[0.3em]">Gathering Manna</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Words of Jesus Card */}
          {devotional && (
            <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm relative group overflow-hidden">
               <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-50 rounded-full opacity-40 group-hover:scale-110 transition-transform duration-1000"></div>
               <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                   <div className="h-[1px] w-12 bg-red-400"></div>
                   <h4 className="text-red-600 font-bold text-[10px] uppercase tracking-[0.4em]">Words of Jesus</h4>
                 </div>
                 
                 <div className="mb-10">
                   <blockquote className="text-2xl font-serif text-slate-900 leading-snug mb-5 italic font-bold">
                     <span className="text-red-600 text-4xl leading-none font-serif absolute -left-4 -top-2 opacity-20">"</span>
                     {devotional.verse}
                     <span className="text-red-600 text-4xl leading-none font-serif opacity-20 ml-1">"</span>
                   </blockquote>
                   <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em]">Matthew, Mark, Luke, John, Revelation • {devotional.reference}</p>
                 </div>
                 
                 <div className="space-y-6 mb-10">
                   <div>
                     <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Teaching Summary</h5>
                     <div className="prose prose-sm text-slate-600 leading-relaxed font-serif text-base italic border-l-2 border-red-100 pl-6">
                       {devotional.summary}
                     </div>
                   </div>
                 </div>

                 <div className="grid grid-cols-1 gap-4">
                    <div className="bg-amber-900 rounded-[2rem] p-6 text-white shadow-lg">
                      <div className="flex items-center gap-2 mb-3">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                         </svg>
                         <h5 className="text-amber-400 font-bold text-[9px] uppercase tracking-widest">Disciple Commitment</h5>
                      </div>
                      <p className="text-amber-50 text-sm font-medium leading-relaxed">{devotional.commitment}</p>
                    </div>

                    <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
                      <h5 className="text-slate-400 font-bold text-[9px] uppercase tracking-widest mb-3">Prayer of Submission</h5>
                      <p className="text-slate-700 text-sm italic leading-relaxed">"{devotional.prayer}"</p>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {/* Ministry Outreach Teaser */}
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <h4 className="text-xl font-serif font-bold text-slate-800 mb-2">Our Global Ministry</h4>
            <p className="text-slate-500 text-xs mb-8 leading-relaxed px-4">
              Join our mission in sharing the light of Jesus Christ. From gospel messages to ground outreach, we are building a community of true disciples.
            </p>
            <a 
              href="https://www.disciplesofjesuschrist.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-slate-100 text-slate-800 py-4 px-6 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-amber-100 hover:text-amber-800 transition-all flex items-center justify-center gap-2 group"
            >
              Learn more at disciplesofjesuschrist.in
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
