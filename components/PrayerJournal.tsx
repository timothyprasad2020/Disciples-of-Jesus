
import React, { useState, useEffect } from 'react';
import { PrayerItem } from '../types';

const PrayerJournal: React.FC = () => {
  const [prayers, setPrayers] = useState<PrayerItem[]>(() => {
    const saved = localStorage.getItem('doj_prayers');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('doj_prayers', JSON.stringify(prayers));
  }, [prayers]);

  const addPrayer = () => {
    if (!input.trim()) return;
    const newPrayer: PrayerItem = {
      id: Date.now().toString(),
      text: input,
      timestamp: Date.now(),
      isAnswered: false
    };
    setPrayers([newPrayer, ...prayers]);
    setInput('');
  };

  const toggleAnswered = (id: string) => {
    setPrayers(prayers.map(p => 
      p.id === id ? { ...p, isAnswered: !p.isAnswered } : p
    ));
  };

  const deletePrayer = (id: string) => {
    setPrayers(prayers.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-left duration-500">
      <div className="px-1 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-serif font-bold text-slate-800">Prayer Journal</h2>
          <p className="text-slate-500 text-sm">Bring your heart to the Lord.</p>
        </div>
        <div className="bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1 border border-amber-200">
           <span className="text-amber-800 font-bold text-xs">{prayers.filter(p => p.isAnswered).length}</span>
           <span className="text-amber-600 text-[10px] uppercase font-bold">Answered</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I'm praying for..."
          rows={3}
          className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-amber-500 outline-none resize-none transition-all"
        />
        <div className="flex justify-end mt-2">
          <button 
            onClick={addPrayer}
            disabled={!input.trim()}
            className="bg-amber-600 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl disabled:opacity-50 transition-all hover:bg-amber-700 active:scale-95"
          >
            Lift Up
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {prayers.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm">Your prayer journey begins here.</p>
          </div>
        ) : (
          prayers.map(prayer => (
            <div 
              key={prayer.id}
              className={`group relative p-5 rounded-2xl border transition-all duration-300 ${
                prayer.isAnswered 
                ? 'bg-amber-50 border-amber-200 opacity-80' 
                : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <button 
                  onClick={() => toggleAnswered(prayer.id)}
                  className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    prayer.isAnswered 
                    ? 'bg-amber-500 border-amber-500' 
                    : 'bg-transparent border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {prayer.isAnswered && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
                <div className="flex-1">
                  <p className={`text-sm leading-relaxed ${prayer.isAnswered ? 'text-slate-500 line-through' : 'text-slate-700'}`}>
                    {prayer.text}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-2 font-medium">
                    {new Date(prayer.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <button 
                  onClick={() => deletePrayer(prayer.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-400 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PrayerJournal;
