
import React from 'react';
import { ResourceLink } from '../types';
import PlayStoreAssets from './PlayStoreAssets';
import DeploymentGuide from './DeploymentGuide';

const BASE_URL = "https://www.disciplesofjesuschrist.in";

const RESOURCES: ResourceLink[] = [
  {
    title: "Official Home Page",
    url: `${BASE_URL}/`,
    description: "The main portal for the Disciples of Jesus Christ ministry.",
    category: "Community"
  },
  {
    title: "Our Mission & Vision",
    url: `${BASE_URL}/#about`,
    description: "Discover our heart and the calling we follow in service to the Lord.",
    category: "Study"
  },
  {
    title: "Latest Activities",
    url: `${BASE_URL}/#activities`,
    description: "Stay updated with our current programs, outreach, and events.",
    category: "News"
  }
];

const Resources: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-500 pb-12">
      <div className="px-1">
        <h2 className="text-2xl font-serif font-bold text-slate-800 tracking-tight">Ministry Tools</h2>
        <p className="text-slate-500 text-sm">Resources for disciples and developers.</p>
      </div>

      {/* Developer Guidance Section */}
      <DeploymentGuide />
      <PlayStoreAssets />

      <div className="space-y-4">
        {['Study', 'Community', 'News'].map(category => {
          const filtered = RESOURCES.filter(r => r.category === category);
          if (filtered.length === 0) return null;
          
          return (
            <div key={category} className="space-y-3">
              <h3 className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.2em] px-1 mt-6">{category} Resources</h3>
              <div className="grid gap-3">
                {filtered.map((res, i) => (
                  <a 
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm hover:border-amber-200 transition-all flex justify-between items-center group active:scale-95"
                  >
                    <div className="flex-1 pr-4 text-left">
                      <h4 className="text-slate-800 font-bold group-hover:text-amber-700 transition-colors text-sm">{res.title}</h4>
                      <p className="text-slate-400 text-[10px] mt-1 leading-relaxed line-clamp-1">{res.description}</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl text-slate-300 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Website Link */}
      <div className="bg-white border border-slate-100 rounded-[2rem] p-6 text-center shadow-sm">
        <p className="text-slate-500 text-xs mb-4">Visit our main ministry portal for full sermons and outreach updates.</p>
        <a 
          href={BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-600 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2"
        >
          disciplesofjesuschrist.in
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Resources;
