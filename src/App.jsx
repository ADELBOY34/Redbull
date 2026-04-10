import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <svg className="logo" viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
          <path fill="#E61E32" d="M25 0h25l20 50H45L25 0zm45 0h25l20 50H70L70 0zM95 0h25l20 50h-20L95 0zm50 0h25l10 25v25h-20l-10-25V25l10-25z"/>
          <text x="155" y="35" fill="#fff" fontFamily="Oswald" fontSize="20" fontWeight="700">RACING</text>
        </svg>
        <ul className="nav-links">
          <li><a href="#home">HOME</a></li>
          <li><a href="#achievements">ACHIEVEMENTS</a></li>
          <li><a href="#drivers">DRIVERS</a></li>
          <li><a href="#gallery">GALLERY</a></li>
          <li><a href="#history">HISTORY</a></li>
        </ul>
      </nav>

      <section className="hero-section" id="home">
        <video 
          className="video-bg" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1590123246989-54f4b8c0c4c1?w=1920"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-formula-1-car-on-racing-track-41537-large.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>RED BULL <span>RACING</span></h1>
          <p>Defending Champions. Maximum Performance. Zero Limits.</p>
          <a href="#achievements" className="cta-button">EXPLORE OUR LEGACY</a>
        </div>
        <div className="scroll-indicator">
          <span></span>
        </div>
      </section>

      <section className="section gray-section" id="achievements">
        <h2 className="section-title">Championship Achievements</h2>
        <div className="achievements-grid">
          <div className="achievement-card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Red_Bull_Racing_Logo.svg/1200px-Red_Bull_Racing_Logo.svg.png" alt="Red Bull Racing" className="achievement-img" />
            <div className="achievement-number">6</div>
            <div className="achievement-label">Constructor Titles</div>
          </div>
          <div className="achievement-card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/33/Max_Verstappen_2023_%28cropped%29.jpg" alt="Max Verstappen Champion" className="achievement-img" />
            <div className="achievement-number">7</div>
            <div className="achievement-label">Driver Championships</div>
          </div>
          <div className="achievement-card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Red_Bull_Racing_RB19_at_Silverstone_2023.jpg/1280px-Red_Bull_Racing_RB19_at_Silverstone_2023.jpg" alt="Race Win" className="achievement-img" />
            <div className="achievement-number">113</div>
            <div className="achievement-label">Race Wins</div>
          </div>
          <div className="achievement-card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Max_Verstappen_2022_Austria_%28cropped%29.jpg/800px-Max_Verstappen_2022_Austria_%28cropped%29.jpg" alt="Pole Position" className="achievement-img" />
            <div className="achievement-number">92</div>
            <div className="achievement-label">Pole Positions</div>
          </div>
        </div>
      </section>

      <section className="section drivers-section" id="drivers">
        <h2 className="section-title">Our Champions</h2>
        <div className="drivers-grid">
          <div className="driver-card">
            <div className="driver-number">1</div>
            <div className="driver-image-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/33/Max_Verstappen_2023_%28cropped%29.jpg" 
                alt="Max Verstappen" 
                className="driver-image"
              />
            </div>
            <div className="driver-info">
              <h3 className="driver-name">MAX VERSTAPPEN</h3>
              <div className="driver-stats">
                <div className="stat-item">
                  <div className="stat-value">4x</div>
                  <div className="stat-label">World Champion</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">58</div>
                  <div className="stat-label">Wins</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">32</div>
                  <div className="stat-label">Pole Positions</div>
                </div>
              </div>
            </div>
          </div>
          <div className="driver-card">
            <div className="driver-number">11</div>
            <div className="driver-image-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Sergio_P%C3%A9rez_2023_%28cropped%29.jpg" 
                alt="Sergio Perez" 
                className="driver-image"
              />
            </div>
            <div className="driver-info">
              <h3 className="driver-name">SERGIO PEREZ</h3>
              <div className="driver-stats">
                <div className="stat-item">
                  <div className="stat-value">6</div>
                  <div className="stat-label">Wins</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">2</div>
                  <div className="stat-label">Pole Positions</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">35</div>
                  <div className="stat-label">Podiums</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="gallery">
        <h2 className="section-title">In Action</h2>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Red_Bull_Racing_RB19_at_Silverstone_2023.jpg/1280px-Red_Bull_Racing_RB19_at_Silverstone_2023.jpg" alt="F1 Car" />
            <div className="gallery-overlay">
              <h4>RB19 Performance</h4>
            </div>
          </div>
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/2023_United_States_Grand_Prix_-_Lando_Norris.jpg/1280px-2023_United_States_Grand_Prix_-_Lando_Norris.jpg" alt="Pit Stop" />
            <div className="gallery-overlay">
              <h4>Pit Stop Mastery</h4>
            </div>
          </div>
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Max_Verstappen_2023_%28cropped%29.jpg/800px-Max_Verstappen_2023_%28cropped%29.jpg" alt="Track Action" />
            <div className="gallery-overlay">
              <h4>Track Dominance</h4>
            </div>
          </div>
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Max_Verstappen_2022_Austria_%28cropped%29.jpg/800px-Max_Verstappen_2022_Austria_%28cropped%29.jpg" alt="Celebration" />
            <div className="gallery-overlay">
              <h4>Victory Celebration</h4>
            </div>
          </div>
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Sergio_P%C3%A9rez_2023_%28cropped%29.jpg/800px-Sergio_P%C3%A9rez_2023_%28cropped%29.jpg" alt="Team Celebration" />
            <div className="gallery-overlay">
              <h4>Team Spirit</h4>
            </div>
          </div>
          <div className="gallery-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/2023_Miami_Grand_Prix_-_Max_Verstappen.jpg/1280px-2023_Miami_Grand_Prix_-_Max_Verstappen.jpg" alt="Podium" />
            <div className="gallery-overlay">
              <h4>Podium Finish</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="section timeline-section" id="history">
        <h2 className="section-title">Our Journey</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-year">2005</div>
              <h4 className="timeline-title">The Beginning</h4>
              <p className="timeline-desc">Red Bull Racing enters Formula 1, purchasing Jaguar Racing and beginning their journey to become a championship-winning team.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-year">2010</div>
              <h4 className="timeline-title">First Championship Double</h4>
              <p className="timeline-desc">Sebastian Vettel wins the drivers' championship while Red Bull takes the constructors' title - the first of many.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-year">2011-2013</div>
              <h4 className="timeline-title">Dominance Era</h4>
              <p className="timeline-desc">Three consecutive double championships with Sebastian Vettel, establishing Red Bull as the team to beat.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-year">2021</div>
              <h4 className="timeline-title">Max Era Begins</h4>
              <p className="timeline-desc">Max Verstappen wins his first World Championship in a dramatic final race showdown against Lewis Hamilton.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-year">2022-2023</div>
              <h4 className="timeline-title">Record-Breaking</h4>
              <p className="timeline-desc">Max Verstappen secures consecutive championships while Red Bull dominates with the RB18 and RB19, setting new records.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>JOIN THE TEAM</h2>
        <p>Experience the thrill of Red Bull Racing</p>
        <a href="#home" className="cta-button">GET STARTED</a>
      </section>

      <footer className="footer">
        <svg className="footer-logo" viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
          <path fill="#E61E32" d="M25 0h25l20 50H45L25 0zm45 0h25l20 50H70L70 0zM95 0h25l20 50h-20L95 0zm50 0h25l10 25v25h-20l-10-25V25l10-25z"/>
          <text x="155" y="35" fill="#fff" fontFamily="Oswald" fontSize="20" fontWeight="700">RACING</text>
        </svg>
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#drivers">Drivers</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#history">History</a></li>
        </ul>
        <p className="copyright">© 2024 Red Bull Racing. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;