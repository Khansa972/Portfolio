import React from 'react';
import './App.css';
import CanvasBackground from './components/CanvasBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';

function App() {
  return (
    <div className="app-container">
      <CanvasBackground />
      
      <div className="content-wrapper">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
      </div>
    </div>
  );
}

export default App;
