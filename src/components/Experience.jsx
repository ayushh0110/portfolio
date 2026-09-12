import { useScrollReveal } from '../hooks/useScrollReveal';

const experience = [
  {
    company: 'AI Training Data & Evaluation',
    role: 'Contract — Shipd (YC W24) & AfterQuery Experts (YC W25)',
    date: 'Jun 2025 – Present',
    icon: '🧠',
    bullets: [
      'Craft expert-level software engineering tasks for Datacurve\'s gamified annotation platform — designing multi-step coding challenges (feature additions, bug fixes, refactors on real repositories) with automated test harnesses that validate AI agent outputs end-to-end, producing frontier-quality training data used by foundation model labs and AI dev-tool startups.',
      'Contribute to AfterQuery\'s expert data pipeline as a domain specialist — building reinforcement-learning environments and custom coding benchmarks calibrated to stress-test frontier models, generating high-signal RLHF and post-training data across software engineering tasks (code generation, debugging, performance optimization, system design reasoning).',
    ],
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst, AI Validation (Healthcare)',
    date: 'Oct 2025 – Present',
    icon: '🏢',
    bullets: [
      'Evaluate LLM-generated outputs for an AI copilot in a HIPAA/FDA-regulated clinical environment, defining accuracy, compliance, and data-integrity acceptance criteria across production data pipelines.',
      'Built structured log-analysis workflows tracing model-generated data through distributed service layers to persistence; automated edge-case detection, raising defect coverage to ~85%.',
    ],
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Engineer Trainee',
    date: 'Jun 2025 – Sep 2025',
    icon: '🎓',
    bullets: [
      'Completed intensive training in Java, Selenium test automation, and API testing with Postman — building automated end-to-end test suites.',
      'Gained hands-on experience with containerization (Docker, Kubernetes) for deploying and managing microservices in test environments.',
      'Practiced Agile/Scrum methodologies including sprint planning, daily standups, backlog grooming, and CI/CD pipeline workflows.',
      'Trained in defect lifecycle management using Jira, including bug reporting, severity classification, and resolution tracking.',
    ],
  },
  {
    company: 'CERELABS',
    role: 'Software Development Engineer (Intern)',
    date: 'Jun 2024 – Aug 2024',
    icon: '🚀',
    bullets: [
      'Built Llamate — a full-stack LLM interaction platform achieving <500ms first-token latency via Server-Sent Events (SSE) streaming inference.',
      'Developed React/TypeScript frontend with responsive chat UI, code syntax highlighting, and real-time Markdown rendering of AI responses.',
      'Designed FastAPI backend with multi-turn conversation management, session persistence using SQLite, and conversation branching for exploring alternative response paths.',
      'Implemented runtime parameter control panel allowing users to adjust temperature, top-p, max tokens, and model selection on-the-fly during conversations.',
      'Deployed the application on cloud infrastructure with environment-based configuration management and CORS-enabled API architecture.',
    ],
  },
];

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <p className="section-label">Where I've worked</p>
        <h2 className="section-title">Work <span className="grad-text">Experience</span></h2>
        <p className="section-subtitle">
          Industry exposure across AI training data authoring, enterprise software validation, and AI product development.
        </p>
        <div className="exp-timeline">
          {experience.map((exp, i) => (
            <div className="exp-item visible" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="exp-dot">{exp.icon}</div>
              <div className="exp-content">
                <div className="exp-meta">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-date">{exp.date}</span>
                </div>
                <div className="exp-role">{exp.role}</div>
                <div className="exp-bullets">
                  {exp.bullets.map((b, j) => (
                    <div className="exp-bullet" key={j}>{b}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
