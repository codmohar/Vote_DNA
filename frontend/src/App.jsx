import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from './pages/Welcome';
import Questionnaire from './pages/Questionnaire';
import DNAProfile from './pages/DNAProfile';
import DNASegments from './pages/DNASegments';
import Simulation from './pages/Simulation';
import Dashboard from './pages/Dashboard';

function App() {
  const [dnaScore, setDnaScore] = useState(0);
  const [situationPrediction, setSituationPrediction] = useState(null);
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState([]);

  const handleComplete = async (score, prediction, answers) => {
    setDnaScore(score);
    setSituationPrediction(prediction ?? null);
    setQuestionnaireAnswers(Array.isArray(answers) ? answers : []);
    try {
      await fetch('http://localhost:8001/dna_profile/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: 'user_session_123', dna_score: score })
      });
    } catch (e) {
      console.error('Failed to save profile', e);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/questionnaire" element={<Questionnaire onComplete={handleComplete} />} />
        <Route path="/dna-profile" element={<DNAProfile dnaScore={dnaScore} situationPrediction={situationPrediction} />} />
        <Route path="/dna-segments" element={<DNASegments dnaScore={dnaScore} />} />
        <Route path="/simulation" element={<Simulation dnaScore={dnaScore} situationPrediction={situationPrediction} questionnaireAnswers={questionnaireAnswers} />} />
        <Route path="/dashboard" element={<Dashboard dnaScore={dnaScore} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
