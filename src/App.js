import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header/Header';
// import Footer from './components/Footer/Footer';

import Home     from './pages/Home';
import Projects from './pages/Projects';
// import Resume from './pages/Resume'; // add when ready

function App() {
  return (
    <div className="site-wrapper">
      <Router>
        <Header />

        <main className="main-content">
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/projects"  element={<Projects />} />
            {/* <Route path="/resume" element={<Resume />} /> */}
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
