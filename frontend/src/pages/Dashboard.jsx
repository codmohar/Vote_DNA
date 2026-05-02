import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard({ dnaScore }) {
  const navigate = useNavigate();

  return (
    <div className="bg-background font-body-md text-on-background selection:bg-secondary-container min-h-screen">
      {/* TopAppBar */}
      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md font-inter antialiased border-b border-slate-200 dark:border-slate-800 flat no shadows flex justify-between items-center px-6 py-3 w-full docked full-width top-0 sticky z-40">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">VoteSmart DNA</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-8 w-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">
            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN5F94pAElf9QBdhWu3FiflkqZqrEW_uQrAHHw2LNs2_VGZCicPEFU1k6ybxIvSilubRH_-fiRcOr6p1pENTuHZ8dfZe3HN4t4c4iYY-0KFkAZqIsvLTDPPWxNTGM-5teM_lD8d3NFLJMtnDNDqSiZOJZiNYri7syaNeZoOdmN8FOshvlSm24MrmrD-qRF-o6LrwuwDEKYA4B70vg37C01lwkALFK9jd5mXXkERBzLN-Eso54kU0ULXmK-nzhBo4g8omHVghWfbwPe" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* SideNavBar */}
        <aside className="bg-slate-50 dark:bg-slate-950 h-screen w-64 fixed left-0 top-0 overflow-y-auto border-r border-slate-200 dark:border-slate-800 flex flex-col py-6 px-4 space-y-8 z-30 pt-20">
          <div className="px-2">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-white"><span className="material-symbols-outlined">biotech</span></div>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-slate-50 leading-none">Simulate</h2>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">AI Governance v2.1</p>
              </div>
            </div>
          </div>
          <nav className="space-y-1">
            <Link className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-900/30 border-r-4 border-teal-600 rounded-lg" to="/dashboard"><span className="material-symbols-outlined">dashboard</span> Dashboard</Link>
            <Link className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-lg" to="/dna-segments"><span className="material-symbols-outlined">query_stats</span> DNA Segments</Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-margin">
          <div className="max-w-6xl mx-auto space-y-gutter">
            
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl bg-primary-container p-xl text-white">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#00687a] to-[#4cd7f6] blur-3xl -mr-20 -mt-20"></div>
              </div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-xl">
                <div className="space-y-md text-center md:text-left max-w-xl">
                  <span className="inline-block px-3 py-1 bg-secondary/20 border border-secondary/30 rounded-full text-secondary-fixed-dim font-data-mono text-xs uppercase tracking-widest">Simulation Analysis Complete</span>
                  <h1 className="font-h1 text-h1 leading-tight">Post-Simulation <br/><span className="text-secondary-fixed-dim">Impact Dashboard</span></h1>
                  <p className="text-body-lg text-slate-400">Your role has been processed. The simulation reflects a robust structural integrity with minor fluctuations in voter sentiment based on your decisions.</p>
                </div>
                <div className="relative flex items-center justify-center">
                  <svg className="w-64 h-64 transform -rotate-90">
                    <circle className="text-slate-800" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="12"></circle>
                    <circle className="text-secondary-fixed-dim drop-shadow-[0_0_8px_rgba(76,215,246,0.6)]" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeDasharray="691" strokeDashoffset={691 - (691 * (dnaScore / 100))} strokeWidth="12"></circle>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-h1 text-6xl font-black">{dnaScore || 0}</span>
                    <span className="font-label-caps text-slate-400">OF 100</span>
                  </div>
                  <div className="absolute -bottom-4 bg-white text-primary px-4 py-2 rounded-full font-bold text-sm shadow-xl flex items-center gap-2">
                    <span className="material-symbols-outlined text-teal-600">verified</span> Democracy Score
                  </div>
                </div>
              </div>
            </section>

            {/* Impact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              <div className="bg-white rounded-2xl p-md border border-outline-variant hover:border-secondary transition-colors group">
                <div className="flex justify-between items-start mb-sm">
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary"><span className="material-symbols-outlined">insights</span></div>
                  <span className="text-teal-600 font-bold text-sm flex items-center gap-1"><span className="material-symbols-outlined text-xs">trending_up</span>+2.4%</span>
                </div>
                <h3 className="font-h3 text-xl mb-base">Influence Impact</h3>
                <p className="text-on-surface-variant text-sm mb-md">AI-driven predictive accuracy across simulation segments.</p>
                <div className="flex items-end gap-2"><span className="text-3xl font-black text-on-surface">80%</span><span className="text-slate-400 text-sm mb-1">accuracy rating</span></div>
                <div className="mt-md h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-secondary w-[80%] rounded-full"></div></div>
              </div>
              
              <div className="bg-white rounded-2xl p-md border border-outline-variant hover:border-secondary transition-colors">
                <div className="flex justify-between items-start mb-sm">
                  <div className="p-2 bg-teal-50 rounded-lg text-teal-600"><span className="material-symbols-outlined">how_to_vote</span></div>
                  <span className="text-teal-600 font-bold text-sm flex items-center gap-1"><span className="material-symbols-outlined text-xs">check_circle</span>Target Met</span>
                </div>
                <h3 className="font-h3 text-xl mb-base">Participation</h3>
                <p className="text-on-surface-variant text-sm mb-md">Projected voter turnout boost across simulated districts.</p>
                <div className="flex items-end gap-2"><span className="text-3xl font-black text-on-surface">+0.5%</span><span className="text-slate-400 text-sm mb-1">turnout boost</span></div>
                <div className="mt-md flex gap-1">
                  <div className="h-4 w-full bg-teal-100 rounded-sm"></div>
                  <div className="h-4 w-full bg-teal-200 rounded-sm"></div>
                  <div className="h-4 w-full bg-teal-300 rounded-sm"></div>
                  <div className="h-4 w-full bg-teal-400 rounded-sm"></div>
                  <div className="h-4 w-1/2 bg-slate-100 rounded-sm"></div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-md border border-secondary/20 relative overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-sm">
                    <h3 className="font-h3 text-xl">What If Analysis</h3>
                  </div>
                  <p className="text-on-surface-variant text-sm">Simulate the impact of decentralizing the election authority data.</p>
                </div>
                <div className="mt-md p-3 bg-white/50 border border-white rounded-xl">
                  <div className="flex items-center gap-3 text-xs text-secondary font-bold">
                    <span className="material-symbols-outlined text-sm">bolt</span> HYPOTHETICAL RESULT
                  </div>
                  <p className="text-sm font-semibold text-on-surface mt-1">Score would adjust to {Math.min(dnaScore + 6, 100)} (+6.0)</p>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <footer className="flex flex-col md:flex-row items-center justify-between gap-md py-xl border-t border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary"><span className="material-symbols-outlined">help</span></div>
                <div>
                  <p className="font-bold">Need deeper insights?</p>
                  <p className="text-sm text-slate-500">Contact the AI Governance support team for a full debrief.</p>
                </div>
              </div>
              <div className="flex gap-sm">
                <button onClick={() => navigate('/questionnaire')} className="px-6 py-3 border-2 border-primary text-primary rounded-xl font-bold flex items-center gap-2 hover:bg-primary hover:text-white transition-all active:scale-95">
                  <span className="material-symbols-outlined text-sm">person_search</span> Try Another Role
                </button>
                <button onClick={() => navigate('/')} className="px-6 py-3 bg-secondary text-white rounded-xl font-bold flex items-center gap-2 shadow-[0_10px_30px_-10px_rgba(0,104,122,0.3)] hover:bg-secondary/90 transition-all active:scale-95">
                  <span className="material-symbols-outlined text-sm">home</span> Return Home
                </button>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
