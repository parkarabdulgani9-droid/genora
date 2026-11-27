import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import LearnPage from './pages/LearnPage';
import SkillsPage from './pages/SkillsPage';
import CareerPage from './pages/CareerPage';
import ImpactPage from './pages/ImpactPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard'; // <- Added Dashboard import

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<Dashboard />} /> {/* <- Added Dashboard Route */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;