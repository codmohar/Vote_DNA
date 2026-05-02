import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      {/* TopAppBar */}
      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md text-teal-600 dark:text-teal-400 font-inter antialiased docked full-width top-0 sticky z-40 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center px-6 py-3 w-full">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">VoteSmart DNA</span>
          <nav className="hidden md:flex items-center gap-6">
            <Link className="text-teal-600 dark:text-teal-400 font-semibold border-b-2 border-teal-600 px-1 py-1" to="/dashboard">Dashboard</Link>
            <Link className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors px-1 py-1" to="/simulation">Simulations</Link>
            <Link className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors px-1 py-1" to="/dna-segments">DNA Segments</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors rounded-full">
            <span className="material-symbols-outlined">genetics</span>
          </button>
          <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors rounded-full">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant bg-surface-container ml-2">
            <img alt="Administrator Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiv7g7DYvtYXMixRD9U3TGA4mp1itKGuUIWo_pI15_HCDfB89JR23VRhGn_iTTiSFmKE5Zyi8be0HcN8-X3-VoBGo2gOdvWYQ35b-jgspey59xjVNCXEFdX3IXJzQChhXW0SbcpEKrmKeMrbO--YtRgsYK_JRrsK5X1lNQleH2txXljSi8bouG_UgCbsEHT8WuRNmSfv4MAKUiEOitxKDQ02hqV-F6Rxf0rNY2fzan_wIKMHlndi4w8YVOMeimAekJjPu9VouYG3Ks" />
          </div>
        </div>
      </header>

      <main className="relative min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-xl pb-xl px-margin overflow-hidden bg-surface-bright">
          <div className="absolute right-[-10%] top-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg className="w-full h-full text-secondary" viewBox="0 0 200 400">
              <path d="M100,0 C120,50 80,100 100,150 C120,200 80,250 100,300 C120,350 80,400 100,450" fill="none" stroke="currentColor" strokeWidth="2"></path>
              <circle cx="90" cy="50" fill="currentColor" r="4"></circle>
              <circle cx="110" cy="100" fill="currentColor" r="4"></circle>
              <circle cx="90" cy="150" fill="currentColor" r="4"></circle>
            </svg>
          </div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-6 space-y-md z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 text-on-secondary-container border border-secondary-container">
                <span className="material-symbols-outlined text-[18px]">verified_user</span>
                <span className="font-label-caps text-label-caps">AI-GOVERNANCE V2.1 ACTIVE</span>
              </div>
              <h1 className="font-h1 text-h1 text-on-surface leading-tight">
                How your behavior <br />
                <span className="text-secondary italic">shapes democracy</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                Uncover the hidden threads of your civic identity. Simulate outcomes, analyze political segments, and witness the direct impact of your choices on the national DNA.
              </p>
              <div className="flex flex-wrap gap-sm pt-sm">
                <button onClick={() => navigate('/questionnaire')} className="px-xl py-md dna-gradient text-white font-h3 text-body-md rounded-xl hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,104,122,0.3)] flex items-center gap-2">
                  <span>Start My Journey</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
            
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="glass-card p-md rounded-[2rem] relative z-10 shadow-2xl overflow-hidden aspect-square flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-0 dna-gradient opacity-5 rounded-full blur-3xl"></div>
                  <div className="flex flex-col gap-6 items-center">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="w-16 h-16 rounded-xl bg-white shadow-lg flex items-center justify-center text-secondary border border-secondary/10">
                        <span className="material-symbols-outlined text-4xl">ballot</span>
                      </div>
                      <div className="w-16 h-16 rounded-xl dna-gradient shadow-lg flex items-center justify-center text-white mt-8">
                        <span className="material-symbols-outlined text-4xl">biotech</span>
                      </div>
                      <div className="w-16 h-16 rounded-xl bg-white shadow-lg flex items-center justify-center text-secondary border border-secondary/10">
                        <span className="material-symbols-outlined text-4xl">query_stats</span>
                      </div>
                    </div>
                    <div className="w-full max-w-xs h-64 bg-surface-container rounded-2xl p-sm border border-outline-variant relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-secondary animate-pulse"></div>
                      <div className="space-y-sm">
                        <div className="h-4 w-3/4 bg-on-surface/5 rounded"></div>
                        <div className="h-2 w-1/2 bg-on-surface/5 rounded"></div>
                        <div className="flex gap-1 mt-4">
                          <div className="h-24 w-4 dna-gradient rounded-full opacity-40"></div>
                          <div className="h-32 w-4 dna-gradient rounded-full opacity-60"></div>
                          <div className="h-20 w-4 dna-gradient rounded-full opacity-30"></div>
                          <div className="h-28 w-4 dna-gradient rounded-full"></div>
                          <div className="h-36 w-4 dna-gradient rounded-full opacity-80"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-sm rounded-xl shadow-xl z-20 flex items-center gap-3 border border-secondary-container">
                <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center">
                  <span className="material-symbols-outlined">fingerprint</span>
                </div>
                <div>
                  <p className="text-label-caps font-label-caps text-on-surface-variant">TRUST SCORE</p>
                  <p className="text-h3 font-h3 text-secondary">99.8%</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Process Section */}
        <section className="py-xl px-margin bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-xl">
              <h2 className="font-h2 text-h2 text-on-surface mb-sm">The Synthesis Process</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                We bridge the gap between behavioral data and democratic outcomes using a high-precision three-stage simulation model.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              <div className="group p-md rounded-2xl border border-outline-variant hover:border-secondary transition-all hover:bg-secondary/5">
                <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center text-secondary mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <h3 className="font-h3 text-h3 text-on-surface mb-xs">Profiling</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Deep analysis of behavioral vectors, identifying the core ideological markers that define your unique civic presence.
                </p>
              </div>
              <div className="group p-md rounded-2xl border border-outline-variant hover:border-secondary transition-all hover:bg-secondary/5">
                <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center text-secondary mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">account_tree</span>
                </div>
                <h3 className="font-h3 text-h3 text-on-surface mb-xs">Branching Paths</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Real-time simulation of 'What If' scenarios. Watch how single decisions cascade into tectonic shifts in public policy.
                </p>
              </div>
              <div className="group p-md rounded-2xl border border-outline-variant hover:border-secondary transition-all hover:bg-secondary/5">
                <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center text-secondary mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">fact_check</span>
                </div>
                <h3 className="font-h3 text-h3 text-on-surface mb-xs">Verifiable Truth</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Transparent, cryptographic validation of all data points ensuring the simulation remains an objective laboratory.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
