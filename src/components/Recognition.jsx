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
        <p className="section-label">ScreenMind in the wild</p>
        <h2 className="section-title">Traction & <span className="grad-text">Coverage</span></h2>
        <p className="section-subtitle">
          Community adoption, speaking invitations, and international press for ScreenMind.
        </p>

        <div className="traction-highlights">
          <div className="traction-stats-row">
            <div className="traction-stat">
              <span className="traction-stat-num">3,000+</span>
              <span className="traction-stat-label">PyPI Downloads</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">200+</span>
              <span className="traction-stat-label">GitHub Stars</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">7+</span>
              <span className="traction-stat-label">Publications</span>
            </div>
            <div className="traction-stat">
              <span className="traction-stat-num">5+</span>
              <span className="traction-stat-label">Languages</span>
            </div>
          </div>

          <div className="traction-badges">
            <span className="traction-badge">🎙️ Invited Speaker — GitHub Open Source Friday (Oct 2026)</span>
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
