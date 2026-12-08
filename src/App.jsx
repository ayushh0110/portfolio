import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Recognition from './components/Recognition';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Contact from './components/Contact';
import PhysicsBackground from './components/PhysicsBackground';

export default function App() {
  return (
    <>
      {/* Physics-based interactive background */}
      <PhysicsBackground />
      <div className="bg-grid" />

      <Navbar />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />

        {/* About — short inline section */}
        <section id="about" className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="about-grid">
              <div className="about-text">
                <p className="section-label">About Me</p>
                <h2 className="section-title" style={{ marginBottom: '24px' }}>
                  Building <span className="grad-text">intelligent</span> systems
                </h2>
                <p>
                  I'm an IT Engineering graduate from Bharati Vidyapeeth University (CGPA: 9.05) with a deep focus on 
                  applied ML, LLM fine-tuning, agentic systems, model debugging and repair, and production inference.
                </p>
                <p>
                  Owner and maintainer of ScreenMind — an open-source local AI screen-memory tool with 6,500+ PyPI downloads
                  and 250+ GitHub stars, demoed live on GitHub Open Source Friday. Built WSR, a debugger that finds out why an
                  open-weight model fails and repairs it in weight space, written up as a first-author preprint. Merged
                  contributions to litellm, llama_index, instructor, camel and polars.
                </p>
                <p>
                  Currently at Cognizant as a Programmer Analyst (AI Validation, Healthcare), and actively 
                  authoring RL training tasks for frontier coding models as a contract AI training data specialist.
                </p>
              </div>
              <div className="about-card">
                <div className="about-items">
                  {[
                    { icon: '🎓', label: 'Education', val: 'B.Tech IT, Bharati Vidyapeeth University — 9.05 CGPA' },
                    { icon: '📍', label: 'Location', val: 'Pune, India (open to remote & relocation)' },
                    { icon: '💼', label: 'Current Role', val: 'Programmer Analyst @ Cognizant' },
                    { icon: '🧠', label: 'Contract', val: 'AI Training Data & Evaluation' },
                    { icon: '🔭', label: 'Focus', val: 'LLM Fine-Tuning, Agentic AI, Interpretability & Model Repair' },
                    { icon: '📬', label: 'Email', val: 'shekharayush56@gmail.com' },
                  ].map(item => (
                    <div className="about-item" key={item.label}>
                      <div className="about-item-icon">{item.icon}</div>
                      <div className="about-item-text">
                        <div className="about-item-label">{item.label}</div>
                        <div className="about-item-val">{item.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Skills />
        <Recognition />
        <Experience />
        <Projects />
        <OpenSource />
        <Contact />
      </main>

      <footer className="footer">
        <div className="footer-links">
          <a href="https://github.com/ayushh0110" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://x.com/ayushh_ss" target="_blank" rel="noreferrer">X (Twitter)</a>
          <a href="https://linkedin.com/in/ayushhss" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:shekharayush56@gmail.com">Email</a>
        </div>
        <p>
          Designed & built by <span>Ayush Shekhar</span> · {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}
