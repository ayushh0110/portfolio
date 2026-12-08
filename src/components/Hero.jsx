import { RESUME_URL } from '../data/links';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-tag fade-in">
            Available for opportunities
          </div>

          <h1 className="hero-title fade-in">
            Hi, I'm{' '}
            <span className="grad-text">Ayush Shekhar</span>
          </h1>

          <p className="hero-role fade-in">
            Applied ML / LLM Engineer · Fine-Tuning · Agentic Systems · Model Debugging &amp; Repair · Production Inference
          </p>

          <p className="hero-sub fade-in">
            LLM engineer who ships. Creator and maintainer of ScreenMind, an open-source local multimodal AI
            tool (6,500+ downloads, 250+ stars) featured on GitHub&apos;s Open Source Friday. Merged features
            and fixes in major LLM infrastructure (litellm, llama_index, instructor). Building and experimenting
            on weight-space programming. Built WSR, which triages why an open-weight model breaks and then
            repairs it through weight surgery.
            Authors RL tasks that current frontier coding agents still fail. Seeking applied ML / LLM
            engineering roles.
          </p>

          <div className="hero-actions fade-in">
            <a href="#projects" className="btn-primary">
              View Projects
              <span>↓</span>
            </a>
            {RESUME_URL && (
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-outline">
                Resume
                <span>↗</span>
              </a>
            )}
            <a
              href="mailto:shekharayush56@gmail.com"
              className="btn-outline"
            >
              Get in Touch
              <span>→</span>
            </a>
          </div>

          <div className="hero-socials fade-in">
            <a
              href="https://github.com/ayushh0110"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/ayushhss/"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://x.com/ayushh_ss"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="X (Twitter)"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="mailto:shekharayush56@gmail.com"
              className="social-link"
              title="Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
            <a
              href="https://huggingface.co/Ayush0110"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="Hugging Face"
            >
              🤗
            </a>
            <a
              href="https://dev.to/ayushh0110"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              title="DEV.to Articles"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .67-.08.87-.25.21-.18.31-.47.31-.92v-1.97c0-.48-.12-.8-.34-.99zm13.37-7.11H3.2C1.99 2.94 1 3.93 1 5.14v13.72c0 1.21.99 2.2 2.2 2.2h17.6c1.21 0 2.2-.99 2.2-2.2V5.14c0-1.21-.99-2.2-2.2-2.2zM9.02 14.88c0 .59-.22 1.04-.66 1.37-.43.33-1.08.5-1.93.5H4.83V7.25h1.6c.85 0 1.5.17 1.93.5.44.33.66.79.66 1.37v5.76zm4.87-5.67c0 .26-.08.47-.25.64-.17.17-.39.25-.67.25h-1.59V12h1.59c.28 0 .5.08.67.25.17.17.25.38.25.64 0 .26-.08.47-.25.64-.17.17-.39.25-.67.25h-1.59v1.92h1.59c.28 0 .5.08.67.25.17.17.25.38.25.64 0 .26-.08.47-.25.64-.17.17-.39.25-.67.25h-2.33c-.37 0-.66-.12-.87-.37-.21-.24-.32-.56-.32-.95V8.43c0-.39.11-.71.32-.95.21-.24.5-.37.87-.37h2.33c.28 0 .5.08.67.25.17.17.25.38.25.64 0 .26-.08.47-.25.64-.17.17-.39.25-.67.25h-1.59v1.92h1.59c.28 0 .5.08.67.25.17.17.25.38.25.64zm4.68 5.52c-.36.73-.93 1.09-1.72 1.09-.53 0-.96-.14-1.28-.43-.32-.29-.48-.68-.48-1.17V8.43c0-.49.16-.88.48-1.17.32-.29.75-.43 1.28-.43.79 0 1.36.36 1.72 1.09.19.38.28.92.28 1.63v4.9c0 .71-.09 1.25-.28 1.63z"/>
              </svg>
            </a>
          </div>

          <div className="hero-stats fade-in">
            <div className="stat-item">
              <span className="stat-num">7.5K+</span>
              <span className="stat-label">PyPI Downloads</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">250+</span>
              <span className="stat-label">GitHub Stars</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">6</span>
              <span className="stat-label">Merged OSS PRs</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">9.05</span>
              <span className="stat-label">CGPA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
