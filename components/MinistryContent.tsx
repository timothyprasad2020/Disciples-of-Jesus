
import React, { useState, useEffect } from 'react';
import { getMinistryContent } from '../services/gemini';

const MinistryContent: React.FC = () => {
  const [data, setData] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const result = await getMinistryContent();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="px-1">
        <h2 className="text-2xl font-serif font-bold text-slate-800">Discipleship portal</h2>
        <p className="text-slate-500 text-sm">Official updates from disciplesofjesuschrist.in</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 text-xs font-medium animate-pulse">Connecting to the Ministry...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <div className="prose prose-sm prose-slate max-w-none text-slate-700 leading-relaxed font-serif whitespace-pre-wrap">
              {data.text}
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <h3 className="text-amber-800 font-bold text-sm uppercase mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 00(5.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              Verified Sources
            </h3>
            <div className="space-y-2">
              {data.sources.map((source, i) => (
                <a 
                  key={i} 
                  href={source.web?.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-amber-100 hover:border-amber-400 transition-all group"
                >
                  <span className="text-xs text-amber-900 font-medium truncate pr-4">{source.web?.title || 'Visit Website'}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-amber-400 group-hover:text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              ))}
              <a 
                href="https://www.disciplesofjesuschrist.in"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center mt-4 text-[10px] font-bold text-amber-600 uppercase tracking-widest hover:underline"
              >
                Visit Home Page
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 text-slate-400">
          <p>Could not load ministry content at this time.</p>
        </div>
      )}
    </div>
  );
};

export default MinistryContent;
