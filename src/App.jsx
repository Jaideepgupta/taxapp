import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import WizardContainer from './components/Wizard/WizardContainer';
import ResultsPage from './components/Results/ResultsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/wizard" element={<WizardContainer />} />
      <Route path="/results" element={<ResultsPage />} />
    </Routes>
  );
}

export default App;
