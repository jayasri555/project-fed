// src/App.js
import React from 'react';
import './App.css'; // This will link to our CSS file

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Sustainable Living Education Platform</h1>
        <p>Learn, engage, and make a difference!</p>
      </header>

      <nav className="App-nav">
        <ul>
          <li><a href="#lessons">Lessons</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resources">Resources</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>

      <main className="App-main">
        <section id="lessons" className="card-section">
          <h2>Interactive Lessons</h2>
          <p>Explore topics like renewable energy, waste reduction, and eco-friendly choices.</p>
          <div className="card-container">
            <div className="card">
              <h3>Renewable Energy Basics</h3>
              <p>Understand solar, wind, and hydro power.</p>
            </div>
            <div className="card">
              <h3>Waste Reduction Strategies</h3>
              <p>Learn about recycling, composting, and reducing consumption.</p>
            </div>
            <div className="card">
              <h3>Eco-Friendly Home Living</h3>
              <p>Tips for sustainable choices around your house.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="card-section">
          <h2>Project Ideas</h2>
          <p>Get involved with hands-on projects to apply what you've learned.</p>
          <div className="card-container">
            <div className="card">
              <h3>DIY Composting Bin</h3>
              <p>Build your own compost system.</p>
            </div>
            <div className="card">
              <h3>Rainwater Harvesting Setup</h3>
              <p>Design a small-scale system for your garden.</p>
            </div>
            <div className="card">
              <h3>Local Clean-up Initiative</h3>
              <p>Organize an event in your community.</p>
            </div>
          </div>
        </section>

        <section id="resources" className="card-section">
          <h2>Sustainable Resources</h2>
          <p>Access articles, videos, and tools to deepen your knowledge.</p>
          <div className="card-container">
            <div className="card">
              <h3>Green Living Blog</h3>
              <p>Read articles on sustainable practices.</p>
            </div>
            <div className="card">
              <h3>Carbon Footprint Calculator</h3>
              <p>Assess your environmental impact.</p>
            </div>
            <div className="card">
              <h3>Documentary Series: Our Planet</h3>
              <p>Watch inspiring videos about Earth.</p>
            </div>
          </div>
        </section>

        <section id="user-dashboard" className="card-section">
          <h2>Your Eco-Friendly Journey</h2>
          <p>Track your progress and achieve your sustainability goals.</p>
          <div className="dashboard-widgets">
            <div className="progress-widget">
              <h3>Progress Towards Goal</h3>
              <div className="progress-circle">60%</div>
            </div>
            <div className="user-actions">
              <button className="button-login">Login</button>
              <button className="button-signup">Sign Up</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="App-footer">
        <p>&copy; {new Date().getFullYear()} Sustainable Living Platform</p>
      </footer>
    </div>
  );
}

export default App;