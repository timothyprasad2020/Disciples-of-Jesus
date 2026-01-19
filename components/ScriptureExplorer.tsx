
import React, { useState } from 'react';
import { searchGospelMessages } from '../services/gemini';

const ScriptureExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e?: React.FormEvent, searchQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = searchQuery || query;
    if (!finalQuery.trim()) return;
    
    setLoading(true);
    try {
      const data = await searchGospelMessages(finalQuery);
      setResult(data);
    } catch (error) {
      console.error("Error searching gospel messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const SUGGESTED_SERMONS = [
    { title: "Short Messages of Hope", topic: "Gospel" },
    { title: "Sermons on Salvation", topic: "Bible Study" },
    { title: "The Life of Jesus", topic: "Discipleship" },
    { title: "Power of the Holy Spirit", topic: "Faith" }
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-16">
      <div className="px-1 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-serif font-bold text-slate-800 tracking-tight">Gospel Study</h2>
          <p className="text-slate-500 text-[11px] font-medium uppercase tracking-widest mt-1 italic">Sermons & Messages</p>
        </div>
        <div className="bg-amber-100 p-2 rounded-xl text-amber-700">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
           </svg>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search gospel sermons or topics..."
          className="w-full bg-white border border-slate-200 rounded-3xl py-5 pl-14 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm transition-all font-medium placeholder:text-slate-300"
        />
        <button 
          disabled={loading}
          type="submit"
          className="absolute right-3 top-2 bottom-2 bg-amber-600 text-white rounded-2xl px-5 flex items-center justify-center hover:bg-amber-700 transition-colors shadow-md active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-widest">Search</span>
          )}
        </button>
      </form>

      {!result && !loading && (
        <div className="space-y-6">
          <div className="flex items-center gap-4 px-1">
             <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] whitespace-nowrap">Study Guides</h3>
             <div className="h-[1px] w-full bg-slate-100"></div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {SUGGESTED_SERMONS.map((sermon, i) => (
              <button 
                key={i}
                onClick={() => {
                  setQuery(sermon.title);
                  handleSearch(undefined, sermon.title);
                }}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 text-left hover:border-amber-400 transition-all group shadow-sm active:scale-95"
              >
                <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-[9px] text-amber-600 uppercase font-bold tracking-[0.2em] mb-1 block">{sermon.topic}</span>
                <span className="text-slate-800 font-bold text-xs leading-relaxed">{sermon.title}</span>
              </button>
            ))}
          </div>
          
          <div className="bg-amber-900 rounded-[2.5rem] p-8 text-white mt-4 shadow-xl border border-amber-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
             </div>
             <div className="relative z-10">
               <h4 className="font-serif font-bold text-xl mb-4 text-amber-400 italic">Sermon Archives</h4>
               <p className="text-amber-100 text-sm leading-relaxed mb-6 font-serif opacity-80">"How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard?"</p>
               <p className="text-amber-200/50 text-[10px] font-bold uppercase tracking-[0.3em]">Romans 10:14</p>
             </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 text-xs font-bold animate-pulse uppercase tracking-[0.3em]">Connecting to Archives...</p>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm space-y-8 relative">
            <div className="flex justify-between items-center">
               <span className="bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-amber-200">Study Guide</span>
               <button onClick={() => {setResult(null); setQuery('');}} className="text-slate-300 hover:text-amber-600 transition-colors bg-slate-50 p-2 rounded-xl">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                 </svg>
               </button>
            </div>
            
            <div className="prose prose-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-serif text-lg sermon-content border-l-4 border-amber-100 pl-8">
              {result.text}
            </div>
            
            {result.sources.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-6">Explore on disciplesofjesuschrist.in</h4>
                <div className="space-y-3">
                  {result.sources.map((source, i) => (
                    <a 
                      key={i} 
                      href={source.web?.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 hover:border-amber-400 transition-all group active:scale-95 shadow-sm"
                    >
                      <div className="flex items-center gap-4 truncate">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center border border-slate-200 group-hover:bg-amber-600 group-hover:border-amber-600 transition-all duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="text-xs text-slate-800 font-bold truncate">{source.web?.title || 'External resource'}</span>
                          <span className="text-[10px] text-slate-400 font-medium">disciplesofjesuschrist.in</span>
                        </div>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:text-amber-600 transform group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => {
              setQuery('');
              setResult(null);
            }}
            className="w-full py-5 rounded-[1.5rem] bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-slate-200 transition-colors active:scale-95"
          >
            Study Another Message
          </button>
        </div>
      )}
    </div>
  );
};

export default ScriptureExplorer;
