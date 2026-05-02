import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function DNASegments({ dnaScore }) {
  const navigate = useNavigate();

  // Determine Persona based on Score
  const dnaType = dnaScore > 80 ? "The Civic Leader" : dnaScore > 50 ? "The Informed Skeptic" : "The Observer";

  // Vectors based on score
  const decisionStyle = dnaScore > 80 ? 92 : dnaScore > 50 ? 68 : 41;
  const mediaLit = dnaScore > 80 ? 88 : dnaScore > 50 ? 55 : 32;
  const ideologicalFlex = dnaScore > 80 ? 75 : dnaScore > 50 ? 82 : 45;
  const verificationRigor = dnaScore > 80 ? 95 : dnaScore > 50 ? 60 : 25;

  return (
    <div className="bg-background font-body-md text-on-background min-h-screen">
      {/* TopAppBar */}
      <header className="bg-white/80 backdrop-blur-md font-inter antialiased border-b border-slate-200 docked full-width top-0 sticky z-40 flex justify-between items-center px-6 py-3 w-full">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-slate-900">VoteSmart DNA</span>
          <nav className="hidden md:flex space-x-6 items-center">
            <Link className="text-slate-500 hover:bg-slate-50 transition-colors px-3 py-1 rounded-lg" to="/dashboard">Dashboard</Link>
            <Link className="text-teal-600 font-semibold border-b-2 border-teal-600 px-3 py-1" to="/dna-segments">DNA Segments</Link>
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
            <Link className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-teal-600 hover:bg-slate-100 transition-all rounded-lg" to="/dna-profile"><span className="material-symbols-outlined">person</span><span>Profile Overview</span></Link>
            <Link className="flex items-center gap-3 px-3 py-2 text-teal-700 bg-teal-50 border-r-4 border-teal-600 transition-all" to="/dna-segments"><span className="material-symbols-outlined" data-weight="fill">query_stats</span><span>DNA Segments</span></Link>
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
            
            <section className="relative overflow-hidden rounded-xl p-lg bg-surface-container border border-slate-200">
              <div className="relative z-10 flex justify-between items-end">
                <div>
                  <h1 className="font-h1 text-h2 mb-2 text-slate-900">Detailed Segment Breakdown</h1>
                  <p className="text-slate-600 font-body-lg max-w-2xl">
                    Analyzing the 4 core vectors of your civic engagement as classified by the {dnaType} archetype.
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="w-16 h-16 rounded-xl dna-gradient shadow-lg flex items-center justify-center text-white">
                    <span className="material-symbols-outlined text-4xl">query_stats</span>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Vector 1 */}
              <div className="glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-h3 text-h3 flex items-center gap-2 text-slate-800">
                    <span className="material-symbols-outlined text-teal-600">psychology</span>
                    Decision Style
                  </h3>
                  <span className="text-teal-600 font-bold text-xl">{decisionStyle}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex mb-4">
                  <div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${decisionStyle}%` }}></div>
                </div>
                <p className="text-sm text-slate-600">
                  How logically vs. emotionally you respond to civic dilemmas. Higher scores indicate data-driven decision making, while lower scores indicate value-based intuition.
                </p>
              </div>

              {/* Vector 2 */}
              <div className="glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-h3 text-h3 flex items-center gap-2 text-slate-800">
                    <span className="material-symbols-outlined text-teal-600">fact_check</span>
                    Media Literacy
                  </h3>
                  <span className="text-teal-600 font-bold text-xl">{mediaLit}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex mb-4">
                  <div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${mediaLit}%` }}></div>
                </div>
                <p className="text-sm text-slate-600">
                  Your ability to discern credible sources from manipulative or biased information. Essential for navigating modern political campaigns.
                </p>
              </div>

              {/* Vector 3 */}
              <div className="glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-h3 text-h3 flex items-center gap-2 text-slate-800">
                    <span className="material-symbols-outlined text-teal-600">account_tree</span>
                    Ideological Flexibility
                  </h3>
                  <span className="text-teal-600 font-bold text-xl">{ideologicalFlex}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex mb-4">
                  <div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${ideologicalFlex}%` }}></div>
                </div>
                <p className="text-sm text-slate-600">
                  Measures your willingness to change your perspective when presented with new, conflicting evidence. High scores indicate adaptability.
                </p>
              </div>

              {/* Vector 4 */}
              <div className="glass-panel bg-white/70 backdrop-blur-md rounded-xl p-md border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-h3 text-h3 flex items-center gap-2 text-slate-800">
                    <span className="material-symbols-outlined text-teal-600">policy</span>
                    Verification Rigor
                  </h3>
                  <span className="text-teal-600 font-bold text-xl">{verificationRigor}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex mb-4">
                  <div className="h-full bg-gradient-to-r from-[#00687a] to-[#4cd7f6]" style={{ width: `${verificationRigor}%` }}></div>
                </div>
                <p className="text-sm text-slate-600">
                  How deeply you investigate claims before accepting them as truth. This score correlates strongly with resilience against deepfakes.
                </p>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              <button onClick={() => navigate('/simulation')} className="px-xl py-4 bg-teal-600 text-white rounded-full font-black hover:bg-teal-700 transition-all shadow-xl flex items-center gap-2">
                TEST YOUR PROFILE IN SIMULATION <span className="material-symbols-outlined">trending_flat</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
