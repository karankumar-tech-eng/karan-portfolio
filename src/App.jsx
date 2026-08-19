import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // GitHub API Integration
  useEffect(() => {
    fetch('https://api.github.com/users/karankumar-tech-eng/repos?sort=updated&per_page=100')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const originalRepos = data.filter((repo) => !repo.fork);
          setProjects(originalRepos);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching repositories:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app" id="root">
      {/* 1. NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Karan<span>.dev</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </div>
        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            Available for opportunities
          </div>
          <h1>
            Hi, I'm <span>Karan Kumar</span>
          </h1>
          <h2>
            Full Stack <span>Developer</span>
          </h2>
          <p className="hero-description">
            I build modern, scalable and user-focused web applications using React, Node.js, Python and modern web technologies.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Work ↗
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noreferrer" 
              className="secondary-button"
            >
              View Resume 📄
            </a>
            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
            <a 
              href="https://github.com/karankumar-tech-eng" 
              target="_blank" 
              rel="noreferrer" 
              className="secondary-button"
            >
              GitHub Profile ↗
            </a>
          </div>
          <div className="social-links">
            <a href="https://github.com/karankumar-tech-eng" target="_blank" rel="noreferrer">GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <span>•</span>
            <a href="mailto:karankumar.tech.eng@gmail.com">Email</a>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="code-card">
            <div className="window-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="code-content">
              <p><span className="purple">const</span> developer = &#123;</p>
              <p className="indent">name: <span className="green">'Karan Kumar'</span>,</p>
              <p className="indent">role: <span className="green">'Full Stack Developer'</span>,</p>
              <p className="indent">skills: [<span className="green">'React'</span>, <span className="green">'Node.js'</span>, <span className="green">'Python'</span>],</p>
              <p className="indent">status: <span className="orange">'Building Digital Products'</span></p>
              <p>&#125;;</p>
            </div>
          </div>

          <div className="tech-badges-grid">
            <div className="badge-card">⚛️ React</div>
            <div className="badge-card">⚡ JavaScript</div>
            <div className="badge-card">⌘ Full Stack</div>
            <div className="badge-card">🚀 Node.js</div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="section" id="about">
        <div className="section-label">01 — ABOUT ME</div>
        <h2>Turning ideas into <span>digital experiences.</span></h2>
        
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a Computer Science graduate and Full Stack Developer passionate about building useful, scalable, and visually engaging digital products.
            </p>
            <p>
              My experience spans frontend development, backend systems, databases, APIs, blockchain applications, and AI-powered platforms.
            </p>
            <p>
              I enjoy taking an idea from concept to a working product — designing the interface, building the backend, and connecting everything together.
            </p>
            <a href="#contact" className="text-link">Let's build something together →</a>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <strong>{projects.length}+</strong>
              <span>GitHub Projects</span>
            </div>
            <div className="stat-card">
              <strong>10+</strong>
              <span>Technologies</span>
            </div>
            <div className="stat-card">
              <strong>8+</strong>
              <span>EVM Networks</span>
            </div>
            <div className="stat-card">
              <strong>∞</strong>
              <span>Learning Mindset</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SKILLS SECTION */}
      <section className="section" id="skills">
        <div className="section-label">02 — SKILLS</div>
        <h2>Technologies I <span>work with.</span></h2>

        <div className="skills-grid">
          {[
            'React', 'JavaScript', 'Python', 'Django', 'Node.js', 'Express.js',
            'HTML', 'CSS', 'MySQL', 'Git & GitHub', 'Flutter', 'Solidity'
          ].map((skill, index) => (
            <div key={skill} className="skill-card">
              <span>{skill}</span>
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROJECTS SECTION */}
      <section className="section" id="projects">
        <div className="section-label">03 — PROJECTS</div>
        <h2>All My <span>GitHub Projects.</span></h2>

        {loading ? (
          <p style={{ marginTop: '1.5rem', color: 'var(--text-p)' }}>Loading projects from GitHub...</p>
        ) : (
          <div className="projects-grid">
            {projects.map((repo, index) => (
              <div key={repo.id} className="project-card">
                <div className="project-top">
                  <span className="project-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-arrow"
                  >
                    ↗
                  </a>
                </div>
                <div className="project-type">
                  {repo.language ? repo.language.toUpperCase() : 'WEB PROJECT'}
                </div>
                <h3>{repo.name.replace(/-/g, ' ')}</h3>
                <p className="project-description">
                  {repo.description || 'No description added yet. Check out the GitHub repository for full source code.'}
                </p>
                <div className="tech-list">
                  {repo.language && <span>{repo.language}</span>}
                  <span>⭐ {repo.stargazers_count} Stars</span>
                  <span>🍴 {repo.forks_count} Forks</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 6. JOURNEY SECTION */}
      <section className="section" id="journey">
        <div className="section-label">04 — JOURNEY</div>
        <h2>My <span>journey.</span></h2>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2026</div>
            <div className="timeline-content">
              <h3>B.Tech in Computer Science & Engineering</h3>
              <p>Completed my Bachelor's degree with a focus on software development and modern technologies.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2024 — 2026</div>
            <div className="timeline-content">
              <h3>Full Stack Development</h3>
              <p>Built multiple full-stack applications using React, Node.js, Python, databases, APIs, and blockchain technologies.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2026 — Present</div>
            <div className="timeline-content">
              <h3>Building & Learning</h3>
              <p>Continuing to build real-world projects while improving software engineering skills and exploring new technologies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="section-label">05 — CONTACT</div>
          <h2>Let's build something <span>great together.</span></h2>
          <p>Have an idea, project or opportunity? Feel free to reach out directly through any of the channels below.</p>

          <div className="contact-cards-grid">
            {/* Email Card */}
            <a href="mailto:karan746287@gmail.com" className="contact-card">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <span className="contact-title">Email Me - </span>
                <span className="contact-value">karan746287@gmail.com</span>
              </div>
            </a>

            {/* Phone / WhatsApp Card */}
            <a href="https://wa.me/91 7462877656" target="_blank" rel="noreferrer" className="contact-card">
              <div className="contact-icon">📱</div>
              <div className="contact-details">
                <span className="contact-title">Phone / WhatsApp</span>
                <span className="contact-value"> +91 7462877656</span>
              </div>
            </a>

            {/* Location Card */}
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <span className="contact-title">Location</span>
                <span className="contact-value">Bengaluru, Karnataka, India</span>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <a href="mailto:karan746287@gmail.com" className="primary-button">
              Send Email Direct ↗
            </a>
            <a 
              href="https://github.com/karankumar-tech-eng" 
              target="_blank" 
              rel="noreferrer" 
              className="secondary-button"
            >
              GitHub Profile ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>© {new Date().getFullYear()} Karan Kumar. All rights reserved.</div>
        <div className="social-links">
          <a href="https://github.com/karankumar-tech-eng" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}

export default App;