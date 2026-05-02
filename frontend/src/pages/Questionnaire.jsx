import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:8001';

const STATIC_FALLBACK_QUESTIONS = [
  {
    title: "How do you typically consume news about elections?",
    info: "Your news consumption habits significantly influence your Voter DNA. Understanding whether you lean on peer-to-peer discussions or algorithmic feeds helps our AI simulation predict susceptibility to misinformation and echo-chamber effects.",
    options: [
      { text: "Trusted News Portals", subtext: "Mainstream media, investigative journals, or official apps", icon: "newspaper" },
      { text: "Personal Discussions", subtext: "Conversations with friends, family, or community leaders", icon: "forum" },
      { text: "Social Media Feeds", subtext: "X (Twitter), Facebook, TikTok, or Instagram updates", icon: "share" }
    ]
  },
  {
    title: "How do you engage with local elections?",
    info: "Local elections often have a more direct impact on your daily life than national ones. Your level of engagement here strongly indicates your 'Participation' vector.",
    options: [
      { text: "Vote in every local election", subtext: "School board, city council, propositions", icon: "how_to_vote" },
      { text: "Only major national elections", subtext: "Presidential or midterms only", icon: "account_balance" },
      { text: "I don't vote", subtext: "I feel my vote doesn't matter or I am not registered", icon: "block" }
    ]
  },
  {
    title: "When encountering a conflicting political opinion online, you:",
    info: "Conflict resolution and openness to opposing views form the core of your 'Awareness' score.",
    options: [
      { text: "Engage to understand", subtext: "Ask questions and try to see their perspective", icon: "handshake" },
      { text: "Ignore it and scroll past", subtext: "Avoid digital confrontation", icon: "swipe_up" },
      { text: "Argue or block immediately", subtext: "Protect my feed and defend my views", icon: "gavel" }
    ]
  }
];

