import { useScrollReveal } from '../hooks/useScrollReveal';

const pressLinks = [
  {
    title: 'AlternativeTo',
    lang: 'EN',
    href: 'https://alternativeto.net/software/screenmind/about/',
  },
  {
    title: 'PromptZone',
    lang: 'EN',
    href: 'https://www.promptzone.com/xiu_hassan/screenmind-local-privacy-first-recall-alternative-3691',
  },
  {
    title: 'TheNextGenTechInsider',
    lang: 'EN',
    href: 'https://thenextgentechinsider.com/pulse/screenmind-enables-real-time-multimodal-ai-on-low-vram-hardware',
  },
  {
    title: 'Inovatechy',
    lang: 'PT',
    href: 'https://inovatechy.com/screenmind-transforma-sua-tela-em-uma-memoria-com-ia/',
  },
  {
    title: 'Vibe Coding Thailand',
    lang: 'TH',
    href: 'https://vibecodingthailand.com/blog/screenmind-local-vision',
  },
  {
    title: 'Trashbox',
    lang: 'RU',
    href: 'https://trashbox.ru/link/2026-06-30-lokalnyj-analog-recall',
  },
  {
    title: 'Sintontería',
    lang: 'ES',
    href: 'https://sintonteria.es/screenmind-la-alternativa-open-source-a-microsoft-recall-que-analiza-tu-pantalla-con-gemma-4-sin-enviar-datos-a-la-nube/',
  },
];

export default function Recognition() {
  const ref = useScrollReveal();

  return (
    <section id="recognition" className="section" ref={ref}>
      <div className="container">
        <p className="section-label">Recognition & publications</p>
        <h2 className="section-title">Traction & <span className="grad-text">Coverage</span></h2>
        <p className="section-subtitle">
          A first-author preprint, a hackathon win, a live demo on GitHub&apos;s livestream, and international press for ScreenMind.
        </p>

        <div className="traction-highlights">
          <div className="traction-stats-row">
            <div className="traction-stat">
              <span className="traction-stat-num">6,500+</span>
              <span className="traction-stat-label">ScreenMind Downloads</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">250+</span>
              <span className="traction-stat-label">GitHub Stars</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">1,000+</span>
              <span className="traction-stat-label">WSR Downloads</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">7+</span>
              <span className="traction-stat-label">Press Articles (5 languages)</span>
            </div>
          </div>

          <div className="traction-badges">
            <a href="https://doi.org/10.5281/zenodo.24763214" target="_blank" rel="noreferrer" className="traction-badge traction-badge-link">📄 First-author preprint — Accepting Weight-Space Repairs: Off-Target Regressions in Weight-Space Programming (Dec 2026) ↗</a>
            <a href="https://www.youtube.com/live/N_cGKFGMxxc" target="_blank" rel="noreferrer" className="traction-badge traction-badge-link">🎙️ Featured Guest — GitHub Open Source Friday, ScreenMind demoed live (5K+ views, Oct 2026) ↗</a>
            <a href="https://www.kaggle.com/competitions/aidurg-gemma-hackathon/hackathon-winners" target="_blank" rel="noreferrer" className="traction-badge traction-badge-link">🏆 1st Prize — Build with Gemma 4 Hackathon (AI Durg × Kaggle) ↗</a>
          </div>
        </div>

        <div className="press-section">
          <div className="press-label">Press Coverage</div>
          <div className="press-grid">
            {pressLinks.map((p) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="press-link"
              >
                <span className="press-link-lang">{p.lang}</span>
                <span className="press-link-title">{p.title}</span>
                <span className="press-link-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
