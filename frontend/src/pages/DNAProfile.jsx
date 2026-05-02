import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function riskBadgeClass(risk) {
  const r = (risk || '').toLowerCase();
  if (r === 'high') return 'bg-red-500/15 text-red-800 border-red-200';
  if (r === 'low') return 'bg-emerald-500/15 text-emerald-800 border-emerald-200';
  return 'bg-amber-500/15 text-amber-900 border-amber-200';
}

export default function DNAProfile({ dnaScore, situationPrediction }) {
  const navigate = useNavigate();

  // Determine Persona based on Score
  const dnaType = dnaScore > 80 ? "The Civic Leader" : dnaScore > 50 ? "The Informed Skeptic" : "The Observer";
  const desc = dnaScore > 80 
    ? "Based on your responses, your decision-making pattern shows a high degree of active civic involvement and rigorous information verification."
    : dnaScore > 50 
    ? "Based on your responses, you show a balanced approach to media consumption, but might be susceptible to sophisticated framing biases."
    : "Based on your responses, you generally avoid political confrontation and may rely heavily on social proofing.";

  const decisionStyle = dnaScore > 80 ? 92 : dnaScore > 50 ? 68 : 41;
  const mediaLit = dnaScore > 80 ? 88 : dnaScore > 50 ? 55 : 32;

  return (
    <div className="bg-background font-body-md text-on-background min-h-screen">
      {/* TopAppBar */}
      <header className="bg-white/80 backdrop-blur-md font-inter antialiased border-b border-slate-200 docked full-width top-0 sticky z-40 flex justify-between items-center px-6 py-3 w-full">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-slate-900">VoteSmart DNA</span>
          <nav className="hidden md:flex space-x-6 items-center">
            <Link className="text-slate-500 hover:bg-slate-50 transition-colors px-3 py-1 rounded-lg" to="/dashboard">Dashboard</Link>
            <Link className="text-teal-600 font-semibold border-b-2 border-teal-600 px-3 py-1" to="/dna-profile">DNA Profile</Link>
            <Link className="text-slate-500 hover:bg-slate-50 transition-colors px-3 py-1 rounded-lg" to="/dna-segments">DNA Segments</Link>
            <Link className="text-slate-500 hover:bg-slate-50 transition-colors px-3 py-1 rounded-lg" to="/simulation">Simulations</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"><span className="material-symbols-outlined">notifications</span></button>
          <img alt="Profile" className="w-8 h-8 rounded-full border border-slate-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW09yvw6yG4tqKy5wQupfuqzvP8k03dXcLRUC34t8LM3Sy8DNRFTM4KSfhnzzoFudSTyclbyi12Q7MF5Ak6S33e3Cpw4jl_bntiE0_npUaR8In-ATcKXESacOwzUjSZtxpgiRAlr31eMNQcZv8BJjCMHD0k44GySBvq5q1zZPDVpL_7H9I9zxTRK2_eeaZaAHiwIs4HJzdd7uhFB91g2XboUbTnNmNoSxUR8TtuP95XupLqzBk9K2ARArdIVnZG1BbsEzqELxRiE4D" />
        </div>
      </header>

      <div className="flex">
        {/* SideNavBar */}
        <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-slate-50 border-r border-slate-200 font-inter text-sm font-medium flex flex-col py-6 px-4 space-y-8 z-30 pt-20">
          <div className="px-2">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded bg-teal-600 flex items-center justify-center text-white"><span className="material-symbols-outlined">biotech</span></div>
              <div>
                <div className="text-lg font-black text-slate-900">Simulate</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest">AI Governance v2.1</div>
              </div>
            </div>
          </div>
          <nav className="space-y-1">
            <Link className="flex items-center gap-3 px-3 py-2 text-teal-700 bg-teal-50 border-r-4 border-teal-600 transition-all" to="/dna-profile"><span className="material-symbols-outlined" data-weight="fill">person</span><span>Profile Overview</span></Link>
            <Link className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-teal-600 hover:bg-slate-100 transition-all rounded-lg" to="/dna-segments"><span className="material-symbols-outlined">query_stats</span><span>DNA Segments</span></Link>
            <Link className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-teal-600 hover:bg-slate-100 transition-all rounded-lg" to="/dashboard"><span className="material-symbols-outlined">dashboard</span><span>Dashboard</span></Link>
          </nav>
          <div className="mt-auto pt-8 border-t border-slate-200">
            <button onClick={() => navigate('/simulation')} className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-700 transition-colors shadow-[0_0_20px_rgba(0,104,122,0.15)]">
              <span className="material-symbols-outlined">play_circle</span> Run Simulation
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-margin">
          <div className="max-w-6xl mx-auto space-y-gutter">
            
            {/* Persona Reveal */}
            <section className="relative overflow-hidden rounded-xl p-lg bg-primary-container text-white">
              <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
                <div className="w-full h-full dna-segment rotate-12 scale-150" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 12px)' }}></div>
              </div>
              <div className="relative z-10">
                <span className="font-label-caps text-secondary-fixed uppercase tracking-widest mb-2 block">Voter Identification Alpha</span>
                <h1 className="font-h1 text-h1 mb-4">Your Voter DNA is: <span className="text-secondary-fixed-dim">{dnaType}</span></h1>
                <p className="text-on-primary-container font-body-lg max-w-2xl">{desc}</p>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              {situationPrediction && (
                <div className="lg:col-span-12 glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200 border-l-4 border-l-teal-600">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-sm">
                    <h3 className="font-h3 text-h3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-teal-600">psychology</span>
                      Situation outlook (Ollama)
                    </h3>
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${riskBadgeClass(situationPrediction.risk_level)}`}>
                      Risk: {situationPrediction.risk_level}
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-md">{situationPrediction.situation_summary}</p>
                  <div className="grid md:grid-cols-2 gap-md">
                    <div>
                      <p className="text-xs font-label-caps text-slate-500 uppercase mb-1">Likely stressors</p>
                      <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        {(situationPrediction.stressors || []).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-label-caps text-slate-500 uppercase mb-1">Strengths</p>
                      <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        {(situationPrediction.strengths || []).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Genetic Map */}
              <div className="lg:col-span-8 glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200">
                <div className="flex justify-between items-center mb-sm">
                  <h3 className="font-h3 text-h3 flex items-center gap-2"><span className="material-symbols-outlined text-teal-600">genetics</span> Genetic Map</h3>
                </div>
                <div className="space-y-sm">
                  <div className="space-y-xs">
                    <div className="flex justify-between text-sm font-semibold"><span className="text-slate-700">Decision Style</span><span className="text-teal-600">{decisionStyle}%</span></div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex"><div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${decisionStyle}%` }}></div></div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex justify-between text-sm font-semibold"><span className="text-slate-700">Media Literacy</span><span className="text-teal-600">{mediaLit}%</span></div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex"><div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${mediaLit}%` }}></div></div>
                  </div>
                </div>
              </div>

              {/* Enter Simulation CTA */}
              <div className="lg:col-span-12 relative overflow-hidden rounded-xl h-64 flex items-center">
                <img alt="Simulation Background" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCnH30RD5ISlYqhiRO2KR9sFkKESD9Esl_59vXqey41EJ5DvqqSEX6bYoaDWWf-kI0lr9y3UQJTFiNNsWzvL_HorlhrytJLNAJlkyyv1ykh3QylyftetMiXNn0ztlZIBk7SjhFLMtagnwWV0nujTB9WvRzC9SoKVCPj_h7_gHNoJWHzMEWHd5mSpKsyWXfarCv_8NToZjxyl0GMH-q6c5gPZw0K83QFUehoBXOOGMuRKRdbPq27k6ycFQJ6HYAa9zdYYLJDYBl-StZ" />
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]"></div>
                <div className="relative z-10 px-lg w-full flex flex-col md:flex-row justify-between items-center">
                  <div className="max-w-xl text-white mb-md md:mb-0">
                    <h2 className="font-h2 text-h2 mb-2">Enter the Simulation</h2>
                    <p className="text-slate-300">Test your Voter DNA against real-world misinformation campaigns in a controlled AI environment.</p>
                  </div>
                  <button onClick={() => navigate('/simulation')} className="px-xl py-4 bg-white text-slate-900 rounded-full font-black hover:bg-teal-50 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2">
                    INITIALIZE PROTOCOL <span className="material-symbols-outlined">trending_flat</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>

      {/* Decorative Background */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-[10%] left-[20%] w-64 h-64 bg-teal-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