export default function Questionnaire({ onComplete }) {
  const navigate = useNavigate();
  const variantSeed = useMemo(
    () =>
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`,
    []
  );
  const [currentQ, setCurrentQ] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchingNext, setFetchingNext] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    async function loadFirst() {
      try {
        const res = await fetch(`${API_BASE}/questionnaire/next_question/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: [], variant_seed: variantSeed }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCurrentQ(data.question);
      } catch (e) {
        console.error("Failed to fetch first question", e);
        setCurrentQ(STATIC_FALLBACK_QUESTIONS[0]);
      } finally {
        setLoading(false);
      }
    }
    loadFirst();
  }, [variantSeed]);

  const handleNext = async () => {
    if (selectedOption === null || !currentQ) return;

    let points = 0;
    if (selectedOption === 0) points = 35;
    else if (selectedOption === 1) points = 15;
    else if (selectedOption === 2) points = 0;

    const record = {
      question_title: currentQ.title,
      selected_option_text: currentQ.options[selectedOption].text,
      selected_index: selectedOption,
    };
    const newAnswers = [...answers, record];
    const newScore = score + points;

    if (newAnswers.length < 3) {
      setFetchingNext(true);
      setSelectedOption(null);
      try {
        const res = await fetch(`${API_BASE}/questionnaire/next_question/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: newAnswers, variant_seed: variantSeed }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCurrentQ(data.question);
        setAnswers(newAnswers);
        setScore(newScore);
      } catch (e) {
        console.error("Failed to fetch next question", e);
        const idx = newAnswers.length;
        setCurrentQ(STATIC_FALLBACK_QUESTIONS[idx] || STATIC_FALLBACK_QUESTIONS[2]);
        setAnswers(newAnswers);
        setScore(newScore);
      } finally {
        setFetchingNext(false);
      }
      return;
    }

    const finalScore = newScore;
    setFetchingNext(true);
    let prediction = null;
    try {
      const pr = await fetch(`${API_BASE}/predict_situation/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dna_score: finalScore, answers: newAnswers }),
      });
      if (pr.ok) {
        prediction = await pr.json();
      }
    } catch (e) {
      console.error("Situation prediction failed", e);
    } finally {
      setFetchingNext(false);
    }

    onComplete(finalScore, prediction, newAnswers);
    navigate('/dna-profile');
  };

  const progressPct = Math.round((answers.length / 3) * 100);
  const stepNum = answers.length + 1;

  if (loading || !currentQ) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="text-teal-700 font-semibold animate-pulse">Generating your unique assessment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background font-body-md text-on-background min-h-screen flex flex-col">
      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md text-teal-600 dark:text-teal-400 font-inter antialiased docked full-width top-0 sticky z-40 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center px-6 py-3 w-full">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">VoteSmart DNA</span>
          <div className="h-6 w-[1px] bg-outline-variant mx-2"></div>
          <div className="hidden md:flex gap-6 items-center">
            <span className="text-teal-600 dark:text-teal-400 font-semibold border-b-2 border-teal-600 cursor-pointer">Questionnaire</span>
            <span className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors px-2 py-1 rounded cursor-pointer">Simulations</span>
            <span className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors px-2 py-1 rounded cursor-pointer">Ballot Box</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <img alt="Profile" className="w-8 h-8 rounded-full border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZuv3JADAJPEsJlIX5I4TJ3O7Obf6yQPrlM4phpJo2VkblM7eutwxRBZBNbh_NC0ecMKiz7Hd25BR-QPekN6AoLT7nAgf8EEXVzkL3XWs7T0lPzprIC97F0QXC1Y7pe4mWAvIP9Q8D7FSuAxD0PPCNTTqYZUQc-RCMU561atY2eJf9C7jBBb3OLOZBYcNLNYmStdwxfjvS50kfDXTuI0s_Qz05PGmtDASmtLW2694WQVTabfYjelPisYn8lOuqD8vnJuu9B8KvOrgz" />
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center py-xl px-margin relative">
        {fetchingNext && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-30 flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600 mx-auto"></div>
              <p className="text-teal-700 font-semibold text-sm">Ollama is tailoring your next question...</p>
            </div>
          </div>
        )}

        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          <div className="lg:col-span-8 flex flex-col space-y-md">
            <div className="space-y-xs">
              <div className="flex justify-between items-end">
                <span className="font-label-caps text-label-caps text-secondary uppercase">Step {stepNum} of 3</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant">{progressPct}% Complete</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }}></div>
              </div>
            </div>

            <div className="pt-sm">
              <p className="text-xs font-label-caps text-secondary uppercase tracking-wider mb-2">Adaptive assessment · powered by Ollama</p>
              <h1 className="font-h1 text-h1 text-on-surface mb-md">{currentQ.title}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-sm" key={`${answers.length}-${currentQ.title}`}>
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedOption === i;
                return (
                  <button 
                    key={i}
                    type="button"
                    onClick={() => setSelectedOption(i)}
                    disabled={fetchingNext}
                    className={`group relative flex flex-col items-start p-md bg-white rounded-xl text-left transition-all ${isSelected ? 'border-2 border-secondary' : 'border border-outline-variant hover:border-secondary shadow-sm hover:shadow-md'} ${fetchingNext ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    {isSelected && (
                      <div className="absolute top-4 right-4 text-secondary">
                        <span className="material-symbols-outlined">check_circle</span>
                      </div>
                    )}
                    <div className={`mb-sm p-3 rounded-lg transition-colors ${isSelected ? 'bg-secondary text-white' : 'bg-secondary-container/30 text-secondary group-hover:bg-secondary group-hover:text-white'}`}>
                      <span className="material-symbols-outlined text-3xl">{opt.icon}</span>
                    </div>
                    <span className="font-h3 text-body-lg font-semibold text-on-surface mb-base">{opt.text}</span>
                    <p className="text-on-surface-variant text-sm">{opt.subtext}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col">
            <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-xl overflow-hidden shadow-sm flex-grow flex flex-col">
              <div className="h-48 relative overflow-hidden">
                <img alt="Digital flow" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBt8g_ZRtt7anmBqhQhHUKFAoMyzDnjxpDJSWS1yPXrPa78SB6z-SiJFBP49ZK3RNJCGWRp4glz0rJj3FNFGc2s6WVQZQYx1BPRDt4113IfEzysjHdv-EW8BmZ0NpCU6ctgmZDvO7VzJF1rxYHL6GztueeNEogIHtMx2o-Oy0_r2J3pKn1xBkfbrpxa_Pk32-CKrfyL6_-an-J1L37ok2ijDwWW1Zphb5OqdQGOxWy3yt8OiO7nIhhD9Cyz1ext9831enq8xdOuhvX" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent"></div>
              </div>
              <div className="p-md space-y-sm flex-grow">
                <div className="flex items-center gap-2 text-secondary">
                  <span className="material-symbols-outlined">info</span>
                  <span className="font-label-caps text-label-caps uppercase tracking-widest">Why this matters?</span>
                </div>
                <h3 className="font-h3 text-on-surface">Information Analysis</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  {currentQ.info}
                </p>
                <div className="p-sm bg-secondary-container/10 border-l-4 border-secondary rounded-r-lg mt-4">
                  <p className="text-xs font-medium text-secondary">Each follow-up question adapts based on your prior answers so the simulation reflects your civic patterns more accurately.</p>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </main>

      <footer className="bg-white border-t border-outline-variant px-margin py-sm sticky bottom-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center w-full">
          <button type="button" onClick={() => navigate(-1)} className="flex items-center gap-2 px-md py-3 text-on-surface font-semibold hover:bg-surface-container transition-all rounded-lg">
            <span className="material-symbols-outlined">arrow_back</span>
            Back
          </button>
          <div className="flex items-center gap-md">
            <span className="hidden sm:block text-on-surface-variant text-sm italic">Changes are saved automatically</span>
            <button 
              type="button"
              onClick={handleNext}
              disabled={selectedOption === null || fetchingNext}
              className={`flex items-center gap-2 px-xl py-3 font-bold rounded-lg transition-all ${selectedOption === null || fetchingNext ? 'bg-outline text-white/50 cursor-not-allowed' : 'bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20'}`}
            >
              Continue
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
