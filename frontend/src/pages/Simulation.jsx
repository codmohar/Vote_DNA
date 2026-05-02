import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Simulation({ dnaScore, situationPrediction, questionnaireAnswers }) {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);

  const dnaType = dnaScore > 80 ? "The Civic Leader" : dnaScore > 50 ? "The Informed Skeptic" : "The Observer";

  const answersPayload = useMemo(
    () =>
      Array.isArray(questionnaireAnswers)
        ? questionnaireAnswers.map((a) => ({
            question_title: a.question_title,
            selected_option_text: a.selected_option_text,
            selected_index: a.selected_index,
          }))
        : [],
    [questionnaireAnswers]
  );

  const answersKey = useMemo(
    () => answersPayload.map((a) => `${a.selected_index}:${a.question_title}`).join('|'),
    [answersPayload]
  );

  useEffect(() => {
    const fetchScenario = async () => {
      try {
        const res = await fetch('http://localhost:8001/generate_scenario/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dna_type: dnaType, answers: answersPayload })
        });
        if (res.ok) {
          const data = await res.json();
          setScenario(data);
        } else {
          throw new Error("Failed to fetch");
        }
      } catch (err) {
        console.error(err);
        setScenario({
          headline: "System Error: Fallback Event",
          context: "We couldn't connect to the live scenario generation engine. Please proceed with standard protocols.",
          choices: ["Acknowledge", "Retry", "Ignore"]
        });
      } finally {
        setLoading(false);
      }
    };
    fetchScenario();
  }, [dnaType, answersKey]);

  const handleChoice = () => {
    navigate('/dashboard');
  };

  return (
    <div className="dark font-body-md overflow-hidden h-screen flex flex-col bg-slate-950 text-slate-50">
      {/* Top Navigation Bar */}
      <header className="bg-slate-950/80 backdrop-blur-md text-teal-400 font-inter antialiased border-b border-slate-800 flex justify-between items-center px-6 py-3 w-full sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-slate-50">VoteSmart DNA</span>
          <div className="hidden md:flex gap-6 ml-8">
            <Link className="text-teal-400 font-semibold border-b-2 border-teal-600 transition-colors" to="/simulation">Simulations</Link>
            <Link className="text-slate-400 hover:bg-slate-900 transition-colors" to="/dashboard">Intelligence</Link>
            <Link className="text-slate-400 hover:bg-slate-900 transition-colors" to="/dna-segments">DNA Segments</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <img className="w-8 h-8 rounded-full border border-teal-500/30 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQCgMS9GXFbavkiHjEYqdWsVhk_eiMryknYP2UDc4Mn4Du_9Xba9btkVwI9N7Do56c8gZg-1GX0UbfsQyev5hhK9OxGyRTd4I-EFFbKA6iKKgSEaLqlJmlnia9xz03c6fljqXI92LVinNznMQLQ2eEBPiYWP8cj8mWZmQ181CiDFrQMk6fHtaLL-k0zN9-Sw_GlsSncbo7deeKu0VLNrSgGKEv7F6bxqi1jnCZ7oYOyj8EPhbf_gKhNyK5NHm6indMlhfgQUgYRlJL" alt="Profile" />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="bg-slate-950 h-full w-64 border-r border-slate-800 flex flex-col py-6 px-4 space-y-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-teal-400">biotech</span>
              <div className="flex flex-col">
                <span className="text-lg font-black text-slate-50 leading-tight">Simulate</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-label-caps">AI Governance v2.1</span>
              </div>
            </div>
            <nav className="space-y-1">
              <Link className="flex items-center gap-3 px-3 py-2 text-teal-300 bg-teal-900/30 border-r-4 border-teal-600 transition-all rounded-lg" to="/simulation">
                <span className="material-symbols-outlined">biotech</span>
                <span className="font-inter text-sm font-medium">Simulations</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-900/50 hover:text-teal-400 transition-all rounded-lg" to="/dna-segments">
                <span className="material-symbols-outlined">query_stats</span>
                <span className="font-inter text-sm font-medium">DNA Segments</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-900/50 hover:text-teal-400 transition-all rounded-lg" to="/dashboard">
                <span className="material-symbols-outlined">dashboard</span>
                <span className="font-inter text-sm font-medium">Dashboard</span>
              </Link>
            </nav>
          </div>
          <div className="pt-6 border-t border-slate-800 space-y-4">
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <span className="text-xs font-label-caps text-teal-500 block mb-2">Voter Role</span>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">id_card</span>
                <span className="text-sm font-semibold text-slate-200">{dnaType}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Simulation Stage */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGgSdezzgL9YuurKBVvsN__gthY5i9jsfYlyFxHpdIlApYMc9n_n02FD2J-QTfMk5BL3SNRPdlU1rDcxGo9kxYPk66CUaw2KHPOiMvXb0mwpzhIYay1-UDyOytrjdmkXHZcrTgli3dvEXvpkJUObpOHRvvvaJwe3DWxUKyXtFGloXAfSSjDAai0uJ9-gZ9quFdMRMdizHJMISO4F8aqVDCOFvODCJfI8C5e9NWIUBLvaGZQrofC5ZH7jM4eBJOcN4fbeFYVmqU77an" alt="Background" />
          </div>
          
          <div className="max-w-5xl mx-auto space-y-8 relative z-10">
            {/* Urgent Intervention Header */}
            <div className={`flex items-center gap-4 p-4 border-l-4 rounded-xl ${loading ? 'border-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.3)] bg-slate-900/80' : 'border-error shadow-[0_0_20px_rgba(186,26,26,0.3)] bg-slate-900/80 backdrop-blur-md border border-white/10'}`}>
              <span className={`material-symbols-outlined text-3xl animate-pulse ${loading ? 'text-teal-500' : 'text-error'}`}>{loading ? 'sync' : 'report_problem'}</span>
              <div>
                <h2 className="font-h2 text-slate-50 text-2xl">{loading ? 'Connecting to Generation Engine...' : 'Urgent Intervention Required'}</h2>
                <p className="text-slate-400 font-body-md">{loading ? 'Synthesizing scenario based on your DNA Profile' : 'Simulation Cycle 42.8 - High Stakes Event Detected'}</p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-gutter">
              {/* Scenario Card */}
              <div className="col-span-12 lg:col-span-8 space-y-6">
                {!loading && scenario && (
                  <div className="bg-[rgba(11,28,48,0.7)] backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-xl">
                    <div className="flex justify-between items-start mb-6">
                      <span className="bg-teal-500/10 text-teal-400 px-3 py-1 rounded text-xs font-data-mono">EVENT_GENERATED</span>
                      <span className="text-slate-500 text-sm font-data-mono">T-MINUS 00:04:59</span>
                    </div>
                    <h3 className="font-h3 text-slate-50 text-3xl mb-4 leading-tight">{scenario.headline}</h3>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">{scenario.context}</p>
                    <div className="space-y-4">
                      {scenario.choices.map((choice, i) => (
                        <button key={i} onClick={handleChoice} className={`w-full group flex items-center justify-between p-5 bg-slate-900/50 hover:bg-slate-700/30 border border-slate-800 hover:border-teal-500/50 rounded-xl transition-all duration-300`}>
                          <div className="flex items-center gap-4">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 group-hover:bg-teal-500/20 group-hover:text-teal-400 font-data-mono">{String.fromCharCode(65 + i)}</span>
                            <span className="font-semibold text-slate-200 text-left">{choice}</span>
                          </div>
                          <span className="material-symbols-outlined text-slate-600 group-hover:text-teal-400">chevron_right</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                <div className="bg-[rgba(11,28,48,0.7)] backdrop-blur-md border border-white/10 p-6 rounded-2xl h-[400px] flex flex-col">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-error animate-ping"></div>
                    <h4 className="font-label-caps text-slate-300 uppercase tracking-widest text-xs">LIVE FEED</h4>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {situationPrediction?.situation_summary && (
                      <div className="p-3 bg-slate-900/60 rounded border-l-2 border-teal-500">
                        <p className="text-[10px] font-label-caps text-teal-400 uppercase mb-1">Predicted context</p>
                        <p className="text-sm text-slate-300">{situationPrediction.situation_summary}</p>
                      </div>
                    )}
                    <div className="p-3 bg-slate-900/60 rounded border-l-2 border-error">
                      <p className="text-sm text-slate-300 mt-1">Anomaly detected in District 7 voting patterns.</p>
                    </div>
                    <div className="p-3 bg-slate-900/60 rounded border-l-2 border-teal-500">
                      <p className="text-sm text-slate-300 mt-1">Precinct 12 confirms hardware sync complete.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>

      <footer className="bg-slate-950/90 border-t border-slate-800 px-8 py-2 flex items-center justify-between text-[10px] font-data-mono text-slate-500">
        <div className="flex gap-8">
          <div className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span> SYSTEM STABLE</div>
        </div>
      </footer>
    </div>
  );
}
